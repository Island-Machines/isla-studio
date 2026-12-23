"""Runs on the robot: turns the status of the movement service into the feedback file that Island Runtime reads.

    python3 luma_bridge.py /dev/shm/luma_walk.json /run/island-feedback/feedback.json

It only reads one file and writes another. It cannot move anything."""

from __future__ import annotations

import json
import math
import sys
import time
from pathlib import Path

from island_feedback import JointReading, publish

JOINTS = {
    f"{side}{number}": f"{joint}_{name}"
    for side, name in (("L", "left"), ("R", "right"))
    for number, joint in ((2, "hip_yaw"), (3, "hip_roll"), (4, "hip_pitch"), (5, "knee_pitch"))
} | {"L1": "waist_yaw"}


def convert(status):
    """Degrees to radians, motor codes to joint names. Values the robot does not report stay unknown."""
    amps = status.get("amps", {})
    running = bool(status.get("running"))
    joints = [
        JointReading(
            JOINTS[code],
            math.radians(degrees),
            online=True if running else None,
            current_a=amps.get(code),
        )
        for code, degrees in status["angles"].items()
        if code in JOINTS
    ]
    stance = status["stance"]
    # Forward lean turns about the robot's x axis, sideways roll about its y axis.
    a, b = math.radians(stance["lean"]) / 2, math.radians(stance["roll"]) / 2
    base = (
        math.cos(a) * math.cos(b),
        math.sin(a) * math.cos(b),
        math.cos(a) * math.sin(b),
        math.sin(a) * math.sin(b),
    )
    return dict(
        timestamp_ms=round(status["time"] * 1000),
        joints=joints,
        base_wxyz=base,
        voltage_v=status.get("volts"),
        program_running=running,
        program=f"movement {status['state']}" if running else None,
    )


def main(source, target):
    last = 0
    while True:
        try:
            status = json.loads(Path(source).read_text())
            if status["time"] != last:
                last = status["time"]
                publish(target, **convert(status))
        except (OSError, ValueError, KeyError):
            pass  # No service, or an old report: the runtime then shows "no current readings" by itself.
        time.sleep(0.05)


if __name__ == "__main__":
    main(*sys.argv[1:3])
