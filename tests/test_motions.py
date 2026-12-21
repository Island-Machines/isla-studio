"""No hardware or SSH. The entire program API can run without a Platform or HardwareLink."""

import io
import json
import shutil
import sqlite3
import subprocess
import sys
import zipfile

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

from isla_rl import paths
from isla_rl.runtime import manager
from isla_rl.server import device, motions

BASE = "/api/motions"
SPEC = dict(name="stride", version="1.0.0", source="run/luma1-walk", duration_ms=800, command=[0.2, 0, 0])


@pytest.fixture
def client(monkeypatch, tmp_path):
    app = FastAPI()
    app.include_router(motions.router)
    monkeypatch.setattr(paths, "RUNS", tmp_path / "runs")
    monkeypatch.setattr(paths, "SETTINGS", tmp_path / "settings")
    monkeypatch.setattr(motions, "LUMA", tmp_path / "offline")
    monkeypatch.setattr(device, "request", lambda _: pytest.fail("Unexpected Jetson connection"))
    shutil.copytree(paths.EXAMPLES / "runs/luma1-walk", paths.RUNS / "luma1-walk")
    with TestClient(app, base_url="http://localhost", client=("127.0.0.1", 49153)) as c:
        yield c


def test_offline_immutable_rehearsal(client):
    data = client.get(BASE).json()
    assert [p["id"] for p in data["programs"]] == ["stand", "five"]
    assert not data["forward"]
    assert client.post(BASE + "/stand/simulate", json={}).status_code == 422
    key = client.post(BASE, json=SPEC).json()["id"]
    assert client.post(BASE, json=SPEC).status_code == 409
    new = client.post(BASE, json=dict(SPEC, version="1.1.0", duration_ms=1000)).json()["id"]
    assert key != new
    path = BASE + "/" + key
    before = client.get(path + "/package")
    assert manager.digest(before.content) == key
    assert before.json()["policy_sha256"] == manager.digest((paths.RUNS / "luma1-walk/policy.json").read_bytes())
    shutil.rmtree(paths.RUNS)
    fork = client.post(BASE, json=dict(SPEC, version="1.2.0", source="snapshot/" + key))
    assert fork.is_success
    assert client.get(BASE + "/" + fork.json()["id"] + "/package").json()["policy_sha256"] == before.json()["policy_sha256"]
    assert client.get(path + "/package").content == before.content
    result = client.post(path + "/simulate", json={}).json()
    assert result["passed"] and result["frames"][-1][0] == 0.8
    assert client.post(path + "/notes", json={"archived": True}).is_success
    assert client.post(path + "/notes", json={"operator": "fixture", "outcome": "interrupted", "note": "offline test"}).is_success
    stored = client.get(BASE).json()["programs"][-1]
    assert stored["archived"] and len(stored["reviews"]) == 1 and stored["history"][0]["passed"]
    assert "frames" not in stored["history"][0]
    assert client.post(path + "/notes", json={"archived": False}).is_success
    assert client.post(BASE + "/stand/notes", json={"archived": True}).status_code == 422
    assert client.post(path + "/notes", json={"operator": "fixture", "outcome": "approved", "note": "offline test"}).status_code == 422


@pytest.mark.parametrize(
    "changes",
    [
        {"duration_ms": True},
        {"duration_ms": 101},
        {"duration_ms": 16000},
        {"name": "../escape"},
        {"name": "forward-five"},
        {"version": "latest"},
        {"source": "run/../../robots"},
        {"command": [0, 0, 1.2]},
        {"command": [True, 0, 0]},
        {"shell": "anything"},
    ],
)
def test_invalid_program(client, changes):
    assert client.post(BASE, json=dict(SPEC, **changes)).status_code == 422


def test_local_only(client):
    for headers in ({"Host": "internet.example"}, {"Origin": "https://other.example"}, {"Sec-Fetch-Site": "cross-site"}):
        assert client.post(BASE + "/device", headers=headers, json={"op": "status"}).status_code == 403
    assert client.post(BASE + "/device", content=b'{"op":"status"}').status_code == 415
    for payload in ({"op": "arm"}, {"op": "status", "host": "arbitrary"}, {"op": "store", "package": {}}, {"op": "probe"}, {"op": "remove", "id": "stand"}):
        assert client.post(BASE + "/device", json=payload).status_code == 422
    for payload in ({"case": "../unknown"}, {"case": "nominal", "args": []}, {"op": "arm"}):
        assert client.post(BASE + "/five/simulate", json=payload).status_code == 422


def test_replay_must_use_registered_calibration(client, monkeypatch):
    monkeypatch.setattr(motions, "baseline_ok", lambda: True)
    monkeypatch.setattr(motions, "run_luma", lambda *_: {"calibration_sha256": "wrong", "passed": True})
    assert client.post(BASE + "/stand/simulate", json={}).status_code == 422
    assert not motions.history()


def test_study_rehearsal_must_return_requested_case(client, monkeypatch):
    data = dict(duration_ms=2800, engine="forward", policy_sha256=motions.FORWARD_SHA, recipe=manager.RECIPES["forward"])
    monkeypatch.setattr(motions, "study_rows", lambda *_: [{"case": "firm"}])
    monkeypatch.setattr(motions, "resolve", lambda _: data)
    monkeypatch.setattr(motions, "check_forward", lambda: True)
    row = dict(data["recipe"], case="nominal", policy_sha256=motions.FORWARD_SHA, hold_ms=2800, passed=False, issues=["forward"])

    def fixture(module, *args):
        assert module == "walking.program" and args == ("--preview", "2800", "--case", "firm")
        return row

    monkeypatch.setattr(motions, "run_luma", fixture)
    url = BASE + "/five/simulate"
    assert client.post(url, json={"case": "firm"}).status_code == 422
    assert not motions.history()
    row["case"] = "firm"
    assert client.post(url, json={"case": "firm"}).json() == row
    assert motions.history()["five"][0]["case"] == "firm"


def test_offline_simulation_refuses_an_attached_session():
    from isla_rl.robot.profile import RobotProfile
    from isla_rl.sim.session import LiveSession

    sim = LiveSession(RobotProfile.load("luma_1"))
    sim.listeners.append(lambda *_: pytest.fail("Published a rehearsal frame"))
    with pytest.raises(RuntimeError, match="private"):
        sim.step_offline()
    assert sim.data.time == 0


def test_partial_study_and_changed_source_are_not_credited(client, monkeypatch):
    folder = motions.LUMA / "walking/results"
    folder.mkdir(parents=True)
    policy = folder.parent / "policy_forward.json"
    policy.write_bytes(b"fixture")
    digest = manager.digest(policy.read_bytes())
    monkeypatch.setattr(motions, "FORWARD_SHA", digest)
    recipe = manager.RECIPES["forward"]
    study = folder / "five-step-suite.jsonl"
    sample = dict(recipe, policy_sha256=digest, expected=5, hold_ms=2800, passed=True, issues=[])
    study.write_bytes(b"\n".join(manager.encode(dict(sample, case=str(i))) for i in range(22)))
    path = folder / "five-step-manifest.json"
    info = {
        "simulation_sha256": recipe["simulation_sha256"],
        "inputs": {"walking/policy_forward.json": digest},
        "evidence": {"suite": manager.digest(study.read_bytes())},
    }
    path.write_bytes(manager.encode(info))
    monkeypatch.setattr(motions, "MANIFEST_SHA", manager.digest(path.read_bytes()))
    walk = client.get(BASE).json()["programs"][1]
    assert walk["available"] and len(walk["study"]) == 22
    study.write_bytes(study.read_bytes().splitlines()[0])
    assert not client.get(BASE).json()["programs"][1]["study"]
    policy.write_bytes(b"changed")
    assert not client.get(BASE).json()["programs"][1]["available"]
    path.write_bytes(b"invalid")
    assert not motions.forward_manifest()


def test_restore_export_on_another_laptop(client, monkeypatch, tmp_path):
    key = client.post(BASE, json=SPEC).json()["id"]
    original = client.get(f"{BASE}/{key}/package")
    monkeypatch.setattr(paths, "SETTINGS", tmp_path / "new")
    shutil.rmtree(paths.RUNS)
    # No training run or prior library needed. A repeat selects the existing copy.
    for _ in range(2):
        restored = client.post(BASE + "/import", json=original.json())
        assert restored.is_success and restored.json()["id"] == key
    assert client.get(f"{BASE}/{key}/package").content == original.content
    assert client.post(f"{BASE}/{key}/simulate", json={}).json()["passed"]
    assert client.post(BASE + "/import", json=dict(original.json(), duration_ms=500)).status_code == 409
    assert len(client.get(BASE).json()["programs"]) == 3


def test_confirmation_requires_complete_pairs_with_identical_conditions(client, monkeypatch):
    folder = motions.LUMA / "walking/results"
    folder.mkdir(parents=True)
    path = folder / "five-step-confirmation.jsonl"
    recipe = manager.RECIPES["forward"]
    row = dict(recipe, policy_sha256=motions.FORWARD_SHA, expected=5, hold_ms=2800, passed=True, issues=[])
    before = [dict(row, gain=0.24, case=f"unseen_{i}") for i in range(300)]
    after = [dict(r, gain=recipe["gain"]) for r in before]
    after[1].update(passed=False, issues=["forward"])
    before[2].update(passed=False, issues=["steady stand"])

    def inspect():
        path.write_bytes(b"\n".join(manager.encode(r) for r in before + after))
        info = {"evidence": {"confirmation": manager.digest(path.read_bytes())}, "inputs": {}}
        monkeypatch.setattr(motions, "forward_manifest", lambda: info)
        return client.get(BASE).json()["programs"][1].get("holdout")

    result = inspect()
    assert result["passed"] == 299 and result["total"] == 300
    assert result["trials"][1] == {"case": "unseen_1", "issues": ["forward"], "previous_issues": []}
    assert result["trials"][2]["previous_issues"] == ["steady stand"]
    before.reverse()
    assert inspect() is None
    before.reverse()
    after[0]["gain"] = 0.24
    assert inspect() is None
    after.pop()
    assert inspect() is None


def test_luma_walk_training_to_saved_program(client):
    """Two tiny CPU updates exercise the integration, without testing gait quality."""
    from isla_rl.learn.skills import TrainingSetup
    from isla_rl.learn.trainer import POLICY, create_run, train
    from isla_rl.robot.profile import RobotProfile

    setup = TrainingSetup(robot="luma_1", skill="walk", robots=8, steps=8 * 24 * 2)
    run = create_run("fixture-walk", setup, RobotProfile.load("luma_1"))
    train(run, iterations=1, device="cpu", threads=2, swarm=False)
    assert run.name in client.get(BASE).json()["runs"]
    spec = dict(SPEC, name="learned", source="run/" + run.name, duration_ms=300)
    key = client.post(BASE, json=spec).json()["id"]
    url = f"{BASE}/{key}"
    first = client.get(url + "/package").json()
    assert first["policy_sha256"] == manager.digest(run.path(POLICY).read_bytes())
    train(run, device="cpu", threads=2, swarm=False)
    assert len(run.progress()) == 2
    assert first["policy_sha256"] != manager.digest(run.path(POLICY).read_bytes())
    assert client.get(url + "/package").json() == first
    playback = client.post(url + "/simulate", json={}).json()
    assert playback["frames"][0][0] == 0 and playback["frames"][-1][0] > 0
    assert playback["passed"] == (not playback["issues"])


def test_import_checks_engine_and_policy_before_storage(client):
    package = motions.package(**SPEC)
    invalid = [
        dict(package, command=[1.8, 0, 0]),
        dict(package, policy_sha256="0" * 64),
        dict(package, engine="forward", recipe=manager.RECIPES["forward"], command=[0, 0, 0]),
        dict(package, schema="island-reference/1"),
        dict(package, code="invalid"),
        dict(package, name="standing"),
    ]
    for change in ({"rate": 0}, {"rate": "nan"}, {"network": []}, {"gait": {"period": [0, 0]}}, {"joints": ["fake"] * 9}):
        raw = json.dumps(dict(json.loads(package["policy"]), **change))
        invalid.append(dict(package, policy=raw, policy_sha256=manager.digest(raw.encode())))
    for doc in invalid:
        assert client.post(BASE + "/import", json=doc).status_code == 422
    assert len(client.get(BASE).json()["programs"]) == 2


def test_device_storage(client, monkeypatch, tmp_path):
    remote = tmp_path / "jetson"
    monkeypatch.setattr(device, "request", lambda body: manager.manage(body, remote))

    def call(**request):
        result = client.post(BASE + "/device", json=request)
        assert result.is_success, result.text
        return result.json()

    assert not call(op="status")["programs"] and not remote.exists()
    key = client.post(BASE, json=SPEC).json()["id"]
    call(op="store", id=key)
    assert call(op="status")["programs"][0]["id"] == key
    call(op="configure", label="Lab 1", interval=10)
    assert call(op="status")["label"] == "Lab 1"
    check = call(op="check", id=key)
    assert check["matched"] and "9 outputs" in check["message"] and "72 values" in check["message"]
    assert check["inference"] == manager.inference(motions.resolve(key))
    assert client.post(BASE + "/device", json={"op": "check", "id": key, "expected_outputs": "0" * 64}).status_code == 422
    monkeypatch.setattr(motions, "actor_reference", lambda _: "0" * 64)
    mismatch = client.post(BASE + "/device", json={"op": "check", "id": key})
    assert mismatch.status_code == 409 and "differ" in mismatch.text
    call(op="remove", id=key)
    assert call(op="status")["programs"] == []
    assert len(call(op="status")["events"]) == 5
    assert client.get(f"{BASE}/{key}/package").is_success


def test_corrupt_copy_rejected(client):
    key = client.post(BASE, json=SPEC).json()["id"]
    with sqlite3.connect(motions.root() / "library.sqlite3") as db:
        db.execute("UPDATE programs SET payload=?", (b"broken",))
    db.close()
    assert client.post(f"{BASE}/{key}/simulate", json={}).status_code == 409
    assert not client.get(BASE).json()["programs"][-1]["available"]


def test_actor_zip(client, tmp_path):
    package = motions.package(**SPEC)
    bundle = device.runtime_bundle()
    device.runtime_bundle.cache_clear()
    assert device.runtime_bundle() == bundle
    with zipfile.ZipFile(io.BytesIO(bundle)) as archive:
        assert not any("hardware" in p for p in archive.namelist())
    path = tmp_path / "luma-runtime.pyz"
    path.write_bytes(bundle)
    reply = subprocess.run([sys.executable, "-IB", str(path)], input=manager.encode({"op": "probe", "package": package}), capture_output=True, check=True)
    assert json.loads(reply.stdout)["inference"] == manager.inference(package)
    with pytest.raises(ValueError):
        manager.inference(dict(package, recipe={"revision": 999}))
    with pytest.raises(ValueError):
        manager.inference(dict(package, policy_sha256="0" * 64))
    with pytest.raises(ValueError):
        manager.manage({"op": "run"}, tmp_path)


@pytest.mark.skipif(sys.platform != "linux", reason="Jetson status file semantics")
def test_onboard_inventory_includes_only_policy_metadata(tmp_path, monkeypatch):
    monkeypatch.setattr(manager, "LEGACY", tmp_path)
    folder = tmp_path / "walking"
    folder.mkdir()
    policy = {"name": "model", "format": "isla-policy", "version": 1, "skill": "walk", "network": "private"}
    path = folder / "policy.json"
    path.write_bytes(manager.encode(policy))
    (folder / "alias.json").symlink_to(path)
    (folder / "incomplete.json").write_bytes(b"{")
    partial, actor = manager.inventory()
    assert partial["path"] == "walking/incomplete.json" and "policy" not in partial
    assert actor["policy"] == {"name": "model", "schema": 1, "skill": "walk"}
    assert actor["sha256"] == manager.digest(path.read_bytes()) and "private" not in str(actor)


@pytest.mark.skipif(sys.platform != "linux", reason="Jetson status file semantics")
def test_controller_sample_is_fresh_bounded_and_redacted(tmp_path):
    import os

    path = tmp_path / "state"
    state = {
        "phase": "fixture",
        "running": True,
        "euler_deg": [1, 2, 3],
        "gyro_rad_s": [3, 4, 0],
        "iq_med3": {"L4": -2.5, "R4": 1},
        "vbus_min_max": [40, 45],
        "calibration": "private",
    }
    assert manager.controller_sample(path) is None
    path.write_text(json.dumps(state))
    sample = manager.controller_sample(path)
    assert sample["rotation"] == 5 and sample["current"] == 2.5 and "calibration" not in sample
    link = tmp_path / "link"
    link.symlink_to(path)
    assert manager.controller_sample(link) is None
    os.utime(path, (1, 1))
    assert manager.controller_sample(path) is None
    for invalid in ({"running": False}, {"gyro_rad_s": [0, float("nan"), 0]}, {"iq_med3": {}}, {"euler_deg": [None] * 3}):
        path.write_text(json.dumps(dict(state, **invalid)))
        assert manager.controller_sample(path) is None
