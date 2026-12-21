"""Only virtual and stub devices. No test opens ports on a robot or reads user settings."""

import pytest
from fastapi.testclient import TestClient
from starlette.websockets import WebSocketDisconnect

from isla_rl.hardware.config import HardwareSettings
from isla_rl.hardware.link import HardwareLink
from isla_rl.runtime import __main__ as relay
from isla_rl.server import __main__ as launcher
from isla_rl.server.app import create_app


def test_classroom_cannot_select_motor_driver_or_replace_physical_settings(monkeypatch, tmp_path):
    from isla_rl import paths

    monkeypatch.setattr(paths, "SETTINGS", tmp_path)
    original = HardwareSettings(robot="luma_1", driver="can")
    original.save()
    before = original.path.read_bytes()
    monkeypatch.setattr(HardwareLink, "connect", lambda *_: pytest.fail("Opening any link is unexpected"))
    with TestClient(create_app("luma_1")) as client:
        assert not client.get("/api/status").json()["operator_robot"]
        assert client.get("/api/hardware").json()["settings"]["driver"] == "virtual"
        for driver in ("can", "remote", "unknown"):
            assert client.put("/api/hardware/settings", json={"driver": driver}).status_code == 403
        assert client.put("/api/hardware/settings", json={"virtual_floor": True}).is_success
        assert client.put("/api/robots/luma_1/motors", json={"motors": []}).status_code == 403
        # The guard must also reject a stale or accidentally changed in-memory driver.
        client.app.state.platform.link.settings.driver = "remote"
        assert client.post("/api/hardware/connect", json={}).status_code == 403
        assert client.post("/api/hardware/arm", json={}).status_code == 403
    assert before == original.path.read_bytes()


def test_operator_session_rejects_untrusted_connections():
    with TestClient(create_app("luma_1", operator=True), base_url="http://localhost", client=("127.0.0.1", 5555)) as client:
        assert client.get("/api/status").json()["operator_robot"] == "luma_1"
        assert client.post("/api/sim/policy", json={}, headers={"Origin": "https://other.example"}).status_code == 403
        assert client.put("/api/hardware/settings", json={}, headers={"Host": "elsewhere.example"}).status_code == 403
        with pytest.raises(WebSocketDisconnect), client.websocket_connect("ws://localhost/ws", headers={"Origin": "https://other.example"}):
            pytest.fail("Unexpected live connection")
        assert client.post("/api/robots/studio_arm/activate").is_success
        assert client.put("/api/hardware/settings", json={"driver": "can"}).status_code == 403


def test_operator_modes_require_explicit_model_and_local_studio(monkeypatch):
    from isla_rl.hardware.can_driver import CanDriver
    from isla_rl.server import app

    monkeypatch.setattr(app, "create_app", lambda *_a, **_k: pytest.fail("Unexpected server start"))
    monkeypatch.setattr(CanDriver, "connect", lambda *_: pytest.fail("Unexpected bus connection"))
    for args in [["--operator"], ["--host", "0.0.0.0", "--operator", "--robot", "luma_1"]]:
        with pytest.raises(SystemExit):
            launcher.main(args)
    for args in [
        [],
        ["--robot", "luma_1"],
        ["--operator"],
        ["--operator", "--robot", "studio_rover"],
        ["--operator", "--robot", "luma_1", "--watchdog", "nan"],
    ]:
        with pytest.raises(SystemExit):
            relay.main(args)


def test_relay_silence_expires_without_telemetry():
    import asyncio

    events = []

    class Stub:
        def enable(self):
            events.append("enabled")

        def relax(self):
            events.append("relaxed")

        async def recv(self):
            if not events:
                return '{"op":"enable"}'
            await asyncio.Future()

        async def close(self, **_kwargs):
            events.append("closed")

    fake = Stub()
    asyncio.run(asyncio.wait_for(relay.control(fake, fake, 0.01), 1))
    assert events == ["enabled", "relaxed", "closed"]


def test_wrong_policy_cannot_replace_the_current_runner(monkeypatch):
    from dataclasses import replace
    from types import SimpleNamespace

    from isla_rl import paths
    from isla_rl.learn.policy import Policy
    from isla_rl.server import app

    policy = Policy.load(paths.EXAMPLES / "runs/luma1-walk/policy.json")
    active = policy
    monkeypatch.setattr(app, "_run", lambda _: SimpleNamespace(policy=lambda: active))
    with TestClient(create_app("luma_1")) as client:
        link = client.app.state.platform.link
        assert link.driver is None and link.settings.driver == "virtual"
        for invalid in [
            replace(policy, robot="studio_quadruped"),
            replace(policy, joints=(*policy.joints[:-1], "unknown_joint")),
            replace(policy, hold={**policy.hold, policy.joints[0]: 0}),
            replace(policy, rate=float("nan")),
        ]:
            active = invalid
            result = client.post("/api/hardware/mode", json={"mode": "policy", "run": "example"})
            assert result.status_code in (400, 409), result.text
            assert client.post("/api/sim/policy", json={"run": "example"}).status_code == 400
            assert link.runner is None
        active = policy
        assert client.post("/api/sim/policy", json={"run": "example"}).is_success
        assert link.runner is None


def test_direct_link_validation_has_stricter_model_requirements():
    from dataclasses import replace

    from isla_rl import paths
    from isla_rl.learn.policy import Policy
    from isla_rl.robot.profile import RobotProfile
    from isla_rl.server.programs import match_policy

    robot = RobotProfile.load("luma_1")
    policy = Policy.load(paths.EXAMPLES / "runs/luma1-walk/policy.json")
    match_policy(robot, policy, direct=True)
    for other in [replace(policy, hold={}), replace(policy, design={**policy.design, "thigh_rod": 2.0})]:
        with pytest.raises(ValueError):
            match_policy(robot, other, direct=True)
