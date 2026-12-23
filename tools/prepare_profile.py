"""Compile a profile's MJCF visual meshes into a compact articulated scene for Studio.

Run offline on trusted CAD. The simulation continues to use the original full-resolution
meshes. The display rig uses axes at the home pose, in MuJoCo's Z-up world frame.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import math
import xml.etree.ElementTree as ET
from pathlib import Path

import mujoco as mj
import numpy as np
import trimesh


def numbers(values):
    return " ".join(f"{v:.8g}" for v in values)


def luma_hardware(source, root, hardware):
    """Bring the CAD export in line with the robot as built. Every position is measured from the CAD meshes."""
    model = mj.MjModel.from_xml_path(str(source))
    data = mj.MjData(model)
    mj.mj_forward(model, data)
    bodies = {b.get("name"): b for b in root.iter("body")}

    def world(body):
        """The vertices of the visible part, in world coordinates."""
        geom = next(
            g
            for g in range(model.ngeom)
            if model.geom_bodyid[g] == body and model.geom_type[g] == mj.mjtGeom.mjGEOM_MESH
        )
        mesh = model.geom_dataid[geom]
        start = model.mesh_vertadr[mesh]
        points = model.mesh_vert[start : start + model.mesh_vertnum[mesh]]
        return points @ data.geom_xmat[geom].reshape(3, 3).T + data.geom_xpos[geom]

    def local(body, points):
        return (points - data.xpos[body]) @ data.xmat[body].reshape(3, 3)

    def middle(points):
        return (points.min(0) + points.max(0)) / 2

    for i in range(model.nbody):
        name = model.body(i).name
        part = next((p for p in hardware["rod_lengths"] if f"-{p}-carbon-rod" in name), None)
        if not part:
            continue
        # A rod is a straight tube. Keep its upper end and make it as long as the real one.
        points = local(i, world(i))
        center = points.mean(0)
        axis = np.linalg.svd(points - center, full_matrices=False)[2][0]
        along = (points - center) @ axis
        top, bottom = sorted(
            (center + axis * along.min(), center + axis * along.max()), key=lambda p: -p[2]
        )
        longer = (bottom - top) * (hardware["rod_lengths"][part] / np.linalg.norm(bottom - top) - 1)
        body = bodies[name]
        for geom in body.findall("geom"):
            body.remove(geom)
        ET.SubElement(
            body,
            "geom",
            name=name.removesuffix("_1") + "_rod",
            type="cylinder",
            fromto=numbers([*top, *(bottom + longer)]),
            size="0.01",
            material="carbon_fiber_dark_gray",
            contype="0",
            conaffinity="0",
            group="2",
        )
        body.find("inertial").set("pos", numbers(top + (bottom + longer - top) / 2))
        for child in np.flatnonzero(model.body_parentid == i):
            if child != i:
                moved = model.body_pos[child] + longer
                bodies[model.body(child).name].set("pos", numbers(moved))
    # One flat box per sole instead of dozens of overlapping hulls. The simulated contact stays steady.
    for side, letter in (("left", "L"), ("right", "R")):
        foot = model.body(f"{side}-foot-connector-{letter}_1").id
        parts = [i for i in range(model.nbody) if i == foot or model.body_parentid[i] == foot]
        points = np.vstack([world(i) for i in parts])
        half = (points.max(0) - points.min(0)) / 2
        half[2] = hardware["sole_thickness"] / 2
        center = middle(points)
        center[2] = points[:, 2].min() - half[2]
        to_foot = np.zeros(4)
        mj.mju_negQuat(to_foot, data.xquat[foot])
        for body in bodies[model.body(foot).name].iter("body"):
            for geom in body.findall("geom"):
                if geom.get("group") == "3":
                    body.remove(geom)
        ET.SubElement(
            bodies[model.body(foot).name],
            "geom",
            name=f"sole_{side}",
            type="box",
            group="3",
            rgba="0 0 0 0",
            pos=numbers(local(foot, center)),
            quat=numbers(to_foot),
            size=numbers(half),
            friction="1 0.005 0.0001",
        )
    spring = hardware["spring"]
    tendons = ET.SubElement(root, "tendon")
    back = {"left": "foot-ankle-M5-shaft", "right": "foot-M5-shaft"}  # the CAD names differ by side
    for side in ("left", "right"):
        ends = {
            "front": ("foot-damper-front-M4-shaft", "foot-ankle-front-M5-shaft"),
            "back": ("foot-damper-M4-shaft", back[side]),
        }
        for place, pair in ends.items():
            found = [
                next(i for i in range(model.nbody) if model.body(i).name.startswith(f"{side}-{part}"))
                for part in pair
            ]
            centers = [middle(world(i)) for i in found]
            # The CAD draws each spring in the middle of its travel.
            length = float(np.linalg.norm(centers[0] - centers[1]))
            name = f"strut_{place}_{side}"
            spatial = ET.SubElement(
                tendons,
                "spatial",
                name=name,
                stiffness=str(spring["stiffness"]),
                damping=str(spring["damping"]),
                springlength=f"{length + spring['travel'] / 2 + spring['preload']:.6f}",
                range=numbers((length - spring["travel"] / 2, length + spring["travel"] / 2)),
                limited="true",
            )
            for end, i, center in zip(("upper", "lower"), found, centers, strict=True):
                site = f"{name}_{end}"
                ET.SubElement(
                    bodies[model.body(i).name],
                    "site",
                    name=site,
                    pos=numbers(local(i, center)),
                    size="0.004",
                )
                ET.SubElement(spatial, "site", site=site)
    # Battery, computer and cables: the weight the CAD does not know, as one box in the middle of the chest.
    load = hardware["payload"]
    mass = hardware["total_mass"] - float(model.body_mass.sum())
    chest = model.body(load["parent"]).id
    x, y, z = load["size"]
    body = ET.SubElement(
        bodies[load["parent"]],
        "body",
        name="payload",
        pos=numbers(local(chest, data.subtree_com[chest])),
    )
    ET.SubElement(
        body,
        "inertial",
        pos="0 0 0",
        mass=f"{mass:.6g}",
        diaginertia=numbers(mass / 12 * v for v in (y * y + z * z, x * x + z * z, x * x + y * y)),
    )
    geared = {a.get("joint") for a in root.find("actuator") if a.get("name").endswith("_macro")}
    for joint in root.iter("joint"):
        if joint.get("name") in geared:
            for key, value in hardware["joint"].items():
                joint.set(key, str(value))


def luma_model(folder, profile):
    source = folder / "source.xml"
    if hashlib.sha256(source.read_bytes()).hexdigest() != profile["sourceSha256"]:
        raise ValueError("CAD export changed. Check the clearance and contact exclusions.")
    tree = ET.parse(source)
    root = tree.getroot()
    root.set("model", "Luma-1")
    luma_hardware(source, root, json.loads((folder / "hardware.json").read_text()))
    contact = ET.SubElement(root, "contact")
    for side in ("left", "right"):
        ET.SubElement(
            contact,
            "exclude",
            body1=f"{side}-hip-yaw-connector_1",
            body2=f"{side}-hip-pitch-connector_1",
        )
    ET.indent(tree)
    target = folder / "model.xml"
    base = tree.find("worldbody/body")
    base.set("pos", "0 0 0")
    tree.write(target, encoding="utf-8")
    model = mj.MjModel.from_xml_path(str(target))
    data = mj.MjData(model)
    mj.mj_forward(model, data)
    soles = [model.geom(f"sole_{side}") for side in ("left", "right")]
    low = min(data.geom_xpos[g.id][2] - g.size[2] for g in soles)
    base.set("pos", f"0 0 {0.00015 - low:.6f}")
    tree.write(target, encoding="utf-8")


def model_rig(model, data):
    # Each link is a product of rotations about home-pose anchors.
    joints = []
    origin = np.zeros(3)
    links = {0: -1}
    motor_map = {
        int(model.actuator_trnid[i, 0]): model.actuator(i).name
        for i in range(model.nu)
        if model.actuator_trntype[i] == mj.mjtTrn.mjTRN_JOINT
    }
    for body in range(1, model.nbody):
        link = links[model.body_parentid[body]]
        for j in np.flatnonzero(model.jnt_bodyid == body):
            kind = model.jnt_type[j]
            if kind == mj.mjtJoint.mjJNT_FREE:
                if np.any(np.abs(data.qpos[3:7] - [1, 0, 0, 0]) > 1e-6) or j:
                    raise ValueError("Use one free base aligned with the world at rest.")
                origin = data.qpos[:3].copy()
                continue
            if kind != mj.mjtJoint.mjJNT_HINGE:
                raise ValueError("The profile v1 renderer supports hinges and a free base.")
            joint = model.joint(j)
            if not joint.name:
                raise ValueError("Each hinge needs a name.")
            ref = float(model.qpos0[model.jnt_qposadr[j]])
            limits = joint.range.tolist() if model.jnt_limited[j] else [ref - math.pi, ref + math.pi]
            joints.append(
                dict(
                    name=joint.name,
                    parent=link,
                    anchor=(data.xanchor[j] - origin).tolist(),
                    axis=data.xaxis[j].tolist(),
                    ref=ref,
                    limits=limits,
                    motor=motor_map.get(j),
                )
            )
            link = len(joints) - 1
        links[body] = link
    return links, joints, origin


def part_for(name, joints, lookup):
    # The stator may be attached to the parent link. Motor ownership and visual
    # parenting are independent. Never infer bus addresses from mesh order.
    if name in lookup:
        return lookup[name]
    key = name.removesuffix("_1").replace("-", "_")
    if key.startswith(("left_", "right_")):
        side, rest = key.split("_", 1)
        key = f"{rest}_{side}"
    return next((j["name"] for j in joints if j["motor"] and j["name"] == key), None)


def visual(model, data, i, origin):
    """Return a triangle mesh in the home frame, including mesh-free MJCF profiles."""
    kind = model.geom_type[i]
    name = model.geom(i).name or f"geom_{i}"
    dim = model.geom_size[i]
    if kind == mj.mjtGeom.mjGEOM_MESH:
        mesh_id = model.geom_dataid[i]
        name = model.mesh(mesh_id).name
        v, f = model.mesh_vertadr[mesh_id], model.mesh_faceadr[mesh_id]
        vertices = (
            model.mesh_vert[v : v + model.mesh_vertnum[mesh_id]] @ data.geom_xmat[i].reshape(3, 3).T
        )
        vertices += data.geom_xpos[i] - origin
        faces = model.mesh_face[f : f + model.mesh_facenum[mesh_id]]
        return name, trimesh.Trimesh(vertices, faces, process=True)
    if kind == mj.mjtGeom.mjGEOM_BOX:
        mesh = trimesh.creation.box(extents=dim * 2)
    elif kind == mj.mjtGeom.mjGEOM_SPHERE:
        mesh = trimesh.creation.icosphere(subdivisions=2, radius=dim[0])
    elif kind == mj.mjtGeom.mjGEOM_ELLIPSOID:
        mesh = trimesh.creation.icosphere(subdivisions=2, radius=1).apply_scale(dim)
    elif kind == mj.mjtGeom.mjGEOM_CYLINDER:
        mesh = trimesh.creation.cylinder(radius=dim[0], height=dim[1] * 2)
    elif kind == mj.mjtGeom.mjGEOM_CAPSULE:
        mesh = trimesh.creation.capsule(radius=dim[0], height=dim[1] * 2, count=[14, 14])
    else:
        return name, None
    matrix = np.eye(4)
    matrix[:3, :3] = data.geom_xmat[i].reshape(3, 3)
    matrix[:3, 3] = data.geom_xpos[i] - origin
    mesh.apply_transform(matrix)
    return name, mesh


def luma_housing(mesh, pivot, axis):
    """Retain real annular housing seams and support vertices before decimation."""
    vertices = np.asarray(mesh.vertices)
    delta = vertices - pivot
    z = delta @ axis
    radial = delta - np.outer(z, axis)
    r = np.linalg.norm(radial, axis=1)
    radius = r.max()
    edges = mesh.face_adjacency_edges[mesh.face_adjacency_angles > math.radians(16)]
    a, b = edges.T
    dz, dr = abs(z[a] - z[b]), abs(r[a] - r[b])
    rings = edges[(dz < 1e-5) & (dr < 1e-5)]
    # Group arc segments to ten microns. Discard internal fasteners, short
    # arcs and near-coincident edges from fillets on the same external seam.
    dims = np.column_stack((r, z))[rings].mean(axis=1).round(5)
    bands, ids = np.unique(dims, axis=0, return_inverse=True)
    length = np.bincount(ids, np.linalg.norm(vertices[rings[:, 0]] - vertices[rings[:, 1]], axis=1))
    kept = []
    low, high = z.min(), z.max()
    for i in np.argsort(-bands[:, 0]):
        rad, depth = bands[i]
        on_cap = min(depth - low, high - depth) < 0.055 * radius
        if rad < (0.36 if on_cap else 0.72) * radius or length[i] < 0.55 * math.tau * rad:
            continue
        if any(np.linalg.norm(bands[j] - bands[i]) < 0.095 * radius for j in kept):
            continue
        kept.append(i)
        if len(kept) == 9:
            break
    rails = []
    for i in np.argsort(-dz):
        if dz[i] <= 0.23 * (high - low):
            break
        if min(r[edges[i]]) < 0.71 * radius or dr[i] > 0.08 * radius:
            continue
        if all(np.linalg.norm(radial[a[i]] - radial[a[j]]) > 0.34 * radius for j in rails):
            rails.append(i)
        if len(rails) == 8:
            break
    lines = vertices[np.concatenate([rings[np.isin(ids, kept)], edges[rails]])].reshape(-1, 3)
    # Support points approximate the outer contour from any direction. Store
    # original coordinates so the view can change without extra mesh queries.
    hull = np.asarray(mesh.convex_hull.vertices)
    directions = trimesh.creation.icosphere(subdivisions=2).vertices
    shell = hull[np.unique(np.argmax(hull @ directions.T, axis=0))]
    return lines, shell.round(7).tolist()


def prepare(folder):
    profile = json.loads((folder / "profile.json").read_text())
    if profile["id"] == "luma-1":
        luma_model(folder, profile)
    m = mj.MjModel.from_xml_path(str(folder / "model.xml"))
    d = mj.MjData(m)
    mj.mj_forward(m, d)
    links, joints, origin = model_rig(m, d)
    chunks, parts, bounds = [], [], []
    for i in range(m.ngeom):
        if m.geom_group[i] == 3:
            continue
        mesh_name, mesh = visual(m, d, i, origin)
        if mesh is None:
            continue
        motor = part_for(mesh_name, joints, profile.get("motorMeshes", {}))
        if motor is not None and not any(j["name"] == motor and j["motor"] for j in joints):
            raise ValueError(f"Unknown motor mapping on {mesh_name}: {motor}")
        bounds.append(mesh.bounds)
        shell = []
        lines = None
        if motor and profile["id"] == "luma-1":
            j = m.joint(motor).id
            lines, shell = luma_housing(mesh, d.xanchor[j] - origin, d.xaxis[j])
        elif motor:
            edges = mesh.face_adjacency_edges[mesh.face_adjacency_angles > math.radians(34)]
            if len(edges):
                lines = np.asarray(mesh.vertices)[edges].reshape(-1, 3)
        limit = 4100 if motor else 2800
        if mesh.bounding_box.extents.max() < 0.04:
            limit = 260
        if len(mesh.faces) > limit:
            mesh = mesh.simplify_quadric_decimation(face_count=limit)
        if lines is None:
            edges = mesh.face_adjacency_edges[mesh.face_adjacency_angles > math.radians(28)]
            if not len(edges):
                # Curved primitives still need visible outlines on the CPU renderer.
                edges = mesh.edges_unique
            lines = np.asarray(mesh.vertices)[edges].reshape(-1, 3)
        smooth = trimesh.graph.smooth_shade(mesh, angle=math.radians(38))
        material = m.mat(int(m.geom_matid[i])).name if m.geom_matid[i] >= 0 else "component_metal"
        has = [
            np.asarray(smooth.vertices, "<f4"),
            np.asarray(smooth.vertex_normals, "<f4"),
            np.asarray(smooth.faces, "<u4"),
            np.asarray(lines, "<f4"),
        ]
        chunks.extend(a.tobytes() for a in has)
        parts.append(
            dict(
                name=mesh_name,
                material=material,
                link=links[m.geom_bodyid[i]],
                motor=motor,
                vertices=len(has[0]),
                faces=len(has[2]),
                lines=len(lines),
                **({"shell": shell} if len(shell) else {}),
            )
        )
    if not parts:
        raise ValueError("Profile has no visual meshes.")
    if not joints:
        raise ValueError("Profile requires at least one articulated hinge.")
    if profile["id"] == "luma-1":
        assert {j["name"] for j in joints if j["motor"]} == {p["motor"] for p in parts if p["motor"]}
    dims = [np.min(bounds, axis=(0, 1)).tolist(), np.max(bounds, axis=(0, 1)).tolist()]
    binary = b"".join(chunks)
    rig = dict(
        origin=origin.tolist(),
        joints=joints,
        parts=parts,
        bounds=dims,
        bytes=len(binary),
        sha256=hashlib.sha256(binary).hexdigest(),
        dt=m.opt.timestep,
    )
    (folder / "scene.bin").write_bytes(binary)
    (folder / "rig.json").write_text(json.dumps(rig, indent=2) + "\n")
    print(f"{len(parts)} meshes, {len(joints)} hinges, {m.nu} actuators, {len(binary) / 1e6:.1f} MB")
    print("Initial contacts:", d.ncon, "Bounds:", dims)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("profile", type=Path, nargs="?", default=Path("profiles/luma-1"))
    prepare(parser.parse_args().profile)
