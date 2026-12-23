//! Structural checks performed before allocating or uploading a scene to a GPU.
use anyhow::{Context, Result, ensure};
use island_link::{digest, label};
use serde::Deserialize;
use std::collections::BTreeSet;

#[derive(Deserialize)]
struct Rig {
    origin: [f64; 3],
    bounds: [[f64; 3]; 2],
    dt: f64,
    sha256: String,
    bytes: usize,
    joints: Vec<Joint>,
    parts: Vec<Part>,
}
#[derive(Deserialize)]
struct Joint {
    name: String,
    parent: i32,
    axis: [f64; 3],
    anchor: [f64; 3],
    #[serde(rename = "ref")]
    rest: f64,
    limits: [f64; 2],
    motor: Option<String>,
}
#[derive(Deserialize)]
struct Part {
    name: String,
    material: String,
    link: i32,
    motor: Option<String>,
    vertices: u32,
    faces: u32,
    lines: u32,
    #[serde(default)]
    shell: Vec<[f64; 3]>,
}
fn vector(v: &[f64; 3]) -> bool {
    v.iter().all(|x| x.abs() < 1e6)
}

pub fn check(meta: &serde_json::Value, data: &[u8]) -> Result<()> {
    let rig: Rig = serde_json::from_value(meta.clone()).context("Invalid visual profile")?;
    ensure!(
        rig.bytes == data.len() && rig.sha256 == digest(data),
        "Geometry checksum does not match"
    );
    ensure!(
        (1..=512).contains(&rig.joints.len()) && (1..=2048).contains(&rig.parts.len()),
        "Unsupported part or joint count"
    );
    ensure!(
        rig.dt > 0.
            && rig.dt <= 1.
            && vector(&rig.origin)
            && rig.bounds.iter().all(vector)
            && (0..3).all(|k| rig.bounds[0][k] < rig.bounds[1][k]),
        "Invalid bounds or time step"
    );
    let mut names = BTreeSet::new();
    let mut motors = BTreeSet::new();
    for (i, joint) in rig.joints.iter().enumerate() {
        label(&joint.name)?;
        ensure!(names.insert(&joint.name), "Repeated joint name");
        if let Some(motor) = &joint.motor {
            label(motor)?;
            motors.insert(&joint.name);
        }
        ensure!(
            (-1..i as i32).contains(&joint.parent),
            "Parent links must precede their children"
        );
        ensure!(
            joint.limits[0] < joint.limits[1]
                && joint.rest.abs() < 1e6
                && vector(&joint.anchor)
                && (joint.axis.iter().map(|a| a * a).sum::<f64>() - 1.).abs() < 0.01,
            "Invalid hinge definition"
        );
    }
    let mut bytes = data;
    for part in rig.parts {
        ensure!(
            part.name.len() <= 512
                && part.material.len() <= 256
                && (-1..rig.joints.len() as i32).contains(&part.link),
            "Invalid link"
        );
        ensure!(
            part.motor.as_ref().is_none_or(|key| motors.contains(key)),
            "Motor has no matching joint"
        );
        ensure!(
            part.vertices > 0
                && part.faces > 0
                && part.lines.is_multiple_of(2)
                && part.shell.len() <= 256
                && part.shell.iter().all(vector),
            "Invalid part sizes"
        );
        let len =
            u64::from(part.vertices) * 24 + u64::from(part.faces) * 12 + u64::from(part.lines) * 12;
        ensure!(len <= bytes.len() as u64, "Geometry is incomplete");
        let (fragment, rest) = bytes.split_at(len as usize);
        bytes = rest;
        let (floats, remain) = fragment.split_at(part.vertices as usize * 24);
        let (indices, lines) = remain.split_at(part.faces as usize * 12);
        ensure!(
            floats
                .as_chunks::<4>()
                .0
                .iter()
                .chain(lines.as_chunks::<4>().0.iter())
                .all(|v| f32::from_le_bytes(*v).abs() < 1e6),
            "Invalid mesh coordinates"
        );
        ensure!(
            indices
                .as_chunks::<4>()
                .0
                .iter()
                .all(|v| u32::from_le_bytes(*v) < part.vertices),
            "Invalid face index"
        )
    }
    ensure!(bytes.is_empty(), "Unused geometry");
    Ok(())
}
#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;
    #[test]
    fn rejects_broken_rigs_even_with_correct_digests() {
        let bytes = vec![0u8; 84];
        let meta = json!({"origin":[0,0,0],"bounds":[[0,0,0],[1,1,1]],"dt":0.002,"bytes":84,"sha256":digest(&bytes),
        "joints":[{"name":"hinge","ref":0,"limits":[-1,1],"axis":[1,0,0],"parent":-1,"anchor":[0,0,0],"motor":"joint-01"}],
        "parts":[{"name":"case","link":0,"material":"metal","motor":"hinge","vertices":3,"faces":1,"lines":0}]});
        check(&meta, &bytes).unwrap();
        for (path, value) in [
            ("/parts/0/motor", json!("absent")),
            ("/joints/0/parent", json!(0)),
            ("/parts/0/vertices", json!(u32::MAX)),
            ("/bounds/1", json!([0, 0, 0])),
        ] {
            let mut m = meta.clone();
            *m.pointer_mut(path).unwrap() = value;
            assert!(check(&m, &bytes).is_err());
        }
        for offset in [0, 72] {
            let mut m = meta.clone();
            let mut data = bytes.clone();
            data[offset..offset + 4].copy_from_slice(&u32::MAX.to_le_bytes());
            m["sha256"] = json!(digest(&data));
            assert!(check(&m, &data).is_err());
        }
    }
}
