"""LUMA Runtime management process. No motor interfaces, shell commands or live targets."""

from __future__ import annotations

import contextlib
import hashlib
import json
import math
import os
import platform
import re
import shutil
import sqlite3
import stat
import subprocess
import sys
import time
from pathlib import Path

VERSION = "1.1.0"
LIMIT = 4 * 1024 * 1024
RECIPES = {
    "forward": {
        "revision": 1,
        "phase": 0.98,
        "period": 0.824,
        "gain": 0.59,
        "cruise": 0.112,
        "simulation_sha256": "20bc2cb2c20ff7b5c3d681c927ca93b31573cf9570a8f8996d3d4433df21a32e",
    },
    "studio": {"revision": 1},
}
ROOT = Path.home() / ".local/share/luma-runtime"
LEGACY = Path.home() / "luma-stand"


def digest(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def encode(doc) -> bytes:
    return json.dumps(doc, sort_keys=True, allow_nan=False, separators=(",", ":")).encode()


def validate(package):
    """Check the transport envelope. Only the laptop interprets motion source."""
    fields = {"schema", "name", "version", "engine", "recipe", "robot", "duration_ms", "source", "policy", "policy_sha256"}
    scripted = package.get("schema") == "island-motion/2"
    if set(package) != fields | ({"model_sha256", "code", "design"} if scripted else {"command"}):
        raise ValueError("Unexpected package fields")
    if scripted:
        if package["engine"] not in ("studio", "joints") or not re.fullmatch(r"[a-z0-9_][a-z0-9_-]{0,79}", package["robot"]):
            raise ValueError("Unsupported robot or program")
        if not re.fullmatch("[a-f0-9]{64}", package["model_sha256"]) or not isinstance(package["design"], dict):
            raise ValueError("Invalid model reference")
        if not isinstance(package["code"], str) or not 1 <= len(package["code"].encode()) <= 8192:
            raise ValueError("Use 1 to 8192 bytes of motion code")
    elif package["schema"] != "island-motion/1" or package["robot"] != "luma_1" or package["engine"] not in ("forward", "studio"):
        raise ValueError("Unsupported program")
    if encode(package["recipe"]) != encode({"revision": 2} if scripted else RECIPES[package["engine"]]):
        raise ValueError("Unsupported simulation recipe")
    if not re.fullmatch(r"[a-z][a-z0-9-]{0,39}", package["name"]) or not re.fullmatch(r"[0-9]{1,5}\.[0-9]{1,5}\.[0-9]{1,5}", package["version"]):
        raise ValueError("Invalid name or version")
    ms = package["duration_ms"]
    limit = 30000 if scripted else 15000
    if type(ms) is not int or not 100 <= ms <= limit or ms % 20:
        raise ValueError(f"Duration must be 100–{limit} ms in 20 ms increments")
    if not isinstance(package["source"], str) or not 1 <= len(package["source"]) <= 120:
        raise ValueError("Invalid source")
    cmd = package.get("command", [0, 0, 0])
    if not isinstance(cmd, list) or len(cmd) != 3 or any(type(v) not in (int, float) or not -2 <= v <= 2 for v in cmd):
        raise ValueError("Invalid simulation command")
    if package["engine"] == "forward" and any(cmd):
        raise ValueError("Forward program uses its own command")
    policy = package["policy"]
    if len(encode(package)) > LIMIT:
        raise ValueError("Package exceeds 4 MiB")
    if package["engine"] == "joints":
        if policy or policy != "" or package["policy_sha256"] is not None or package["source"] != "joints":
            raise ValueError("Joint programs do not carry an actor")
        return
    if not isinstance(policy, str) or digest(policy.encode()) != package["policy_sha256"]:
        raise ValueError("Invalid size or policy digest")
    doc = json.loads(policy)
    if doc["format"] != "isla-policy" or type(doc["version"]) is not int or doc["version"] != 1 or doc["robot"] != package["robot"]:
        raise ValueError("Unsupported policy")


def inference(package):
    """Synthetic observations exercise the packaged actor. Return aggregates only."""
    import numpy as np

    from isla_rl.learn.policy import Policy

    validate(package)
    if package["engine"] == "joints":
        raise ValueError("A joint program has no actor to check")
    policy = Policy.from_document(json.loads(package["policy"]))
    width = policy.network.sizes[0]
    if policy.obs_mean.shape != (width,) or policy.obs_std.shape != (width,) or not np.all(policy.obs_std > 0):
        raise ValueError("Invalid normalization")
    if not np.isfinite(policy.obs_mean).all() or not np.isfinite(policy.obs_std).all():
        raise ValueError("Invalid normalization")
    for weight, bias in zip(policy.network.weights, policy.network.biases, strict=True):
        if weight.shape != (width, bias.size) or bias.shape != (bias.size,) or not np.isfinite(weight).all() or not np.isfinite(bias).all():
            raise ValueError("Invalid actor layers")
        width = bias.size
    samples = np.linspace(-0.25, 0.25, policy.obs_mean.size * 8, dtype=np.float32).reshape(8, -1)
    with np.errstate(all="raise", under="ignore"):
        actions = policy.act(samples)
    if actions.shape != (8, len(policy.joints)) or not np.isfinite(actions).all():
        raise ValueError("Invalid inference")
    # Compare every output in order, allowing for CPU-specific floating-point rounding.
    rounded = [round(float(v) * 10_000) for v in actions.flat]
    return {
        "samples": 8,
        "outputs": actions.shape[1],
        "rms": round(float(np.sqrt(np.mean(actions.astype(np.float64) ** 2))), 6),
        "outputs_sha256": digest(encode(rounded)),
    }


def read(path):
    try:
        return (Path(path).read_bytes() or b"").decode().strip()
    except OSError:
        return ""


def cpu():
    values = [int(v) for v in read("/proc/stat").splitlines()[0].split()[1:9]]
    return sum(values), sum(values[3:5])


def telemetry():
    first, idle = cpu()
    mem = {line.split(":")[0]: int(line.split()[1]) for line in read("/proc/meminfo").splitlines() if line.startswith(("MemTotal:", "MemAvailable:"))}
    zones = {}
    for zone in Path("/sys/class/thermal").glob("thermal_zone*"):
        with contextlib.suppress(ValueError):
            c = int(read(zone / "temp")) / 1000
            if -40 <= c <= 150:
                zones[read(zone / "type")] = c
    batteries = [read(p / "capacity") for p in Path("/sys/class/power_supply").glob("*") if read(p / "type") == "Battery"]
    gpu = read("/sys/devices/platform/bus@0/17000000.gpu/load")
    disk = shutil.disk_usage(Path.home())
    time.sleep(0.15)
    last, end_idle = cpu()
    return {
        "host": platform.node(),
        "kernel": platform.release(),
        "python": platform.python_version(),
        "runtime": VERSION,
        "l4t": read("/etc/nv_tegra_release").split("\n")[0].split(", GCID")[0],
        "uptime_s": int(float(read("/proc/uptime").split()[0])),
        "battery": next((int(v) for v in batteries if v.isdigit() and int(v) <= 100), None),
        "cpu": round(100 * (1 - (end_idle - idle) / (last - first)), 1) if last > first else None,
        "gpu": int(gpu) / 10 if gpu.isdigit() and int(gpu) <= 1000 else None,
        "memory": [(mem["MemTotal"] - mem["MemAvailable"]) * 1024, mem["MemTotal"] * 1024],
        "storage": [disk.used, disk.total],
        "temperatures": zones,
    }


def controller_sample(path=Path("/tmp/luma_state.json")):
    """Read only the atomic status file already published by the independent controller."""
    try:
        info = path.lstat()
        if not stat.S_ISREG(info.st_mode) or info.st_size > 65536:
            return None
        with os.fdopen(os.open(path, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK), "rb") as stream:
            opened = os.fstat(stream.fileno())
            if not os.path.samestat(info, opened) or opened.st_uid not in (0, os.getuid()):
                return None
            age = time.time() - opened.st_mtime
            if not 0 <= age <= 1:
                return None
            data = json.loads(stream.read(65537))
        if data["running"] is not True or not isinstance(data["phase"], str):
            return None
        angles, rates, volts = (data[k] for k in ("euler_deg", "gyro_rad_s", "vbus_min_max"))
        if not all(isinstance(x, list) for x in (angles, rates, volts)) or len(angles) != 3 or len(rates) != 3 or len(volts) != 2:
            return None
        current = data["iq_med3"]
        if not isinstance(current, dict) or not current:
            return None
        if not all(type(v) in (int, float) and math.isfinite(v) for v in (*angles, *rates, *current.values())):
            return None
        voltage = volts if all(type(v) in (int, float) and math.isfinite(v) and v > 0 for v in volts) and volts[0] <= volts[1] else None
        return dict(
            phase=data["phase"][:64],
            age_ms=round(age * 1000),
            roll=angles[0],
            pitch=angles[1],
            rotation=round(math.hypot(*rates), 3),
            current=max(map(abs, current.values())),
            voltage=voltage,
        )
    except (ValueError, OSError, TypeError, KeyError, OverflowError):
        return None


def diagnostics():
    """Only the network service journal and controller process names are in scope."""
    log = []
    with contextlib.suppress(OSError, subprocess.TimeoutExpired):
        journal = subprocess.run(
            ["/usr/bin/journalctl", "--no-pager", "-q", "-u", "luma-link-watch.service", "-n", "8", "-o", "short-iso"],
            timeout=1,
            capture_output=True,
            text=True,
            errors="replace",
            check=False,
        )
        if journal.returncode == 0:
            log = [line[:300] for line in journal.stdout.splitlines()]
    controllers = set()
    names = ("standing.bringup", "standing.hold", "walking.jetson_walk")
    for path in Path("/proc").glob("[0-9]*/cmdline"):
        with contextlib.suppress(OSError, UnicodeError):
            args = path.read_bytes().decode().split("\0")
            if "python" in Path(args[0]).name:
                for name in names:
                    if name in args or any(arg.endswith(name.replace(".", "/") + ".py") for arg in args):
                        controllers.add(name)
    return {
        "journal": log,
        "controllers": sorted(controllers),
        "markers": [name for name in ("luma_stop", "luma_cmd.json", "luma_cmd.json.processing") if (Path("/tmp") / name).exists()],
    }


def inventory():
    files = [
        LEGACY / "standing/bringup.py",
        LEGACY / "standing/monitor.py",
        LEGACY / "standing/hold.py",
        LEGACY / "walking/jetson_walk.py",
        *sorted((LEGACY / "walking").glob("*.json")),
    ]
    items = []
    for path in files:
        try:
            info = path.lstat()
            if not stat.S_ISREG(info.st_mode) or info.st_size > LIMIT:
                continue
            with os.fdopen(os.open(path, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK), "rb") as stream:
                if not os.path.samestat(info, os.fstat(stream.fileno())):
                    continue
                raw = stream.read(LIMIT + 1)
            if len(raw) != info.st_size:
                continue
        except OSError:
            continue
        item = {"path": str(path.relative_to(LEGACY)), "sha256": digest(raw), "bytes": len(raw)}
        if path.suffix == ".json":
            # Inventory is useful even when a model or actor cannot be parsed.
            with contextlib.suppress(ValueError, RecursionError):
                doc = json.loads(raw)
                if isinstance(doc, dict) and doc.get("format") == "isla-policy" and type(doc.get("version")) is int:
                    meta = {k: doc[k][:96] for k in ("name", "skill", "created") if isinstance(doc.get(k), str)}
                    item["policy"] = dict(meta, schema=doc["version"])
        items.append(item)
    return items


def records():
    path = LEGACY / "results.jsonl"
    if not path.is_file():
        return []
    with path.open("rb") as stream:
        stream.seek(max(0, path.stat().st_size - 65536))
        rows = []
        for line in stream.readlines()[-12:]:
            with contextlib.suppress(ValueError, AttributeError):
                row = json.loads(line)
                rows.append({k: row.get(k) for k in ("stage", "utc", "elapsed_s", "confirmed", "imu_errors", "max_tilt_change_deg")})
        return rows


def inspect_library(db_path: Path):
    """Reading the status of a legacy library must never initialize or migrate it."""
    status = {"programs": [], "events": [], "label": "LUMA-1", "interval": 5}
    if not db_path.is_file():
        return status
    uri = db_path.resolve().as_uri() + "?mode=ro"
    with contextlib.closing(sqlite3.connect(uri, uri=True)) as db:
        db.execute("BEGIN")
        tables = {row[0] for row in db.execute("SELECT name FROM sqlite_master WHERE type='table'")}
        if "settings" in tables:
            row = db.execute("SELECT label, interval FROM settings WHERE id=1").fetchone()
            if row and isinstance(row[0], str) and row[1] in (3, 5, 10, 30):
                status.update(label=row[0], interval=row[1])
        if "programs" in tables:
            for key, name, version, data in db.execute("SELECT id,name,version,payload FROM programs ORDER BY rowid DESC"):
                if digest(data) == key:
                    doc = json.loads(data)
                    del doc["policy"]
                else:
                    doc = dict(name=name, version=version, engine="corrupt", policy_sha256="corrupt", source="Integrity check failed")
                status["programs"].append(dict(id=key, bytes=len(data), **doc))
        if "events" in tables:
            status["events"] = db.execute("SELECT utc,message FROM events ORDER BY rowid DESC LIMIT 30").fetchall()
    return status


def manage(request, root=ROOT):
    op = request["op"]
    if op not in ("status", "store", "remove", "configure", "check"):
        raise ValueError("Unsupported operation")
    db_path = root / "library.sqlite3"
    if op == "status":
        return inspect_library(db_path)
    root.mkdir(mode=0o700, parents=True, exist_ok=True)
    with contextlib.closing(sqlite3.connect(db_path)) as db, db:
        db.executescript("""
            CREATE TABLE IF NOT EXISTS programs(id TEXT PRIMARY KEY, name TEXT, version TEXT, payload BLOB, robot TEXT NOT NULL, UNIQUE(robot,name,version));
            CREATE TABLE IF NOT EXISTS settings(id INTEGER PRIMARY KEY, label TEXT, interval INTEGER);
            CREATE TABLE IF NOT EXISTS events(utc TEXT DEFAULT CURRENT_TIMESTAMP, message TEXT);
        """)
        result = {}
        if op == "configure":
            label, interval = request["label"], request["interval"]
            if not re.fullmatch(r"[\w .-]{1,32}", label) or not label.strip() or type(interval) is not int or interval not in (3, 5, 10, 30):
                raise ValueError("Invalid device settings")
            db.execute("INSERT OR REPLACE INTO settings VALUES(1,?,?)", (label, interval))
            message = f"Display name {label}, refresh {interval} s"
        elif op == "store":
            package = request["package"]
            validate(package)
            data = encode(package)
            key = digest(data)
            # Older shelves contain only LUMA-1 programs. Upgrade on a write,
            # keeping the original bytes, keys and insertion order in one transaction.
            db.execute("BEGIN IMMEDIATE")
            if not any(row[1] == "robot" for row in db.execute("PRAGMA table_info(programs)")):
                db.execute("ALTER TABLE programs RENAME TO previous_programs")
                db.execute("CREATE TABLE programs(id TEXT PRIMARY KEY, name TEXT, version TEXT, payload BLOB, robot TEXT NOT NULL, UNIQUE(robot,name,version))")
                db.execute("INSERT INTO programs SELECT id,name,version,payload,'luma_1' FROM previous_programs ORDER BY rowid")
                db.execute("DROP TABLE previous_programs")
            db.execute("INSERT INTO programs VALUES(?,?,?,?,?)", (key, package["name"], package["version"], data, package["robot"]))
            message = f"Stored {package['name']} {package['version']} for offline review"
        else:
            key = request["id"]
            row = db.execute("SELECT payload FROM programs WHERE id=?", (key,)).fetchone()
            if not row or digest(row[0]) != key:
                raise ValueError("Missing or corrupt package")
            package = json.loads(row[0])
            title = f"{package['name']} {package['version']}"
            if op == "remove":
                db.execute("DELETE FROM programs WHERE id=?", (key,))
                message = f"Removed review copy of {title}"
            else:
                check = inference(package)
                message = f"Actor check · {title} · {check['samples']} samples, {check['outputs']} outputs, RMS {check['rms']}"
                result["inference"] = check
                if "expected_outputs" in request:
                    result["matched"] = request["expected_outputs"] == check["outputs_sha256"]
                    count = check["samples"] * check["outputs"]
                    if result["matched"]:
                        message += f" · All {count} values match the laptop to four decimal places."
                    else:
                        message += " · Outputs differ from the laptop at four decimal places."
                else:
                    message += " · No matching laptop reference supplied."
        db.execute("INSERT INTO events(message) VALUES(?)", (message,))
        return {"message": message, **result}


def main():
    os.umask(0o077)
    request = json.loads(sys.stdin.buffer.read(LIMIT + 1024))
    if request["op"] == "probe":
        return {"inference": inference(request["package"])}
    result = manage(request)
    if request["op"] == "status":
        result.update(telemetry(), **diagnostics(), inventory=inventory(), records=records(), sample=controller_sample())
    return result


if __name__ == "__main__":
    print(json.dumps(main(), allow_nan=False))
