"""Package a staged Linux desktop for local Ubuntu review, without installing anything."""

from __future__ import annotations

import hashlib
import json
import os
import shutil
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "build" / "Island Studio"
ARTIFACTS = ROOT / "artifacts"
IDENTITY = "com.islandmachines.studio"
VERSION = json.loads((ROOT / "package.json").read_text())["version"]


def output(*args, cwd=ROOT):
    return subprocess.check_output(args, cwd=cwd, text=True).strip()


def normalize_files(tree):
    # Every file is root-owned in the package. Keep executable bits and only relative,
    # self-contained symlinks from the portable CPython distribution.
    for path in [tree, *tree.rglob("*")]:
        if path.is_symlink():
            if Path(os.readlink(path)).is_absolute() or not path.resolve(strict=True).is_relative_to(
                tree
            ):
                raise ValueError(f"External link in release tree: {path}")
            continue
        if path.is_dir() or path.stat().st_mode & 0o111:
            path.chmod(0o755)
        elif path.is_file():
            path.chmod(0o644)
        else:
            raise ValueError(f"Unexpected release entry: {path}")


def package():
    desktop = ROOT / "packaging" / (IDENTITY + ".desktop")
    subprocess.run(["desktop-file-validate", desktop], check=True)
    arch = output("dpkg", "--print-architecture")
    if arch not in ("amd64", "arm64"):
        raise RuntimeError("Provide a native amd64 or arm64 build")
    if not (APP / "BUILD.txt").read_text().startswith("Island Studio " + VERSION + "-linux-"):
        raise RuntimeError("Stage the current Linux release first")
    ARTIFACTS.mkdir(exist_ok=True)
    name = f"island-studio_{VERSION}_{arch}.deb"
    with tempfile.TemporaryDirectory(dir=ROOT / "build") as temp:
        work = Path(temp)
        tree = work / "debian/island-studio"
        app = tree / "opt/island-studio"
        shutil.copytree(APP, app, symlinks=True)
        normalize_files(app)
        share = tree / "usr/share"
        (share / "applications").mkdir(parents=True)
        shutil.copyfile(desktop, share / "applications" / desktop.name)
        icons = share / "icons/hicolor/512x512/apps"
        icons.mkdir(parents=True)
        shutil.copyfile(app / "Island Studio.png", icons / (IDENTITY + ".png"))
        commands = tree / "usr/bin"
        commands.mkdir(parents=True)
        for command, exe in [("island-studio", "island-studio"), ("island-studio-cli", "island")]:
            (commands / command).symlink_to("../../opt/island-studio/" + exe)
        # dpkg-shlibdeps locates the package root by looking for DEBIAN.
        meta = tree / "DEBIAN"
        meta.mkdir()
        # Infer direct system library requirements from the actual ELF symbols.
        (work / "debian").mkdir(exist_ok=True)
        (work / "debian/control").write_text(
            "Source: island-studio\nSection: devel\n\nPackage: island-studio\nArchitecture: any\n"
        )
        result = output(
            "dpkg-shlibdeps",
            "-O",
            "-e" + str((app / "island-studio").relative_to(work)),
            "-e" + str((app / "island").relative_to(work)),
            cwd=work,
        )
        deps = next(
            line.split("=", 1)[1] for line in result.splitlines() if line.startswith("shlibs:Depends=")
        )
        size = output("du", "-sk", tree).split()[0]
        (meta / "control").write_text(f"""Package: island-studio
Version: {VERSION}
Section: devel
Priority: optional
Architecture: {arch}
Maintainer: Island Machines
Installed-Size: {size}
Depends: {deps}, libstdc++6, libgl1
Description: Offline robotics development environment
 Island Studio combines MuJoCo simulation, Python editing, training,
 reusable programs and read-only device monitoring.
 Includes the LUMA-1 profile and private simulation interpreter.
 The onboard service is distributed separately.
""")
        normalize_files(tree)
        dest = work / name
        subprocess.run(
            [
                "dpkg-deb",
                "--root-owner-group",
                "-Zzstd",
                "-z6",
                "--threads-max=3",
                "--build",
                tree,
                dest,
            ],
            check=True,
        )
        if output("dpkg-deb", "-f", dest, "Version") != VERSION:
            raise RuntimeError("Unexpected package version")
        dest.replace(ARTIFACTS / name)
    manifest = ARTIFACTS / "SHA256SUMS"
    lines = manifest.read_text().splitlines() if manifest.exists() else []
    with (ARTIFACTS / name).open("rb") as stream:
        checksum = hashlib.file_digest(stream, "sha256").hexdigest()
    lines = [line for line in lines if not line.endswith("  " + name)] + [checksum + "  " + name]
    manifest.write_text("\n".join(lines) + "\n")
    print(lines[-1])


if __name__ == "__main__":
    package()
