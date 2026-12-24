"""The real Luma-1. Sends the same named movements a person would type at the robot, and nothing else.

Tried with the movement program of the robot, but without motors: not on the real robot yet. The robot must already
stand, and its owner must have allowed movement at the robot once, with:  touch ~/.island-studio/allow-movement"""

import glob
import json
import math
import os
import subprocess
import sys
import threading
import time

from .robots import RobotError

STATE = os.environ.get("ISLAND_LUMA_STATE", "/dev/shm/luma_walk.json")
ALLOW = os.path.expanduser("~/.island-studio/allow-movement")
HEARS = ("adjust", "stepping", "ready")  # states in which a new walk takes the place of one that has not begun
SPOT = (0, 0.1, 0)  # a small step on the spot
UNSTEADY = "Luma-1 does not stand well enough to walk. Look at its feet and try again."
ordered = None  # the walk that may still be going on, or still to come
over = False
one_at_a_time = threading.RLock()


def _order(*words):
    """Gives an order. Then waits for the next news of the robot, so that _state() is never older than an order."""
    places = [os.environ.get("ISLAND_MOVEMENT", ""), *glob.glob(os.path.expanduser("~/*/movement"))]
    folder = next((os.path.dirname(p) for p in places if os.path.exists(os.path.join(p, "__main__.py"))), None)
    if not folder:
        raise RobotError("The movement program of Luma-1 is not on this computer. Copy its folder to the home folder of the robot.")
    r = subprocess.run([sys.executable, "-m", "movement", *map(str, words)], cwd=folder, capture_output=True, text=True, timeout=15)
    if r.returncode:
        raise RobotError((r.stdout + r.stderr).strip().splitlines()[-1] if (r.stdout + r.stderr).strip() else "Luma-1 did not take the order.")
    given, end = time.time(), time.monotonic() + 2  # two clocks, because the first may be set back
    while time.monotonic() < end and (s := _state()) and s["time"] < given + 0.15:  # it looks for orders ten times a second
        time.sleep(0.05)


def _state():
    try:
        with open(STATE) as f:
            s = json.load(f)
        return s if s.get("running") and time.time() - float(s.get("time", 0)) < 5 else {}
    except (OSError, ValueError):
        return {}


def _well():
    """The state of a robot that has a walk to do. Says so if nothing will come of it."""
    global ordered
    s, why = _state(), ""
    if not s or s.get("state") == "trouble":
        why = "Luma-1 is folding down, or its motors are already off."
    elif s.get("state") == "held":
        why = "Luma-1 was shaking, so it went back to its first stand. Look at its feet and try again."
    elif "so not walking" in str(s.get("last")):
        why = UNSTEADY
    if why:
        ordered = None
        raise RobotError(why)
    return s


def _walks(s):
    """Really walks. It also steps on the spot, to stand better, before a walk that is still to come."""
    return s.get("phase") == "walk" and s.get("state") == "ready"


def _stand():
    """Waits until the robot stands and hears orders.

    After `movement stand` it is "held". The first walk makes it change over, and for these seconds it is deaf:
    nobody could take that walk back. So it is told to step on the spot, and the real walk takes the place of that."""
    end = time.monotonic() + 30
    while (state := _state().get("state")) not in HEARS:
        if state not in ("start", "rise", "held"):
            raise RobotError("Luma-1 is not standing. Hang it in its chains and run at the robot: python3 -m movement stand")
        if time.monotonic() > end:
            raise RobotError(UNSTEADY)
        if state == "held":
            _order("walk", *SPOT)
        time.sleep(0.1)


def _walk(*walk):
    global ordered
    if not os.path.exists(ALLOW):
        raise RobotError("Movement is switched off on this robot. Its owner can allow it at the robot with: touch ~/.island-studio/allow-movement")
    if walk[1] > 30:
        raise RobotError("The real Luma-1 walks for 30 seconds at most. Ask for a shorter way.")
    _stand()
    with one_at_a_time:
        if over:
            raise RobotError("The program has ended.")
        ordered = walk
        _order("walk", *(f"{n:.3f}" for n in walk))


def _walk_all_of(*walk):
    """Walks, and waits until it is over. Luma-1 checks how it stands before it sets off, which takes some seconds."""
    global ordered
    if walk[1] < 0.01:
        return  # such as a turn of 0 degrees
    _walk(*walk)
    end, started = time.monotonic() + walk[1] + 60, False
    while time.monotonic() < end:
        s = _well()
        started = started or _walks(s)
        if started and s.get("phase") == "stand":
            ordered = None
            return
        time.sleep(0.1)
    halt()
    raise RobotError("Luma-1 did not finish its walk in time, so Studio told it to stand.")


def halt():
    """Ends the walk, also one that has not begun: the robot would set off after the program has ended."""
    global ordered
    with one_at_a_time:
        if ordered and _state().get("state") in HEARS:
            if not _walks(_state()):
                _order("walk", *SPOT)  # takes the place of the walk that waits
            if _state().get("phase") == "walk":
                _order("halt")
        ordered = None  # last, because a program can be stopped in the middle of this


def last_halt():
    """For the end of the program. After it not even a program that refuses to stop can make the robot walk."""
    global over
    over = True
    halt()


def send(command, **a):
    if command == "walk":
        speed = min(0.3, max(0.05, a["speed"]))
        _walk_all_of(speed, a["metres"] / speed, 0)
    elif command == "turn":
        _walk_all_of(0, abs(math.radians(a["degrees"])) / 0.3, -math.copysign(0.3, a["degrees"]))
    elif command == "go":
        walk = min(0.3, max(0, a["speed"])), 30, -max(-0.4, min(0.4, math.radians(a["turn"])))
        s = _well() if ordered else {}
        done = s.get("state") == "ready" and s.get("phase") == "stand"  # after 30 seconds
        if walk != ordered or done:  # a program may say so many times a second
            send("halt")  # every walk begins from a stand
            _walk(*walk)
    elif command == "halt":
        halt()
        end = time.monotonic() + 10
        while _state().get("phase") == "walk" and time.monotonic() < end:
            time.sleep(0.1)
    elif command == "fallen":
        s = _state()
        return not s or s.get("state") == "trouble"
    else:
        raise RobotError("Studio cannot move or read the arms of the real Luma-1 yet. This works in the simulator only.")
