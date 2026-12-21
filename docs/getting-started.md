# 1. Install and start

**For this source checkout**, use [Start from source](#start-from-source). The default classroom session uses a virtual motor link. A physical robot, a paired Jetson and GPU packages are all optional. The new features described here may be newer than the last packaged release.

## Install

### Windows desktop app

For a packaged build on **64-bit Windows 10 or 11**, check the version and download the setup .exe from [GitHub Releases](https://github.com/Island-Machines/isla-studio/releases/latest), run it, then open **Island Studio** from the Start menu. It installs for your Windows account and includes Python, MuJoCo, the interface, Luma-1 and the trained examples; you do not need to install Python, Node or Rust. Studio opens in its own desktop window. The installer sets up Microsoft WebView2 if it is missing, which needs an internet connection. The current installer is unsigned. See [release notes](release-notes.md) for the checks performed and remaining validation.

Robots, training runs, policies and settings are kept in **Documents/Island Studio**, separate from the installed app. Closing the window stops its local server cleanly. Training runs continue in their own processes, just as they do with the source launcher.

Existing Windows installations keep using **Documents/Isla Studio** when that folder exists. New installations use **Documents/Island Studio**. The `ISLA_DESKTOP_DATA` override takes precedence. Studio never merges or moves either folder automatically. When both exist, the existing Isla folder wins. References to the project folder below apply to whichever location Studio uses.

If you already use the source launcher, your existing projects stay in that checkout. To use them in the desktop app, stop any training, close Studio, and copy the robots and runs you want, plus their policies and settings, into the matching folders in **Documents/Island Studio**. Keep the originals until you have opened and checked the copies.

The desktop app runs the simulation and training locally. Its Rust/Tauri shell manages the window, starts the bundled server and stops it when the window closes. The server, robot tools, training and hardware logic remain Python; MuJoCo supplies the physics, and the interface remains TypeScript. See [Architecture](architecture.md) for the current split and [Rust migration](rust-migration.md) for the separate native candidate's progress. [The desktop build guide](../desktop/README.md) covers building the installer. macOS and Linux desktop packages are not built yet.

The desktop app chooses its own local connection automatically. You do not need to open `localhost:8848`, keep a terminal open or use the source launch options below.

### Your files, updates and removal

| What | Windows desktop app | Source launcher |
| --- | --- | --- |
| Robots, runs, policies and settings | The matching folders in **Documents/Island Studio** | `robots/`, `runs/`, `policies/` and `settings/` in the checkout, unless configured otherwise |
| Cache | `%LOCALAPPDATA%\com.islandmachines.studio\cache` | `.cache/` in the checkout |
| Startup and server log | `%LOCALAPPDATA%\com.islandmachines.studio\studio.log` | The terminal output |
| Optional GPU packages | `%LOCALAPPDATA%\com.islandmachines.studio\python313-packages` | The checkout's `.venv` |

Windows can place Documents inside OneDrive or another redirected folder; use your Windows Documents location. The desktop server log is replaced on each launch, so copy it before reopening Studio when reporting a failed start.

To update the desktop app, stop any training, close Studio and run the newer setup `.exe`. There is no in-app updater. Keep a backup of **Documents/Island Studio** before updating; projects and optional GPU packages are stored separately from the installation.

To uninstall, stop training, close Studio and remove **Island Studio** through **Windows Settings → Apps**. The uninstaller's **Delete the application data** option removes local caches, logs and downloaded GPU packages. Your projects in **Documents/Island Studio** are outside that application-data folder and are kept.

### From source

The source launcher runs on Windows, macOS and Linux. It needs **Python 3.10 or newer**; the first start installs everything else.

1. Install Python from [python.org](https://www.python.org/downloads/). On Windows, tick **Add python.exe to PATH** in the installer. On Ubuntu or Debian, also run `sudo apt install python3-venv`.
2. Download Island Studio: on the [repository page](https://github.com/Island-Machines/isla-studio), choose **Code**, then **Download ZIP**, and unzip it anywhere. Or clone it:

   ```sh
   git clone https://github.com/Island-Machines/isla-studio.git
   ```

## Start from source

| Computer | Start Island Studio |
| --- | --- |
| Windows | Double-click `run.cmd`. |
| macOS | Double-click `run.command`. The first time, right-click it and choose **Open**. Or run `sh run.sh` in Terminal. |
| Linux | Run `sh run.sh` in a terminal. |

The first start creates a private Python environment in the `.venv` folder and downloads what Island Studio needs. This takes a few minutes and needs the internet. Later starts take seconds.

Your browser then opens **<http://localhost:8848>**. The server runs locally. Opening Device Manager does not initiate a connection. Selecting **Find Jetson** explicitly requests the paired device's status.

To stop Island Studio, close its terminal window or press Ctrl+C in it. Training runs keep going on their own, and Island Studio picks them up when it starts again.

### Start options

Add options after the script's name, for example `run.cmd --port 8849`:

| Option | What it does |
| --- | --- |
| `--port 8849` | Uses another port, if 8848 is taken. |
| `--robot luma_1` | Loads this robot instead of the last one used. |
| `--no-browser` | Starts without opening a browser. |

Keep the default local address for personal and classroom use. Motion management, practice and the paired device require a local session. Studio has no classroom account server.

## NVIDIA GPU support

Performance varies with the robot, device and training settings. Island Studio can use an NVIDIA GPU on Windows and Linux with a current driver (CUDA 12). macOS trains on the processor.

To install GPU support in either the desktop app or the source version, open **Train**, press **New run**, and press **Install NVIDIA GPU support**. It is a large download and takes a few minutes; Island Studio tells you when it is done and whether the GPU is ready. The desktop app keeps these optional packages in the location above, separate from its bundled Python runtime. The Windows package has been checked with CPU training; GPU training in that package has not yet been verified.

For the source version, you can also install GPU support from a terminal in the checkout:

```sh
.venv\Scripts\python -m pip install -r requirements-gpu.txt     # Windows
.venv/bin/python -m pip install -r requirements-gpu.txt         # Linux
```

The first training run on a GPU spends a few minutes compiling before it starts.

## The screen

Use **Home** to choose a model, **Program** to build a sequence, **Motions** to find a saved version and **Run** to rehearse it. **Train** opens experiments and **Device** opens the paired Jetson manager. **Tools** holds mechanical design, robot details, **Connect** and **Evaluate**. The toolbar displays the direct motor link separately from the Jetson connection.

**?** opens a guide to the current workspace, [four Python lessons](programming.md#lessons-in-studio), robot vocabulary, shortcuts and information about this computer. Use **Search** for an action or workspace. A bookmark selects a page without starting a motion.

![The command bar with a list of workspaces and shortcuts](images/command-bar.webp)

### Settings and themes

Use the gear near the right end of the toolbar, or press **Ctrl+,**. On a Mac, use **⌘** in place of **Ctrl**.

![Settings with Education, Futuristic and High contrast choices](images/settings.webp)

- **Education** is the first theme on a new installation. The labels and step colors help distinguish movement, waiting and returning home.
- **Futuristic** keeps the original technical display, grid and red accents. A browser with an existing Isla Studio light or dark preference starts here.
- **High contrast** strengthens outlines and text. All three themes support light, dark and **System** color mode.
- **Code text size** adjusts the Python editor from 14 to 20 pixels.
- **Reduce motion** stops automatic model rotation and pauses autoplay. Studio honors the system's reduced-motion setting. You can also turn **Autoplay previews** off separately.
- **Single-key shortcuts** lets you disable number keys and letter controls. Esc stays active. **Restore defaults** resets presentation choices and leaves projects alone.

The browser saves settings for the current site. Changing the host name, browser or port can select different preferences. The Windows shell uses `settings/appearance.json` in its project folder so the next launch can use a new port. The panel reports if it cannot save.

![The original Futuristic appearance showing the quadruped](images/futuristic.webp)

### Keys

| Keys | Action |
| --- | --- |
| 1, 0, 7, 8, 2, 9 | Home, Program, Motions, Run, Train, Device |
| 3, 6, 4, 5 | Design, Robot, Connect, Evaluate |
| Ctrl+K, Ctrl+, | Search commands, open Settings |
| Ctrl+Space, Ctrl+Enter | Show suggestions, check Python in Program |
| W A S D, Q E | Steer or turn in Drive practice or a compatible live policy. In Drive practice you can also use the arrows. |
| Shift+W, J | Request running or a jump from a compatible live policy |
| Space, R | Play or pause, reset the current live view or practice clip |
| Esc | Dismiss a menu, release steering and request a stop on Studio's connected direct motor link |

Page and steering shortcuts pause in text fields. **Esc and E-stop cannot stop an independent Jetson process.** See [hardware boundaries](real-robot.md).

### Inspect a robot

Drag to orbit the 3D model, scroll to zoom or double-click to reframe. On Train the left panel shows runs, the center shows the live robot or a recorded group, and the right side shows learning curves. Use the minus buttons to fold panels.

In **Anatomy**, select a joint from the list, or select a part in the transparent view to inspect its readings. The toolbar can show labels, enlarge the panel or open it full screen. Anatomy follows one robot. Selecting **Practice robots** replaces it with a training clip and its own playback controls.

![Anatomy with motor angle labels](images/anatomy.webp)

## Your first ten minutes

1. In **Home**, choose **Studio Arm** and **Create a program**. Move the elbow slider and watch the target pose change. Choose **Add joint** to include the gripper. Try it in simulation to compare the trace with the target.
2. Give it a name such as `first-reach`. Choose **Save version**, then **Run** and **Run simulation**.
3. Choose **Home → Studio Rover → Run and drive → Drive practice**. Make a turn, inspect **Route**, then choose **Edit recording** to see what was recorded.
4. For an optional reading exercise, choose **Train** on LUMA-1 and select `luma1-walk`. **Practice robots** plays a stored sample. It costs no new training.

Next, [edit a program in Python](programming.md), [bring your own robot](robots.md) or [review the LUMA-1 motion studies](motions.md).
