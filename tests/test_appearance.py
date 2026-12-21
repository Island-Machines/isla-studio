"""Desktop webviews use a different loopback origin after every restart."""

import html
import json
import re

import pytest
from fastapi.testclient import TestClient

from isla_rl import paths
from isla_rl.server.app import create_app

SETTINGS = {"mode": "light", "skin": "contrast", "shortcuts": False, "reduced": True, "autoplay": False, "codeSize": 18}


@pytest.fixture
def desktop(monkeypatch, tmp_path):
    (tmp_path / "assets").mkdir()
    (tmp_path / "index.html").write_text('<!doctype html><html lang="en"><head></head></html>')
    monkeypatch.setattr(paths, "UI_DIST", tmp_path)
    monkeypatch.setattr(paths, "SETTINGS", tmp_path / "settings")
    monkeypatch.setenv("ISLAND_DESKTOP", "1")


def open_app(port):
    return TestClient(create_app("studio_arm"), base_url=f"http://127.0.0.1:{port}", client=("127.0.0.1", 52314))


def prefs(client):
    response = client.get("/")
    assert response.headers.get("cache-control") == "no-store"
    return json.loads(html.unescape(re.search(r'data-desktop-prefs="([^"]*)"', response.text)[1]))


def test_shell_restart_preserves_personal_settings(desktop):
    with open_app(51550) as window:
        assert prefs(window) == {}
        assert window.post("/api/appearance", json=SETTINGS).is_success
    with open_app(51551) as window:
        assert prefs(window) == SETTINGS
        assert window.post("/api/appearance", json=SETTINGS, headers={"origin": "http://127.0.0.1:51550"}).status_code == 403
        for item in [{"extra": 1}, {"skin": "unknown"}, {"shortcuts": 1}, {"codeSize": 17}, {"mode": None}]:
            assert window.post("/api/appearance", json={**SETTINGS, **item}).status_code == 400
        assert prefs(window) == SETTINGS
        (paths.SETTINGS / "appearance.json").write_text('{"mode":"<script>broken</script>"}')
        assert prefs(window) == {}
        assert "<script>broken" not in window.get("/index.html").text


def test_browser_preferences_stay_in_browser(desktop, monkeypatch):
    monkeypatch.delenv("ISLAND_DESKTOP")
    with open_app(51422) as window:
        assert "data-desktop-prefs" not in window.get("/").text
        assert not window.post("/api/appearance", json=SETTINGS).is_success
        assert not (paths.SETTINGS / "appearance.json").exists()
