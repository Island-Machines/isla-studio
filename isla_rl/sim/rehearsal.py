"""Run saved and draft programs in one isolated MuJoCo session."""

from __future__ import annotations

import math
from functools import lru_cache

import mujoco
import numpy as np

from ..learn.policy import Policy, PolicyRunner
from ..robot.build import build
from ..robot.profile import RobotProfile
from ..robot.wheels import speeds
from .program import Plan
from .session import TIMESTEP, LiveSession


def skills(policy: Policy | None):
    return {
        "policy": policy is not None,
        "commands": policy.commands.to_dict() if policy and policy.commands else None,
        "jump_seconds": policy.jump_seconds if policy and PolicyRunner(policy).can_jump else None,
    }


@lru_cache(maxsize=16)
def controls(folder, profile_json, model_hash):
    """Cache only small numerical descriptions, never the simulation or its targets."""
    import json

    profile = RobotProfile(folder, json.loads(profile_json))
    built = build(profile)
    model = built.model
    joints = {}
    for m in built.info.motors:
        j = model.joint(m.joint).id
        if profile.is_wheel(m.joint):
            joints[m.joint] = {"unit": "rad/s", "low": m.low, "high": m.high, "home": 0.0, "wheel": True}
            continue
        slide = model.jnt_type[j] == mujoco.mjtJoint.mjJNT_SLIDE.value
        scale = 1000 if slide else 180 / math.pi
        # Present limits rounded inward. Do not allow a wider profile to override the actual joint.
        lo, hi = m.low, m.high
        if model.jnt_limited[j]:
            low, high = model.jnt_range[j]
            lo, hi = max(lo, low), min(hi, high)
        lo, hi = math.ceil(lo * scale * 10000) / 10000, math.floor(hi * scale * 10000) / 10000
        if lo > hi:
            raise ValueError(f"The joint and controller ranges for {m.joint} do not overlap.")
        rest = built.info.stand_ctrl[model.actuator(m.actuator).id] * scale
        joints[m.joint] = {"low": lo, "high": hi, "home": min(max(round(rest, 4), lo), hi), "unit": "mm" if slide else "deg"}
    return {
        "robot": profile.id,
        "name": profile.name,
        "model_sha256": model_hash,
        "fixed_base": profile.fixed_base,
        "drive": profile.drive,
        "joints": joints,
        "feet": [f.side for f in built.info.feet],
    }


def rehearse(profile: RobotProfile, design: dict, policy: Policy | None, program: Plan):
    """Commands share one continuous state. A new rehearsal always starts from the model pose."""
    return begin(profile, design, policy)(program.instructions)


def begin(profile: RobotProfile, design: dict, policy: Policy | None):
    """Return an offline stepper. Nothing runs between calls and there are no listeners."""
    sim = LiveSession(profile, design)
    if policy:
        sim.set_policy(policy)
        sim.set_mode("policy")
    else:
        sim.set_mode("pose")
    model, data = sim.model, sim.data
    start = data.xpos[sim.base].copy()
    indices = {name: i for i, name in enumerate(sim.actuator_joints)}
    scales = {name: 1000 if model.joint(name).type[0] == mujoco.mjtJoint.mjJNT_SLIDE.value else 180 / math.pi for name in indices}
    frames, trace, issues = [], [], []
    ticks = 0

    def travel():
        return round(float(np.linalg.norm(data.xpos[sim.base, :2] - start[:2])) * 1000, 1)

    def yaw():
        axis = data.xmat[sim.base].reshape(3, 3) @ np.array(sim.info.forward)
        return math.atan2(axis[1], axis[0])

    initial_yaw = yaw()
    front, left = math.cos(initial_yaw), math.sin(initial_yaw)

    def sample(sensor, key):
        if sensor == "heading":
            return math.degrees(math.remainder(yaw() - initial_yaw, 2 * math.pi))
        if sensor == "velocity":
            return float(data.qvel[sim.actuator_dofs[indices[key]]])
        if sensor == "position":
            return float(data.qpos[sim.actuator_qpos[indices[key]]]) * scales[key]
        if sensor == "foot_load":
            return float(data.sensordata[sim.touch[key]])
        if sensor == "tilt":
            return math.degrees(math.acos(float(np.clip(data.xmat[sim.base, 8], -1, 1))))
        if sensor == "distance":
            return travel() / 1000
        if sensor == "elapsed":
            return ticks * TIMESTEP
        raise ValueError("Unknown sensor")

    def frame(label):
        point = [round(ticks * TIMESTEP, 3), label, None, None if profile.fixed_base else travel(), data.qpos.round(7).tolist()]
        if not profile.fixed_base:
            # Displacement in the starting frame. An imported robot may face any world direction.
            x, y = (data.xpos[sim.base, :2] - start[:2]) * 1000
            point.append([round(float(x * front + y * left), 1), round(float(y * front - x * left), 1), round(sample("heading", None), 2)])
        frames.append(point)

    def execute(rows):
        nonlocal ticks
        for row in rows:
            if issues:
                break
            op = row["action"]
            event = {"at_s": round(ticks * TIMESTEP, 3), "action": op, "line": row["line"]}
            trace.append(event)
            if op in ("log", "if"):
                sensor, key = row["reading"]
                value = sample(sensor, key)
                angular = key in scales and scales[key] != 1000
                units = {
                    "velocity": "rad/s" if angular else "m/s",
                    "position": "°" if angular else "mm",
                    "distance": "m",
                    "foot_load": "N",
                    "tilt": "°",
                    "heading": "°",
                    "elapsed": "s",
                }
                event.update(sensor=sensor, joint=key, value=round(value, 5), unit=units[sensor])
                if op == "if":
                    event["taken"] = bool(row["test"](value, row["limit"]))
                    execute(row["yes"] if event["taken"] else row["no"])
                continue

            n = round(row["seconds"] / TIMESTEP)
            previous = sim.targets.copy()
            target = previous.copy()
            if policy:
                # Waiting is a request for zero velocity, with the policy still active.
                sim.set_command(*(row.get(k, 0.0) for k in ("forward", "left", "turn")))
                if op == "jump":
                    sim.jump()
            elif op == "home":
                target[:] = sim.stand_ctrl
            elif op in ("pose", "move"):
                goals = row["targets"] if op == "pose" else {row["joint"]: row["target"]}
                event["targets"] = goals
                event["units"] = {key: ("mm" if scales[key] == 1000 else "°") for key in goals}
                for key, v in goals.items():
                    target[indices[key]] = v / scales[key]

            rates = {}
            if profile.drive:
                rates = speeds(profile.drive, row.get("forward", 0.0), row.get("turn", 0.0))
                if op == "drive":
                    event["targets"] = {key: round(v, 3) for key, v in rates.items()}
                    event["units"] = {key: "rad/s" for key in rates}
            for step in range(1, n + 1):
                if not policy:
                    # A cubic between consecutive targets, with zero endpoint velocity.
                    fraction = step / n
                    sim.targets[:] = previous + (target - previous) * (fraction * fraction * (3 - 2 * fraction))
                for wheel, rate in rates.items():
                    sim.targets[indices[wheel]] = rate
                sim.step_offline()
                ticks += 1
                if sim.message or any(w.number for w in data.warning) or not np.isfinite(data.qpos).all():
                    issues.append(sim.message or "Physics warning")
                elif not profile.fixed_base and data.xpos[sim.base, 2] < 0.55 * start[2]:
                    issues.append("Base height fell below 55% of the starting height")
                if step == n or ticks % 20 == 0 or issues:
                    frame("fault" if issues else op)
                if issues:
                    break
            event["end_s"] = round(ticks * TIMESTEP, 3)
            if "targets" in event:
                event["measured"] = {j: round(sample("velocity" if j in rates else "position", j), 3) for j in event["targets"]}

    frame("start")

    def advance(rows):
        execute(rows)
        checks = "Physics warnings" if profile.fixed_base else "Base height and physics warnings"
        result = dict(
            frames=frames.copy(),
            trace=trace.copy(),
            fixed_base=profile.fixed_base,
            supported=sim.gantry,
            design=sim.design,
            passed=not issues,
            issues=issues.copy(),
            elapsed_s=round(ticks * TIMESTEP, 3),
            scope=f"{checks} only. Joint targets may differ from measured positions.",
        )
        if not profile.fixed_base:
            result["distance_mm"] = travel()
            result["heading_deg"] = round(sample("heading", None), 2)
        frames.clear()
        trace.clear()
        return result

    return advance
