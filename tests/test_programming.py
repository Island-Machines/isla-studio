"""A portable classroom program is data for the private simulator. No live link is involved."""

import json
import shutil
import sqlite3

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

from isla_rl import paths
from isla_rl.runtime import manager
from isla_rl.server import device, motions

API = "/api/motions"
ARM = "studio_arm"
DOG = "studio_quadruped"
SAMPLE = """# A shorter reach on the second pass
reach = 35
for i in range(2):
    move("elbow", reach - 10 * i, 0.6)
    if position("elbow") > 12:
        pose({"wrist": 10, "gripper": 30}, 0.4)
    else:
        wait(0.2)
    log(position("gripper"))
    home(0.6)
"""
DRAFT = dict(robot=ARM, source="joints", code=SAMPLE)
SAVED = dict(name="reach", version="1.0.0", **DRAFT)


@pytest.fixture
def client(tmp_path, monkeypatch):
    shutil.copytree(paths.EXAMPLES / "runs/luma1-walk", tmp_path / "runs/luma1-walk")
    monkeypatch.setattr(paths, "RUNS", tmp_path / "runs")
    monkeypatch.setattr(paths, "SETTINGS", tmp_path / "settings")
    monkeypatch.setattr(device, "request", lambda _: pytest.fail("unexpected device access"))
    app = FastAPI()
    app.include_router(motions.router)
    with TestClient(app, base_url="http://localhost", client=("127.0.0.1", 5000)) as c:
        yield c


def test_workspace_context(client):
    arm = client.get(f"{API}/workspace/{ARM}").json()
    assert arm["fixed_base"] and not arm["feet"] and not arm["runs"]
    assert arm["joints"]["gripper"] == {"unit": "mm", "low": 0, "high": 65, "home": 0}
    assert arm["joints"]["elbow"]["unit"] == "deg"
    dog = client.get(f"{API}/workspace/{DOG}").json()
    assert len(dog["feet"]) == 4 and not dog["fixed_base"]
    luma = client.get(API + "/workspace/luma_1").json()
    assert luma["runs"]["luma1-walk"]["commands"]["turning"] == 0.8
    assert client.get(API + "/workspace/missing").status_code == 404


def test_conditional_loop_is_physics_driven_and_ephemeral(client):
    recipe = client.post(API + "/check", json=DRAFT)
    assert recipe.is_success, recipe.text
    assert recipe.json()["duration_ms"] == 3200
    assert recipe.json()["steps"] is None  # Preserve the original source of advanced programs.
    r = client.post(API + "/preview", json=DRAFT)
    assert r.is_success, r.text[:180]
    result = r.json()
    assert result["passed"] and result["frames"][-1][0] == 3.2 and len(result["frames"][0][4]) == 5
    assert len({row[0] for row in result["frames"]}) == len(result["frames"])
    assert result["fixed_base"]
    assert "distance_mm" not in result
    trace = result["trace"]
    assert [e["line"] for e in trace] == [4, 5, 6, 9, 10] * 2
    assert all(e["value"] > 20 for e in trace if e["action"] == "log")
    assert all(e["taken"] for e in trace if e["action"] == "if")
    assert not motions.history()
    assert [p["id"] for p in client.get(API).json()["programs"]] == ["stand", "five"]


def test_simple_pose_returns_an_editable_step_without_losing_advanced_source(client):
    def steps(code):
        report = client.post(API + "/check", json=dict(DRAFT, code=code))
        assert report.status_code == 200, report.text
        return report.json()["steps"]

    pose = 'pose({"wrist": -30, "gripper": 14.5}, 0.4)'
    assert steps(pose) == [dict(action="pose", targets={"wrist": -30, "gripper": 14.5}, seconds=0.4)]
    assert steps(pose + " # Try two joints") is None
    assert steps(pose.replace("14.5", "10 + 4.5")) is None
    assert steps("size = 5\n" + pose.replace("14.5", "size")) is None


def test_step_sequence_returns_editable_fields_and_true_false_branches(client):
    code = 'move("shoulder", 20, 0.4)\nwait(0.2)\nhome(0.8)\n'
    steps = client.post(API + "/check", json=dict(DRAFT, code=code)).json()["steps"]
    assert steps[0] == dict(action="move", joint="shoulder", target=20, seconds=0.4)
    assert steps[-1] == dict(action="home", seconds=0.8)
    answer = client.post(API + "/preview", json=dict(DRAFT, code='if position("wrist") > 1:\n    wait(0.5)\nelse:\n    wait(0.2)'))
    assert [e["line"] for e in answer.json()["trace"]] == [1, 4]


@pytest.mark.parametrize(
    ("code", "line"),
    [
        ("import os", 1),
        ("open('file')", 1),
        ("wait(1)\ncontroller.arm()", 2),
        ("wait(float('nan'))", 1),
        ("speed = 1 / 0\nwait(speed)", 1),
        ("while True:\n    wait(1)", 1),
        ("for i in range(9999):\n    wait(0.1)", 1),
        ("for i in range(10):\n    for j in range(10):\n        for k in range(10):\n            wait(0.1)", 4),
        ("wait(15)\nwait(12)\nwait(12)", 3),
        ("wait(0.019)", 1),
        ("if position('wrist') > 500:\n    move('gripper', 99, .5)\nelse:\n    wait(.5)", 2),
        ("move('elbow', 66, .2)", 1),
        ("pose({'gripper': 10, 'gripper': 0}, .5)", 1),
        ("move('missing', 0, .5)", 1),
        ("drive(.5, forward=.2)", 1),
        ("log(tilt())\nwait(0.5)", 1),
        ("if position('wrist') > 1:\n    wait(1)", 1),
        ("wait(True)", 1),
        ("wait(", 1),
        ("wait(0.2)\n# " + "x" * 9000, 1),
    ],
)
def test_bad_program_has_line_number_and_no_side_effects(client, code, line):
    r = client.post(API + "/check", json=dict(DRAFT, code=code))
    assert r.status_code == 422 and f"Line {line}" in r.json()["detail"]
    assert client.post(API + "/preview", json=dict(DRAFT, code=code)).status_code == 422
    assert client.post(API, json=dict(SAVED, code=code)).status_code == 422
    assert not (paths.SETTINGS / "motions/library.sqlite3").exists()


def test_immutable_program_import_clone_and_robot_identity(client):
    reply = client.post(API, json=SAVED)
    assert reply.is_success, reply.text
    key = reply.json()["id"]
    doc = client.get(f"{API}/{key}/package").json()
    assert doc["schema"] == "island-motion/2" and doc["code"] == SAMPLE
    assert manager.digest(manager.encode(doc)) == key
    assert doc["robot"] == ARM and not doc["policy"]
    assert client.post(API + "/import", json=doc).json()["id"] == key
    for bad in ({"duration_ms": 100}, {"robot": DOG}, {"code": "open('x')"}, {"engine": "studio"}, {"design": {"x": 5}}):
        assert client.post(API + "/import", json={**doc, **bad}).status_code == 422
    assert client.post(API, json=SAVED).status_code == 409
    assert client.post(API, json=dict(SAVED, robot=DOG, code="wait(0.4)\nlog(foot_load('rear_left'))")).is_success
    assert client.post(f"{API}/{key}/simulate", json={}).json()["passed"]
    data = client.get(API).json()["programs"]
    arm = next(item for item in data if item["id"] == key)
    assert arm["robot"] == ARM and arm["history"][0]["passed"] and arm["code"] == SAMPLE
    assert client.post(API + "/device", json={"op": "store", "id": key}).status_code == 422


def test_policy_program_preserves_snapshot_and_respects_capabilities(client):
    spec = dict(SAVED, robot="luma_1", source="run/luma1-walk", code="drive(0.6, forward=0.18)\nlog(tilt())\nwait(.4)")
    for bad in ({"robot": DOG}, {"code": "drive(1, turn=1.5)"}, {"code": "move('elbow', 10, 1)"}, {"code": "jump(1)"}):
        assert client.post(API, json={**spec, **bad}).status_code == 422
    key = client.post(API, json=spec).json()["id"]
    saved = client.get(f"{API}/{key}/package").json()
    shutil.rmtree(paths.RUNS)
    view = client.get(f"{API}/workspace/luma_1?snapshot={key}").json()
    assert not view["runs"] and view["snapshot"]["commands"]["turning"] == 0.8
    assert client.get(f"{API}/workspace/{DOG}?snapshot={key}").status_code == 422
    revised = dict(spec, source="snapshot/" + key, version="1.0.1", code="drive(0.6, turn=.12)")
    newer = client.post(API, json=revised).json()["id"]
    assert client.get(f"{API}/{newer}/package").json()["policy_sha256"] == saved["policy_sha256"]
    r = client.post(f"{API}/{key}/simulate", json={}).json()
    assert r["passed"] and r["distance_mm"] > 1
    assert [e["action"] for e in r["trace"]] == ["drive", "log", "wait"]


def test_existing_library_preserves_v1_on_first_v2_save(client):
    original = motions.package("reach", "1.0.0", "run/luma1-walk", 1200, [0.2, 0.0, 0.0])
    raw = manager.encode(original)
    key = manager.digest(raw)
    root = motions.root()
    root.mkdir(parents=True)
    with sqlite3.connect(root / "library.sqlite3") as db:
        db.execute("CREATE TABLE programs(id TEXT PRIMARY KEY,name TEXT,version TEXT,payload BLOB, UNIQUE(name,version))")
        db.execute("INSERT INTO programs VALUES(?,?,?,?)", (key, "reach", "1.0.0", raw))
    assert client.post(API, json=SAVED).is_success
    assert json.loads(client.get(f"{API}/{key}/package").content) == original
    assert client.post(f"{API}/{key}/simulate", json={}).json()["passed"]


def test_private_drive_matches_recorded_program(client):
    spec = {"robot": "studio_rover", "source": "joints"}
    with client.websocket_connect("ws://localhost" + API + "/practice", headers={"origin": "http://localhost"}) as ws:
        ws.send_json(spec)
        hello = ws.receive_json()
        assert hello["commands"]["sideways"] == 0
        assert hello["frames"][0][0] == 0
        frames = hello["frames"]
        for command in [[0.25, 0, 0], [0.25, 0, 0], [0.1, 0, 0.8], [0, 0, 0]]:
            ws.send_json(command)
            result = ws.receive_json()
            assert result["passed"] and not result["complete"]
            frames.extend(result["frames"])
        assert result["elapsed_s"] == 0.7
        assert result["recording"] == [
            dict(action="drive", seconds=0.2, forward=0.25, left=0, turn=0),
            dict(action="drive", seconds=0.1, forward=0.1, left=0, turn=0.8),
            dict(action="wait", seconds=0.4),
        ]
    full = client.post(f"{API}/preview", json={**spec, "code": "drive(.2, forward=.25)\ndrive(.1, forward=.1, turn=.8)\nwait(.4)"}).json()
    assert frames[-1] == full["frames"][-1]
    assert full["heading_deg"] == result["heading_deg"]
    assert frames[0][5] == [0, 0, 0]
    forward, left, heading = frames[-1][5]
    assert forward > 30 and left >= 0 and heading == result["heading_deg"]
    assert not (motions.root() / "library.sqlite3").exists()


def test_practice_uses_policy_only_when_compatible(client):
    with client.websocket_connect("ws://localhost" + API + "/practice") as ws:
        ws.send_json({"robot": "luma_1", "source": "run/luma1-walk"})
        assert ws.receive_json()["commands"]["turning"] == 0.8
        ws.send_json([0.1, 0.05, 0])
        assert ws.receive_json()["elapsed_s"] == 0.1
        ws.send_json([1, 0, 0])
        assert "forward" in ws.receive_json()["error"]


def test_practice_rejects_other_origins_and_unsupported_robots(client):
    from starlette.websockets import WebSocketDisconnect

    with pytest.raises(WebSocketDisconnect), client.websocket_connect("ws://localhost" + API + "/practice", headers={"origin": "https://elsewhere.example"}):
        pytest.fail("wrong origin was accepted")
    for robot, command in [("studio_arm", None), ("studio_rover", [0, 0.1, 0]), ("studio_rover", [True, 0, 0]), ("studio_rover", {"type": "hw.jump"})]:
        with client.websocket_connect("ws://localhost" + API + "/practice") as ws:
            ws.send_json({"robot": robot, "source": "joints"})
            if command is not None:
                assert ws.receive_json()["commands"]
                ws.send_json(command)
            assert ws.receive_json()["error"]


def test_inspecting_existing_shelf_is_read_only_and_offers_versions(client):
    key = client.post(API, json=SAVED).json()["id"]
    db = motions.root() / "library.sqlite3"
    with sqlite3.connect(db) as connection:
        connection.execute("DROP TABLE events")
        connection.execute("DROP TABLE settings")
    original = db.read_bytes()
    assert manager.manage({"op": "status"}, motions.root())["programs"][0]["id"] == key
    assert db.read_bytes() == original
    assert client.get(f"{API}/workspace/{ARM}").json()["versions"] == {"reach": ["1.0.0"]}
    assert client.get(f"{API}/workspace/{DOG}").json()["versions"] == {}
    assert db.read_bytes() == original


def test_classroom_guide_programs_pass_the_editor_checker(client):
    import re
    from pathlib import Path

    guide = (Path(__file__).parents[1] / "docs/programming.md").read_text(encoding="utf-8")
    examples = re.findall(r"<!-- program (\S+) (\S+) -->\n```python\n(.*?)\n```", guide, re.DOTALL)
    assert {robot for robot, _, _ in examples} == {ARM, DOG, "studio_rover", "luma_1"}
    for robot, source, code in examples:
        checked = client.post(API + "/check", json=dict(robot=robot, source=source, code=code))
        assert checked.is_success, (robot, checked.text)
        assert 100 <= checked.json()["duration_ms"] <= 30000
