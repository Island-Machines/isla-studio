"""Test the native executable with WebKitWebDriver on a private X server.

Never connects to physical equipment. All sensor frames belong to the test fixture.
"""

from __future__ import annotations

import base64
import json
import os
import socket
import subprocess as sp
import sys
import threading
import time
import urllib.request as http
from contextlib import contextmanager
from pathlib import Path
from urllib.error import HTTPError


def free_port():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


binary = Path(os.getenv("STUDIO_BINARY", "build/Island Studio/island-studio")).resolve()
runtime = Path(os.getenv("RUNTIME_BINARY", "build/Island Runtime linux-x86_64/island-runtime")).resolve()
driver_port = free_port()
base = f"http://127.0.0.1:{driver_port}"
test_dir = Path(os.environ["ISLAND_HOME"])
if not test_dir.parent.name.startswith("session.") or test_dir.exists():
    raise RuntimeError("Use tests/desktop.sh to supply a clean, private home")
feedback_dir = test_dir.parent / "runtime"
output = Path(os.getenv("STUDIO_TEST_OUTPUT", "test-results/desktop"))
output.mkdir(parents=True, exist_ok=True)
session = ""
compatibility = "--software" in sys.argv


def request(path, data=None, method=None):
    req = http.Request(
        base + path,
        None if data is None else json.dumps(data).encode(),
        {"Content-Type": "application/json"},
        method=method,
    )
    try:
        with http.urlopen(req, timeout=25) as response:
            return json.load(response)["value"]
    except HTTPError as exc:
        raise RuntimeError(exc.read().decode()[:450]) from exc


def js(code, *args):
    return request(session + "/execute/sync", {"script": code, "args": args})


def text():
    return js("return document.body.innerText").replace("\xa0", " ").lower()


def until(test, timeout=9):
    start = time.monotonic()
    while time.monotonic() - start < timeout:
        if test():
            return
        time.sleep(0.07)
    raise AssertionError("Timed out after " + str(timeout) + "s")


def expect(label, timeout=9):
    try:
        until(lambda: label.lower() in text(), timeout)
    except AssertionError as e:
        raise AssertionError(f"Missing {label!r}") from e


def click(label, index=0, wait=0.16):
    script = """const el=[...document.querySelectorAll('button,summary,a')].filter(e => e.getClientRects().length && !e.disabled &&
      [e.innerText,e.title,e.getAttribute('aria-label')].some(v => v?.trim().toLowerCase()===arguments[0].toLowerCase()))[arguments[1]];
      if(!el)return false;el.click();return true"""
    until(lambda: js(script, label, index), 2.5)
    time.sleep(wait)


def has(label):
    return js(
        "return [...document.querySelectorAll('button')].some(e=>e.getClientRects().length && e.innerText.trim().toLowerCase()===arguments[0].toLowerCase())",
        label,
    )


def press(selector, wait=0.21):
    until(
        lambda: js(
            "let el=document.querySelector(arguments[0]);if(!el||el.disabled)return false;el.click();return true",
            selector,
        )
    )
    time.sleep(wait)


def fill(selector, value):
    js(
        """const el=document.querySelector(arguments[0]);
          const proto=el instanceof HTMLInputElement?HTMLInputElement.prototype:el instanceof HTMLSelectElement?HTMLSelectElement.prototype:HTMLTextAreaElement.prototype;
          Object.getOwnPropertyDescriptor(proto,'value').set.call(el,arguments[1]);
          el.dispatchEvent(new Event(el.tagName==='SELECT'?'change':'input',{bubbles:true}))""",
        selector,
        value,
    )
    time.sleep(0.12)


def keys(value):
    actions = [{"type": kind, "value": k} for k in value for kind in ["keyDown", "keyUp"]]
    request(
        session + "/actions", {"actions": [{"type": "key", "id": "test-keyboard", "actions": actions}]}
    )
    time.sleep(0.22)


def shortcut(value):
    actions = [
        {"type": "keyDown", "value": "\ue009"},
        {"type": "keyDown", "value": value},
        {"type": "keyUp", "value": value},
        {"type": "keyUp", "value": "\ue009"},
    ]
    request(session + "/actions", {"actions": [{"type": "key", "id": "shortcut", "actions": actions}]})
    time.sleep(0.22)


def shot(name, wait=0.22):
    if not name == "failure":
        js("document.querySelector('.notice:not(.error) button')?.click()")
    time.sleep(wait)
    path = output / (name + ".png")
    path.write_bytes(base64.b64decode(request(session + "/screenshot")))
    assert path.stat().st_size > 7000
    print("Captured", name)


def resize(w=1440, h=900):
    request(session + "/window/rect", dict(x=0, y=0, width=w, height=h))
    time.sleep(0.28)


def start():
    global session
    if session:
        request(session, method="DELETE")
    result = request(
        "/session",
        {"capabilities": {"alwaysMatch": {"webkitgtk:browserOptions": {"binary": str(binary)}}}},
    )
    session = "/session/" + result["sessionId"]
    expect("Drive", 15)
    resize()
    ready_scene()


def ready_scene():
    until(
        lambda: js(
            "return !!document.querySelector('main:not([hidden]) canvas.robot') && !document.querySelector('main:not([hidden]) .scene .loading')"
        )
    )
    time.sleep(0.28)


def theme(name):
    click("Settings")
    click("Appearance")
    press(".choice:has([data-theme=" + name + "])")
    until(lambda: js("return document.documentElement.dataset.theme===arguments[0]", name))


def verify_editor_contrast(state):
    colors = js("""
        const nodes = document.querySelectorAll('.code-surface .view-line span[class*=mtk], .code-surface .line-numbers')
        return Array.from(new Set([...nodes].filter(n=>n.getClientRects().length && n.innerText.trim()).map(n=>getComputedStyle(n).color)))
    """)
    assert colors, "No visible editor tokens"

    def luminance(rgb):
        def linear(value):
            c = value / 255
            return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

        return sum(
            linear(value) * factor for value, factor in zip(rgb, (0.2126, 0.7152, 0.0722), strict=True)
        )

    background = (243, 243, 243)
    bg = luminance(background)
    ratios = {}
    for color in colors:
        red, green, blue, *alpha = [
            float(c) for c in color.split("(", 1)[1].removesuffix(")").split(",")
        ]
        opacity = alpha[0] if alpha else 1
        if opacity == 0:
            continue
        values = [
            c * opacity + back * (1 - opacity)
            for c, back in zip((red, green, blue), background, strict=True)
        ]
        ratios[color] = round((bg + 0.05) / (luminance(values) + 0.05), 2)
    print("Verified editor contrast", state, ratios, flush=True)
    assert min(ratios.values()) >= 4.5, ratios


def editor():
    click("Split")
    until(lambda: js("return !!document.querySelector('.monaco-editor .view-line')"))
    shot("default-split")
    verify_editor_contrast("split")
    click("Terminal")
    expect("Reach$", 5)
    keys("echo $((17*13))\ue007")
    expect("221")
    click("Training")
    click("Workspace")
    expect("221")
    click("Close terminal")
    click("Code")
    click("New file")
    fill("dialog input", "sample.py")
    click("Create file")
    expect("sample.py")
    js("document.querySelector('.code-surface textarea').focus()")
    keys("x")
    click("controller.py")
    click("sample.py")
    js("document.querySelector('.code-surface textarea').focus()")
    shortcut("z")
    until(lambda: js("return !document.querySelector('.dirty')"))
    keys("print(201+303)")
    click("Save all files")
    test_source = test_dir / "Projects/Reach/sample.py"
    until(lambda: test_source.exists() and "201+303" in test_source.read_text())
    click("Run Python file")
    expect("504")
    press(".file-actions summary")
    click("Rename")
    fill("dialog input", "external.py")
    press("dialog footer button.primary")
    expect("external.py")
    external = test_source.with_name("external.py")
    js("document.querySelector('.code-surface textarea').focus()")
    keys("# draft")
    external.write_text("print('updated outside')\n")
    click("Refresh files")
    click("Save all files")
    expect("File changed outside Studio")
    shot("default-file-conflict")
    verify_editor_contrast("conflict")
    assert external.read_text().strip() == "print('updated outside')"
    click("Dismiss")
    press(".file-actions summary")
    click("Reload from disk")
    click("Reload file")
    js("document.querySelector('.notice button')?.click()")
    click("controller.py")
    click("Scene")
    ready_scene()
    print("Verified editor, file execution and local terminal persistence")


def inspect_mesh():
    def pointer(x, y, select=False):
        steps = [{"type": "pointerMove", "x": x, "y": y, "duration": 50, "origin": "viewport"}]
        if select:
            steps += [{"type": "pointerDown", "button": 0}, {"type": "pointerUp", "button": 0}]
        request(
            session + "/actions",
            {
                "actions": [
                    {
                        "type": "pointer",
                        "id": "cad-mouse",
                        "parameters": {"pointerType": "mouse"},
                        "actions": steps,
                    }
                ]
            },
        )
        time.sleep(0.28)

    # Exercise native ray picking and keyboard focus at the first camera position.
    for x, y in ((916, 392), (930, 327), (926, 255), (906, 468), (733, 390)):
        pointer(x, y)
        if js("return !!document.querySelector('.pin-label.hover:not([hidden])')"):
            break
    else:
        raise AssertionError("No visible joint on the CAD")
    hovered = js("return document.querySelector('.pin-label').innerText")
    pointer(x, y, True)
    expect("Joint")
    pointer(25, 18)
    until(lambda: js("return document.querySelector('.inspector select:last-of-type')!==null"))
    assert hovered.lower() in js(
        "return [...document.querySelectorAll('.inspector option:checked')].map(o=>o.textContent.toLowerCase())"
    )
    shot("default-joint")
    click("Close inspector")
    print("Verified hover, CAD picking and corresponding inspector selection")


def simulate(theme_name):
    click("Run")
    if "allow local code" in text():
        click("Allow local code")
    expect("Pause")
    time.sleep(0.5)
    click("Pause")
    expect("Resume")
    click("Inspector")
    expect("Position")
    click("Advance one control step")
    fill(".inspector input[type=range]", "0.42")
    expect("Release all overrides")
    click("Release all overrides")
    click("Close inspector")
    click("Resume")
    expect("Pause")
    click("Reset simulation")
    until(lambda: has("Run"))
    print("Verified simulation controls", theme_name)


def training():
    click("Training")
    click("New run")
    shot("default-new-run")
    click("Save preset")
    expect("Preset saved")
    click("Start training")
    expect("12 of 12 steps", 25)
    expect("Completed")
    expect("Source snapshot")
    shot("default-training", 0.45)
    click("Logs and checkpoints")
    expect("Generation 12")
    click("Load policy")
    press("dialog:last-of-type footer button.primary")
    expect("Policy loaded")
    click("New run")
    click("Evaluate")
    click("Start evaluation")
    expect("120 of 120 steps", 20)
    expect("Completed")
    expect("Source snapshot")
    click("History")
    expect("evaluate.py")
    expect("train.py")
    run = sp.run(
        [
            str(binary.with_name("island")),
            "run",
            "--trust-project",
            "--json",
            json.dumps({"entry": "external.py", "name": "CLI integration"}),
        ],
        capture_output=True,
        text=True,
        timeout=12,
        check=True,
    )
    assert json.loads(run.stdout.splitlines()[-1])["status"] == "completed"
    expect("CLI integration", 12)
    click("Overview")
    print("Verified training, checkpoint loading, evaluation and history")


def programs():
    click("Programs")
    expect("Save your first program")
    shot("default-empty-library")
    for i in [1, 2]:
        if i == 2:
            # Exercise version comparison with a real external change.
            (test_dir / "Projects/Reach/external.py").write_text("print('new revision')\n")
            click("Workspace")
            click("Code")
            click("Refresh files")
            click("Programs")
        click("New program")
        click("Save version " + str(i))
        expect("v" + str(i) + " saved")
    click("Versions")
    expect("Version 1")
    click("Compare versions")
    expect("1 of 7 files differ")
    until(lambda: js("return !!document.querySelector('.monaco-diff-editor')"))
    shot("default-compare", 0.5)
    click("Close")
    click("Close")
    click("On device")
    expect("No connected device")
    click("My library")
    click("Prepare package")
    expect("Package verified")
    click("View package files")
    assert js("return document.querySelector('dialog select').value") == "controller.py"
    click("Close")
    click("Back to library")
    shot("default-programs", 0.55)


def projects():
    click("Projects")
    click("New project")
    shot("default-projects", 0.52)
    click("Manage profiles in Settings")
    expect("Installed profiles")
    click("Editor and Python")
    expect("4.2.0")
    click("Appearance")
    shot("default-appearance", 0.72)
    click("Devices")
    expect("Connect a real robot")
    shot("default-devices")
    fill("input[type=password]", "invalid-pairing-test")
    click("Connect")
    expect("This is not a pairing code")
    print("Verified preferences, project profile and invalid pairing response")


@contextmanager
def local_device(address):
    cmd = ([os.environ["RUNTIME_EMULATOR"]] if "RUNTIME_EMULATOR" in os.environ else []) + [str(runtime)]
    env = dict(
        os.environ,
        ISLAND_RUNTIME_DIR=str(feedback_dir),
        ISLAND_REVIEW_DIR=str(feedback_dir / "reviews"),
        ISLAND_FEEDBACK_PATH=str(feedback_dir / "feedback.json"),
        ISLAND_PROFILE="luma-1",
        ISLAND_REVISION="1.1.0",
    )
    process = sp.Popen(cmd + ["serve", address], env=env, stderr=sp.PIPE, text=True)
    try:
        msg = process.stderr.readline()
        assert "motion off" in msg, msg
        token = sp.check_output(cmd + ["pair", address], env=env, text=True).strip()
        yield token
    finally:
        process.terminate()
        process.wait(timeout=5)


@contextmanager
def test_feed():
    stop = threading.Event()
    path = feedback_dir / "feedback.json"

    def publish():
        # Deliberate synthetic packets strictly inside a disposable fixture.
        rig = json.loads(Path("profiles/luma-1/rig.json").read_text())
        joints = [
            {"name": j["name"], "position_rad": 0.0, "online": True} for j in rig["joints"] if j["motor"]
        ]
        joints[0].update(online=False, position_rad=None)
        test_joint = next(j for j in joints if j["name"] == "shoulder_pitch_left")
        test_joint.update(fault="Fixture fault", temperature_c=30.0, current_a=0.12)
        identity = next((feedback_dir / "programs").glob("*.islandpkg")).stem
        frame = {
            "joints": joints,
            "program": "Fixture program",
            "program_running": True,
            "digest": identity,
            "program_started_ms": time.time_ns() // 1000000 - 15000,
            "base_wxyz": [0.965925826, 0, 0, 0.258819045],
            "battery_pct": 43.0,
        }
        while not stop.is_set():
            frame["timestamp_ms"] = time.time_ns() // 1000000
            test_joint["position_rad"] = 0.35 + (frame["timestamp_ms"] % 1800) / 9000
            stage = path.with_suffix(".tmp")
            stage.write_text(json.dumps(frame))
            stage.replace(path)
            stop.wait(0.04)

    thread = threading.Thread(target=publish, daemon=True)
    thread.start()
    try:
        yield
    finally:
        stop.set()
        thread.join()


def device_suite():
    address = f"127.0.0.1:{free_port()}"
    with local_device(address) as code:
        click("Devices")
        fill("input[type=password]", code)
        click("Connect")
        expect("Awaiting sensors")
        expect("No program report")
        click("Settings", 1)
        fill(".section-devices input", "Loopback fixture")
        click("Save changes")
        expect("Device name saved")
        click("Jetson")
        click("Network")
        expect("Last host report")
        click("Close")
        click("Power and temperatures")
        expect("Thermal zones")
        click("Close")
        shot("fixture-host")
        press(".management button")
        if "RUNTIME_EMULATOR" in os.environ:
            expect("aarch64")
        click("Close")
        click("Programs")
        click("Prepare package")
        expect("No engineering record")
        shot("fixture-package-review")
        click("Store on Loopback fixture")
        # A fixture record is supplied independently through the local filesystem.
        # It is never signed, authorized or uploaded by the Studio client.
        import hashlib

        digest = next((feedback_dir / "programs").glob("*.islandpkg")).stem
        cert = json.loads((feedback_dir / "identity.json").read_text())["cert"]
        reviews = feedback_dir / "reviews"
        reviews.mkdir()
        now = time.time_ns() // 1000000
        review = dict(
            schema=1,
            digest=digest,
            device_id=hashlib.sha256(cert.encode()).hexdigest(),
            profile="luma-1",
            revision="1.1.0",
            runtime=json.loads(Path("package.json").read_text())["version"],
            calibration="Test calibration",
            reference="Test report",
            reviewer="Loopback test",
            reviewed_ms=now - 1000,
            expires_ms=now + 60000,
            decision="declined",
        )
        (reviews / (digest + ".json")).write_text(json.dumps(review))
        click("Stored on Loopback fixture")
        expect("1 program · 1 version")
        expect("Engineering review declined")
        click("View review record")
        expect("Test calibration")
        click("Close")
        shot("fixture-onboard")
        click("View files")
        expect("Version 2 files")
        click("Close")
        click("Live twin")
        ready_scene()
        with test_feed():
            expect("1 actuator fault")
            expect("running · fixture program")
            expect("30.0°")
            fill(".heading-select", "shoulder_pitch_left")
            expect("Fixture fault")
            click("Details")
            expect("43%")
            shot("fixture-futuristic", 0.45)
            click("Collapse")
            click("All joints and signals")
            expect("Offline")
            click("Close")
            theme("default")
            click("Devices")
            ready_scene()
            shot("fixture-default")
            click("Diagnostics")
            expect("Receiving sensor readings")
            click("Programs", 1)
            expect("Running locally")
            expect("Elapsed")
            assert js("return document.querySelector('.inventory .remove').ariaDisabled === 'true'")
            click("Live twin")
        expect("Readings frozen")
        expect("No program report")
        shot("fixture-stale")
        (feedback_dir / "feedback.json").unlink(missing_ok=True)
    expect("Disconnected")
    expect("Reconnect")
    with local_device(address):
        click("Reconnect")
        expect("Awaiting sensors")
        click("Programs", 1)
        expect("1 program · 1 version")
        click("Remove stored copy")
        click("Remove copy")
        expect("Device storage is empty")
        click("Disconnect")
        expect("Connect a real robot")
    print(
        "Verified pairing, review records, storage, labeled test telemetry, local session status, stale data, reconnect and removal"
    )


def pointer(*steps):
    actions = [
        {"type": "pointerMove", "x": round(s[0]), "y": round(s[1]), "duration": 90, "origin": "viewport"}
        if isinstance(s, (list, tuple))
        else {"type": s, "button": 0}
        for s in steps
    ]
    mouse = {"type": "pointer", "id": "m", "parameters": {"pointerType": "mouse"}, "actions": actions}
    request(session + "/actions", {"actions": [mouse]})


def student():
    """The way a beginner goes: open a lesson, drag a block, run it, reach the goal, then drive."""
    shot("home")
    click("Learn")
    js("document.querySelectorAll('.lessons button')[3].click()")
    until(lambda: js("return !!document.querySelector('.blocklyToolboxCategory')"))
    ready_scene()
    where = "const r=document.querySelector(arguments[0]).getBoundingClientRect();return [r.x+arguments[1],r.y+arguments[2]]"
    pointer(js(where, ".blocklyToolboxCategory", 40, 20), "pointerDown", "pointerUp")
    drawer = ".blocklyToolboxFlyout .blocklyDraggable"
    until(lambda: js("return !!document.querySelector(arguments[0])", drawer))
    x, y = js(where, drawer, 12, 20)
    # The start block is drawn after the drawer in some layouts, so it is found by what it is not in.
    goal = js(
        "const r=[...document.querySelectorAll('.blocklyDraggable')].find(e=>!e.closest('.blocklyFlyout')).getBoundingClientRect();return [r.x+30,r.y+62]"
    )
    pointer((x, y), "pointerDown", (x + 40, y + 20), (goal[0] + 8, goal[1] + 4), goal, "pointerUp")
    program = test_dir / "Projects/Lesson 4 First steps/main.py"
    until(lambda: "robot.go(1)" in program.read_text())
    click("Run")
    expect("Goal reached", 30)
    shot("lesson")
    click("Drive")
    click("Start")
    expect("Standing", 15)
    hold = lambda kind: request(  # noqa: E731
        session + "/actions",
        {"actions": [{"type": "key", "id": "drive", "actions": [{"type": kind, "value": "w"}]}]},
    )
    hold("keyDown")
    expect("Walking")
    time.sleep(1.5)
    shot("drive")
    hold("keyUp")
    expect("Standing")
    click("Robot")
    expect("Connect your robot first")
    click("Simulation")
    print("Verified lesson, block dragging, goal check and driving")


def suite():
    start()
    student()
    theme("default")
    click("Projects")
    click("New project")
    fill(".project-form input", "Reach")
    fill(
        ".project-form label:has(option[value=reach]) select, .project-form select:has(option[value=reach])",
        "reach",
    )
    click("Create project")
    click("Workspace")
    until(lambda: has("Run"))
    click("Scene")
    ready_scene()
    if compatibility:
        click("Settings")
        fill("select[aria-label='Graphics quality']", "compatibility")
        click("Workspace")
        expect("Compatibility view")
        ready_scene()
    shot("default-workspace")
    inspect_mesh()
    simulate("default")
    click("Test stand")
    click("Project scene")
    click("Run")
    expect("Pause")
    time.sleep(0.72)
    click("Pause")
    expect("Resume")
    shot("default-project-scene")
    click("Reset simulation")
    until(lambda: has("Run"))
    click("Project scene")
    click("Test stand")
    editor()
    training()
    programs()
    projects()
    theme("futuristic")
    click("Workspace")
    assert js("return !!document.querySelector('.workspace.code')")
    click("Scene")
    ready_scene()
    shot("futuristic-workspace")
    simulate("futuristic")
    click("Split")
    shot("futuristic-split", 0.6)
    resize(1024, 680)
    click("Inspector")
    shot("compact-inspector")
    click("Close inspector")
    click("Hardware")
    shot("compact-hardware")
    click("Hardware")
    resize()
    click("Programs")
    shot("futuristic-programs")
    click("Training")
    expect("Source snapshot")
    shot("futuristic-training")
    start()
    assert js("return document.documentElement.dataset.theme") == "futuristic"
    expect("No device connected")
    click("Workspace")
    click("Run")
    expect("Allow local code")
    shot("futuristic-code-trust")
    click("Cancel")
    until(lambda: has("Run"))
    print("Verified saved theme and fresh startup")
    device_suite()
    click("Projects")
    click("New project")
    resize(940, 620)
    name = "Integration " + "WideProjectName" * 3
    fill(".project-form input", name)
    click("Create project")
    expect(name)
    ready_scene()
    js("document.querySelector('.camera summary').focus()")
    shot("compact-long-title")
    click("Run")
    expect("Pause")
    click("Reset simulation")
    until(lambda: has("Run"))
    print("Verified minimum window, long project title and blank project simulation")


if __name__ == "__main__":
    with (output / "driver.log").open("w") as log:
        env = dict(os.environ, SHELL="/bin/bash", PATH="/usr/local/bin:/usr/bin:/bin")
        env.pop("VIRTUAL_ENV", None)
        env.pop("LD_LIBRARY_PATH", None)
        # Do not let an interpreter from a virtualenv or the local SDK mask
        # packaging failures in the launched executable.
        import shutil

        driver = sp.Popen(
            [
                shutil.which("WebKitWebDriver"),
                f"--port={driver_port}",
                "--host=local",
                "--replace-on-new-session",
            ],
            stdout=log,
            stderr=log,
            env=env,
        )
        try:
            time.sleep(0.5)
            assert driver.poll() is None
            suite()
        except BaseException:
            if session:
                print(text()[-1200:])
                shot("failure")
            raise
        finally:
            if session:
                request(session, method="DELETE")
            driver.terminate()
            driver.wait(timeout=8)
