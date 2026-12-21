"""Manual simulation in small, recorded steps. No timer, background worker or motor link."""

from __future__ import annotations

import asyncio
import json
import math
import threading

from ..sim import rehearsal
from ..sim.program import plan
from . import programs

capacity = threading.BoundedSemaphore(2)
STEP_MS = 100
BRAKE_MS = 400
# Keep even rapidly changing recordings within the editor's AST and byte budgets.
MAX_ROWS = 96


async def read(ws, seconds):
    msg = await asyncio.wait_for(ws.receive_text(), timeout=seconds)
    if len(msg) > 512:
        raise ValueError("Send one control at a time.")
    return json.loads(msg)


class Driver:
    def __init__(self, spec, resolve):
        if not isinstance(spec, dict) or set(spec) != {"robot", "source"} or any(not isinstance(v, str) for v in spec.values()):
            raise ValueError("Select a robot and controller first.")
        doc, _, profile, policy = programs.draft(**spec, code="drive(0.1)", resolve=resolve)
        self.commands = rehearsal.skills(policy)["commands"] or profile.drive["commands"]
        self.advance = rehearsal.begin(profile, doc["design"], policy)
        self.recording = []
        self.duration_ms = 0

    def ready(self):
        return dict(commands=self.commands, **self.advance([]))

    def drive(self, speeds):
        if not isinstance(speeds, list) or len(speeds) != 3 or any(type(v) not in (int, float) or not math.isfinite(v) for v in speeds):
            raise ValueError("Use forward, sideways and turn speeds.")
        # The same parser validates each increment and a later editable recording.
        if any(speeds):
            forward, left, turn = speeds
            if any(v != round(v, 3) or abs(v) > 100 for v in speeds):
                raise ValueError("Use up to three decimals for a drive speed.")
            code = f"drive(0.1, forward={forward}, left={left}, turn={turn})"
        else:
            code = "wait(0.4)"
        row = plan(code, {"commands": self.commands}).steps[0]
        rows = [row]
        ms = STEP_MS if any(speeds) else BRAKE_MS
        # Leave space for a final zero request, including when the last key is held.
        remaining = 30000 - self.duration_ms
        if remaining <= 0 or len(self.recording) >= MAX_ROWS:
            raise ValueError("This recording is complete.")
        if remaining < ms:
            ms = remaining
            row["seconds"] = ms / 1000
        self.duration_ms += ms
        if self.recording and all(self.recording[-1].get(k) == row.get(k) for k in ("action", "forward", "left", "turn")):
            last = self.recording[-1]
            last["seconds"] = round(last["seconds"] + row["seconds"], 1)
        else:
            self.recording.append(row.copy())
        complete = self.duration_ms >= 30000 - BRAKE_MS or len(self.recording) >= MAX_ROWS - 1
        if complete and any(speeds):
            brake = {"action": "wait", "seconds": BRAKE_MS / 1000}
            self.duration_ms += BRAKE_MS
            self.recording.append(brake)
            rows.append(brake)
        result = self.advance([dict(line=i + 1, **part) for i, part in enumerate(rows)])
        result.pop("trace")
        return dict(**result, recording=self.recording, complete=complete or not result["passed"])
