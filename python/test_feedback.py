import json
import sys
import time
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).parent))
from island_feedback import JointReading, publish


def test_measurements_keep_missing_fields_unset(tmp_path):
    path = tmp_path / "feedback.json"
    stamp = time.time_ns() // 1000000
    publish(path, timestamp_ms=stamp, joints=[JointReading("a", 0.3, True)], base_wxyz=[1, 0, 0, 0])
    frame = json.loads(path.read_text())
    assert frame["program_running"] is None
    assert frame["joints"][0]["current_a"] is None
    assert frame["timestamp_ms"] == stamp
    original = path.read_bytes()
    for invalid in (
        {"base_wxyz": [0, 0, 0, 0]},
        {"voltage_v": float("nan")},
        {"battery_pct": 103},
        {"program_running": False, "program": "conflict"},
        {"program": "ambiguous"},
        {"program_started_ms": stamp + 100, "program_running": True},
        {},
    ):
        with pytest.raises(ValueError):
            publish(path, timestamp_ms=stamp, **invalid)
        assert path.read_bytes() == original
    with pytest.raises(ValueError):
        publish(path, timestamp_ms=1, program_running=False)
    publish(path, timestamp_ms=stamp, program_running=False)
    frame = json.loads(path.read_text())
    assert frame["program_running"] is False
    assert frame["joints"] == []
    assert "target" not in frame
    assert len(list(tmp_path.iterdir())) == 1
