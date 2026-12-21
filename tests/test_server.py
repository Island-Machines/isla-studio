"""The web app's API: status, the hangar, switching robots, importing."""

from __future__ import annotations

import pytest
from fastapi.testclient import TestClient

from isla_rl import paths
from isla_rl.learn.skills import TrainingSetup
from isla_rl.learn.trainer import create_run
from isla_rl.robot import importer
from isla_rl.robot.profile import RobotProfile
from isla_rl.server.app import create_app

from .models import biped_urdf, mjcf_biped


@pytest.fixture
def client():
    with TestClient(create_app("luma_1")) as c:
        yield c


@pytest.fixture
def two_robots(hangar, tmp_path):
    """A hangar of two small robots, so switching between them is quick."""
    importer.import_robot(biped_urdf(tmp_path), robot_id="biped_a")
    importer.import_robot(mjcf_biped(tmp_path / "b"), robot_id="biped_b")
    with TestClient(create_app("biped_a")) as c:
        yield c


def test_status(client):
    status = client.get("/api/status").json()
    assert status["robot"] == "luma_1" and status["mujoco"].startswith("3.")


def test_hangar_cards(client):
    cards = client.get("/api/robots").json()
    assert cards[0]["id"] == "luma_1" and cards[0]["active"] and not cards[0]["imported"]
    for c in cards:
        assert c["blueprint"]["parts"] and len(c["blueprint"]["motors"]) == c["motors"]


def test_any_robot_can_be_looked_at(two_robots):
    meta = two_robots.get("/api/robots/biped_b/meta").json()
    assert meta["nq"] == 13 and meta["robot"]["id"] == "biped_b"
    assert len(two_robots.get("/api/robots/biped_b/meshes.bin").content) > 12
    analysis = two_robots.post("/api/robots/biped_b/analysis", json={"design": {}}).json()
    assert "unaided" in analysis["standing"]


def test_switching_robots(two_robots):
    assert two_robots.post("/api/robots/biped_b/activate").json()["robot"] == "biped_b"
    assert two_robots.get("/api/status").json()["robot"] == "biped_b"
    cards = {c["id"]: c for c in two_robots.get("/api/robots").json()}
    assert cards["biped_b"]["active"] and not cards["biped_a"]["active"]
    assert two_robots.post("/api/robots/biped_a/activate").status_code == 200
    assert two_robots.get("/api/robots/nobody/meta").status_code == 404


def test_removing_a_robot(two_robots, hangar):
    answer = two_robots.delete("/api/robots/biped_a")
    assert answer.status_code == 400 and "loaded" in answer.json()["detail"]  # The loaded one stays.
    assert two_robots.delete("/api/robots/biped_b").status_code == 200
    assert not (hangar / "biped_b").exists()


def test_import_problems_are_said_plainly(client, tmp_path):
    answer = client.post("/api/robots/import", json={"path": ""})
    assert answer.status_code == 400 and "path" in answer.json()["detail"]
    answer = client.post("/api/robots/import", json={"path": str(tmp_path / "missing.xml")})
    assert answer.status_code == 400 and "No model" in answer.json()["detail"]
    answer = client.put("/api/robots/upload/abcdefgh12/robot/setup.exe", content=b"x")
    assert answer.status_code == 400


def test_a_policy_is_tested_only_once_it_exists(two_robots):
    assert two_robots.post("/api/runs/nobody/evaluate").status_code == 404
    create_run("untrained", TrainingSetup(robot="biped_a", skill="stand", robots=4, steps=96), RobotProfile.load("biped_a"))
    answer = two_robots.post("/api/runs/untrained/evaluate")
    assert answer.status_code == 400 and "no policy yet" in answer.json()["detail"]
    assert two_robots.get("/api/runs/untrained/evaluation").json() == {"testing": False, "report": None}
    listed = {r["name"]: r for r in two_robots.get("/api/runs").json()}
    assert listed["untrained"]["evaluated"] is False and listed["untrained"]["evaluating"] is False


def test_classroom_models_and_appropriate_tools(client):
    cards = {c["id"]: c for c in client.get("/api/robots").json()}
    assert {"studio_arm", "studio_quadruped"} <= set(cards)
    assert "problem" not in cards["studio_quadruped"], cards["studio_quadruped"]
    assert cards["studio_arm"]["fixed_base"] and cards["studio_quadruped"]["feet"] == 4
    forces = {row["type"]: row["unit"] for row in cards["studio_arm"]["actuators"]}
    assert set(forces.values()) == {"N", "N·m"}
    assert not client.put("/api/robots/studio_arm/motors", json={"motors": []}).is_success
    for robot in ("studio_arm", "studio_quadruped"):
        doc = client.get(f"/api/robots/{robot}/meta").json()
        assert doc["robot"]["simulation_only"]
        assert doc["geoms"] and len(doc["stand"]) == doc["nq"]
        assert client.post(f"/api/robots/{robot}/activate").is_success
        assert client.get("/api/status").json()["robot"] == robot
        if robot == "studio_arm":
            assert {j["type"] for j in doc["joints"] if j["motor"]} == {2, 3}
            assert client.post("/api/runs", json={"name": "arm-walk"}).status_code == 400
            assert client.post(f"/api/robots/{robot}/analysis", json={}).status_code == 400
        assert client.post("/api/hardware/connect", json={}).status_code == 409
        assert client.get("/api/hardware").json()["state"] == "disconnected"


def test_mount_choice_reaches_api(two_robots, tmp_path):
    answer = two_robots.post("/api/robots/import", json={"path": str(biped_urdf(tmp_path)), "mount": "fixed", "name": "Test Rig"})
    assert answer.is_success and answer.json()["fixed_base"]
    assert two_robots.get("/api/robots/test_rig/meta").json()["nq"] == 6


def test_switching_cannot_disconnect_an_existing_link(two_robots):
    assert two_robots.put("/api/hardware/settings", json={"driver": "virtual"}).is_success
    assert two_robots.post("/api/hardware/connect", json={}).is_success
    answer = two_robots.post("/api/robots/biped_b/activate")
    assert answer.status_code == 409
    assert two_robots.get("/api/status").json()["robot"] == "biped_a"
    assert two_robots.get("/api/hardware").json()["state"] == "connected"
    assert two_robots.post("/api/hardware/disconnect", json={}).is_success


def test_saved_program_keeps_imported_model_and_detects_changed_files(tmp_path, monkeypatch, hangar):
    monkeypatch.setattr(paths, "SETTINGS", tmp_path / "settings")
    importer.import_robot(biped_urdf(tmp_path), robot_id="biped_a")
    extra = importer.import_robot(mjcf_biped(tmp_path / "b"), robot_id="biped_b")
    with TestClient(create_app("biped_a"), base_url="http://localhost", client=("127.0.0.1", 5000)) as client:
        api = "/api/motions"
        answer = client.post(api, json=dict(name="stay", version="1.0.0", robot="biped_b", source="joints", code="wait(1)"))
        assert answer.is_success, answer.text
        key = answer.json()["id"]
        original = extra.source_path.read_bytes()
        extra.source_path.write_bytes(original + b" ")
        row = next(r for r in client.get(api).json()["programs"] if r["id"] == key)
        assert not row["available"]
        assert not client.post(f"{api}/{key}/simulate").is_success
        extra.source_path.write_bytes(original)
        answer = client.delete("/api/robots/biped_b")
        assert answer.status_code == 409 and "stay" in answer.json()["detail"]
        assert extra.source_path.is_file()


def test_hangar_rebuilds_incomplete_generated_files(two_robots):
    listings = two_robots.get("/api/robots").json()
    assert not any("problem" in c for c in listings)
    mesh = "/api/robots/biped_b/meshes.bin"
    original = two_robots.get(mesh).content
    folder = paths.CACHE / "biped_b"
    for pattern in ["card-*.json", "meshes-*.json", "meshes-*.bin", "cad-*.json"]:
        file = next(folder.glob(pattern))
        file.write_bytes(b"{")
    assert two_robots.get("/api/robots").json() == listings
    assert two_robots.get(mesh).content == original
    assert next(folder.glob("meshes-*.bin")).read_bytes() == original


def test_simultaneous_hangar_requests_share_one_compilation(monkeypatch, tmp_path):
    import time
    from concurrent.futures import ThreadPoolExecutor

    from isla_rl.robot import card

    profile = RobotProfile.load("studio_quadruped")
    monkeypatch.setattr(paths, "CACHE", tmp_path)
    calls = []
    original = card._card

    def count(model):
        calls.append(model)
        time.sleep(0.01)
        return original(model)

    monkeypatch.setattr(card, "_card", count)
    with ThreadPoolExecutor(max_workers=4) as pool:
        cards = list(pool.map(card.card, [profile] * 4))
    assert all(c == cards[0] for c in cards)
    assert len(calls) == 1


def test_no_background_physics_until_a_workspace_subscribes(two_robots):
    import time

    state = two_robots.app.state.platform
    session = state.session
    start = session.data.time
    with two_robots.websocket_connect("/ws?frames=0") as observer:
        assert observer.receive_json()["type"] == "hello"
        time.sleep(0.07)
        assert session.data.time == start
        with two_robots.websocket_connect("/ws") as viewer:
            assert viewer.receive_json()["type"] == "hello"
            assert viewer.receive_json()["type"] == "frame"
            assert viewer.receive_json()["type"] == "frame"
            assert session.data.time > start
            observer.send_json({"type": "view.frames", "on": True})
            assert observer.receive_json()["type"] == "frame"
        observer.send_json({"type": "view.frames", "on": False})
        for _ in range(30):
            if not state.hub.viewers:
                break
            time.sleep(0.01)
        assert not state.hub.viewers
        time.sleep(0.02)
        paused = session.data.time
        time.sleep(0.07)
        assert session.data.time == paused and session.playing


def test_server_prepares_cards_only_on_request_and_joins_workers(monkeypatch, tmp_path, hangar):
    import threading

    importer.import_robot(biped_urdf(tmp_path), robot_id="classroom")
    compiled = threading.Event()

    def prepare(profile):
        compiled.set()
        return {"id": profile.id}

    monkeypatch.setattr("isla_rl.server.app.card", prepare)
    with TestClient(create_app("classroom")) as live:
        state = live.app.state.platform
        assert live.get("/api/hardware").is_success
        assert not compiled.wait(0.02)
        assert live.get("/api/robots").is_success and compiled.is_set()
    assert not state.training._thread.is_alive()
    assert not state.session._thread.is_alive()


def test_live_steering_releases_with_its_view_and_ignores_an_observer(two_robots, monkeypatch):
    import time

    state = two_robots.app.state.platform
    state.session.playing = False
    commands = []
    assert state.link.driver is None and state.link.settings.driver == "virtual"
    monkeypatch.setattr(state.link, "set_command", lambda *args: commands.append(list(args)))

    def expect(command):
        for _ in range(40):
            if state.session.command.tolist() == command and commands and commands[-1] == command:
                return
            time.sleep(0.005)
        assert state.session.command.tolist() == command and commands[-1] == command

    walk = [0.2, 0, 0]
    stop = [0, 0, 0]
    with two_robots.websocket_connect("/ws") as viewer:
        assert viewer.receive_json()["type"] == "hello"
        viewer.send_json({"type": "sim.command", "command": walk})
        expect(walk)
        with two_robots.websocket_connect("/ws?frames=0") as observer:
            assert observer.receive_json()["type"] == "hello"
        expect(walk)
        viewer.send_json({"type": "view.frames", "on": False})
        expect(stop)
        viewer.send_json({"type": "view.frames", "on": True})
        viewer.send_json({"type": "sim.command", "command": walk})
        expect(walk)
        viewer.send_json({"type": "sim.reset"})
        expect(stop)
        viewer.send_json({"type": "sim.command", "command": walk})
        expect(walk)
    expect(stop)


def test_a_simulation_message_cannot_set_a_physical_policy_command(two_robots, monkeypatch):
    from isla_rl.server.app import _command

    state = two_robots.app.state.platform
    assert state.link.driver is None
    monkeypatch.setattr(state.link.settings, "driver", "can")
    monkeypatch.setattr(state.link, "set_command", lambda *args: pytest.fail("Unexpected direct policy command"))
    _command(state, {"type": "sim.command", "command": [0.1, 0, 0]})
    assert state.session.command.tolist() == [0.1, 0, 0]
