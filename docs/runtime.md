# Island Runtime

The Linux service starts idle. It observes a separate local measurement source and stores inactive program versions. A disconnected laptop does not affect the service. There is no motor bus, remote shell, service restart or network interface, and stored programs are never started. If the owner sets `ISLAND_ALLOW_MOTION=1` at the robot, it can also run the fixed commands of the robot's own `movement` package. To set up a robot, follow [Connect the real Luma-1](jetson.md). This page explains the parts.

## Local review without hardware

In an extracted runtime folder on an isolated workstation, run these shell commands in one terminal.

```sh
export ISLAND_RUNTIME_DIR="$(mktemp -d)"
printf 'State folder %s\n' "$ISLAND_RUNTIME_DIR"
./island-runtime serve
```

In a second terminal in the same folder, set `ISLAND_RUNTIME_DIR` to that printed state folder, then run the following.

```sh
./island-runtime id
./island-runtime pair 127.0.0.1:48165
```

Paste the private **second** output into Devices. Use a protected local channel. The code contains a device certificate, endpoint and reusable bearer secret. Anyone with that code and network access can observe, rename, store, download and remove copies. The client uses the supplied certificate as its trust anchor over TLS and compares the returned device ID with the certificate digest. The pairing code stays in the desktop session until disconnect or exit. Clear the clipboard separately. To invalidate all old codes, a local administrator runs `island-runtime rotate-key` with the same state location and restarts the service. Existing connections keep their credentials until restart.

A fresh loopback service has no sensor feed. Expect **Awaiting sensors**, a reference pose and **No program report**. Save a version in Programs, use Prepare package, store the inactive copy, then inspect it under Devices → Programs. Stop the local review service with Ctrl+C. The service creates its own identity and state under the selected folder. Protect this folder like a password and keep it separate from project sources.

## Configuration for engineering review

| Setting | Behavior |
| --- | --- |
| `serve [IP:port]` | Default `127.0.0.1:48165`. Local testing needs no firewall changes. |
| `ISLAND_RUNTIME_DIR` | Defaults to `island-runtime-data` in the working directory. Choose a private persistent absolute path. |
| `ISLAND_PROFILE`, `ISLAND_REVISION` | Default `luma-1` and `1.1.0`. The profile is bound when the identity is created. A new revision is taken over at the next start, with the same identity and pairing key. |
| `ISLAND_FEEDBACK_PATH` | Defaults to `feedback.json` under the state folder. The sample unit reads `/run/island-feedback/feedback.json`. |
| `ISLAND_REVIEW_DIR` | Defaults to `reviews` under the state folder. |
| `ISLAND_ALLOW_MOTION`, `ISLAND_MOVEMENT_DIR` | Off by default. `1` and the absolute folder that contains `movement/` allow the `Move` call: stand, walk, left, right, halt, sit, stop, each with fixed limits. |

`packaging/jetson/install.sh` installs the service for the login user of the robot, because `movement` starts its own service through `sudo`. It listens on all addresses of the robot at port 48165, so it keeps working when the Wi-Fi gives the robot a new address. Every call needs the pairing code. Use a network you trust. No automatic discovery or cloud relay is involved.

Host reports use Linux data when present. These include uptime, CPU, memory, filesystem usage, thermal zones, GPU load, kernel, Jetson release and [network counters](https://docs.kernel.org/networking/statistics.html). On supported systems the service looks for the named VDD_IN sensor described by [NVIDIA for Jetson Orin](https://docs.nvidia.com/jetson/archives/r36.5/DeveloperGuide/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html). Module input power is the product of the reported voltage and current. Battery percentage comes only from a separate battery measurement. Missing optional counters remain unavailable. ARM emulation cannot verify the actual thermal, power, GPU or bus interfaces on a Jetson.

## Read-only measurement contract

The included `island_feedback.py` publishes observations from an independently validated adapter. It supplies no robot driver. Each update replaces one JSON file atomically in a private local directory. Prefer tmpfs for recurring writes. Use a setgid directory writable only by the adapter, with traverse and read access for the runtime group. The publisher sets file mode 0640 on Linux.

Use the **SensorFrame** and **Actuator** fields in `runtime.proto`. The request stream is separate from all MuJoCo processes. Report only fresh data from the acquisition system. Never pass commanded positions, a fabricated connection count or a refreshed timestamp on an old reading.

- Use the onboard UNIX clock in milliseconds at acquisition. The service accepts ages through 600 ms, up to 512 unique joint names and 128 KiB per report. It checks the file at 20 Hz and rejects out-of-order frames during a subscription. Live display is observational and is unsuitable for a control loop.
- Use the exact hinge names in the installed profile. Supply calibrated radians for position, radians per second for velocity, amperes for current and Celsius for temperature. Include connectivity and fault text only when known. Missing fields remain unknown.
- Supply a calibrated scalar-first unit quaternion in `base_wxyz` in the profile’s Z-up frame. Missing orientation and unmeasured joints are identified as reference values. No base translation is estimated.
- Only an independent local supervisor can report the actual program state. An explicit `program_running` of false reports idle. If true it may include `program`, the exact package `digest` and `program_started_ms`. The program screen matches a session by digest. Elapsed time uses the measured device timestamps. Missing status stays unknown.
- When a report becomes invalid, stale or absent, the twin freezes its last pose and the status strip stops presenting it as current. No new sample for 750 ms also expires the local display. A stream timeout of two seconds signals a lost connection. Reconnection requires a deliberate action.
- The diagnostics export may include device identifiers, network counters, program names, and the last 100 distinct frames. Review it before sharing. It excludes pairing credentials.

## Programs and engineering records

The service checks the bundle format, file names, size, content digest, profile and revision before storing up to 256 versions. The desktop checks Python syntax on save and import. A version is one UTF-8 JSON package with a SHA-256 integrity digest. This provides no author signature. Dependencies and external datasets must be reviewed separately. Stored packages are never unpacked or executed. A duplicate digest is idempotent. A conflicting name and version is refused. Removal is blocked when an existing feedback source reports active, ambiguous or stale state.

An independent administrator can supply `<package-digest>.json` under the review directory. The service exposes only a read method. Use the exact **EngineeringReview** fields from the schema, up to 16 KiB.

| Fields | Source |
| --- | --- |
| `schema`, `digest`, `device_id` | Schema 1, exact version digest and output of `island-runtime id`. |
| `profile`, `revision`, `runtime` | Matching profile ID, profile revision and runtime version. |
| `reference`, `reviewer`, `calibration` | Independent report identifier, reviewer and calibration record reference. |
| `reviewed_ms`, `expires_ms` | UNIX milliseconds on the device clock. |
| `decision` | `approved`, `declined` or `withdrawn` as documented by the reviewer. |

Studio distinguishes missing, invalid, expired and mismatched records. It shows the administrator’s reported decision for an exact match. The service cannot authenticate a human reviewer, check a calibration against hardware or validate the engineering conclusions. The record grants no permission or execution capability.

## Physical validation boundary

The release is ready for software review and isolated loopback checks. Physical readiness depends on authoritative hardware mapping, calibrated zero positions and axes, bus identities, sensor timing, IMU alignment, power and fault reporting, and a separately validated local safety and execution system. A qualified engineering team must define the test conditions and independent safeguards before physical validation. First compare read-only acquisition and loss behavior against independent instruments. No physical operation has been validated by the software tests.
