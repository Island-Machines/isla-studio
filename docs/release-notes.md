# Release notes

## Source checkout · 21 December 2026

Island Machines renamed the app **Island Studio**. The Windows shell still recognizes an existing **Documents/Isla Studio** folder. The desktop identifier, project formats, package imports, settings and original command remain compatible. New desktop projects default to **Documents/Island Studio** when the old folder is absent.

### For learners

- Choose a model in Home. Try the arm, rover, quadruped or LUMA-1. The [robot guide](robots.md) explains which activities fit each robot.
- Start in Steps or use the [Python editor](programming.md). Drag sliders to preview joint targets or open one of four guided lessons. The editor suggests commands and joint names for your model. Check a draft before you spend time running it.
- Save a version in Motions. Rehearse it in Run, inspect the trace or record a route in Drive practice and edit it as a new program.
- Open [Settings](getting-started.md#settings-and-themes) to choose Education, Futuristic or High contrast. Adjust the code size, animation, autoplay and keyboard shortcuts.

### For teachers and engineers

- Classroom sessions use a virtual link and separate settings. The live simulator idles when nobody needs its frames. Use saved training clips and existing evaluation results to review work without a new training run.
- Evaluate checks trained policies in simulation. The [Motion Library](motions.md) records the model and policy behind a version and checks compatibility during import.
- The LUMA-1 standing reference replays archived IMU data. The five-step simulation and case explorer use the sibling Linux projects. [Device Manager](motions.md) reads a paired Jetson and manages review copies. It has no physical start command.

### Source verification

| Check | Result on 21 December 2026 |
| --- | --- |
| Linux source launch | Opened with isolated projects and the virtual link. Preferences survived separate local ports. Without the sibling LUMA checkout, the two engineering studies reported unavailable. |
| Python and interface | 151 Studio tests, 7 interface unit tests and 9 Chrome workflows passed. TypeScript, the production build and Ruff passed. |
| Accessibility | Automated checks found no violations across 15 selected workspace and theme states. The lesson views and all six startup color combinations were also checked. Manual classroom and assistive-technology trials remain open. |
| Native code | 23 Rust preview tests passed. The Windows x64 Tauri shell compiled and linked from Linux. The source update still needs a Windows installer build, installation and GPU validation. |
| Paired LUMA-1 | [Device Manager checks](motions.md#device-manager) covered read-only inventory, temporary review storage and synthetic inference. All 72 rounded actor outputs matched the laptop. The installed standing source differs from the laptop reference. |
| Locomotion | The archived five-step study passed its nominal case, 19 of 22 named scenarios and 223 of 300 randomized trials. The remaining 77 failures include balance stops and excessive modeled current. |

Development tests now use the [Starlette HTTPX2 test client](https://www.starlette.io/testclient/). Six focused checks also passed with Python 3.10.22. FastAPI 0.162.5 on that interpreter emitted a deprecation warning for a third-party OpenTelemetry import. The Python 3.12 client checks ran without that warning.

The physical standing controller, calibration and original walking actors remain unchanged. The evidence covers recorded signals and simulation. It cannot establish physical stability, braking or the transition back to the onboard standing controller. Physical deployment and testing require separate engineering validation and a qualified adult operator.

See [contributor checks](../CONTRIBUTING.md) for the reproducible test commands.

## 0.1.0 — 7 November 2026

This release ships the working Python backend with the Rust/Tauri Windows shell
and the built TypeScript interface. The optional Rust core preview is included
in the source repository, separately from the installer. The default launchers
continue to provide simulation, training, evaluation, robot import, design tools
and hardware workflows through the existing backend.

Download the unsigned Windows x64 setup from
[GitHub Releases](https://github.com/Island-Machines/isla-studio/releases/latest).
It includes a private Python 3.13 runtime, MuJoCo 3.15.0, Luma-1 and both trained
example runs. WebView2 setup needs internet if it is not already installed.
macOS and Linux use the [source launchers](getting-started.md).
The original desktop app stores projects in Documents/Isla Studio.

### Rust preview

Four native crates implement policy execution and PPO math, checkpoint reading,
MuJoCo model construction and live simulation, hardware protocols and safety,
and an HTTP/WebSocket service. Regression tests cover existing policies and
checkpoints, fixed learning calculations, native model geometry and standing
poses, torque envelopes, protocol bytes, stale readings and project persistence.

The preview is incomplete and is not selected by the installer or source
launchers. Native training environments, co-design, evaluation, robot import,
design analysis, GPU support and installer cutover remain unfinished.
See [migration status](rust-migration.md) and [native development](native-development.md)
for exact coverage, instructions and remaining work.

### Validation

The release checkout was checked locally on Windows x64:

- Python: 62 tests passed; Ruff checks passed.
- Interface: TypeScript checking and the production Vite build passed.
- Rust preview: 23 tests passed; formatting and Clippy completed. Clippy still
  reports style suggestions in the preview.
- Packaged runtime: dependency consistency, two fresh server starts, model and
  mesh delivery, bundled policies, live WebSocket frames and clean stdin-EOF
  shutdown passed. A small CPU training subprocess produced a policy.
- The rebuilt desktop app opened its hangar, rendered Luma-1 and loaded the
  bundled walking policy in its live training view.

Cross-platform checks are configured in CI; the local run does not establish
their outcome. Optional NVIDIA training, physical CAN adapters and real motors
were not validated for this package. The CPU smoke run verifies execution and
file output, not convergence or policy quality. The installer is unsigned.

For setup, updates, data locations and troubleshooting, use the
[user manual](README.md).
