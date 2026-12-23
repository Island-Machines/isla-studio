"""The robot object that lessons, blocks and Drive talk to.

    def program(robot):
        robot.move("left elbow", 60)
        robot.walk(0.2, seconds=4)

Every action waits until it is done, so a program reads from top to bottom. Angles are in degrees, distances in
metres, speeds in metres per second. A positive turn goes left. Nothing here can reach a real robot."""

from __future__ import annotations

import importlib.util
import json
import math
import sys
import threading

import mujoco as mj
import numpy as np

ARMS = {
    "down": (0, 0),
    "forward": (90, 0),
    "out": (0, 90),
    "up": (170, 0),
}  # shoulder pitch and roll, degrees


class ProgramError(Exception):
    """A mistake that can be explained in one sentence."""


class _Closed(BaseException):
    pass


def _number(value, name, low, high):
    if (
        isinstance(value, bool)
        or not isinstance(value, (int, float, np.number))
        or not math.isfinite(value)
    ):
        raise ProgramError(f"{name} must be a number, not {value!r}.")
    if not low <= value <= high:
        raise ProgramError(f"{name} must be between {low:g} and {high:g}. You wrote {value:g}.")
    return float(value)


class Motion:
    """A robot without legs: nothing to drive, nothing to balance."""

    joints: frozenset = frozenset()  # moved by the motion itself, so programs keep off
    busy = False
    fallen = ""
    LEAN = 0  # degrees the body leans when it stands as intended
    forward = np.array([1.0, 0, 0])

    def drive(self, speed, turn):
        raise ProgramError("This robot stands still. Move its joints instead.")

    def halt(self):
        pass

    def tick(self):
        pass


class Legs(Motion):
    """Luma-1 stands and walks with the same balance program and network as the real robot."""

    JOINTS = (
        "hip_pitch_left",
        "hip_roll_left",
        "hip_yaw_left",
        "knee_pitch_left",
        "hip_pitch_right",
        "hip_roll_right",
        "hip_yaw_right",
        "knee_pitch_right",
        "waist_yaw",
    )
    LEAN = 20  # degrees the body leans forward in the walking stance
    AXES = np.array([[0, -1, 0], [1, 0, 0], [0, 0, 1.0]])  # balance sensor in the torso
    forward = np.array([0, -1.0, 0])

    def __init__(self, robot):
        self.model, self.data = m, d = robot.model, robot.data
        folder = robot.profile / "motion"
        spec = importlib.util.spec_from_file_location("luma_balance", folder / "controller.py")
        self.engine = engine = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(engine)
        self.joints = frozenset(self.JOINTS)
        ids = [m.joint(n).id for n in self.JOINTS]
        self.q, self.v = m.jnt_qposadr[ids], m.jnt_dofadr[ids]
        self.motors = [robot.motors[n] for n in self.JOINTS]
        self.torso = m.body("waist-bottom-plate_1").id
        c = self.c = engine.Controller(
            engine.Policy(folder / "walk_policy.npz"),
            engine.Policy(folder / "stand_policy.npz"),
            json.loads((folder / "stand_shape.json").read_text()),
            np.zeros(9),
            np.zeros(9),
        )
        pose = c.nom.copy()
        d.qpos[self.q] = np.radians(pose)
        half = math.radians(self.LEAN / 2)
        d.qpos[3:7] = math.cos(half), math.sin(half), 0, 0
        mj.mj_forward(m, d)
        soles = [m.geom(f"sole_{side}") for side in ("left", "right")]
        for side, sole in zip(("left", "right"), soles):
            up = d.geom_xmat[sole.id].reshape(3, 3)
            joint = m.joint(f"ankle_pitch_{side}").id
            tilt = math.atan2(up[2, 1], up[2, 2])
            d.qpos[m.jnt_qposadr[joint]] -= tilt * d.xaxis[joint][0]
        mj.mj_forward(m, d)
        low = min(
            d.geom_xpos[s.id][2] - np.abs(d.geom_xmat[s.id].reshape(3, 3)[2]) @ s.size for s in soles
        )
        d.qpos[2] -= low
        d.ctrl[self.motors] = d.qpos[self.q]
        c.q0 = c.q = c.out = c.raw = c.mid = c.ref = pose
        c.phase, c.b, c.sw, c.soft = "stand", 1.0, 1.0, 0.8
        self.tick()  # the first reading, so that the very first order can already be to walk

    @property
    def busy(self):
        return self.c.phase == "walk"

    @property
    def fallen(self):
        return self.c.why

    def drive(self, speed, turn):
        turn = math.radians(turn)
        if self.c.phase == "stand":
            self.c.walk(speed, math.inf, turn)
        elif self.c.phase == "walk":
            if self.c.until < math.inf and not self.c.want:
                return  # both feet are being planted: a new walk starts from the stand
            self.c.until, self.c.goal[:] = math.inf, (speed, 0, turn)

    def halt(self):
        self.c.halt()

    def tick(self):
        c, d, scale = self.c, self.data, self.engine.DPT
        r = self.AXES.T @ d.xmat[self.torso].reshape(3, 3) @ self.AXES
        euler = [
            math.degrees(math.atan2(r[2, 1], r[2, 2])),
            math.degrees(-math.asin(min(1.0, max(-1.0, r[2, 0])))),
            math.degrees(math.atan2(r[1, 0], r[0, 0])),
        ]
        spin = np.zeros(6)
        mj.mj_objectVelocity(self.model, d, mj.mjtObj.mjOBJ_XBODY, self.torso, spin, 1)
        turns = c.tick(
            -np.degrees(d.qpos[self.q]) / scale,
            -np.degrees(d.qvel[self.v]) / scale,
            euler,
            (spin[1], -spin[0], spin[2]),
        )
        d.ctrl[self.motors] = np.radians(-turns * scale)


class Robot:
    def __init__(self, model, data, profile, motors, say=print):
        self.model, self.data, self.profile, self.motors = model, data, profile, motors
        self._say = say
        info = json.loads((profile / "profile.json").read_text())
        self.name = info["name"]
        limits = info.get("limits", {})
        self.max_speed, self.max_turn = limits.get("speed", 0), limits.get("turn", 0)
        self._free = bool(model.njnt and model.jnt_type[0] == mj.mjtJoint.mjJNT_FREE)
        kind = {"legs": Legs}.get(info.get("motion"), Motion)
        self._drives = kind is not Motion
        self.motion = kind(self) if self._free else Motion()
        self._moves = {}
        self._program = None
        self._travelled = self._turned = 0.0
        self._yaw = None
        self._last = data.qpos[:3].copy() if self._free else None
        mj.mj_forward(model, data)

    # ---- what programs use ---------------------------------------------------------------------------------------
    @property
    def time(self):
        """Seconds since the simulation started."""
        return round(float(self.data.time), 3)

    @property
    def distance(self):
        """Metres travelled forward since the start."""
        return round(self._travelled, 3)

    @property
    def heading(self):
        """Degrees turned since the start. Left is positive."""
        return round(self._turned, 1)

    @property
    def tilt(self):
        """How far the body leans from its upright position, in degrees."""
        if not self._free:
            return 0.0
        up = self.data.xmat[self.model.jnt_bodyid[0]].reshape(3, 3)[2, 2]
        return round(abs(math.degrees(math.acos(min(1.0, max(-1.0, up)))) - self.motion.LEAN), 1)

    def angle(self, joint):
        """The joint's angle now, in degrees."""
        name = self._joint(joint)
        return round(math.degrees(self.data.qpos[self.model.joint(name).qposadr[0]]), 1)

    def say(self, *words):
        """Write a line in Output."""
        self._say(*words)

    def wait(self, seconds=1.0):
        """Do nothing for a while. The robot keeps its balance."""
        self._until(self.data.time + _number(seconds, "seconds", 0, 3600))

    def move(self, joint, degrees, seconds=1.0, wait=True):
        """Turn one joint to an angle."""
        self.pose({joint: degrees}, seconds, wait)

    def pose(self, joints, seconds=1.0, wait=True):
        """Turn several joints together, for example {"left elbow": 60, "right elbow": -60}."""
        if not isinstance(joints, dict):
            raise ProgramError('pose needs joints and angles, such as {"left elbow": 60}.')
        seconds = _number(seconds, "seconds", 0.1, 60)
        moves = {}
        for joint, degrees in joints.items():
            name = self._joint(joint)
            if name not in self.motors or name in self.motion.joints:
                raise ProgramError(
                    f"{joint} is busy keeping {self.name} up. Choose the test stand to move it."
                    if name in self.motion.joints
                    else f"{joint} has no motor. It is a spring."
                )
            j = self.model.joint(name)
            low, high = np.degrees(j.range) if self.model.jnt_limited[j.id] else (-180, 180)
            goal = math.radians(_number(degrees, joint, math.ceil(low), math.floor(high)))
            moves[name] = (self.data.time, seconds, float(self.data.ctrl[self.motors[name]]), goal)
        self._moves |= moves
        if wait:
            self._until(self.data.time + seconds)

    def arms(self, position, seconds=1.0):
        """Both arms together: "down", "forward", "out" or "up"."""
        if position not in ARMS:
            raise ProgramError(f"arms can go {', '.join(ARMS)}. You wrote {position!r}.")
        pitch, roll = ARMS[position]
        self.pose(
            {
                "left shoulder pitch": pitch,
                "right shoulder pitch": -pitch,
                "left shoulder roll": -roll,
                "right shoulder roll": roll,
                "left elbow": 0,
                "right elbow": 0,
            },
            seconds,
        )

    def walk(self, speed=0.2, seconds=4.0, turn=0.0):
        """Walk for some seconds, then stop."""
        seconds = _number(seconds, "seconds", 0, 600)
        self.start(speed, turn)
        self.wait(seconds)
        self.stop()

    def go(self, metres, speed=0.2):
        """Walk forward by a distance, then stop."""
        metres = _number(metres, "metres", 0.1, 100)
        goal = self._travelled + metres
        self.start(speed)
        limit = self.data.time + 4 * metres / speed + 10
        # The robot still rolls out for a moment after the order to stop.
        while self._travelled < goal - 0.9 * speed and self.data.time < limit:
            self._pause()
        self.stop()

    def turn(self, degrees):
        """Turn on the spot. Left is positive, right is negative."""
        degrees = _number(degrees, "degrees", -720, 720)
        goal = self._turned + degrees
        rate = math.copysign(0.8 * self.max_turn, degrees)
        self.start(0, rate)
        limit = self.data.time + 4 * abs(degrees / rate) + 10
        while (goal - self._turned) * rate > 0.05 * rate * rate and self.data.time < limit:
            self._pause()
        self.stop()

    def start(self, speed=0.2, turn=0.0):
        """Start walking and go straight on to the next line. Use stop() to end it."""
        if not self._drives:
            raise ProgramError(f"{self.name} stands still. Move its joints instead.")
        if not self._free:
            raise ProgramError(
                f"{self.name} hangs on the test stand. Choose Flat ground to go somewhere."
            )
        speed = _number(speed, "speed", 0, self.max_speed)
        turn = _number(turn, "turn", -self.max_turn, self.max_turn)
        while self.motion.busy and getattr(self.motion, "c", None) and not self.motion.c.want:
            self._pause()
        self.motion.drive(speed, turn)

    def stop(self):
        """Stop gently and wait until the robot stands still."""
        self.motion.halt()
        while self.motion.busy:
            self._pause()

    # ---- how the simulator runs it -------------------------------------------------------------------------------
    def _joint(self, name):
        words = set(str(name).lower().replace("_", " ").replace("-", " ").split())
        names = [self.model.joint(i).name for i in range(self.model.njnt)][int(self._free) :]
        found = [n for n in names if words and words <= set(n.split("_"))]
        if len(found) == 1:
            return found[0]
        choices = ", ".join(n.replace("_", " ") for n in found or names)
        raise ProgramError(
            f"{'Which' if found else 'There is no'} joint {name!r}? Choose one of: {choices}."
        )

    def _until(self, end):
        while self.data.time < end - 1e-9:
            self._pause()

    def _pause(self):
        if self.motion.fallen:
            raise ProgramError(f"{self.name} lost its balance ({self.motion.fallen}).")
        if self._program:
            self._program.pause()

    def drive_live(self, speed, turn):
        """Drive screen: takes effect at once and never raises for a control that is out of range."""
        speed = min(self.max_speed, max(0.0, float(speed)))
        turn = min(self.max_turn, max(-self.max_turn, float(turn)))
        if speed or turn:
            self.motion.drive(speed, turn)
        else:
            self.motion.halt()

    def before_step(self):
        """Once per physics step."""
        t = self.data.time
        for name, (began, seconds, a, b) in self._moves.items():
            u = min(1.0, (t - began) / seconds)
            self.data.ctrl[self.motors[name]] = a + (b - a) * u * u * (3 - 2 * u)
        self.motion.tick()

    def after_step(self):
        if not self._free:
            return
        ahead = self.data.xmat[self.model.jnt_bodyid[0]].reshape(3, 3) @ self.motion.forward
        yaw = math.degrees(math.atan2(ahead[1], ahead[0]))
        if self._yaw is not None:
            self._turned += (yaw - self._yaw + 180) % 360 - 180
        self._yaw = yaw
        flat = ahead[:2] / max(1e-6, np.linalg.norm(ahead[:2]))
        self._travelled += float((self.data.qpos[:2] - self._last[:2]) @ flat)
        self._last = self.data.qpos[:3].copy()

    def state(self):
        p = self._program
        return dict(
            distance=self.distance,
            heading=self.heading,
            moving=self.motion.busy,
            fallen=self.motion.fallen,
            line=p.line if p else 0,
            done=bool(p and p.done),
        )


class Program(threading.Thread):
    """Runs program(robot) in step with the physics: exactly one of the two is ever running."""

    def __init__(self, function, robot, entry):
        super().__init__(daemon=True)
        self.function, self.robot, self.entry = function, robot, entry
        self.go, self.back = threading.Semaphore(0), threading.Semaphore(0)
        self.error, self.done, self.closing, self.line = None, False, False, 0
        robot._program = self
        self.start()

    def run(self):
        self.go.acquire()
        try:
            if not self.closing:
                self.function(self.robot)
        except _Closed:
            pass
        except BaseException as e:  # noqa: BLE001 - shown to the learner by tick()
            self.error = e
        self.done = True
        self.back.release()

    def pause(self):
        frame = sys._getframe(1)
        while frame and frame.f_code.co_filename != self.entry:
            frame = frame.f_back
        if frame:
            self.line = frame.f_lineno
        self.back.release()
        self.go.acquire()
        if self.closing:
            raise _Closed

    def tick(self):
        if self.done:
            return
        self.go.release()
        if not self.back.acquire(timeout=3):
            raise ProgramError(
                "Your program keeps looping without waiting. Add robot.wait(0.1) inside the loop."
            )
        if self.error:
            raise self.error
