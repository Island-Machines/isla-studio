"""Versioned simulations with no connection to Platform.session or its hardware follower."""

from __future__ import annotations

import asyncio
import contextlib
import json
import math
import os
import sqlite3
import subprocess
import sys
import threading
from pathlib import Path

import numpy as np
from fastapi import APIRouter, Depends, HTTPException, WebSocket, WebSocketDisconnect, WebSocketException
from fastapi.responses import FileResponse, Response
from starlette.requests import HTTPConnection

from .. import paths
from ..learn.policy import Policy, PolicyRunner
from ..robot.profile import RobotProfile
from ..runtime import manager
from ..sim.program import Plan
from ..sim.rehearsal import rehearse, skills
from ..sim.session import TIMESTEP
from . import device, practice, programs

LUMA = Path(os.environ.get("LUMA_ROOT", paths.ROOT.parent / "Luma-1-opensource-humanoid-robot")).resolve()
BASELINE = {
    "standing/bringup.py": "a768bd4fedf592381958912bb74d4d4d47b243528b4f3b7a52b9594521ce9ff2",
    "standing/replay.py": "494745f59352f425acc8d86c8a4e9ba3de4d143136e7937af92d09074baa7037",
    "standing/monitor.py": "1c1eabf9de2118cf2f2092d1c6d89e2e28b8c7ed6aa29fb8e5a0061282b075f8",
    "standing/calibration.json": "8f3919cf0743877012d64d4677f163491f959b6ad23da0ab76d20fb5a5e00329",
    "walking/results/real-walk-3steps.jsonl": "91d74ecc553fee107fc06b04ac8812ea6c6b94f359874096dfa4620153eb6bf5",
}
ONBOARD_STAND = "7fccfa803ca6582eb635673e5aaf115b5860be3800fe65bcbc1dd920c657b5a0"
FORWARD_SHA = "c4729893d9921194c597b0e2e4eb174ca81faef55edfc40c2d0eff878ef28815"
MANIFEST_SHA = "e48ee8000c8c8a5401e5a872e716853bc7a1647e6b0ae4a4c9a096188a2265ae"
simulation_lock = threading.Lock()
model_lock = threading.Lock()  # Serialise saves with model removal.


def same_laptop(request: HTTPConnection):
    scheme = {"ws": "http", "wss": "https"}.get(request.url.scheme, request.url.scheme)
    origin = request.headers.get("origin")
    return not (
        not request.client
        or request.client.host not in ("127.0.0.1", "::1")
        or request.url.hostname not in ("localhost", "127.0.0.1", "::1")
        or (origin and origin != f"{scheme}://{request.url.netloc}")
        or request.headers.get("sec-fetch-site", "same-origin") not in ("none", "same-origin")
    )


def local(request: HTTPConnection):
    if not same_laptop(request):
        if isinstance(request, WebSocket):
            raise WebSocketException(code=1008)
        raise HTTPException(403, "Open Island Studio on this laptop using localhost.")
    if request.scope.get("method") == "POST" and request.headers.get("content-type", "").split(";")[0] != "application/json":
        raise HTTPException(415, "Use application/json")


router = APIRouter(prefix="/api/motions", dependencies=[Depends(local)])


def root():
    return paths.SETTINGS / "motions"


def history(key=None, result=None):
    folder = root()
    folder.mkdir(parents=True, exist_ok=True)
    with contextlib.closing(sqlite3.connect(folder / "history.sqlite3")) as db, db:
        db.execute("CREATE TABLE IF NOT EXISTS runs(id TEXT,utc TEXT DEFAULT CURRENT_TIMESTAMP,result TEXT)")
        if result is not None:
            summary = {k: v for k, v in result.items() if k not in ("frames", "design", "replay")}
            db.execute("INSERT INTO runs(id,result) VALUES(?,?)", (key, json.dumps(summary, allow_nan=False)))
            return
        recent = {}
        for program, utc, row in db.execute("""
            SELECT id,utc,result FROM (
                SELECT id,utc,result,rowid,row_number() OVER (PARTITION BY id ORDER BY rowid DESC) AS rank FROM runs
            ) WHERE rank <= 30 ORDER BY rowid DESC
        """):
            recent.setdefault(program, []).append(dict(utc=utc, **json.loads(row)))
        return recent


def package(name, version, source, duration_ms, command):
    if source == "forward":
        policy = (LUMA / "walking/policy_forward.json").read_bytes()
        if manager.digest(policy) != FORWARD_SHA:
            raise ValueError("Forward policy has changed. Review the version before use.")
        engine = "forward"
    elif source.startswith("snapshot/"):
        previous = resolve(source[len("snapshot/") :])
        if previous["robot"] != "luma_1" or previous["engine"] == "joints":
            raise ValueError("Use Program for this robot or joint sequence.")
        engine = previous["engine"]
        policy = previous["policy"].encode()
    else:
        runs = programs.sources()
        if not source.startswith("run/") or source[4:] not in runs:
            raise ValueError("Choose an available LUMA-1 run")
        policy = runs[source[4:]].read_bytes()
        engine = "studio"
    doc = dict(
        schema="island-motion/1",
        name=name,
        version=version,
        source=source,
        engine=engine,
        recipe=manager.RECIPES[engine],
        robot="luma_1",
        duration_ms=duration_ms,
        command=command,
        policy=policy.decode(),
        policy_sha256=manager.digest(policy),
    )
    validate_program(doc)
    return doc


def validate_program(doc):
    """Allow the same data-only format from the editor and exported JSON."""
    manager.validate(doc)
    if doc["engine"] == "forward" and doc["policy_sha256"] != FORWARD_SHA:
        raise ValueError("The forward simulation requires the registered policy")
    if doc["schema"] == "island-motion/2":
        _, profile, actor = programs.verify(doc)
        if actor is None:
            return
    else:
        profile = RobotProfile.load(doc["robot"])
        actor = Policy.from_document(json.loads(doc["policy"]))
        programs.match_policy(profile, actor)
    command = doc.get("command", [0, 0, 0])
    if doc["engine"] == "studio" and any(command) and (not actor.commands or not np.array_equal(command, actor.commands.clamp(command))):
        raise ValueError("Command outside this policy's training range")
    # Exercise the observation builder as well as the raw network. Neither uses live inputs.
    manager.inference(doc)
    runner = PolicyRunner(actor)
    runner.set_command(*command)
    with np.errstate(all="raise", under="ignore"):
        targets = runner.step(TIMESTEP, (1, 0, 0, 0), (0, 0, 0), {}, {})
    if not all(math.isfinite(v) for v in targets.values()):
        raise ValueError("Invalid actor output")


def resolve(key):
    if key == "five":
        if not check_forward():
            raise HTTPException(409, "Forward source or policy is unavailable")
        return package("forward-five", "1.0.0", "forward", 2800, [0, 0, 0])
    if not isinstance(key, str) or len(key) != 64 or not (root() / "library.sqlite3").is_file():
        raise HTTPException(404, "Program version unavailable")
    with contextlib.closing(sqlite3.connect(root() / "library.sqlite3")) as db:
        row = db.execute("SELECT payload FROM programs WHERE id=?", (key,)).fetchone()
    if not row:
        raise HTTPException(404, "Program version unavailable")
    if manager.digest(row[0]) != key:
        raise HTTPException(409, "Package integrity check failed")
    doc = json.loads(row[0])
    manager.validate(doc)
    return doc


def baseline_ok():
    return all((LUMA / p).is_file() and manager.digest((LUMA / p).read_bytes()) == sha for p, sha in BASELINE.items())


def matches_recipe(row):
    expected = manager.RECIPES["forward"]
    return row.get("policy_sha256") == FORWARD_SHA and all(row.get(k) == expected[k] for k in ("phase", "period", "cruise", "gain"))


def check_forward():
    try:
        info = forward_manifest()
        return bool(info) and all(manager.digest((LUMA / path).read_bytes()) == digest for path, digest in info["inputs"].items())
    except OSError:
        return False


def forward_manifest():
    path = LUMA / "walking/results/five-step-manifest.json"
    if not path.is_file():
        return None
    raw = path.read_bytes()
    if manager.digest(raw) != MANIFEST_SHA:
        return None
    info = json.loads(raw)
    if info["simulation_sha256"] != manager.RECIPES["forward"]["simulation_sha256"] or info["inputs"]["walking/policy_forward.json"] != FORWARD_SHA:
        return None
    return info


def study_rows(name, count):
    """Show a study only when the complete archived file matches the registered recipe."""
    try:
        info = forward_manifest()
        if not info:
            return []
        raw = (LUMA / f"walking/results/five-step-{name}.jsonl").read_bytes()
        if manager.digest(raw) != info["evidence"][name]:
            return []
        pairs = list(map(json.loads, raw.splitlines()))
        if name == "confirmation":
            if len(pairs) != 2 * count:
                return []
            original, rows = pairs[:count], pairs[count:]
            for before, row in zip(original, rows, strict=True):
                if before["gain"] != 0.24 or any(before[k] != row[k] for k in ("case", "phase", "period", "cruise", "policy_sha256", "hold_ms", "expected")):
                    return []
                row["previous_issues"] = before["issues"]
        else:
            rows = pairs
        if len(rows) != count or len({r["case"] for r in rows}) != count:
            return []
        if any(not matches_recipe(r) or r["hold_ms"] != 2800 or r["expected"] != 5 or r["passed"] != (not r["issues"]) for r in rows):
            return []
        return rows
    except (OSError, ValueError, KeyError, TypeError):
        return []


def notebook(key=None, body=None):
    folder = root()
    folder.mkdir(parents=True, exist_ok=True)
    with contextlib.closing(sqlite3.connect(folder / "history.sqlite3")) as db, db:
        db.executescript("""
            CREATE TABLE IF NOT EXISTS archived(id TEXT PRIMARY KEY);
            CREATE TABLE IF NOT EXISTS reviews(id TEXT,utc TEXT DEFAULT CURRENT_TIMESTAMP,operator TEXT,outcome TEXT,note TEXT);
        """)
        if body is not None:
            if set(body) == {"archived"} and type(body["archived"]) is bool and key not in ("stand", "five"):
                db.execute("INSERT OR IGNORE INTO archived VALUES(?)" if body["archived"] else "DELETE FROM archived WHERE id=?", (key,))
            elif (
                set(body) == {"operator", "outcome", "note"}
                and body["outcome"] in ("observed", "interrupted", "inconclusive")
                and all(isinstance(body[k], str) and 0 < len(body[k].strip()) <= limit for k, limit in (("operator", 80), ("note", 1200)))
            ):
                db.execute("INSERT INTO reviews(id,operator,outcome,note) VALUES(?,?,?,?)", (key, body["operator"], body["outcome"], body["note"]))
            else:
                raise HTTPException(422, "Invalid review or archive request")
        reviews = {}
        for item, utc, operator, outcome, note in db.execute("SELECT id,utc,operator,outcome,note FROM reviews ORDER BY rowid DESC"):
            reviews.setdefault(item, []).append(dict(utc=utc, operator=operator, outcome=outcome, note=note))
        return {r[0] for r in db.execute("SELECT id FROM archived")}, reviews


@router.post("/{key}/notes")
def annotate(key: str, body: dict):
    if key not in ("stand", "five"):
        resolve(key)
    notebook(key, body)
    return {"ok": True}


@router.get("")
def catalog():
    stand = dict(
        id="stand",
        robot="luma_1",
        name="Standing balance",
        version="2026.12.18",
        engine="standing",
        available=baseline_ok(),
        source="standing.bringup · u8 pitch PID",
        policy_sha256=BASELINE["standing/calibration.json"],
        onboard_sha256=ONBOARD_STAND,
        note="Recorded 127.7 s of pitch control within a 485.6 s session. Encoder references expire on power loss. The onboard and laptop sources differ.",
    )
    forward = check_forward()
    walk = dict(
        id="five",
        robot="luma_1",
        name="Five forward steps",
        version="1.0.0",
        engine="forward",
        recipe=manager.RECIPES["forward"],
        available=forward,
        source="Forward · delayed drives",
        duration_ms=2800,
        policy_sha256=FORWARD_SHA,
        note="Simulation only. A previous physical walk struck the rail while braking.",
    )
    rows = study_rows("suite", 22)
    cases = study_rows("confirmation", 300)
    walk["study"] = rows
    if cases:
        walk["holdout"] = {
            "passed": sum(r["passed"] for r in cases),
            "total": len(cases),
            "trials": [{k: r[k] for k in ("case", "issues", "previous_issues")} for r in cases],
        }
    if not rows or not cases:
        walk["note"] += " Some archived evidence is unavailable or has changed."
    entries = [stand, walk]
    signatures = {}
    for item in manager.manage({"op": "status"}, root())["programs"]:
        item.setdefault("robot", "luma_1")
        if item.get("schema") == "island-motion/2":
            robot = item["robot"]
            if robot not in signatures:
                try:
                    signatures[robot] = programs.model_hash(programs.profile_for(robot))
                except (OSError, ValueError):
                    signatures[robot] = None
            available = item["model_sha256"] == signatures[robot]
        else:
            available = item["engine"] == "studio" or (item["engine"] == "forward" and forward)
        entries.append(dict(**item, available=available))
    recent = history()
    archived, reviews = notebook()
    for entry in entries:
        entry["history"] = recent.get(entry["id"], [])
        entry["archived"] = entry["id"] in archived
        entry["reviews"] = reviews.get(entry["id"], [])
    return {"programs": entries, "runs": list(programs.sources()), "forward": forward}


ERRORS = (TypeError, ValueError, KeyError, IndexError, AttributeError, OSError, ArithmeticError, RecursionError)


def versions_for(robot: str):
    versions = {}
    path = root() / "library.sqlite3"
    if path.is_file():
        with contextlib.closing(sqlite3.connect(path.resolve().as_uri() + "?mode=ro", uri=True)) as db:
            columns = {r[1] for r in db.execute("PRAGMA table_info(programs)")}
            if "robot" in columns:
                rows = db.execute("SELECT name,version FROM programs WHERE robot=?", (robot,))
            elif columns and robot == "luma_1":
                rows = db.execute("SELECT name,version FROM programs")
            else:
                return versions
            for name, version in rows:
                versions.setdefault(name, []).append(version)
    return versions


@router.get("/workspace/{robot}")
def workspace(robot: str, snapshot: str = ""):
    try:
        profile = programs.profile_for(robot)
    except (ValueError, OSError) as exc:
        raise HTTPException(404, str(exc)) from None
    try:
        context = programs.workspace(profile)
        context["versions"] = versions_for(robot)
        if snapshot:
            doc = resolve(snapshot)
            if doc["robot"] != robot or doc["engine"] != "studio" or doc.get("model_sha256", context["model_sha256"]) != context["model_sha256"]:
                raise ValueError("Choose a saved policy that matches this model.")
            actor = Policy.from_document(json.loads(doc["policy"]))
            context["snapshot"] = {**skills(actor), "skill": actor.skill}
        return context
    except ERRORS as exc:
        raise HTTPException(422, str(exc)) from None


@router.websocket("/practice")
async def drive_pad(ws: WebSocket):
    """Isolated driver practice. This endpoint cannot dispatch live-workspace commands."""
    await ws.accept()
    if not practice.capacity.acquire(blocking=False):
        await ws.send_json({"error": "Two practice sessions are already open. Close one before starting another."})
        await ws.close()
        return
    try:
        spec = await practice.read(ws, 12)
        driver = await asyncio.to_thread(practice.Driver, spec, resolve)
        await ws.send_json(driver.ready())
        while True:
            command = await practice.read(ws, 180)
            sample = await asyncio.to_thread(driver.drive, command)
            await ws.send_json(sample)
            if sample["complete"]:
                break
    except WebSocketDisconnect:
        return
    except asyncio.TimeoutError:
        await ws.send_json({"error": "Practice paused after inactivity. Edit your recording or start again."})
    except (*ERRORS, HTTPException) as exc:
        await ws.send_json({"error": exc.detail if isinstance(exc, HTTPException) else str(exc)})
    finally:
        practice.capacity.release()
    await ws.close()


def check_removal(robot: str):
    """Archived versions also depend on their model to be replayable."""
    for row in manager.manage({"op": "status"}, root())["programs"]:
        if row.get("robot") == robot:
            raise HTTPException(409, f"Motion Library uses this model for {row['name']} {row['version']}. Keep it installed to replay the program.")


def compile_draft(body):
    if set(body) != {"robot", "source", "code"}:
        raise ValueError("Choose a robot, a source and a motion program.")
    return programs.draft(**body, resolve=resolve)


@router.post("/check")
def check(body: dict):
    try:
        _, instructions, _, _ = compile_draft(body)
        return {"duration_ms": instructions.duration_ms, "steps": instructions.steps}
    except ERRORS as exc:
        raise HTTPException(422, str(exc)) from None


@router.post("/preview")
def preview(body: dict):
    if not simulation_lock.acquire(blocking=False):
        raise HTTPException(409, "Another rehearsal is running")
    try:
        doc, step_plan, profile, actor = compile_draft(body)
        return rehearse(profile, doc["design"], actor, step_plan)
    except ERRORS as exc:
        raise HTTPException(422, str(exc)) from None
    finally:
        simulation_lock.release()


def save(body, *, restoring):
    try:
        if restoring and body.get("name") == "forward-five" and body == resolve("five"):
            return {"id": "five"}
        if body.get("name") in ("standing", "forward-five"):
            raise ValueError("Standing and forward-five are reserved for the built-in versions")
        if restoring:
            doc = body
            validate_program(doc)
        elif "code" in body:
            draft, _, _, _ = compile_draft({k: v for k, v in body.items() if k not in ("name", "version")})
            doc = dict(draft, name=body["name"], version=body["version"])
            validate_program(doc)
        else:
            doc = package(**body)
        key = manager.digest(manager.encode(doc))
        manager.manage({"op": "store", "package": doc}, root())
        return {"id": key}
    except sqlite3.IntegrityError:
        if restoring:
            with contextlib.closing(sqlite3.connect(root() / "library.sqlite3")) as db:
                if db.execute("SELECT 1 FROM programs WHERE id=?", (key,)).fetchone():
                    resolve(key)
                    if key in notebook()[0]:
                        raise HTTPException(409, "This copy is archived. Show archived versions to restore it.") from None
                    return {"id": key}
        raise HTTPException(409, "That version already exists. Use a new version.") from None
    except ERRORS as exc:
        raise HTTPException(422, str(exc)) from None


@router.post("")
def create(body: dict):
    with model_lock:
        return save(body, restoring=False)


@router.post("/import")
def restore(body: dict):
    with model_lock:
        return save(body, restoring=True)


@router.get("/standing.mp4")
def stand_video():
    path = LUMA / "standing/results/simulated-stand.mp4"
    if not path.is_file():
        raise HTTPException(404, "Standing simulation missing")
    return FileResponse(path, media_type="video/mp4")


@router.get("/{key}/package")
def download(key: str):
    if key == "stand":
        if not baseline_ok():
            raise HTTPException(409, "Standing source or configuration has changed.")
        data = json.loads((LUMA / "standing/calibration.json").read_text())
        pose = data["standing_pose"]
        doc = {
            "schema": "island-reference/1",
            "name": "standing",
            "version": "2026.12.18",
            "robot": "luma_1",
            "files": BASELINE,
            "onboard_source": ONBOARD_STAND,
            "evidence": pose["verified_run"],
            "pitch_pid": pose["balance_pitch_pid"],
            "scope": "Historical reference only. No encoder zeros or actuator commands.",
        }
    else:
        doc = resolve(key)
    filename = f"{doc['name']}-{doc['version']}.json"
    return Response(manager.encode(doc), media_type="application/json", headers={"Content-Disposition": f'attachment; filename="{filename}"'})


def studio_sim(doc):
    if doc["schema"] == "island-motion/2":
        instructions, profile, policy = programs.verify(doc)
        return rehearse(profile, doc["design"], policy, instructions)
    policy = Policy.from_document(json.loads(doc["policy"]))
    profile = RobotProfile.load(doc["robot"])
    forward, left, turn = doc["command"]
    step = dict(action="drive", seconds=doc["duration_ms"] / 1000, forward=forward, left=left, turn=turn, line=1)
    return rehearse(profile, profile.complete_design(policy.design), policy, Plan([step], doc["duration_ms"], None))


def run_luma(module, *args):
    result = subprocess.run(
        [sys.executable, "-m", module, *args],
        cwd=LUMA,
        capture_output=True,
        timeout=60,
        env={**os.environ, "OPENBLAS_NUM_THREADS": "1", "PYTHONPATH": str(paths.ROOT)},
    )
    if result.returncode:
        raise ValueError("Check the LUMA checkout, Python environment and sibling actuator reports.")
    return json.loads(result.stdout)


@router.post("/{key}/simulate")
def simulate(key: str, body: dict | None = None):
    case = "nominal"
    if body:
        if key != "five" or set(body) != {"case"} or not isinstance(body["case"], str):
            raise HTTPException(422, "Choose a five-step case from the registered study")
        group = ("confirmation", 300) if body["case"].startswith("unseen_") else ("suite", 22)
        if body["case"] not in {r["case"] for r in study_rows(*group)}:
            raise HTTPException(422, "Choose a five-step case from the registered study")
        case = body["case"]
    if not simulation_lock.acquire(blocking=False):
        raise HTTPException(409, "Another rehearsal is running")
    try:
        if key == "stand":
            if not baseline_ok():
                raise ValueError("Standing baseline is missing or differs from the registered snapshot")
            result = run_luma("standing.replay", "--preview")
            if result.get("calibration_sha256") != BASELINE["standing/calibration.json"]:
                raise ValueError("The replay used a different standing configuration.")
        else:
            doc = resolve(key)
            if doc["engine"] == "forward":
                if not check_forward() or doc["policy_sha256"] != FORWARD_SHA:
                    raise ValueError("Forward simulation policy mismatch")
                result = run_luma("walking.program", "--preview", str(doc["duration_ms"]), "--case", case)
                if (
                    not matches_recipe(result)
                    or result["case"] != case
                    or result.get("simulation_sha256") != doc["recipe"]["simulation_sha256"]
                    or result["hold_ms"] != doc["duration_ms"]
                ):
                    raise ValueError("The simulator used a different policy or recipe.")
            else:
                result = studio_sim(doc)
        history(key, result)
        return result
    except (ValueError, KeyError, OSError, subprocess.TimeoutExpired) as exc:
        raise HTTPException(422, str(exc)) from None
    finally:
        simulation_lock.release()


def actor_reference(key):
    """Only compare an identical local package, including the built-in forward version."""
    try:
        doc = resolve(key)
    except HTTPException as error:
        if error.status_code != 404:
            raise
        if not check_forward():
            return None
        doc = resolve("five")
        if manager.digest(manager.encode(doc)) != key:
            return None
    return manager.inference(doc)["outputs_sha256"]


@router.post("/device")
def manage(body: dict):
    try:
        op = body.get("op")
        if op == "store" and set(body) == {"op", "id"} and isinstance(body["id"], str):
            package = resolve(body["id"])
            if package["robot"] != "luma_1" or package["engine"] == "joints":
                raise ValueError("This Jetson accepts LUMA-1 policies for review only.")
            body = {"op": "store", "package": package}
        elif (
            op in ("remove", "check")
            and set(body) == {"op", "id"}
            and isinstance(body["id"], str)
            and len(body["id"]) == 64
            and all(c in "0123456789abcdef" for c in body["id"])
        ):
            if op == "check":
                reference = actor_reference(body["id"])
                if reference is not None:
                    body = dict(body, expected_outputs=reference)
        elif (
            op == "configure"
            and set(body) == {"op", "label", "interval"}
            and isinstance(body["label"], str)
            and len(body["label"]) <= 32
            and type(body["interval"]) is int
            and body["interval"] in (3, 5, 10, 30)
        ):
            pass
        elif body != {"op": "status"}:
            raise ValueError("Unknown device request")
        result = device.request(body)
        if op == "check" and result.get("matched") is False:
            raise HTTPException(409, result["message"])
        return result
    except (ValueError, TypeError) as exc:
        raise HTTPException(422, str(exc)) from None
    except (OSError, subprocess.TimeoutExpired):
        raise HTTPException(503, "Jetson unavailable. Check the paired luma-wifi SSH connection.") from None
