# Projects, automation and profiles

## What runs where

The Tauri host and the `island` command-line tool call the same Rust operations. Local simulation and training are separate child processes. Each starts from a fresh source snapshot and receives a JSON task definition in `ISLAND_TASK`. The editor and the regular local terminal work in the original project. A running task never switches to another project’s files. No simulator path has a device target.

A project contains an `island.json` manifest and editable files. File names are relative paths with forward slashes. Each component is at most 96 UTF-8 bytes and the complete path is at most 220 bytes and eight levels. A schema 1 manifest looks like this.

```json
{
  "schema": 1,
  "name": "First steps",
  "profile": "luma-1",
  "revision": "1.1.0",
  "entry": "main.py"
}
```

Studio snapshots up to 256 UTF-8 source and data files, up to 1 MiB each and 8 MiB in total. A serialized program including its metadata must also fit in 8 MiB. Supported extensions are py, toml, xml, yaml, yml, md, txt, json, csv, rs, cpp, h, c, hpp, urdf, ini, js and ts. Hidden paths, links, generated output, node_modules, build, target and artifacts folders stay outside snapshots. Avoid duplicate names that differ only by case. Put datasets, native dependencies and large model weights outside the project. Pass their paths explicitly in job arguments. Dependencies and external inputs remain the author’s responsibility.

## Simulation and jobs

The Python API is bundled in `studio/python/island.py` and exposed by the worker. In `control`, units are SI: angles in radians, times in seconds, orientation as a scalar-first quaternion. The `robot` object uses metres, seconds and degrees.

| Hook | Contract |
| --- | --- |
| `program(robot)` | The simple way. Runs from top to bottom while the robot balances itself. Calls such as `robot.go(1)` return when the movement is finished. |
| `control(model, data)` | The direct way, instead of `program`. Update the simulated MuJoCo data. Studio advances physics after the callback. |
| `setup(model, data)` | Optional initial configuration before `mj_forward`. |
| `island.model()` | Compile a new native MuJoCo model for the selected project, profile and scene. |
| `island.params`, `island.scene`, `island.profile` | JSON configuration, scene ID and profile directory. Script arguments are available through `sys.argv`. |
| `island.report(step, total=0, **metrics)` | Send finite scalar metrics to the plot and JSONL record. Use nonnegative integers for step and total. Zero total indicates open-ended work. |
| `island.checkpoint(policy, step)` | Store a JSON policy in the run’s artifacts. Loading a checkpoint explicitly replaces the project’s `policy.json`. |
| `island.artifacts` | Store custom logs, arrays or model weights here. Custom formats are managed by your own scripts. |

The controller runs once per nearest whole number of physics steps to 10 ms, with at least one step per invocation. Single-step uses the same cadence. The inspector shows simulated joint effort and permits angle overrides on compatible position servos. Stand fixes a free base, Free preserves the model, and Ice adjusts the geom named `floor`. The included Reach example optimizes its wrist target by sampling candidate angles. Its evaluation uses the actual smoothed controller and records a separate trajectory, so the final metric can differ from the training objective.

Choose **Project scene** for a trusted project with `environment.py`. Set `BASE_SCENE` to `stand`, `free` or `ice`, then define `configure(spec)` to modify the [MuJoCo model specification](https://mujoco.readthedocs.io/en/stable/programming/modeledit.html) before compilation. For the 3D view, prefix the names of world-fixed box, ellipsoid, sphere, cylinder or capsule geoms with `scene_`. Up to 128 of these are drawn with their MuJoCo poses, dimensions and RGBA colors. The articulated links must match the installed visual profile. Unprefixed objects and extra sensors can affect physics without appearing in the viewport. Custom training or evaluation scripts may load completely different models, algorithms, libraries and environments.

Select a trusted local interpreter in Settings for an existing environment. Its dependencies must be installed there. Interactive simulation needs MuJoCo 4.2 and NumPy. A custom script may run without either if it does not load the simulator. The worker uses isolated Python mode and imports SDK code, the entry directory, and the source snapshot. Network access and file permissions of trusted Python code are those of the local account.

### The robot object

| Call | What it does |
| --- | --- |
| `robot.go(metres)`, `robot.turn(degrees)` | Walk a distance, turn on the way. Left is positive |
| `robot.walk(speed, seconds, turn)` | Walk for a time, in m/s and degrees per second |
| `robot.start(speed, turn)`, `robot.stop()` | Keep walking while the program goes on, then stop |
| `robot.arms("up")` | `down`, `forward`, `out` or `up`, with `seconds=` |
| `robot.move(joint, degrees, seconds)`, `robot.pose({...}, seconds)` | Move single joints |
| `robot.wait(seconds)`, `robot.say(text)` | Pause, or write to Output |
| `robot.distance`, `robot.heading`, `robot.tilt`, `robot.time`, `robot.angle(joint)` | Sensors |

If a loop never waits, Studio stops the program and names the line.

### Another robot

Install its profile under Settings → Robot profiles and it appears on Home. `kind` is the word under its name. `motion: "legs"` with a `motion/` folder (controller and networks, as in `profiles/luma-1/motion`) enables walking and Drive; without it the arms and joints still work.

## Local automation

Run the CLI from the application directory. The Ubuntu package also exposes it as `island-studio-cli`. On Windows the binary is `island.exe`. From source use `cargo run -p island-core --bin island --` followed by the command. Set an absolute `ISLAND_HOME` for a separate library. Add `--project FOLDER` to work on an existing project without changing the desktop’s recent selection. Review code and profiles before using `--trust-project`.

```sh
./island info
./island simulate --trust-project --json '{"scene":"project","control_steps":100,"sample_every":10}'
./island train --trust-project --json '{"name":"Arm search","params":{"steps":12,"batch":10,"seed":7}}'
./island evaluate --trust-project
./island run --trust-project --json '{"entry":"my_job.py","args":["--fast"],"params":{"seed":5}}'
./island history
./island publish --json '{"name":"Reach","entry":"main.py"}'
./island versions
```

Use `--json -` to supply JSON on stdin. Queries return JSON. Jobs emit JSON Lines starting with a run record and ending with a status. Errors exit nonzero. Bounded CLI simulations emit an initial state, sampled frames and the final frame without real-time pacing. See `island --help` for package import, export and event retrieval. The command line has no command for a real robot.

Jobs save their launch inputs under `Runs/<id>/source`, parameters and status in `run.json`, and an event history in `events.jsonl`. The job runs in a separate writable `work` copy. Keep deliberate run outputs under `artifacts`. Event recording is bounded at 16 MiB with up to 5,000 console entries. The chart reduces dense series using local extrema. The application shows the most recent 2,000 live events. An interrupted host process can leave a run marked interrupted in history. A training process launched from the CLI appears as an external job in the desktop app. Its lifetime belongs to the launching terminal. On Unix, Studio stops the worker’s process group on cancellation. On Windows, cancellation targets the main worker. Programs which start independent processes are responsible for cleaning them up.

## Profile v1

A trusted installation folder must be named after its profile ID. Include `profile.json`, `model.xml`, `rig.json`, `scene.bin`, and optionally a flat `meshes/` folder. Provide a manifest with `schema: 1`, a unique `id`, human-readable `name`, `maker`, `version`, and optional `description`, `assumed` notes and `motorMeshes`. The latter maps a visual mesh or named primitive to a motor’s hinge name, independent of which body holds the stator. No hardware bus address is inferred from the joint order.

The compiler supports named revolute joints with a fixed base or one leading free base aligned with the world at rest. It reads triangle meshes, boxes, capsules, cylinders, ellipsoids and spheres. Group 3 collision geoms are omitted from the viewer. Use `python tools/prepare_profile.py <folder>` from the source checkout, then import the resulting folder under Settings → Robot profiles. Use a distinct ID for a new incompatible profile. Studio currently supports one installed version per ID. The runtime checks the exact ID and revision before storage.

The visual rig stores a parent-first hinge tree, home-frame pivots, normalized axes, rest angles, limits, links, bounding box and a SHA-256 for the little-endian display geometry. The renderer uses center-relative transforms to articulate reduced display meshes. MuJoCo uses the full source geometry. LUMA-1 housing seams come from the original mesh before reduction. The optional `shell` field stores up to 256 support vertices per part in the home frame. The renderer uses their projected outline to keep the housings visible during articulation. Third-party data is trusted local content. Review asset paths, XML includes, plugins and dependencies independently. A valid geometry checksum does not establish hardware suitability.

## Luma-1 model assumptions

`profiles/luma-1/hardware.json` says where the built robot differs from the CAD export, and which of its numbers are measured, designed or assumed. `tools/prepare_profile.py` measures everything else from the CAD meshes and writes `model.xml`.

The preserved CAD-derived source is MJCF. The preparation tool checks its source digest, moves the free-base start up 5.3 mm for sole clearance and excludes the two nested hip connector pairs from convex-hull contact. The fixed stand restores adjacent-link exclusions after welding the base. This profile has 19 powered hinges and two passive ankle hinges. Inertias, friction, servo parameters, encoder signs, zeros and IMU mounting require independent physical validation. Simulation performance does not authorize hardware use.
