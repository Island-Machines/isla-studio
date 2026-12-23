# Building and testing Studio

Start in the source root. Keep generated outputs out of user project folders.

## Rebuild on Linux

The review build used Rust 1.100.1 stable with Cargo, Node 24.23 with npm 11, uv 0.13 and CPython 3.12.16. Install the [Tauri 2 native build prerequisites](https://v2.tauri.app/start/prerequisites/) for your distribution, including GTK 3 and WebKitGTK 4.1. The first dependency fetch needs network access. Rust, JavaScript, development Python and bundled Python have separate lock files.

```sh
uv venv .venv --python 3.12.16
. .venv/bin/activate
uv pip install -r tools/requirements.lock
npm ci
cargo fetch --locked
npm run build
cargo run --locked -p island-studio
```

For development with live frontend reload, `npm run dev` starts a local Vite process and the Tauri window. A browser opened on the Vite port lacks the native host. Regular builds embed the static assets in the executable. The workstation uses the virtual environment from the source root in debug mode. Set an absolute `ISLAND_HOME` before running to isolate development data from regular use.

`npm run desktop` stages an offline build under `build/Island Studio`. `npm run package` also produces the desktop and native Linux runtime archives in `artifacts`. Both invoke the release build, stage private CPython with the dependencies in `python/requirements.lock`, and probe MuJoCo at the final location. Keep the full directory together. An existing relocatable interpreter with those dependencies may be supplied through `STUDIO_PYTHON_DIR`. Use a dedicated distribution tree without credentials, user data or personal packages.

To build the optional Ubuntu desktop package locally, use `python tools/package_debian.py` after staging Studio. This requires dpkg-dev and desktop-file-utils. The package provides `/usr/bin/island-studio`, `/usr/bin/island-studio-cli` and an application menu entry. It includes no runtime service or installation scripts. It does not sign or install anything during packaging.

This Linux x86-64 build uses glibc symbols through 2.39 and system GTK and WebKit libraries. An older distribution may need a native rebuild. Graphics options control the WebGL pixel budget. CPU compatibility provides line rendering with the same controls and kinematics. Physics runs independently of the viewport. The offline editor is a large lazy-loaded chunk, so the first switch to Code can take a moment.

## Other targets

For the optional static Linux ARM64 service, use the Rust musl target, Zig 0.14.1 on PATH, and the included compiler wrapper. The commands below produce artifacts locally.

```sh
rustup target add aarch64-unknown-linux-musl
export CC_aarch64_unknown_linux_musl="$PWD/tools/zig-arm64-cc"
export CARGO_TARGET_AARCH64_UNKNOWN_LINUX_MUSL_LINKER=rust-lld
cargo build --locked --release --target aarch64-unknown-linux-musl -p island-runtime
export ISLAND_RUNTIME_ARM64="$PWD/target/aarch64-unknown-linux-musl/release/island-runtime"
npm run package
```

To make the Windows x64 preview from Linux, install the MinGW-w64 x86-64 POSIX toolchain with windres. Run this after packaging Linux so the Windows checksum is appended to the manifest.

```sh
rustup target add x86_64-pc-windows-gnu
python tools/package_windows.py
(cd artifacts && sha256sum -c SHA256SUMS)
python tests/release.py
```

Use `tests/release.py` on this checkout’s own packages with the staged build folders still in place. It verifies the manifest, extracts each package into a temporary folder, compares all application files with staging and checks for external links, runtime identity files and other private state. A clean `artifacts` folder contains just the manifest and the files it lists.

The Windows package includes the matching WebView2 loader, portable Python interpreter and Windows wheels. A working WebView2 Runtime is still required. The command-line workflow has been tested through Wine. Desktop integration, native Windows process cleanup and graphics need validation on Windows. No macOS application is distributed in this release.

## Tests

```sh
npm run build
npm test
ruff check python templates tools tests
ruff format --check python templates tools tests
pytest -q
cargo fmt --all -- --check
cargo clippy --workspace --locked --all-targets -- -D warnings
cargo test --workspace --locked
```

The TypeScript tests check rendering data and compare the articulated tree with native MuJoCo. Rust integration tests run actual Python jobs, compile a separate fixed-base profile, exercise saved versions, and communicate with a disposable TLS endpoint. Python tests cover scene dynamics, measurement publishing and the profile compiler.

The desktop suite needs a staged Linux build, Xvfb, xauth, dbus-run-session and the [matching WebKitWebDriver](https://v2.tauri.app/develop/tests/webdriver/). It launches the application under a temporary home, with its own display, private state, packaged Python and a loopback runtime. All sensor packets and engineering records used here are labeled test fixtures. The suite never targets a physical IP.

```sh
npm run desktop
STUDIO_TEST_OUTPUT=test-results/webgl npm run test:desktop
STUDIO_TEST_OUTPUT=test-results/cpu npm run test:desktop -- --software
```

To substitute the staged ARM64 service in the desktop suite, set `RUNTIME_EMULATOR` to the path of qemu-aarch64 and `RUNTIME_BINARY` to the ARM64 runtime executable. Use `STUDIO_BINARY` to test an extracted desktop archive. The driver uses software graphics in the private test display. This checks WebGL and CPU rendering paths, without characterizing a discrete GPU, a real network or a Jetson.
