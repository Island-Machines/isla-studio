"""Bringing robots into the hangar: MJCF with meshes, URDF without actuators, and refusals."""

from __future__ import annotations

import numpy as np
import pytest

from isla_rl.learn.env import PracticeRobots
from isla_rl.learn.skills import TrainingSetup
from isla_rl.robot import importer
from isla_rl.robot.build import build
from isla_rl.robot.card import card
from isla_rl.robot.profile import RobotProfile
from isla_rl.sim.session import LiveSession

from .models import arm_urdf, biped_urdf, mjcf_biped, quadruped, ros_package


def test_urdf_biped(hangar, tmp_path):
    profile = importer.import_robot(biped_urdf(tmp_path), name="Test Biped")
    data = profile.data
    assert profile.id == "test_biped" and (hangar / "test_biped" / "robot.json").exists()
    assert data["frame"] == {"forward": "+x", "left": "+y"}
    assert {f["side"]: f["body"] for f in data["feet"]} == {"left": "left_foot", "right": "right_foot"}
    assert len(data["motors"]) == 6
    assert {t["peak_torque"] for t in data["actuator_types"].values()} == {40.0, 20.0}  # The URDF's effort limits.
    assert {m["group"] for m in data["motors"]} == {"left_leg", "right_leg"}
    built = build(profile)
    assert built.model.nq == 7 + 6
    assert built.info.total_mass == pytest.approx(11.0)
    assert built.info.height == pytest.approx(0.73, abs=0.01)


def test_ros_package_meshes_are_found_and_copied(hangar, tmp_path):
    source = ros_package(tmp_path)
    profile = importer.import_robot(source, robot_id="ros_biped")
    assert [p.name for p in (hangar / "ros_biped" / "source" / "meshes").iterdir()] == ["foot.stl"]
    assert not [p for p in source.parent.iterdir() if p.name != "biped.urdf"]  # Nothing written beside the source.
    assert build(profile).info.total_mass == pytest.approx(11.0)


def test_feet_without_side_names_face_their_toes(hangar, tmp_path):
    profile = importer.import_robot(biped_urdf(tmp_path, named_sides=False), robot_id="unnamed")
    assert profile.data["frame"]["forward"] == "+x"
    assert {f["side"]: f["body"] for f in profile.data["feet"]} == {"left": "a_foot", "right": "b_foot"}


def test_arm_stays_mounted_and_can_move(hangar, tmp_path):
    arm = importer.import_robot(arm_urdf(tmp_path))
    sim = LiveSession(arm)
    assert arm.fixed_base and not arm.feet and not sim.gantry
    assert sim.model.nq == 2 and card(arm)["dof"] == 2 and card(arm)["fixed_base"]
    base = sim.data.xpos[sim.base].copy()
    sim.set_targets({"elbow": 0.4})
    for _ in range(400):
        sim.step_offline()
    assert sim.data.joint("elbow").qpos[0] > 0.2
    np.testing.assert_equal(base, sim.data.xpos[sim.base])
    sim.set_gantry(True)
    assert not sim.gantry
    with pytest.raises(ValueError, match="feet"):
        build(arm, purpose="train")


def test_four_foot_sensors_and_diagonal_practice(hangar, tmp_path):
    dog = importer.import_robot(quadruped(tmp_path))
    assert not dog.fixed_base
    # The learner alternates even and odd feet. Diagonally opposite feet share a phase.
    assert [f["side"] for f in dog.feet] == ["front_left", "front_right", "rear_right", "rear_left"]
    assert card(dog)["feet"] == 4
    sim = LiveSession(dog)
    assert len(sim.frame()["touch"]) == 4
    practice = PracticeRobots(dog, TrainingSetup(robot=dog.id, skill="walk", robots=4), "cpu", threads=1)
    try:
        practice.reset()
        for _ in range(4):
            result = practice.step(np.zeros((4, len(practice.joints))))
            assert all(np.isfinite(np.asarray(part, dtype=float)).all() for part in result[:3])
    finally:
        practice.close()


def test_import_mount_override_and_rejection_are_atomic(hangar, tmp_path):
    with pytest.raises(importer.ImportProblem, match="free joint"):
        importer.import_robot(quadruped(tmp_path), mount="fixed")
    assert not any(hangar.iterdir())
    fixed = importer.import_robot(biped_urdf(tmp_path), mount="fixed")
    assert fixed.fixed_base and not fixed.feet
    assert build(fixed).model.nq == 6


def test_mjcf_with_meshes_keyframe_and_servos(hangar, tmp_path):
    profile = importer.import_robot(mjcf_biped(tmp_path), robot_id="mjcf_biped")
    data = profile.data
    assert data["frame"] == {"forward": "-y", "left": "+x"}
    assert data["stand"] == {"keyframe": "home_stand"}
    assert data["imu_site"] == "torso_imu" and data["torso"] == "pelvis"
    assert len(data["motors"]) == 6
    assert {(t["peak_torque"], t["kp"]) for t in data["actuator_types"].values()} == {(40.0, 60.0), (40.0, 80.0), (40.0, 30.0)}
    assert [p.name for p in (hangar / "mjcf_biped" / "source" / "meshes").glob("*.stl")] == ["foot.stl"]
    assert build(profile).info.total_mass == pytest.approx(11.0)


def test_names_are_unique(hangar, tmp_path):
    importer.import_robot(biped_urdf(tmp_path), robot_id="twin")
    with pytest.raises(importer.ImportProblem, match="already holds"):
        importer.import_robot(biped_urdf(tmp_path), robot_id="twin")


def test_missing_and_wrong_files(hangar, tmp_path):
    with pytest.raises(importer.ImportProblem, match="No model"):
        importer.import_robot(tmp_path / "nothing.xml")
    text = tmp_path / "notes.txt"
    text.write_text("hello", encoding="utf-8")
    with pytest.raises(importer.ImportProblem, match="MJCF"):
        importer.import_robot(text)


def test_card_blueprint():
    entry = card(RobotProfile.load("luma_1"))
    assert entry["motors"] == len(entry["blueprint"]["motors"]) == 19
    assert len(entry["blueprint"]["parts"]) > 50
    _, low_z, _, high_z = entry["blueprint"]["bounds"]
    assert high_z == pytest.approx(entry["height"], abs=0.02) and low_z == pytest.approx(0.0, abs=0.01)
    assert not entry["stands_alone"]  # Passive ankles: it needs a policy to balance.


@pytest.mark.parametrize("name, expected", [("kinetic_mk1", "Kinetic MK1"), ("my-robot", "My Robot"), ("humanoid", "Humanoid")])
def test_pretty_names(name, expected):
    assert importer.pretty(name) == expected


def test_fixed_slide_reports_real_position_limits_and_units(hangar, tmp_path):
    source = tmp_path / "lift.xml"
    source.write_text("""<mujoco model="lift"><worldbody>
    <body name="base"><geom type="box" size=".3 .3 .01"/>
    <body name="table" pos="0 0 .1"><joint name="elevator" type="slide" range="0 .16"/>
    <geom type="box" size=".25 .25 .05" mass="1"/></body></body></worldbody>
    <actuator><position joint="elevator" kp="50" kv="2" ctrlrange=".02 .1" forcerange="-20 20"/></actuator></mujoco>""")
    lift = importer.import_robot(source)
    assert lift.fixed_base
    joint = build(lift).info.motors[0]
    assert (joint.low, joint.high) == pytest.approx((0.02, 0.1))
    assert lift.actuator_types[joint.type]["label"].startswith("20 N,")


def test_mjcf_preserves_fixed_base_even_when_grippers_are_lowest(hangar, tmp_path):
    source = tmp_path / "two-fingers.xml"
    source.write_text("""<mujoco><worldbody><body name="ceiling" pos="0 0 1"><geom type="box" size=".3 .1 .1"/>
      <body name="left" pos="0 .05 -.2"><joint name="a" type="slide" range="0 .1"/><geom size=".02"/></body>
      <body name="right" pos="0 -.05 -.2"><joint name="b" type="slide" range="0 .1"/><geom size=".02"/></body>
    </body></worldbody></mujoco>""")
    assert importer.import_robot(source).fixed_base


def test_geared_servo_normalizes_to_joint_space(hangar, tmp_path):
    source = tmp_path / "wrist.xml"
    source.write_text("""<mujoco><worldbody><body name="base"><geom type="box" size=".2 .2 .04"/>
      <body name="tool" pos="0 0 .21"><joint name="wrist" type="hinge" range="-45 45"/><geom size=".05"/></body>
      </body></worldbody><actuator><position joint="wrist" gear="-2" kp="10" kv="1" ctrlrange="-1 2" forcerange="-5 5"/></actuator>
      </mujoco>""")
    built = build(importer.import_robot(source))
    motor = built.info.motors[0]
    assert (motor.low, motor.high) == pytest.approx((-np.pi / 4, .5))
    assert (motor.kp, motor.kd, motor.peak_torque) == pytest.approx((40, 4, 10))
    assert built.model.actuator_gear[0, 0] == 1
