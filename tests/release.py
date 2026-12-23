"""Audit locally built review archives against this checkout. Run after packaging on Linux."""

import hashlib
import json
import os
import subprocess
import tarfile
import tempfile
import zipfile
from pathlib import Path

root = Path(__file__).resolve().parents[1]
output = root / "artifacts"
version = json.loads((root / "package.json").read_text())["version"]
excluded = {
    ".env",
    ".git",
    ".tools",
    ".venv",
    "__pycache__",
    "identity.json",
    "settings.json",
    "feedback.json",
    "island-runtime-data",
    "events.jsonl",
    "run.json",
    "test-results",
    ".island-removed",
}


def digest(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def verify_tree(tree):
    for path in tree.rglob("*"):
        if path.is_symlink():
            assert not Path(os.readlink(path)).is_absolute() and path.resolve(
                strict=True
            ).is_relative_to(tree), path
        else:
            assert path.is_file() or path.is_dir(), path
        assert path.name not in excluded and path.suffix not in {".key", ".islandpkg", ".pyc"}, path


def verify_bundle(bundle, staged):
    # Check every regular file, including the embedded editor executable and full CAD.
    actual = {p.relative_to(bundle) for p in bundle.rglob("*") if p.is_file()}
    expected = {p.relative_to(staged) for p in staged.rglob("*") if p.is_file()}
    assert actual == expected, actual ^ expected
    for name in actual:
        assert digest(bundle / name) == digest(staged / name), name
    assert version in (bundle / "BUILD.txt").read_text()
    assert (bundle / "Third-party notices.txt").is_file()
    if "Runtime" in staged.name:
        assert {p.name for p in actual} == {
            "BUILD.txt",
            "Third-party notices.txt",
            "island-runtime",
            "install.sh",
            "island-bridge.service",
            "island-runtime.service",
            "island_feedback.py",
            "jetson.md",
            "luma_bridge.py",
            "runtime.proto",
            "runtime.md",
        }
        return
    assert not any(name.name in {"island-runtime", "island-runtime.service"} for name in actual)
    profile = bundle / "studio/profiles/luma-1"
    info = json.loads((profile / "profile.json").read_text())
    rig = json.loads((profile / "rig.json").read_text())
    assert digest(profile / "source.xml") == info["sourceSha256"]
    assert digest(profile / "scene.bin") == rig["sha256"]
    assert digest(profile / "model.xml") == digest(root / "profiles/luma-1/model.xml")


def check(archive, directory):
    tree = Path(directory)
    if archive.suffix == ".deb":
        subprocess.run(["dpkg-deb", "--extract", archive, tree], check=True)
        subprocess.run(
            ["desktop-file-validate", *tree.glob("usr/share/applications/*.desktop")], check=True
        )
        bundle = tree / "opt/island-studio"
        assert (tree / "usr/bin/island-studio-cli").resolve(strict=True) == bundle / "island"
        assert (tree / "usr/bin/island-studio").resolve(strict=True) == bundle / "island-studio"
        staged = root / "build/Island Studio"
    else:
        if archive.suffix == ".zip":
            with zipfile.ZipFile(archive) as pack:
                pack.extractall(tree)
        else:
            with tarfile.open(archive) as pack:
                pack.extractall(tree, filter="data")
        [bundle] = tree.iterdir()
        staged = root / "build" / bundle.name
    verify_tree(tree)
    verify_bundle(bundle, staged)


def main():
    (root / "test-results").mkdir(exist_ok=True)
    expected = {}
    for line in (output / "SHA256SUMS").read_text().splitlines():
        checksum, name = line.split("  ", 1)
        assert name == Path(name).name and name not in expected, name
        expected[name] = checksum
    present = {p.name for p in output.iterdir() if p.name != "SHA256SUMS"}
    assert present and present == set(expected), present ^ set(expected)
    for name, checksum in expected.items():
        archive = output / name
        assert digest(archive) == checksum, name
        with tempfile.TemporaryDirectory(dir=root / "test-results") as temp:
            check(archive, temp)
        print("Verified", name, flush=True)


if __name__ == "__main__":
    main()
