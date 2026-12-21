"""Access only the paired Jetson over its existing verified SSH connection."""

from __future__ import annotations

import base64
import io
import json
import shlex
import subprocess
import time
import zipfile
from functools import lru_cache
from pathlib import Path

from ..runtime import manager


@lru_cache(maxsize=1)
def runtime_bundle():
    """The isolated process includes Studio's actor implementation, no hardware modules."""
    root = Path(manager.__file__).parents[1]
    out = io.BytesIO()
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as archive:
        files = {"__main__.py": Path(manager.__file__).read_bytes(), "isla_rl/__init__.py": b"", "isla_rl/learn/__init__.py": b""}
        for name in ("policy", "device", "network"):
            path = f"learn/{name}.py"
            files[f"isla_rl/{path}"] = (root / path).read_bytes()
        for filename, data in files.items():
            # Fixed metadata makes a repeat build identifiable by digest.
            info = zipfile.ZipInfo(filename)
            info.create_system = 3
            archive.writestr(info, data, compress_type=zipfile.ZIP_DEFLATED)
    return out.getvalue()


def request(doc):
    # Never interpolate a user value into the command. Only trusted Studio source
    # is executable. Packages and settings travel separately over stdin as JSON.
    if doc["op"] in ("check", "probe"):
        source = f"""import base64,runpy,tempfile
with tempfile.TemporaryDirectory() as folder:
    path=folder+'/runtime.pyz'
    with open(path,'wb') as file:
        file.write(base64.b64decode({base64.b64encode(runtime_bundle())!r}))
    runpy.run_path(path,run_name='__main__')"""
    else:
        source = Path(manager.__file__).read_text()
    command = 'test "$(hostname)" = luma-1 && OPENBLAS_NUM_THREADS=1 /usr/bin/python3 -IB -c ' + shlex.quote(source)
    start = time.monotonic()
    reply = subprocess.run(
        [
            "ssh",
            "-T",
            "-oBatchMode=yes",
            "-oStrictHostKeyChecking=yes",
            "-oUpdateHostKeys=no",
            "-oClearAllForwardings=yes",
            "-oConnectTimeout=4",
            "-oForwardAgent=no",
            "-oForwardX11=no",
            "luma-wifi",
            command,
        ],
        input=manager.encode(doc),
        capture_output=True,
        timeout=10,
        check=False,
    )
    if reply.returncode:
        if b"UNIQUE constraint failed" in reply.stderr:
            raise ValueError("That program version is already stored.")
        if reply.returncode == 255:
            raise ConnectionError("Cannot reach the paired luma-wifi host. Check Wi-Fi and the verified SSH connection.")
        raise ValueError("The Jetson could not complete the request. Refresh the device inventory.")
    result = json.loads(reply.stdout)
    result["request_ms"] = round(1000 * (time.monotonic() - start))
    return result
