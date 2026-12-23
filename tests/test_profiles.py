"""A mesh-free, fixed-base fixture independent of the Luma-1 kinematic layout."""

import json
import sys
from pathlib import Path

import mujoco as mj
import numpy as np
import pytest

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root / "tools"))
sys.path.insert(0, str(root / "python"))

import island
from prepare_profile import prepare


def test_external_profile(monkeypatch, tmp_path):
    folder = tmp_path / "hinge-test"
    folder.mkdir()
    profile = {
        "id": "hinge-test",
        "name": "Fixture",
        "schema": 1,
        "maker": "Tests",
        "version": "1.0.0",
        "motorMeshes": {"shell": "pivot"},
    }
    (folder / "profile.json").write_text(json.dumps(profile))
    (folder / "model.xml").write_text("""<mujoco model="fixture"><worldbody>
        <geom name="floor" type="plane" size="3 3 .1"/>
        <body pos="0 0 .5">
          <joint name="pivot" type="hinge" axis="0 1 0" range="-55 55"/>
          <geom name="shell" type="cylinder" size=".05 .04"/>
          <geom name="arm" type="capsule" size=".02 .12" pos="0 0 .18"/>
          <body pos="0 0 .34">
            <joint name="tip" type="hinge" axis="1 0 0"/>
            <geom name="tip_geometry" type="box" size=".01 .02 .03"/>
          </body>
        </body>
    </worldbody><actuator><position joint="pivot" name="axis" kp="12"/></actuator></mujoco>""")
    prepare(folder)
    rig = json.loads((folder / "rig.json").read_text())
    assert [j["parent"] for j in rig["joints"]] == [-1, 0]
    assert [p["motor"] for p in rig["parts"]] == ["pivot", None, None]
    assert all(p["lines"] > 0 for p in rig["parts"])
    assert rig["bytes"] == (folder / "scene.bin").stat().st_size
    assert rig["joints"][0]["limits"][1] == pytest.approx(np.deg2rad(55))
    monkeypatch.setattr(island, "profile", folder)
    model = island.model()
    data = mj.MjData(model)
    data.ctrl[0] = 0.1
    mj.mj_step(model, data, nstep=8)
    assert data.qpos[0] > 0
    profile["motorMeshes"] = {"shell": "missing"}
    (folder / "profile.json").write_text(json.dumps(profile))
    with pytest.raises(ValueError, match="Unknown motor mapping"):
        prepare(folder)
