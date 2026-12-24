"""A stand-in for the movement program of Luma-1. It takes the same orders and tells the same about itself.

`python3 -m movement service` is the robot, standing as it does after `movement stand`. Its times are shorter than the
real ones, but it is just as hard to talk to:
- It looks for orders ten times a second, and tells about itself five times a second. What it does next always begins
  just after its news, so these are old when it counts.
- Its first walk makes it change over from that stand. Meanwhile it is deaf to every other order.
- Before each walk it checks how it stands. A halt ends only a walk that has begun, not one that is still to come.
- A stop folds it slowly. A second stop releases the motors at once, and it drops."""

import json
import os
import signal
import sys
import time

ADJUST = 2  # seconds
STATE, ORDER, DIARY, PID = (os.path.expanduser(f"~/{n}") for n in ("state.json", "order.json", "diary.txt", "robot.pid"))


def service():
    state, phase, plan, change, event, stops = "held", "pose", None, float("inf"), "holding", 0

    def note(*words):
        with open(DIARY, "a") as f:
            print(*words, file=f)

    def tell(running=True):
        with open(STATE + ".tmp", "w") as f:
            json.dump({"time": time.time(), "running": running, "state": state, "phase": phase, "last": [event]}, f)
        os.replace(STATE + ".tmp", STATE)

    def stop(*_):
        nonlocal stops
        stops += 1
        if stops > 1:
            note("drops")
            tell(running=False)
            os._exit(1)

    signal.signal(signal.SIGTERM, stop)
    with open(PID, "w") as f:
        f.write(str(os.getpid()))
    for tick in range(10**9):
        now = time.time()
        if stops and state != "trouble":
            state, phase, change = "trouble", "freeze", now + 1.5
        if tick % 5 == 0 and os.path.exists(ORDER):
            with open(ORDER) as f:
                order = json.load(f)
            os.remove(ORDER)
            if order[0] == "walk" and state in ("adjust", "ready", "held"):
                plan, state = order[1:], "rise" if state == "held" else "adjust"
                if phase != "walk":
                    change = now + (1 if state == "rise" else ADJUST)
            elif order[0] == "halt" and phase == "walk":
                change = now + 0.3
            event = ["told to", order]
        if tick % 10 == 1 and now > change:
            if state == "trouble":
                note("folds")
                return tell(running=False)
            if state == "rise":
                state, phase, change = "adjust", "stand", now + ADJUST
            elif phase == "walk":
                phase, change = "stand", now + 0.6 if state == "adjust" else float("inf")
                note("stands")
            else:
                state, phase, change, event = "ready", "walk", now + plan[1] + 0.3, ["walking", plan]
                note("walks", *plan)
        if tick % 10 == 0:
            tell()
        time.sleep(0.02)


if sys.argv[1] == "service":
    service()
elif sys.argv[1] == "stop":
    with open(PID) as f:
        os.kill(int(f.read()), signal.SIGTERM)
else:
    with open(ORDER + ".tmp", "w") as f:
        json.dump([sys.argv[1], *map(float, sys.argv[2:])], f)
    os.replace(ORDER + ".tmp", ORDER)
