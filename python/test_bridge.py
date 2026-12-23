import json
import math
import time

import pytest
from island_feedback import publish
from luma_bridge import convert


def test_robot_status_becomes_feedback(tmp_path):
    codes = ("L4", "L3", "L2", "L5", "R4", "R3", "R2", "R5", "L1")
    status = {
        "time": time.time(),
        "state": "held",
        "running": True,
        "stance": {"roll": 1.0, "lean": 20.0},
        "angles": {c: 10.0 for c in codes},
        "amps": {"L5": -9.5},
        "volts": 48.1,
    }
    path = tmp_path / "feedback.json"
    publish(path, **convert(status))
    frame = json.loads(path.read_text())
    joints = {j["name"]: j for j in frame["joints"]}
    assert len(joints) == 9
    assert joints["knee_pitch_left"]["position_rad"] == pytest.approx(math.radians(10))
    assert joints["knee_pitch_left"]["current_a"] == -9.5
    assert joints["waist_yaw"]["current_a"] is None
    assert frame["program"] == "movement held"
    assert frame["base_wxyz"][1] == pytest.approx(math.sin(math.radians(10)), abs=1e-3)
    with pytest.raises(ValueError):
        publish(path, **convert(status | {"time": time.time() - 5}))


def test_a_reading_is_never_stamped_in_the_future():
    status = {"time": 1000.0009, "state": "held", "stance": {"roll": 0, "lean": 0}, "angles": {}}
    assert convert(status)["timestamp_ms"] == 1000000
