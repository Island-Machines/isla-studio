import json
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

root = Path(__file__).resolve().parents[1]


def run(tmp_path, code, seconds, scene="free", **options):
    (tmp_path / "main.py").write_text(code)
    task = dict(
        profile=str(root / "profiles/luma-1"),
        scene=scene,
        control_steps=round(seconds * 100),
        sample_every=50,
        **options,
    )
    done = subprocess.run(
        [sys.executable, "-IBu", str(root / "python/worker.py"), "sim", "main.py"],
        cwd=tmp_path,
        env=os.environ | {"ISLAND_TASK": json.dumps(task)},
        capture_output=True,
        text=True,
    )
    lines = done.stdout.splitlines()
    frames = [json.loads(x[8:]) for x in lines if x.startswith("@island:")]
    return frames, [x for x in lines if not x.startswith("@island:")], done.stderr


def test_program_walks_turns_and_stands(tmp_path):
    code = """def program(robot):
    robot.go(1)
    robot.turn(90)
    robot.pose({"left elbow": 40, "right shoulder roll": 60})
    robot.walk(0.2, seconds=3)
    robot.say("angle", robot.angle("left elbow"))
"""
    frames, out, err = run(tmp_path, code, 28)
    last = frames[-1]["robot"]
    assert not err and last["done"] and not last["fallen"] and not last["moving"]
    assert 1.3 < last["distance"] < 3.2
    assert 75 < last["heading"] < 105
    assert abs(float(out[0].split()[1]) - 40) < 3
    assert {f["robot"]["line"] for f in frames} >= {2, 3, 5}


def test_mistakes_are_explained_with_their_line(tmp_path):
    cases = (
        ('robot.move("nose", 3)', "no joint 'nose'"),
        ('robot.move("shoulder", 3)', "Which joint"),
        ('robot.move("left knee", 3)', "busy keeping"),
        ("robot.walk(2)", "speed must be between"),
        ("robot.fly()", "AttributeError"),
        ("while True: pass", "without waiting"),
    )
    folders = [tmp_path / str(i) for i in range(len(cases))]
    for folder in folders:
        folder.mkdir()
    with ThreadPoolExecutor(4) as pool:
        results = pool.map(
            lambda f, c: run(f, f"def program(robot):\n    {c[0]}\n", 0.1)[2], folders, cases
        )
    for (_, words), err in zip(cases, results, strict=True):
        assert words in err.splitlines()[-1], err
        assert err.splitlines()[-1].startswith("main.py, line 2") or "waiting" in words
    assert "test stand" in run(tmp_path, "def program(robot):\n    robot.go(1)\n", 0.1, "stand")[2]
    assert "def program" in run(tmp_path, "x = 1\n", 0.1)[2]


def test_drive_needs_no_program(tmp_path):
    frames, _, err = run(tmp_path, "raise SystemExit", 3, drive=True)
    assert not err and not frames[-1]["robot"]["fallen"]
