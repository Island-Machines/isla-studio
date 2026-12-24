# Island Studio

**Program any board or robot, with blocks or with code.** Build your program, watch it run in the simulator, then send the same program to the real thing. You need no hardware, no account and no internet connection to begin.

![A program made of blocks drives the Rover through a maze](docs/images/rover.png)

## What you can do

|                       |                                                                                                                       |
| --------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **Start with blocks** | Snap them together. The block that runs lights up, and you can read the code it writes at any time                    |
| **Go on in code**     | Arduino C++ or Python in a real editor, with suggestions, the Arduino libraries and mistakes explained in plain words |
| **Try it first**      | Boards, sensors, motors, a rover and a walking humanoid run in the simulator. Drag a slider, and the sensor sees it   |
| **Run it for real**   | Press the same Run button with an Arduino on the cable, or a Jetson or Raspberry Pi in your network                   |
| **Make it yours**     | Add your own blocks, parts and boards, and share them as one file. They work exactly like the built-in ones           |
| **Learn on the way**  | Eleven short lessons, from a blinking light to a robot that finds its way. Studio checks each goal by itself          |

| Walk with a humanoid                                             | See what a sensor sees                                                     |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------- |
| ![Luma-1 walks and points with its arm](docs/images/luma.png)    | ![A curve of the temperature in the Plotter](docs/images/plotter.png)      |
| **Write real code**                                              | **Make your own block**                                                    |
| ![An Arduino program in C++ moves a servo](docs/images/code.png) | ![The block maker shows the new block and its code](docs/images/block.png) |

**New here? The [tutorial](docs/tutorial.md) takes you from your first light to your own robot.**

## Boards and robots

|                                             | Blocks | Code   | Simulator                       | The real one                                                                             |
| ------------------------------------------- | ------ | ------ | ------------------------------- | ---------------------------------------------------------------------------------------- |
| Arduino Uno, Nano, Mega 2560                | Yes    | C++    | Yes, with the real machine code | USB cable                                                                                |
| ESP32 DevKit, Raspberry Pi Pico             | Yes    | C++    | Blocks only                     | USB cable                                                                                |
| Jetson Orin Nano Super, Raspberry Pi 4 or 5 | Yes    | Python | Yes                             | Network, or USB cable for a Jetson                                                       |
| Rover, a small robot you can build          | Yes    | C++    | Yes, in 3D                      | USB cable                                                                                |
| Luma-1, our humanoid robot                  | Yes    | Python | Yes, in 3D                      | [Walking and turning only](docs/jetson.md)                                               |
| Any other Arduino-compatible board          | Yes    | C++    | Blocks only                     | USB cable. [Add it](docs/tutorial.md#9-add-your-own-blocks-parts-and-boards) in a minute |

## Install

There is no ready-made download yet. Building it yourself takes a few minutes and needs only [Git](https://git-scm.com) and [Node.js](https://nodejs.org) 22.18 or newer:

```sh
git clone https://github.com/Island-Machines/island-studio.git
cd island-studio
npm ci
npm run package
```

The finished app is in the folder `dist`:

| System         | How to install it                                      |
| -------------- | ------------------------------------------------------ |
| Ubuntu, Debian | `sudo apt install ./dist/Island-Studio-*.deb`          |
| Other Linux    | Make the `.AppImage` file executable and open it       |
| Windows        | Open the `.exe` file                                   |
| macOS          | Open the `.dmg` file and drag Studio into Applications |

You do not need the Arduino tools. Studio offers to fetch them the first time a program needs them.

## What has been tried

Honest answers save you time, so here is what we know about this version:

|                                          | State                                                                                                                                                                                                            |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Linux                                    | Built and tested on Ubuntu. Every step of the tutorial was followed in the real window                                                                                                                           |
| Windows, macOS                           | Built and tested by a machine after every change. Nobody has followed the tutorial there yet                                                                                                                     |
| Arduino Uno and Mega                     | Every block compiles, and the result runs on a simulated chip. Finding the board, sending the program, listening and Stop were tried with Arduino's own tools and a simulated Uno. Not tried on a real board yet |
| ESP32 and Pico                           | Every block compiles. The way of a new Pico, from its first program to Stop, was tried with the Pico's own tools and a simulated Pico. Not tried on a real board yet                                             |
| Jetson, Raspberry Pi and the real Luma-1 | Tested over a real network connection without the hardware: the pins with the libraries that a Jetson and a Raspberry Pi 5 use, Luma-1 with its own movement program. Not tried on real hardware yet             |

If you try one of these, please [tell us how it went](https://github.com/Island-Machines/island-studio/issues).

## Guides

| Guide                                             | For                                                          |
| ------------------------------------------------- | ------------------------------------------------------------ |
| [Tutorial](docs/tutorial.md)                      | Everybody. Start here                                        |
| [Jetson, Raspberry Pi and Luma-1](docs/jetson.md) | Programs that run on a computer in your network              |
| [How add-ons are written](docs/add-ons.md)        | People who write boards, parts, blocks and lessons as a file |
| [Work on Studio itself](CONTRIBUTING.md)          | Contributors                                                 |

## Safety

- The real robot moves only after its owner has allowed it **at the robot**. Studio then sends only the robot's own named movements.
- **Stop** lets it plant its feet and stand. **Emergency stop** folds it down slowly and switches its motors off. Both need a working network, so keep a hand on the switch of the robot.
- The simulator is not the real world. A program that works there can still make a real robot fall.
- Programs in Python can do on your Jetson or Raspberry Pi what you can do there. Run only programs you trust.

## The real robot's parts

| Repository                                                                  | What is in it                                                                                           |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [macro-actuator](https://github.com/Island-Machines/macro-actuator)         | The large actuator in Luma-1's waist, legs and shoulders: CAD, parts list, build guide and test results |
| [micro-actuator](https://github.com/Island-Machines/micro-actuator)         | The small actuator in its arms: CAD and test results                                                    |
| [foc-actuator-bench](https://github.com/Island-Machines/foc-actuator-bench) | The app that measures an actuator's torque, speed, friction and heat                                    |

## Earlier versions

This is a new program. It shares no code with the earlier ones. Your old projects stay where they are, and Studio shows them in the list, but it cannot open them. The first version is still available under the tag [`v0.1.0`](https://github.com/Island-Machines/island-studio/tree/v0.1.0).

## License and thanks

Island Studio is free under the [MIT license](LICENSE). It stands on the work of others: [Blockly](https://developers.google.com/blockly), [Monaco](https://microsoft.github.io/monaco-editor/), [Electron](https://www.electronjs.org), [MuJoCo](https://mujoco.org), [Pyodide](https://pyodide.org), [avr8js](https://github.com/wokwi/avr8js), [three.js](https://threejs.org), [Arduino CLI](https://arduino.github.io/arduino-cli/) and [Tabler Icons](https://tabler.io/icons). Their licenses come with the app.
