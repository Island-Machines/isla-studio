# Motion Library, Run and Device Manager

These pages are part of the Island Studio Python server. Launch the source checkout using `sh run.sh` on Linux. Open [Motions](http://localhost:8848/#motions), [Run](http://localhost:8848/#run) or [Device](http://localhost:8848/#device) on the same laptop. Keys 7, 8 and 9 open those pages. In the main workspace, press Ctrl K and search for Motion Library, Run program or Device Manager. An older installed copy may still be labeled Isla Studio.

**All runs in these pages use simulation or recorded inputs.** Studio's E-stop applies to the Studio hardware link. It cannot stop a separate Jetson process. A previous physical walk ended in a rail strike while braking. Physical deployment and execution remain outside this workflow and require independent engineering validation and a qualified adult operator.

## Run a saved program

**Program → Save version** stores a named version for the selected robot. **Motions** filters the library by model, displays the results for that version and offers **New version** for edits. Use **Run program** to open it in **Run**, then choose **Run simulation**. On a supported rover or speed-controlled policy, **Drive practice** opens a separate manual simulator. [Programming](programming.md) covers the controls and the Python editor.

Programs from Steps and Python use `island-motion/2`. They include the source text, the selected design, a fingerprint of the model and, when applicable, the exact exported policy. The model itself stays installed separately. A receiving computer needs the matching robot files. Importing a package rechecks the commands and model. A saved version cannot replace the built-in standing reference.

The short LUMA-1 preset form under **+ New** uses `island-motion/1`. It remains available for the special forward controller and saved policy snapshots. It uses a single duration and speed request. Use **Program** for sequences, sensor decisions and other models.

## First rehearsal

![Motion Library showing a five-step rehearsal, measured footfalls, playback position and validation results](images/motion-library.webp)

1. Open **Motions**. **Standing balance** is the first entry. **Replay balance** checks the recorded pitch gains against 318 historical IMU samples. Choose **Standing trace** or **Walking trace** to compare measured pitch with the calculated correction magnitude. Hover or focus either curve and use the arrow keys. Each recording has its own time axis. The accompanying video shows a separate MuJoCo suspension study at 6×. A successful replay says the correction stayed bounded and symmetric. It cannot verify today's encoder references or closed-loop balance.
2. Select **Five forward steps**. Choose **Preview** or **Run → Run simulation**. A fresh simulation qualifies the initial stance before requesting the gait. The result includes foot order, ground clearance, placement distance, peak roll and modeled current, braking travel and time to steady standing. Drag the timeline or choose a landing time to pause on its exact frame.
3. To create a version, use **Motions → + New**. Use a lowercase name such as `lab-walk` and a three-part version such as `1.0.0`. Choose the forward simulator or a local LUMA-1 run that has exported a policy. Durations range from 0.1 to 15 seconds in 20 ms increments. The forward simulator handles braking after the requested duration. A custom hold other than 2.8 seconds has no fixed step-count target.
4. For a training snapshot, specify forward and lateral speed in m/s and yaw rate in rad/s within the policy's learned range. Leave them at zero for a stationary policy. The generic preview checks for physics errors and loss of base height in an independent display model. Travel is horizontal displacement in this view. Use **Train** for learning curves and **Evaluate** for a full policy test. These checks differ from the five-step study.
5. Saving stores an immutable copy of the exported policy. Training may continue and the saved version will keep the original weights. **New version** starts from a saved snapshot even after the original run is removed. **Archive version** hides a custom entry from Run. **Show archived versions** and **Restore version** undo that action. Built-ins remain visible. Each entry shows the last 30 local simulation results. The database retains earlier results.
6. **Supervised test records** accepts notes from past observations. These local entries are self-reported. They confer no permission and cannot change a simulation verdict. Use **Export reference** for the historical pitch gains and source fingerprints or **Export package** for a saved policy and its simulation recipe. Exporting a package never copies it to the robot.
7. To move a program between laptops, choose **Import package** and select the exported JSON file (up to 4 MiB). Studio checks its format, policy digest, actor, joints and simulation settings. An identical version reopens the existing copy. Conflicting versions cannot overwrite one another. The original training folder, local history, notes and calibration values stay on the source laptop. Standing references are read-only. The forward engine still needs the matching LUMA checkout.

![Standing reference with the separate suspension recording and linked historical pitch and PID curves](images/standing-replay.webp)

## Investigate a walk

Open **Study** under **Five forward steps**. Select any of the 22 named scenarios and choose **Rehearse case**. The `firm` floor passes. The `no_support_data` case withholds the start and has a single frame. The `mid_march` disturbance leaves four qualifying landings. All three count in the study.

**Randomized trials** compares two settings on the same 300 draws of mass, friction, contact and delay. Choose **Previously passed** to inspect the 16 regressions or filter by a failed check. Select a seed and choose **Rehearse trial**. Seed 231047 demonstrates why counting steps alone is insufficient. It returns to standing after five landings, with the first placement short of the 20 mm requirement. These results describe the delayed simulator only.

## Train and save a policy

Choose a legged model in **Home** and open [Train](training.md). Choose **Use in Program** on a run with an exported policy. The included LUMA-1 examples are ready to inspect. For a single LUMA-1 speed request, you can also use the short preset form. After the trainer exports its first policy, open **Motions → + New** and select the run under **Policy snapshot**. First try a short duration and a command within the training range. A new version can use the most recent policy from that run or reuse the exact saved snapshot. The training checkpoint and optimizer state stay in the run directory. An exported motion contains the policy needed for replay and cannot resume training.

The forward study is tied to the simulator, actuator reports, robot description, policy and recordings identified in `walking/results/five-step-manifest.json` in the LUMA checkout. Changing these inputs requires a reviewed new recipe. Studio checks the complete results files before displaying aggregate counts. See `walking/FIVE_STEPS.md` in the same checkout for the scenario definitions and experimental limits.

## Sources and compatibility

The LUMA simulation workbench uses the sibling Linux checkouts `Luma-1-opensource-humanoid-robot`, `isla-studio`, `macro-actuator` and `micro-actuator`. Keep their existing directory names. The plant reads both actuator repositories' `performance/simulation-model.json`. The LUMA repository needs its `standing/` and `walking/` sources, results, model JSON and policy. Set `LUMA_ROOT` to a **trusted** LUMA source directory to override discovery. Its Python modules run as local code. The controllers import Linux system modules. Windows installer builds do not bundle those sibling projects. Studio training snapshots use the native Studio simulation independently.

The product name is Island Studio by Island Machines. The package name, `isla_rl` imports, policy and robot format identifiers, SSH host, project paths, theme preference, desktop identifier and `ISLA_*` settings remain compatible. Both `island-studio` and `isla-studio` are installed as console commands by an editable install. Back up the whole project data folder, including `settings/motions`, when Studio is closed. The library and notes are in `library.sqlite3` and `history.sqlite3` there.

## Device Manager

While offline, the right column shows the laptop's records. **Find Jetson** is an explicit action. When the tab becomes hidden, Studio disconnects this view. Use **Find Jetson** again to refresh. Motor state, live readings, historical observations and the direct motor link are separate indicators.

![Offline Device Manager with laptop records](images/device-offline.webp)

![Device Manager connected to LUMA-1, showing system readings, installed files and diagnostic records](images/device-manager.webp)

**Find Jetson** connects to the configured `luma-wifi` SSH host. The host key must already be trusted, noninteractive login must work and the remote hostname must be `luma-1`. Discovery is limited to this paired device. No network scan or new listening service is involved. **Disconnect** or hiding the tab ends polling and clears readings. Request duration includes the SSH connection and CPU sampling interval.

- System shows CPU, GPU, memory, storage, thermal zones, uptime and Linux, L4T, Python and management versions. Battery capacity appears only if Linux reports it. Unknown motor power or missing sensors remain unknown. Online means the Jetson answered.
- Onboard files lists the existing controllers, policies and models under `~/luma-stand`. Expand an entry to see the exact digest, file size and available policy metadata. A format version identifies the file schema. The digest identifies the revision. A different local standing source is registered separately. Studio never overwrites either copy. Pending stop and command filenames are reported without clearing them.
- **Copy for review** writes an inert version to a separate database. **Check actor** evaluates eight synthetic observations locally on the Jetson. When the same package is available on the laptop, Studio compares a digest of all outputs rounded to four decimal places. A missing reference is reported separately. This checks the raw actor, excluding the gait supervisor, sensor feedback, bilateral transformation, actuator I/O and deadlines. Removal only affects the chosen review copy. Device settings change the display name and Studio polling interval.
- Diagnostics shows the network service journal, management actions, controller processes detected by name, policy histories, supervised notes and recent existing `results.jsonl` observations. Process detection cannot establish the safety state. When the existing controller publishes a fresh running snapshot in `/tmp/luma_state.json`, the manager displays timestamped attitude, angular speed, maximum absolute median motor current and the observed bus voltage range. It ignores files over a second old at collection. Bus voltage is not a battery charge estimate. The manager never opens a sensor or drive device.

LUMA Runtime runs management requests on demand over SSH under the paired user. Its persistent review database is `~/.local/share/luma-runtime/library.sqlite3`. It needs no root privileges, background process, changes to boot or permanent network listener. Disconnecting does not affect the independent controller. The existing onboard control loop remains responsible for local inference and safety interlocks. Host software cannot certify independent hardware safeguards.

The reviewable standalone management archive is built with `.venv/bin/python scripts/build-runtime.py`. The result in `build/` includes only the manager and the NumPy actor dependencies. Its JSON protocol accepts status, configuration, review storage, removal and synthetic inference. There is no physical execution entry point. Device Manager uses the same source over SSH. Building the archive installs nothing on the Jetson.

On 21 December 2026, the paired device reported L4T R36.4.4, Python 3.10.12 and 11 controller, model and policy files. The management archive stored and removed a review copy in temporary storage. For `forward-five` 1.0.0, the eight synthetic inputs produced nine outputs each. All 72 rounded outputs matched between the Jetson and laptop. There was no battery capacity reading or fresh controller snapshot. The check left the installed controller inventory and persistent review library unchanged.

## Local API for agents

Use the loopback interface with a matching origin and JSON request bodies. Browser requests from other sites and requests from other computers are rejected. These examples use only the local library and simulations.

```sh
base=http://127.0.0.1:8848/api/motions
curl -fsS "$base"
curl -fsS -H 'Content-Type: application/json' -d '{}' "$base/stand/simulate"
curl -fsS -H 'Content-Type: application/json' -d '{}' "$base/five/simulate"
curl -fsS -H 'Content-Type: application/json' -d '{"case":"firm"}' "$base/five/simulate"
curl -fsS -H 'Content-Type: application/json' -d '{"case":"unseen_231047"}' "$base/five/simulate"
curl -fsS -H 'Content-Type: application/json' -d '{"name":"lab-walk","version":"1.0.0","duration_ms":2800,"source":"forward","command":[0,0,0]}' "$base"
```

Use the returned ID in `GET /api/motions/{id}/package` or `POST /api/motions/{id}/simulate`. Only the registered five-step version accepts a scenario name. Read its `study` and `holdout.trials` lists for available cases. Each paired trial has `issues` and `previous_issues`. An empty list means the checks passed. A training source is `run/<name>`. A saved version is addressed by SHA-256 of its canonical JSON. The `island-motion/1` format includes the exact policy text, its SHA-256, robot, engine, recipe, name, version, duration and simulation command. The standing reference uses `island-reference/1` and excludes encoder zeros. Digests identify content and do not authenticate an author.

Send an exported motion document as the JSON body of `POST /api/motions/import` to restore it. This operation stores data in the local library. It never runs the program or contacts the Jetson.

## Draft API

The editor uses the following local calls. Supply `Content-Type: application/json` on POST requests.

| Method and path under `/api/motions` | Behavior |
| --- | --- |
| `GET /workspace/studio_arm` | Joint limits, support labels, available policies and reserved versions. `?snapshot=<id>` adds a saved controller. |
| `POST /check` | Validate a draft and report its maximum duration and convertible steps. Physics does not advance. |
| `POST /preview` | Rehearse the draft on an isolated model. Return frames, measurements and trace events. |
| `POST /` | Use the base path without a trailing slash. Add `name` and `version` to the draft to save an immutable program. |
| `WebSocket /practice` | Begin with a robot and source. Each message requests a short simulation interval. No driver is attached. |

For example, from a shell on the Studio computer, check the syntax and joint limits of an arm program.

```sh
curl -fsS http://127.0.0.1:8848/api/motions/check \
  -H 'Content-Type: application/json' \
  -d '{"robot":"studio_arm","source":"joints","code":"move(\"elbow\", 30, 0.8)\nwait(0.4)\nhome(0.8)"}'
```

A source can be `joints`, `run/<name>` or `snapshot/<id>`. A policy's robot and control requirements must match the installed model. Consult [the language reference](programming.md#command-reference) before generating a draft.

## Regression checks

Use the [contributor checks](../CONTRIBUTING.md). The classroom browser suite works without the sibling LUMA-1 checkout. The full workspace suite adds the standing and walking integration. Browser tests intercept device requests and write to temporary folders.
