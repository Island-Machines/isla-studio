# Island Studio

**Learn robotics with a real humanoid design.** Island Studio is a desktop app by Island Machines. You program Luma-1, our first humanoid robot, with blocks or Python and watch it walk in a physics simulator. No robot, account or internet connection is needed to learn.

![Home: choose a robot, then learn, build, code or drive](docs/images/home.png)

| Screen | What you do there |
| --- | --- |
| **Home** | Choose the robot and where to start |
| **Learn** | Eight short lessons. Studio checks each goal by itself |
| **Workspace** | Build with blocks or write Python, next to the 3D robot |
| **Drive** | Steer the simulated robot with keys, buttons or a gamepad |
| **Devices** | Connect a real Luma-1 and see its joints and readings |

| Lesson with blocks | Drive |
| --- | --- |
| ![A lesson with its goal, blocks and the walking robot](docs/images/lesson.png) | ![Steering the simulated robot](docs/images/drive.png) |

## Your first program

Blocks write ordinary Python, and you can switch to Python whenever you want:

```python
def program(robot):
    robot.say("Hello")
    robot.arms("up")
    robot.go(1)        # metres
    robot.turn(90)     # degrees, left is positive
    robot.arms("down")
```

New here? Read the [first steps guide](docs/getting-started.md).

## Install

There is no ready-made download of this version yet. On Linux you build it once from source:

```sh
git clone https://github.com/Island-Machines/island-studio.git
cd island-studio
uv venv .venv --python 3.12
. .venv/bin/activate
uv pip install -r tools/requirements.lock
npm ci
npm run desktop
"build/Island Studio/island-studio"
```

You need [Rust](https://rustup.rs), [Node 24](https://nodejs.org), [uv](https://docs.astral.sh/uv/) and the [Tauri packages for your system](https://v2.tauri.app/start/prerequisites/). Details are in [Building and testing](docs/build.md).

| System | State |
| --- | --- |
| Linux x86-64 | Built and tested |
| Windows x64 | Can be cross-compiled. This version has not been built or tested there yet |
| macOS | Not built or tested yet |

## Guides

| Guide | For |
| --- | --- |
| [First steps](docs/getting-started.md) | Learners and teachers |
| [Connect the real Luma-1](docs/jetson.md) | Robot owners |
| [Projects, the robot object and other robots](docs/development.md) | People who write programs or add a robot |
| [Island Runtime](docs/runtime.md) | How the robot side works |
| [Building and testing](docs/build.md) | Contributors |

## Safety

- **Real movement is off by default.** The owner switches it on at the robot. Studio can then only start the robot's own named movements. It never runs a student's program on the robot.
- The Stop button needs a working network. Keep a hand on the robot's power switch.
- The simulation is not the real world. A program that works here can still make a real robot fall.
- Projects are Python programs with the same rights as you. Only run projects you trust.

## Earlier version

This repository used to hold Isla Studio, a different program. Island Studio replaces it and shares no code with it. The old one stays available under the tag [`v0.1.0`](https://github.com/Island-Machines/island-studio/tree/v0.1.0).

## License

[MIT](LICENSE)
