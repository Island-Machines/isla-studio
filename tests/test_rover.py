"""Differential drive is a velocity source. Measured motion comes from contacts in MuJoCo."""

import math
from pathlib import Path

import numpy as np
import pytest

from isla_rl import paths
from isla_rl.robot import importer
from isla_rl.robot.profile import RobotProfile
from isla_rl.server import programs
from isla_rl.sim.rehearsal import rehearse


def compile_rover(code, robot="studio_rover"):
    return programs.draft(robot, "joints", code, None)


def test_rover_feedback_and_stop():
    doc, plan, profile, policy = compile_rover('drive(1.0, forward=0.2)\nwait(.6)\nlog(distance())\nlog(velocity("left_wheel"))')
    context = programs.workspace(profile)
    assert context["drive"]["track_m"] == pytest.approx(0.28)
    assert context["drive"]["radius_m"] == pytest.approx(0.055)
    assert context["drive"]["commands"]["sideways"] == 0 and not context["feet"]
    assert profile.simulation_only
    result = rehearse(profile, doc["design"], policy, plan)
    assert result["passed"] and not result["supported"]
    assert result["distance_mm"] == pytest.approx(200, abs=18)
    assert result["frames"][-1][4][0] > 0.18  # Forward in +X
    assert result["trace"][-2]["value"] == pytest.approx(0.2, abs=0.02)
    assert abs(result["trace"][-1]["value"]) < 0.01
    assert abs(result["heading_deg"]) < 1
    assert max(np.diff([f[0] for f in result["frames"]])) < 0.041
    assert programs.verify(doc)[0].duration_ms == 1600


def test_rover_turn_and_repeat():
    doc, plan, profile, actor = compile_rover("for i in range(2):\n    drive(1, turn=0.8)\n    wait(.4)\nlog(heading())")
    result = rehearse(profile, doc["design"], actor, plan)
    assert result["passed"] and result["distance_mm"] < 15
    assert result["heading_deg"] == pytest.approx(math.degrees(1.6), abs=8)
    assert result["trace"][-1]["value"] == pytest.approx(result["heading_deg"], abs=0.05)


@pytest.mark.parametrize("bad", ["drive(1, left=.1)", "drive(1, forward=2)", 'move("right_wheel",20,1)', "home(.4)", 'log(foot_load("left"))\nwait(.5)'])
def test_wheel_commands_checked(bad):
    with pytest.raises(ValueError, match="Line 1"):
        compile_rover(bad)


def test_import_wheels_and_direction(hangar, tmp_path: Path):
    model = paths.ROOT / "robots/studio_rover/source/model.xml"
    flipped = tmp_path / "rover.xml"
    flipped.write_text(model.read_text().replace('name="right_wheel" axis="0 1 0"', 'name="right_wheel" axis="0 -1 0"'))
    profile = importer.import_robot(flipped, mount="wheels", robot_id="rover1")
    assert profile.data["drive"]["right"]["sign"] == -1
    assert not profile.fixed_base and not profile.feet
    assert profile.simulation_only
    doc, plan, robot, actor = compile_rover("drive(1.2, forward=.15)\nwait(.4)", profile.id)
    result = rehearse(robot, doc["design"], actor, plan)
    assert result["frames"][-1][4][0] == pytest.approx(0.18, abs=0.025)
    assert abs(result["heading_deg"]) < 2
    assert importer.import_robot(model, robot_id="rover2").data["drive"]["track_m"] == pytest.approx(0.28)
    with pytest.raises(importer.ImportProblem, match="wheel"):
        importer.import_robot(paths.ROOT / "robots/studio_arm/source/model.xml", mount="wheels", robot_id="bad")
    assert not (hangar / "bad").exists()
    assert RobotProfile.load("rover1").data["drive"] == profile.data["drive"]
