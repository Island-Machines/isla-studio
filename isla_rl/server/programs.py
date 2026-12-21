"""Model identity and simulated program setup for the Studio editor and library."""

from __future__ import annotations

import json
import math
from functools import lru_cache
from pathlib import Path

from ..learn.policy import Policy
from ..learn.trainer import POLICY, list_runs
from ..robot.profile import RobotProfile, list_robots
from ..runtime import manager
from ..sim import rehearsal
from ..sim.program import plan


def profile_for(robot: str) -> RobotProfile:
    # No user-supplied path enters RobotProfile.load or the model compiler.
    for profile in list_robots():
        if profile.id == robot:
            return profile
    raise ValueError("Choose an installed robot from Home.")


def sources(robot="luma_1"):
    found = {}
    for run in list_runs():
        try:
            if run.path(POLICY).is_file() and run.setup.robot == robot:
                found[run.name] = run.path(POLICY)
        except (OSError, ValueError, KeyError, TypeError):
            continue
    return found


@lru_cache(maxsize=2048)
def _content(path: Path, modified, changed, size):
    return manager.digest(path.read_bytes())


def model_hash(profile: RobotProfile):
    """Pin model and mesh contents, independent of the install folder and chosen design."""
    folder = profile.source_path.parent
    files = {}
    for path in sorted(folder.rglob("*")):
        if path.is_file() and (path == profile.source_path or path.suffix.lower() in (".stl", ".obj", ".msh", ".xml", ".urdf", ".mjcf")):
            stat = path.stat()
            files[path.relative_to(folder).as_posix()] = _content(path, stat.st_mtime_ns, stat.st_ctime_ns, stat.st_size)
    config = {k: v for k, v in profile.data.items() if k not in ("chosen_design", "imported_from", "about", "name", "aliases")}
    # Bus routing and physical encoder references play no part in a private rehearsal.
    config["motors"] = [{k: m[k] for k in ("joint", "type")} for m in config["motors"]]
    return manager.digest(manager.encode([config, files]))


def describe(profile: RobotProfile, signature: str):
    return rehearsal.controls(profile.folder, manager.encode(profile.data), signature)


def match_policy(profile: RobotProfile, actor: Policy, *, direct=False) -> None:
    """Reject incompatible controllers before changing a simulator or link."""
    if actor.robot != profile.id or not profile.feet:
        raise ValueError("Choose a locomotion policy for the selected robot.")
    motors = {m.joint for m in profile.motors}
    targets = (*actor.joints, *actor.hold)
    if len(set(targets)) != len(targets) or not motors.issuperset(targets):
        raise ValueError("Motion contains unsupported or repeated joints")
    if not math.isfinite(actor.rate) or actor.rate <= 0 or (actor.gait and not all(math.isfinite(t) and t > 0 for t in actor.gait.period)):
        raise ValueError("Invalid actor timing")
    if direct:
        if profile.simulation_only or motors != set(targets):
            raise ValueError("The physical link requires a matching target or hold for every motor.")
        if actor.design != profile.default_design():
            raise ValueError("The policy and the configured robot have different designs.")


def workspace(profile: RobotProfile):
    runs = {}
    for name, path in sources(profile.id).items():
        try:
            policy = Policy.from_document(json.loads(path.read_bytes()))
            match_policy(profile, policy)
            runs[name] = {**rehearsal.skills(policy), "skill": policy.skill}
        except (OSError, ValueError, KeyError, TypeError):
            continue
    return {**describe(profile, model_hash(profile)), "runs": runs}


def draft(robot, source, code, resolve):
    profile = profile_for(robot)
    previous = None
    if source == "joints":
        raw = b""
        policy = None
    else:
        if source.startswith("snapshot/"):
            previous = resolve(source[9:])
            if previous["engine"] != "studio" or previous["robot"] != robot:
                raise ValueError("Select a saved policy for the same robot.")
            raw = previous["policy"].encode()
        else:
            runs = sources(robot)
            if not source.startswith("run/") or source[4:] not in runs:
                raise ValueError("Select a training run for this robot or choose Joint positions.")
            raw = runs[source[4:]].read_bytes()
        policy = Policy.from_document(json.loads(raw))
        match_policy(profile, policy)
    signature = model_hash(profile)
    if previous and previous.get("model_sha256", signature) != signature:
        raise ValueError("The saved policy's model has changed.")
    design = profile.complete_design(policy.design if policy else None)
    instructions = plan(code, {**describe(profile, signature), **rehearsal.skills(policy)})
    doc = dict(
        schema="island-motion/2",
        recipe={"revision": 2},
        robot=robot,
        model_sha256=signature,
        design=design,
        engine="studio" if policy else "joints",
        source=source,
        code=code,
        duration_ms=instructions.duration_ms,
        policy=raw.decode(),
        policy_sha256=manager.digest(raw) if raw else None,
    )
    return doc, instructions, profile, policy


def verify(doc):
    """Rebuild the complete plan. An imported package supplies no executable instructions."""
    profile = profile_for(doc["robot"])
    signature = model_hash(profile)
    if doc["model_sha256"] != signature:
        raise ValueError("This robot model has changed since the program was saved. Restore the matching model first.")
    policy = Policy.from_document(json.loads(doc["policy"])) if doc["engine"] == "studio" else None
    if policy:
        match_policy(profile, policy)
    design = doc["design"]
    if any(type(v) not in (int, float) for v in design.values()) or profile.complete_design(design) != design:
        raise ValueError("Use this model's design values and ranges.")
    if policy and any(design.get(k) != v for k, v in policy.design.items()):
        raise ValueError("The design does not match the training run.")
    steps = plan(doc["code"], {**describe(profile, signature), **rehearsal.skills(policy)})
    if steps.duration_ms != doc["duration_ms"]:
        raise ValueError("The program duration does not match its source.")
    return steps, profile, policy
