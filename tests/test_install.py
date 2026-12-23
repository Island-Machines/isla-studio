"""The Jetson installer, written into a scratch folder. Nothing is started and nothing needs a robot."""

import getpass
import os
import shutil
import subprocess as sp
from pathlib import Path

import pytest

ROOT = Path(__file__).parents[1]
pytestmark = pytest.mark.skipif(os.name != "posix" or not shutil.which("ip"), reason="Linux only")


def package(tmp_path):
    folder = tmp_path / "package"
    shutil.copytree(ROOT / "packaging/jetson", folder)
    for name in ("luma_bridge.py", "island_feedback.py"):
        shutil.copy(ROOT / "python" / name, folder)
    fake = folder / "island-runtime"
    fake.write_text("#!/bin/sh\necho 'island-runtime serve | pair' >&2; exit 1\n")
    fake.chmod(0o755)
    return folder


def install(folder, target, *args):
    env = dict(os.environ, ISLAND_TEST_ROOT=str(target), ISLAND_ADDRESS="127.0.0.1")
    return sp.run([folder / "install.sh", *args], env=env, capture_output=True, text=True)


def test_motion_is_off_until_it_is_allowed(tmp_path):
    folder, target = package(tmp_path), tmp_path / "root"
    result = install(folder, target)
    assert result.returncode == 0, result.stderr
    unit = (target / "etc/systemd/system/island-runtime.service").read_text()
    assert "ISLAND_ALLOW_MOTION=0" in unit and "User=" + getpass.getuser() in unit and "@" not in unit
    assert (target / "opt/island-runtime/luma_bridge.py").exists()

    assert "No movement folder" in install(folder, target, "--allow-motion", str(tmp_path)).stdout
    (tmp_path / "robot/movement").mkdir(parents=True)
    (tmp_path / "robot/movement/__main__.py").touch()
    assert install(folder, target, "--allow-motion", str(tmp_path / "robot")).returncode == 0
    unit = (target / "etc/systemd/system/island-runtime.service").read_text()
    assert "ISLAND_ALLOW_MOTION=1" in unit and f"ISLAND_MOVEMENT_DIR={tmp_path}/robot" in unit
