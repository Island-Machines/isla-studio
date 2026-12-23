"""Island simulation and job API. No connection to physical devices."""

from __future__ import annotations

import json
import math
import os
import runpy
import sys
from operator import index
from pathlib import Path

_options = json.loads(os.environ.get("ISLAND_TASK", "{}"))
params = _options.get("params", {})
scene = _options.get("scene", "stand")
profile = Path(_options.get("profile", "profiles/luma-1")).resolve()
artifacts = Path(_options.get("artifacts", "artifacts")).resolve()
output = sys.stdout


def _emit(kind, **data):
    print(
        "@island:" + json.dumps(dict(kind=kind, **data), allow_nan=False, separators=(",", ":")),
        file=output,
        flush=True,
    )


def model():
    """Return a new native MuJoCo model, with the selected scene variant applied."""
    import mujoco as mj

    spec = mj.MjSpec.from_file(str(profile / "model.xml"))
    custom = (
        runpy.run_path("environment.py", run_name="island_environment") if scene == "project" else None
    )
    base = custom.get("BASE_SCENE", "free") if custom else scene
    if base not in {"stand", "free", "ice"}:
        raise ValueError("BASE_SCENE must be stand, free or ice")
    if base == "stand" and spec.joints and spec.joints[0].type == mj.mjtJoint.mjJNT_FREE:
        spec.delete(spec.joints[0])
        # A welded body becomes part of the world. Restore the adjacent-link
        # collision exclusions that MuJoCo automatically applies to a free base.
        if json.loads((profile / "profile.json").read_text())["id"] == "luma-1":
            for side in ("left", "right"):
                spec.add_exclude(bodyname1=f"hip_yaw_{side}_1", bodyname2=f"{side}-hip-yaw-connector_1")
            spec.add_exclude(bodyname1="waist_yaw_1", bodyname2="waist-bottom-plate_1")
    if custom:
        if not callable(custom.get("configure")):
            raise ValueError("environment.py must define configure(spec)")
        custom["configure"](spec)
    result = spec.compile()
    if base == "ice":
        floor = result.geom("floor")
        floor.friction[0] = 0.05
        floor.priority[0] = 2
    return result


def _counter(value):
    if isinstance(value, bool):
        raise ValueError("Step counts must be nonnegative integers")
    try:
        n = index(value)
    except TypeError:
        raise ValueError("Step counts must be nonnegative integers") from None
    if not 0 <= n <= 2**53 - 1:
        raise ValueError("Step counts must be nonnegative safe integers")
    return n


def report(step: int, total: int = 0, **metrics: float):
    """Publish a measured sample. A zero total means open-ended training."""
    if not 1 <= len(metrics) <= 64 or any(not k.strip() or len(k) > 120 for k in metrics):
        raise ValueError("Use 1 to 64 named metrics, up to 120 characters per name")
    values = {k: float(v) for k, v in metrics.items()}
    if not values or not all(math.isfinite(v) for v in values.values()):
        raise ValueError("Metrics must be finite numbers")
    _emit("metric", step=_counter(step), total=_counter(total), values=values)


def checkpoint(policy: dict, step: int):
    """Write an atomic, portable JSON policy snapshot into this run's artifacts."""
    if not isinstance(policy, dict):
        raise ValueError("A portable policy must be a JSON object")
    step = _counter(step)
    artifacts.mkdir(parents=True, exist_ok=True)
    name = f"policy-{int(step):06d}.json"
    path = artifacts / name
    temporary = path.with_suffix(".tmp")
    temporary.write_text(json.dumps(policy, indent=2, allow_nan=False) + "\n", encoding="utf8")
    temporary.replace(path)
    _emit("checkpoint", name=name, step=int(step))
    return path
