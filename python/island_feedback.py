"""Small publisher for a separately validated, local measurement adapter.

All timestamps must come from the acquisition system. Nothing here opens a
hardware bus, creates simulated readings, sets a joint target, or launches a job.
"""

from __future__ import annotations

import json
import math
import os
import tempfile
import time
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Sequence


@dataclass(frozen=True)
class JointReading:
    name: str
    position_rad: float | None = None
    online: bool | None = None
    fault: str | None = None
    temperature_c: float | None = None
    current_a: float | None = None
    velocity_rad_s: float | None = None


def publish(
    destination: str | Path,
    *,
    timestamp_ms: int,
    joints: Sequence[JointReading] = (),
    base_wxyz: Sequence[float] = (),
    battery_pct: float | None = None,
    voltage_v: float | None = None,
    program_running: bool | None = None,
    program_started_ms: int | None = None,
    program: str | None = None,
    digest: str | None = None,
) -> None:
    """Atomically publish a full, current sample. Missing fields stay unknown.

    Set destination to the runtime's configured feedback path on a private local
    filesystem, preferably tmpfs. Send only measured radians and a calibrated
    scalar-first orientation. Never retimestamp an old sample.
    """
    if not 0 <= time.time_ns() // 1_000_000 - timestamp_ms <= 600:
        raise ValueError("Acquisition timestamp outside the freshness window")
    if not (
        len(base_wxyz) == 0
        or (len(base_wxyz) == 4 and math.isclose(sum(v * v for v in base_wxyz), 1, abs_tol=0.015))
    ):
        raise ValueError("The calibrated IMU quaternion must have unit length")
    if len(joints) > 512 or len({j.name for j in joints}) != len(joints):
        raise ValueError("Use one sample per joint and at most 512 joints")
    if battery_pct is not None and not 0 <= battery_pct <= 100:
        raise ValueError("Battery must be a percentage")
    if program_running is not True and any(v is not None for v in (program, digest, program_started_ms)):
        raise ValueError("A program identity needs explicit running status")
    if program_started_ms is not None and not 0 < program_started_ms <= timestamp_ms:
        raise ValueError("Invalid reported program start time")
    if (
        not joints
        and not len(base_wxyz)
        and all(v is None for v in (battery_pct, voltage_v, program_running, program, digest))
    ):
        raise ValueError("No measurements to publish")
    frame = {
        "timestamp_ms": timestamp_ms,
        "joints": [asdict(j) for j in joints],
        "base_wxyz": list(base_wxyz),
        "battery_pct": battery_pct,
        "voltage_v": voltage_v,
        "program_running": program_running,
        "program_started_ms": program_started_ms,
        "program": program,
        "digest": digest,
    }
    payload = json.dumps(frame, allow_nan=False, separators=(",", ":")).encode()
    if len(payload) > 131072:
        raise ValueError("Measurement packet larger than 128 KiB")
    path = Path(destination)
    temp = None
    try:
        with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as f:
            temp = Path(f.name)
            f.write(payload)
            # Group-readable for a distinct runtime account. Use a private
            # setgid directory owned by the bridge and the runtime reader group.
            if hasattr(os, "fchmod"):
                os.fchmod(f.fileno(), 0o640)
        temp.replace(path)
    finally:
        if temp is not None:
            temp.unlink(missing_ok=True)
