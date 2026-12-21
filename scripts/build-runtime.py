"""Build the management-only LUMA Runtime zipapp in the local build folder."""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from isla_rl.runtime import manager  # noqa: E402
from isla_rl.server.device import runtime_bundle  # noqa: E402


def main():
    out = ROOT / "build"
    out.mkdir(exist_ok=True)
    filename = out / f"luma-runtime-{manager.VERSION}.pyz"
    bundle = runtime_bundle()
    filename.write_bytes(bundle)
    print(f"{manager.digest(bundle)}  {filename.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
