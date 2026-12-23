"""Process boundary for simulation and trusted user code. stdin is simulation control only."""

from __future__ import annotations

import json
import math
import os
import queue
import runpy
import sys
import threading
import time
import traceback
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import island  # noqa: E402


def simulate(entry):
    import mujoco as mj
    import numpy as np
    from robot import Program, ProgramError, Robot

    model = island.model()
    data = mj.MjData(model)
    driving = bool(island._options.get("drive"))
    module = {} if driving else runpy.run_path(entry, run_name="island_controller")
    control = module.get("control")
    program = module.get("program")
    setup = module.get("setup")
    if not driving and not callable(control) and not callable(program):
        raise ProgramError(f"{entry} has nothing to run yet. Start it with: def program(robot):")
    if callable(setup):
        setup(model, data)
    mj.mj_forward(model, data)
    free = bool(model.njnt and model.jnt_type[0] == mj.mjtJoint.mjJNT_FREE)
    joints = np.flatnonzero(model.jnt_type == mj.mjtJoint.mjJNT_HINGE)
    q_index = model.jnt_qposadr[joints]
    v_index = model.jnt_dofadr[joints]
    rig = json.loads((island.profile / "rig.json").read_text())
    base = rig["origin"]
    if [model.joint(int(j)).name for j in joints] != [j["name"] for j in rig["joints"]]:
        raise ValueError(
            "Hinges do not match the installed profile. Use a matching rig or a custom job."
        )
    if model.njnt != len(joints) + int(free):
        raise ValueError(
            "Additional moving bodies need a separate visual profile. Custom jobs may use any topology."
        )
    primitives = {
        mj.mjtGeom.mjGEOM_BOX: "box",
        mj.mjtGeom.mjGEOM_SPHERE: "sphere",
        mj.mjtGeom.mjGEOM_ELLIPSOID: "ellipsoid",
        mj.mjtGeom.mjGEOM_CYLINDER: "cylinder",
        mj.mjtGeom.mjGEOM_CAPSULE: "capsule",
    }
    scenery = []
    for i in range(model.ngeom):
        if island.scene != "project" or not model.geom(i).name.startswith("scene_"):
            continue
        kind = primitives.get(mj.mjtGeom(int(model.geom_type[i])))
        if not kind or model.geom_bodyid[i] != 0:
            raise ValueError(
                "Visual scene_ geoms must be world-fixed boxes, spheres, cylinders, ellipsoids or capsules."
            )
        scenery.append(
            {
                "kind": kind,
                "position": model.geom_pos[i].tolist(),
                "rotation": model.geom_quat[i].tolist(),
                "size": model.geom_size[i].tolist(),
                "rgba": model.geom_rgba[i].tolist(),
            }
        )
    if len(scenery) > 128:
        raise ValueError("Use at most 128 visual scene_ geoms or a custom job.")
    # A position slider is only valid for direct, unit-gear position servos.
    # Torque and velocity motors remain fully accessible to the project controller.
    actuators = {}
    for idx, (j, _) in enumerate(model.actuator_trnid):
        if (
            model.actuator_trntype[idx] == mj.mjtTrn.mjTRN_JOINT
            and model.actuator_biastype[idx] == mj.mjtBias.mjBIAS_AFFINE
            and model.actuator_gaintype[idx] == mj.mjtGain.mjGAIN_FIXED
            and model.actuator_gainprm[idx, 0] > 0
            and np.isclose(model.actuator_gainprm[idx, 0], -model.actuator_biasprm[idx, 1])
            and np.isclose(model.actuator_gear[idx, 0], 1)
            and np.count_nonzero(model.actuator_trnid[:, 0] == j) == 1
        ):
            actuators[model.joint(int(j)).name] = idx
    # control(model, data) commands the motors itself. program(robot) and Drive use the robot object.
    robot = None if callable(control) else Robot(model, data, island.profile, actuators)
    script = Program(program, robot, entry) if robot and not driving else None
    overrides = {}
    speed = float(island._options.get("speed", 1))
    playing = not island._options.get("paused", False)
    inbox = queue.Queue()

    def read_input():
        for line in sys.stdin:
            inbox.put(json.loads(line))
        inbox.put({"op": "close"})

    def emit():
        island._emit(
            "frame",
            time=data.time,
            contacts=data.ncon,
            paused=not playing,
            scenery=scenery,
            timestep=model.opt.timestep,
            position_joints=[n for n in actuators if not robot or n not in robot.motion.joints],
            position=data.qpos[:3].tolist() if free else base,
            orientation=data.qpos[3:7].tolist() if free else [1, 0, 0, 0],
            angles=data.qpos[q_index].tolist(),
            velocity=data.qvel[v_index].tolist(),
            effort=data.qfrc_actuator[v_index].tolist(),
            ctrl=data.ctrl.tolist(),
            overrides={name: value for name, value in overrides.items()},
            robot=robot.state() if robot else None,
        )

    def step():
        previous = data.time
        if script:
            script.tick()
        elif not robot:
            control(model, data)
        for _ in range(substeps if robot else 1):
            if robot:
                robot.before_step()
            for key, angle in overrides.items():
                data.ctrl[actuators[key]] = angle
            if not np.isfinite(data.ctrl).all():
                raise ValueError("The controller returned a non-finite target.")
            mj.mj_step(model, data, nstep=1 if robot else substeps)
            if robot:
                robot.after_step()
        if not np.isfinite(data.qpos).all() or data.time <= previous:
            raise ValueError("Unstable simulation. Reset and check the controller.")

    if not 0 < model.opt.timestep <= 0.5:
        raise ValueError("Set a positive physics timestep of up to 0.5 s")
    substeps = max(1, round(0.01 / model.opt.timestep))
    dt = substeps * model.opt.timestep
    steps = int(island._options.get("control_steps", 0))
    if steps:
        stride = max(1, int(island._options.get("sample_every", 1)))
        emit()
        for i in range(1, steps + 1):
            step()
            if i == steps or i % stride == 0:
                emit()
        return
    threading.Thread(target=read_input, daemon=True).start()
    last = time.monotonic()
    next_frame = last
    credit = 0.0
    emit()
    while True:
        try:
            msg = inbox.get(timeout=0.002 if playing else 0.25)
            op = msg["op"]
            if op == "close":
                return
            if op == "pause":
                playing = False
            elif op == "play":
                playing = True
                last = time.monotonic()
            elif op == "step":
                playing = False
                step()
            elif op == "speed":
                speed = max(0.1, min(4, float(msg["value"])))
            elif op == "release":
                overrides.clear()
            elif op == "drive" and robot:
                robot.drive_live(msg["speed"], msg["turn"])
            elif op == "target":
                name = msg["name"]
                if name not in actuators or (robot and name in robot.motion.joints):
                    raise ValueError("Choose a powered simulation joint.")
                if msg.get("value") is None:
                    overrides.pop(name, None)
                else:
                    j = model.joint(name)
                    lo, hi = j.range if j.limited[0] else (-math.pi, math.pi)
                    motor = actuators[name]
                    if model.actuator_ctrllimited[motor]:
                        lower, upper = model.actuator_ctrlrange[motor]
                        lo, hi = max(lo, lower), min(hi, upper)
                    overrides[name] = max(float(lo), min(float(hi), float(msg["value"])))
            emit()
        except queue.Empty:
            pass
        if playing:
            current = time.monotonic()
            credit = min(max(0.08, dt), credit + (current - last) * speed)
            last = current
            while credit + 1e-8 >= dt:
                step()
                credit -= dt
            if current >= next_frame:
                emit()
                next_frame = current + 1 / 40


def explain(error):
    """The last printed line says what went wrong and where, in words a learner can use."""
    entry = sys.argv[0]
    if type(error).__name__ == "ProgramError":
        text = str(error)
    else:
        traceback.print_exception(error)
        text = f"{type(error).__name__}: {error}"
    lines = [f.lineno for f in traceback.extract_tb(error.__traceback__) if f.filename == entry]
    if isinstance(error, SyntaxError) and error.lineno:
        text, lines = f"Python cannot read this: {error.msg}", [error.lineno]
    print(f"{entry}, line {lines[-1]}: {text}" if lines else text, file=sys.stderr, flush=True)


def main():
    mode = sys.argv[1]
    if mode == "probe":
        import mujoco

        print(json.dumps({"python": sys.version.split()[0], "mujoco": mujoco.__version__}))
        return
    if mode == "check":
        for name in Path.cwd().rglob("*.py"):
            compile(name.read_bytes(), str(name.relative_to(Path.cwd())), "exec")
        return
    entry = sys.argv[2]
    sys.path.extend([str(Path(entry).resolve().parent), os.getcwd()])
    sys.argv = [entry, *island._options.get("args", [])]
    if mode == "sim":
        simulate(entry)
    elif mode == "job":
        runpy.run_path(entry, run_name="__main__")
    else:
        raise ValueError("Unknown worker mode")


if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        explain(error)
        sys.exit(1)
