"""Persist the desktop shell's appearance across its temporary loopback ports."""

from __future__ import annotations

import html
import json

from fastapi import HTTPException
from fastapi.responses import HTMLResponse

from .. import paths


def _valid(data: dict) -> bool:
    return (
        isinstance(data, dict)
        and set(data) == {"skin", "mode", "codeSize", "shortcuts", "reduced", "autoplay"}
        and data["skin"] in ("education", "futuristic", "contrast")
        and data["mode"] in ("light", "dark", "system")
        and type(data["codeSize"]) is int
        and data["codeSize"] in (14, 16, 18, 20)
        and all(isinstance(data[key], bool) for key in ("shortcuts", "reduced", "autoplay"))
    )


def save(data: dict) -> dict:
    if not _valid(data):
        raise HTTPException(400, "Choose a supported theme and editor size.")
    try:
        paths.write_atomic(paths.SETTINGS / "appearance.json", json.dumps(data).encode())
    except OSError:
        raise HTTPException(503, "Could not save appearance in your settings folder.") from None
    return {"saved": True}


def index() -> HTMLResponse:
    # Provide the preferences before first paint, even when the webview's
    # storage is empty. Avoid embedding arbitrary text from the settings file.
    try:
        data = json.loads((paths.SETTINGS / "appearance.json").read_bytes())
    except (ValueError, OSError, RecursionError):
        data = {}
    encoded = html.escape(json.dumps(data if _valid(data) else {}), quote=True)
    page = (paths.UI_DIST / "index.html").read_text(encoding="utf-8")
    page = page.replace("<html ", f'<html data-desktop-prefs="{encoded}" ', 1)
    return HTMLResponse(page, headers={"Cache-Control": "no-store"})
