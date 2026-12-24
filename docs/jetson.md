# Jetson, Raspberry Pi and Luma-1

Programs for these computers are Python. You write them in Studio, try them in the simulator, and then run them over your network. Studio copies the program there, starts it, shows what it says and stops it when you press **Stop**.

> **Not tried on real hardware yet.** Everything here is tested over a real network connection, but without the hardware: the pins with the libraries that a Jetson and a Raspberry Pi 5 use, and Luma-1 with its own movement program. If you are the first to try it on a real Jetson, Raspberry Pi or Luma-1, start with a single LED, and [tell us what happened](https://github.com/Island-Machines/island-studio/issues).

## Prepare the computer once

You need a Jetson Orin Nano Super or a Raspberry Pi 4 or 5 with its usual system, and its user name and password.

|                           | Jetson Orin Nano Super                                                                                   | Raspberry Pi                                                                                              |
| ------------------------- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| System                    | JetPack 6.2.2 or newer. Before that, [many pins stay off][off]. [How to update][update]                  | Raspberry Pi OS                                                                                           |
| Remote access (SSH)       | Is on already                                                                                            | Switch it on: `sudo raspi-config`, **Interface Options**, **SSH**                                         |
| Library for the pins      | Usually there. If not: `sudo apt install python3-jetson-gpio`                                            | `sudo apt install python3-rpi-lgpio`                                                                      |
| For the text screen       | `sudo apt install python3-smbus2`                                                                        | `sudo apt install python3-smbus2`, and switch I2C on: `sudo raspi-config`, **Interface Options**, **I2C** |
| Dimming, tones and servos | Only pins 15, 32 and 33, and only after you switch PWM on with `sudo /opt/nvidia/jetson-io/jetson-io.py` | Every pin                                                                                                 |
| Address                   | On a USB-C cable always `192.168.55.1`. In your network, see the settings of your router                 | See the settings of your router, or try `raspberrypi.local`                                               |

Python 3.9 or newer has to be there, and both have it.

## Connect Studio

1. Open **Settings**. Under **Computers and robots** press **Add a computer**.
2. Fill in a name, the address and the user name. If you like, let Studio remember the password. It is then locked with the key ring of your own computer.
3. Press **Save**, then **Test**. Studio answers with the kind of computer it found, and tells you if a Jetson needs an update.

Studio remembers the fingerprint of each computer. If another one answers at the same address later, it refuses to connect. When you have installed the system again, remove the computer from the list and add it once more.

## Run a program

1. Start a project for **Jetson Orin Nano Super** or **Raspberry Pi 4 or 5**, with blocks or in Python.
2. Try it in the simulator. It refuses the pins that the real computer refuses.
3. Choose your computer in the list next to **Stop**, where it says **Simulator**.
4. Press **Run**.

Pins have the number of their place on the 40-pin header, from 1 to 40. That is the same on both computers.

| Good to know                           |                                                                                                                                                                                                        |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Pins work with 3.3 V                   | 5 V on a pin destroys it. The Echo pin of a distance sensor needs a voltage divider                                                                                                                    |
| Pins of a Jetson are weak              | They give a signal, but too little current for an LED, a buzzer or a relay. A transistor or a resistor helps. For the right one, press the plug beside the part in Studio. [NVIDIA explains why][weak] |
| Pins cannot measure a voltage          | For knobs and light sensors, use an Arduino, ESP32 or Pico                                                                                                                                             |
| The program ends with Studio           | When you press **Stop**, close Studio or lose the connection, the program stops within a few seconds and all pins go off                                                                               |
| Everything installed there can be used | Write `import cv2` or `import torch` as usual. The simulator does not have these                                                                                                                       |
| Where it is                            | In the folder `~/.island-studio/program`. A new run replaces it, so keep your own files elsewhere                                                                                                      |

## The real Luma-1

A program can let the real robot walk and turn. Its arms move only in the simulator for now.

**Before the first time**, at the robot:

1. The movement program of Luma-1 has to be in a folder called `movement` in its place under the home folder, such as `~/luma-1/movement`.
2. The owner allows movement, once: `touch ~/.island-studio/allow-movement`. To forbid it again, delete that file.

**Every time:**

1. Hang the robot in its chains, with room around it and a person beside it who can switch it off.
2. Let it stand, at the robot: `python3 -m movement stand`
3. In Studio, choose the robot next to **Stop** and press **Run**. Before its first walk Luma-1 changes over to the stand it walks from and checks its feet, so it sets off after about eight seconds. Before every later walk it takes about four.

| Button             | What the robot does                                                                                                    |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| **Stop**           | Ends the program. The robot finishes its step, puts both feet down and stands                                          |
| **Emergency stop** | Folds the robot down slowly, then its motors go off. It has its own connection, so it also works while a program hangs |

Both need a working network. The switch on the robot works without it.

What Studio does for safety:

- It sends only the named movements a person could type at the robot: walk, halt and stop. It never moves a single motor.
- It refuses to walk when the robot does not stand, when movement is not allowed, or for more than 30 seconds at once.
- When a program ends in the middle of a walk, or the connection breaks, the robot plants its feet and stands. If it had not set off yet, it takes one small step on the spot instead of the walk.
- Press **Emergency stop** as often as you like: Studio sends one stop, and Luma-1 folds slowly. Do not type `python3 -m movement stop` twice at the robot. The second one releases the motors at once, and the robot drops.

A program that works in the simulator can still make a real robot fall. The floor, the battery and the wear of the joints are different every day.

[off]: https://forums.developer.nvidia.com/t/gpio-output-not-working-on-jetson-orin-nano-super-p3766-jetpack-6-2/363258
[update]: https://docs.nvidia.com/jetson/archives/r36.5/DeveloperGuide/SD/SoftwarePackagesAndTheUpdateMechanism.html#updating-to-a-new-minor-release
[weak]: https://files.seeedstudio.com/wiki/reComputer/Jetson_Nano_Developer_Kit_40-Pin_Expansion_Header_GPIO_Usage_Considerations.pdf
