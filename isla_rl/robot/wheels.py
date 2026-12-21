"""Two coaxial driving wheels, with the chassis facing local +X and left on +Y."""

import math

import mujoco
import numpy as np


def detect(model: mujoco.MjModel, base: int) -> dict:
    data = mujoco.MjData(model)
    mujoco.mj_forward(model, data)
    rotation = data.xmat[base].reshape(3, 3)
    pair = []
    for a in range(model.nu):
        if model.actuator_trntype[a] != mujoco.mjtTrn.mjTRN_JOINT.value:
            continue
        j = model.actuator_trnid[a, 0]
        if model.jnt_type[j] != mujoco.mjtJoint.mjJNT_HINGE.value or model.jnt_limited[j]:
            continue
        body = int(model.jnt_bodyid[j])
        axis = float(data.xaxis[j] @ rotation[:, 1])
        if abs(axis) < 0.999:
            continue
        # Wheel shells may include hubs. Require a round tyre centered on the axle.
        radii = [
            model.geom_size[g, 0]
            for g in np.flatnonzero(model.geom_bodyid == body)
            if model.geom_type[g] == mujoco.mjtGeom.mjGEOM_CYLINDER.value
            and abs(data.geom_xmat[g].reshape(3, 3)[:, 2] @ data.xaxis[j]) > 0.999
            and np.linalg.norm(np.cross(data.geom_xpos[g] - data.xanchor[j], data.xaxis[j])) < 0.001
        ]
        if radii:
            offset = rotation.T @ (data.xanchor[j] - data.xpos[base])
            pair.append((offset, max(radii), {"joint": model.joint(j).name, "body": model.body(body).name, "sign": 1 if axis > 0 else -1}))
    if len(pair) != 2:
        raise ValueError("Choose two powered wheels on unlimited hinge joints, with cylindrical tyres along the local Y axis.")
    (p, r, left), (q, s, right) = sorted(pair, key=lambda wheel: -wheel[0][1])
    track = float(p[1] - q[1])
    if track < 0.01 or r < 0.005 or not math.isclose(r, s, rel_tol=0.001) or np.linalg.norm((p - q)[[0, 2]]) > 0.001:
        raise ValueError("The two wheels must have equal radii and share one axle.")
    # Teaching limits for this simulated velocity controller. Leave headroom for turning.
    return {
        "left": left,
        "right": right,
        "track_m": round(track, 6),
        "radius_m": round(float(r), 6),
        "commands": {"forward": [-0.5, 0.5], "turning": 2.0, "sideways": 0.0},
    }


def speeds(drive: dict, forward: float, turn: float) -> dict[str, float]:
    """Wheel rates in rad/s. Positive turn moves the right wheel faster."""
    offset = drive["track_m"] * turn / 2
    return {drive[side]["joint"]: drive[side]["sign"] * speed / drive["radius_m"] for side, speed in (("left", forward - offset), ("right", forward + offset))}


def contacts(spec: mujoco.MjSpec, drive: dict, base: str, kind: int, affinity: int):
    """Round wheel contacts replace bounding boxes. Skid points model passive supports."""
    radius = drive["radius_m"]
    wheels = [drive["left"], drive["right"]]
    for w in wheels:
        joint = spec.joint(w["joint"])
        body = spec.body(w["body"])
        body.add_geom(
            name="isla_wheel_" + w["body"],
            type=mujoco.mjtGeom.mjGEOM_SPHERE,
            size=[radius, 0, 0],
            pos=joint.pos,
            friction=[1.1, 0.001, 0.0001],
            group=3,
            rgba=[0, 0, 0, 0],
            contype=kind,
            conaffinity=affinity,
            margin=0,
        )
    # The passive supports replace a caster's free swivel with low tangential friction.
    model = spec.compile()
    data = mujoco.MjData(model)
    mujoco.mj_forward(model, data)
    b = model.body(base).id
    center = np.mean([data.xanchor[model.joint(w["joint"]).id] for w in wheels], axis=0)
    local = data.xmat[b].reshape(3, 3).T @ (center - data.xpos[b])
    for i, direction in enumerate((-1, 1)):
        size = 0.25 * radius
        spot = local + np.array([direction * 0.4 * drive["track_m"], 0.0, size - radius])
        spec.body(base).add_geom(
            name=f"isla_skid_{i}",
            type=mujoco.mjtGeom.mjGEOM_SPHERE,
            size=[size, 0, 0],
            pos=spot.tolist(),
            friction=[0.002, 0.0001, 0.0001],
            priority=1,
            group=3,
            rgba=[0, 0, 0, 0],
            contype=kind,
            conaffinity=affinity,
            margin=0,
        )
