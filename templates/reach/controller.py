"""Luma-1, fixed-base wrist reach. All positions are in radians."""

import json
import math
from pathlib import Path

policy = json.loads(Path("policy.json").read_text())


def control(model, data):
    blend = 0.5 - 0.5 * math.cos(min(data.time / 0.85, 1.0) * math.pi)
    for actuator, angle in policy.items():
        data.actuator(actuator).ctrl[0] = blend * angle
