"""Collect bundled dependency attribution from local lockfiles and license texts."""

import json
import subprocess
import sys
from pathlib import Path


def licenses(folder: Path):
    return [
        p
        for p in folder.iterdir()
        if p.is_file() and p.name.upper().startswith(("LICEN", "COPYING", "NOTICE", "OFL"))
    ]


def main():
    stage = Path(sys.argv[1])
    entries = {}
    texts = {}

    def record(name, location, spdx):
        files = licenses(location)
        entries[name] = spdx or "See package license"
        for f in sorted(files):
            text = f.read_text(errors="replace").strip()
            texts.setdefault(text, set()).add(name)

    crates = json.loads(
        subprocess.check_output(["cargo", "metadata", "--locked", "--offline", "--format-version", "1"])
    )
    for p in crates["packages"]:
        if p["source"] and p["source"].startswith("registry+"):
            record(
                "Rust " + p["name"] + " " + p["version"],
                Path(p["manifest_path"]).parent,
                p.get("license"),
            )
    for path, p in json.loads(Path("package-lock.json").read_text())["packages"].items():
        if not path or p.get("dev") or not Path(path).is_dir():
            continue
        record(
            "JavaScript " + path.split("node_modules/")[-1] + " " + p["version"],
            Path(path),
            p.get("license"),
        )
    out = stage / "Third-party notices.txt"
    header = """Island Studio and Island Runtime
Dependency inventory and third-party notices

The Rust dependency list also includes build tools and other targets.
Python and Python wheels retain their licenses alongside the bundled interpreter.
Island Machines robot CAD and original software are separate from these dependencies.

"""
    with out.open("w") as f:
        f.write(header)
        for name, license in sorted(entries.items()):
            f.write(f"{name}  {license}\n")
        for text, names in sorted(texts.items(), key=lambda t: sorted(t[1])[0]):
            f.write("\n" + "-" * 72 + "\n" + ", ".join(sorted(names)) + "\n\n" + text + "\n")


if __name__ == "__main__":
    main()
