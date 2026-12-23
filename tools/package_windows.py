"""Assemble a portable Windows x64 ZIP from Linux-built PE executables.

Requires mingw-w64, a configured Rust x86_64-pc-windows-gnu target, uv and
the x86_64 desktop dist. No installers, registration or host changes.
"""

import argparse
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

root = Path(__file__).resolve().parents[1]
os.chdir(root)
target = "x86_64-pc-windows-gnu"
portable = Path(".tools/win/portable").resolve()
prefix = portable / "cpython-3.12.16-windows-x86_64-none"
version = json.loads(Path("package.json").read_text())["version"]


def run(*args):
    subprocess.run(args, check=True)


def build():
    os.environ.setdefault("CARGO_TARGET_X86_64_PC_WINDOWS_GNU_LINKER", "x86_64-w64-mingw32-gcc")
    os.environ.setdefault("CARGO_TARGET_X86_64_PC_WINDOWS_GNU_AR", "x86_64-w64-mingw32-ar")
    os.environ.setdefault("CC_x86_64_pc_windows_gnu", "x86_64-w64-mingw32-gcc")
    os.environ.setdefault("RC_x86_64_pc_windows_gnu", "x86_64-w64-mingw32-windres")
    os.environ.setdefault("WINDRES", "x86_64-w64-mingw32-windres")
    run("npm", "run", "build")
    run(
        "cargo",
        "build",
        "--release",
        "--locked",
        "--target",
        target,
        "-p",
        "island-studio",
        "-p",
        "island-core",
    )
    run("uv", "python", "install", "--no-bin", "--no-registry", "--install-dir", portable, prefix.name)
    run(
        "uv",
        "pip",
        "install",
        "--python-version",
        "3.12.16",
        "--python-platform",
        "x86_64-pc-windows-msvc",
        "--target",
        prefix / "Lib/site-packages",
        "-r",
        "python/requirements.lock",
        "--only-binary",
        ":all:",
    )


def stage():
    rel = Path("target") / target / "release"
    assert (prefix / "python.exe").is_file()
    parents = Path("build")
    parents.mkdir(exist_ok=True)
    out = parents / "Island Studio Windows"
    with tempfile.TemporaryDirectory(dir=parents) as tmp:
        bundle = Path(tmp) / out.name
        studio = bundle / "studio"
        (studio / "python").mkdir(parents=True)
        for binary in ["island.exe", "island-studio.exe"]:
            shutil.copy2(rel / binary, bundle / binary)
        crates = json.loads(
            subprocess.check_output(
                ["cargo", "metadata", "--offline", "--format-version", "1", "--locked"]
            )
        )
        lib = next(
            Path(p["manifest_path"]).parent
            for p in crates["packages"]
            if p["name"] == "webview2-com-sys"
        )
        shutil.copy2(lib / "x64/WebView2Loader.dll", bundle)
        for name in ["templates", "profiles"]:
            shutil.copytree(name, studio / name, ignore=shutil.ignore_patterns("__pycache__", "*.pyc"))
        for name in ["worker.py", "island.py", "requirements.lock"]:
            shutil.copy2(Path("python") / name, studio / "python" / name)

        def exclude_cache(folder, names):
            ignored = shutil.ignore_patterns("__pycache__", "*.pyc")(folder, names)
            if Path(folder) == prefix and (prefix / "python").is_symlink():
                ignored.add("python")
            return ignored

        shutil.copytree(prefix, studio / "interpreter", ignore=exclude_cache)
        for doc in ["README.md", "docs"]:
            src = Path(doc)
            if src.is_file():
                shutil.copy2(src, bundle)
            elif src.is_dir():
                shutil.copytree(src, bundle / doc)
        run(sys.executable, "tools/notices.py", bundle)
        (bundle / "BUILD.txt").write_text(
            f"Island Studio {version} Windows x64, cross-compiled review build.\n"
            "Requires Microsoft Edge WebView2 Runtime. Native Windows validation is pending.\n"
            "Extract the entire folder before opening island-studio.exe.\n",
            encoding="utf-8",
        )
        if out.exists():
            if not (out / "BUILD.txt").is_file():
                raise FileExistsError(out)
            shutil.rmtree(out)
        bundle.rename(out)
    print(out)
    return out


def archive(out):
    artifacts = Path("artifacts")
    artifacts.mkdir(exist_ok=True)
    dest = artifacts / f"Island-Studio-{version}-windows-x86_64.zip"
    with zipfile.ZipFile(dest, "w", zipfile.ZIP_DEFLATED, compresslevel=5) as pack:
        for file in sorted(out.rglob("*")):
            if file.is_file():
                pack.write(file, file.relative_to(out.parent))
    with dest.open("rb") as f:
        checksum = hashlib.file_digest(f, "sha256").hexdigest()
    manifest = artifacts / "SHA256SUMS"
    lines = manifest.read_text().splitlines() if manifest.exists() else []
    lines = [s for s in lines if not s.endswith(dest.name)] + [f"{checksum}  {dest.name}"]
    manifest.write_text("\n".join(lines) + "\n")
    print(lines[-1])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--skip-build", action="store_true")
    parser.add_argument("--stage-only", action="store_true")
    args = parser.parse_args()
    if not args.skip_build:
        build()
    bundle = stage()
    if not args.stage_only:
        archive(bundle)
