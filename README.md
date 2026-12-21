# Island Studio

**Island Machines · Robotics software for learning, programming and research**

Choose a robot, build a program and see what the model actually did. Island Studio runs on your computer. It includes a humanoid, a quadruped, a tabletop arm and a two-wheel rover. You can use all four without a robot, an account or a training run.

![Island Studio Home showing LUMA-1 and the four included models](docs/images/hangar.webp)

[Start here](docs/getting-started.md) · [First programs](docs/programming.md) · [Import a robot](docs/robots.md) · [Motion Library and Device Manager](docs/motions.md) · [Manual](docs/README.md)

## Get started

Use Python 3.10 or newer for a source checkout. In the Studio folder, run `sh run.sh` on Linux or macOS, or double-click `run.cmd` on Windows. The first launch installs dependencies in `.venv` and opens [Studio on this computer](http://localhost:8848). The built interface is included. On Debian or Ubuntu you may need the `python3-venv` package.

Choose **Studio Arm → Create a program**. Change the elbow target, select **Try in simulation** and compare the requested position with the measurement. Use **Save version** to keep your program. **Motions** opens the library and **Run** lets you choose and replay a saved version.

For driving, choose **Studio Rover → Run and drive → Drive practice**. Hold a direction, release it and inspect **Route**. **Edit recording** turns the recording into editable steps. This exercise runs in a private simulator.

| Build and inspect | Practice and review |
| --- | --- |
| ![Arm program with a move, a wait and a return home](docs/images/program-steps.webp) | ![Drive practice with a simulated rover and recorded steps](docs/images/drive-practice.webp) |
| **Program** offers editable steps and a Python editor with a bounded command set, sensor decisions and loops. | **Run** plays saved programs. Compatible wheel drives and trained policies also support keyboard and touch practice. |

## Choose a workspace

| Workspace | What you can do |
| --- | --- |
| **Home** | Compare models or import an MJCF or URDF robot. The available tools depend on its joints, supports and controller. |
| **Program** | Preview a target pose with sliders. Open one of four [Python lessons](docs/programming.md#lessons-in-studio), edit a recording or use an exported policy. Check code before running it. Select a trace event to inspect the corresponding frame. |
| **Motions** | Compare versions, review results, archive a program or transfer a JSON package. The local library keeps a copy of the selected policy. |
| **Run** | Rehearse one version in simulation or record a route. |
| **Train** | Explore included LUMA-1 runs, watch recordings, train supported legged models and review experiments. Training begins only on request. |
| **Device** | Inspect the paired LUMA-1 Jetson, its files, observations, diagnostics and review copies. |
| **Tools** | Inspect joints and signals, study mechanical design or rehearse the direct link with the practice robot. |

Use the **Settings** gear or **Ctrl+,** to switch between **Education**, **Futuristic** and **High contrast**. Pick a light, dark or system color mode. The original red design is available as Futuristic. **Ctrl+K** finds commands and **?** in the toolbar opens the guide.

## LUMA-1 workspace

**Standing balance** is a read-only reference to the existing controller, configuration and recorded measurements. **Five forward steps** reuses the existing walking controller in a separate simulator. Its nominal run reaches five alternating landings and returns to a quiet stance. The study includes failed trials. Neither result authorizes physical walking.

The original workspace uses sibling source checkouts for LUMA-1 and its actuator data. Standalone installations can use the classroom robots and example policies without those repositories. See [program sources and compatibility](docs/motions.md#sources-and-compatibility).

The launcher opens a **classroom session** with a virtual motor link. Saved programs run in simulation. Device Manager has no motion-start operation. Physical testing requires independent engineering validation and a qualified adult operator. See [hardware boundaries](docs/real-robot.md).

## How it is built

The Preact and TypeScript interface uses Three.js and CodeMirror. The Python server hosts the local API, robot importer, MuJoCo simulation, policy training and review tools. The Windows desktop build wraps the server in Tauri. See the [desktop build guide](desktop/README.md) and [release status](docs/release-notes.md) for packaging and validation. Older installations retain their project folders, policy formats and settings.

The [Rust migration](docs/rust-migration.md) is in progress. The [native candidate](docs/native-development.md) implements parts of the runtime and needs further parity testing. The source launchers and desktop package use the Python backend.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, checks and build instructions and [Architecture](docs/architecture.md) for the main interfaces.

## Licence

The source and bundled robot models are available under the [MIT licence](LICENSE). The application builds on [MuJoCo](https://github.com/google-deepmind/mujoco) (Apache 2.0). Generated declarations retain their [upstream licence](crates/isla-sim/LICENSE-MUJOCO). Michroma, Chakra Petch and Inter use the SIL Open Font License. Tabler icons use MIT. Font and icon licences are in `ui/src/brand`.

Made by [Island Machines](https://github.com/Island-Machines) in Penang, Malaysia. See also [Macro-Actuator](https://github.com/Island-Machines/macro-actuator) and [Micro-Actuator](https://github.com/Island-Machines/micro-actuator).
