# Troubleshooting

This chapter covers the shipped Python backend and Windows desktop app. If you
started the optional Rust candidate, check its [current limitations](native-development.md#current-limitations)
first; use the standard launcher for training, import and design analysis.

## Windows desktop app

**Do I need to install Python or Rust?** No. The setup `.exe` includes Python and the runtime packages. Rust runs the desktop window and manages the local server; the server, training and robot logic remain Python. Windows 10 or 11, 64-bit, is required. macOS and Linux currently use the source launcher.

**Windows shows an unknown publisher.** The current installer is unsigned. Check that the installer came from the source you intended; do not change Windows security settings to install it. Building your own installer is described in [the desktop build guide](../desktop/README.md).

**WebView2 setup needs a connection.** The installer downloads Microsoft's WebView2 setup when the runtime is missing. Connect to the internet and run setup again. Once the desktop app and its runtime are installed, simulation and CPU training work offline.

**"The installation is incomplete" or "Studio could not start."** Read the message in the startup window and copy `%LOCALAPPDATA%\com.islandmachines.studio\studio.log` before reopening Studio: each launch replaces this log. Reinstall from the setup `.exe` if the message says files are missing. Python installed elsewhere on the computer is not used by the desktop app.

**Studio stays on the startup screen.** The first start copies the bundled robot and examples and reads the model. If it fails or reports that startup took too long, keep the server log above for a report. Check that your Windows Documents folder is accessible; Studio needs to create **Documents/Island Studio** there.

**My existing robots or runs are missing.** The desktop app uses **Documents/Island Studio** or an existing **Documents/Isla Studio** folder; a source checkout uses its own folders. The desktop app does not automatically move your existing work. Follow [the migration instructions](getting-started.md#windows-desktop-app), then check the copies before removing any originals. Windows may redirect Documents into OneDrive or another location.

**An example I deleted did not come back after reinstalling.** Bundled robots and examples are offered once. Reinstalling the app preserves your project folders and the record of examples you removed.

**Where are GPU packages and logs?** Optional GPU packages are in `%LOCALAPPDATA%\com.islandmachines.studio\python313-packages`, and caches are in the `cache` folder beside it. The GPU installation log is `runs/gpu-install.log` under **Documents/Island Studio**. These are separate from the installed Python runtime. Packaged CPU training has been checked; packaged GPU training has not yet been verified.

**How do I update or remove the app?** Stop any training and close Studio before running a newer setup file or uninstalling it through **Windows Settings → Apps**. The uninstaller's **Delete the application data** option removes local caches, logs and optional GPU packages; it keeps the projects in **Documents/Island Studio**. See [Your files, updates and removal](getting-started.md#your-files-updates-and-removal).

## Starting from source

**"Island Studio needs Python 3.10 or newer."** Install Python from [python.org](https://www.python.org/downloads/). On Windows, tick **Add python.exe to PATH**, then start Island Studio again. If you installed a newer Python after a failed start, delete the `.venv` folder first.

**On Linux, creating the environment fails.** Install venv first: `sudo apt install python3-venv` on Ubuntu or Debian.

**On macOS, `run.command` will not open.** Right-click it and choose **Open** the first time, or run `sh run.sh` in Terminal.

**The browser says the page cannot be reached.** Island Studio is still starting (the first start takes a few minutes), or its terminal window was closed. Look at the terminal: it prints the address once it is running.

**Port 8848 is in use.** Another source instance of Island Studio may be running. Start this one on another port: `run.cmd --port 8849` on Windows, or `sh run.sh --port 8849` on macOS or Linux. The desktop app chooses a separate local port automatically.

**The first start fails while downloading.** It needs the internet. Start it again: it picks up where it stopped. Behind a proxy, set `HTTPS_PROXY` first.

## Training

**Only the CPU is available in Train.** GPU support is not installed, the driver is too old, or there is no NVIDIA GPU. Open **Train**, press **New run**, and read the line under the time estimate. Install GPU support from there, or see [NVIDIA GPU support](getting-started.md#nvidia-gpu-support). macOS always trains on the processor.

**GPU support was installed in my source checkout, but the desktop app still says CPU.** Each has its own Python packages. Use **Install NVIDIA GPU support** inside the desktop app too. Keep Studio open until it reports the installation result. If installation fails, check `runs/gpu-install.log` in that version's projects folder.

**A GPU run sits at 0 moves for minutes.** The first run on a GPU compiles first; it takes a few minutes, once.

**Training stalls, with no error, on a small GPU.** The GPU has run out of memory and is swapping. Each 4,096 practice robots of a robot like Luma-1 need about 1.3 GB. Stop the run, and start it, or other runs sharing the GPU, with fewer **Robots at once**.

**The falls curve does not drop.** Give it time: walking takes hundreds of millions of moves. If a new robot never learns to stand, check its profile: the standing pose, the feet, and the motors' torque and gains (see [Robots](robots.md#check-the-profile)). A pose the robot cannot hold with its motors cannot be learned.

**Continue says the run finished all its practice.** That run is complete. Start a new run to train further.

**I closed Studio while training.** Training runs in its own process and can continue after the desktop window or source server closes. Reopen the same version and projects folder to pick up its progress. To finish a run before updating or uninstalling, select it in **Train**, press **Stop** and wait for it to save before closing Studio.

## Keys and playback

**The robot is still.** A program preview is a recording. Press Play or drag the timeline. In **Train**, check whether you selected the live robot or a **Practice robots** clip. Each has its own playback controls. Hidden workspaces can pause live frames to save processor time. To steer a live policy, first choose **Watch policy** on a compatible trained run.

**The keys do nothing.** Leave the code editor or text field and check **Settings → Single-key shortcuts**. The [keyboard guide](getting-started.md#keys) describes when shortcuts apply. Drive practice also has pointer and touch controls.

**The previous appearance is gone.** Choose **Settings → Futuristic** and the color mode you prefer. A browser saves these choices for one address and port. Check whether you changed browsers, ports or profiles. For less movement, try **Reduce motion** or turn off **Autoplay previews**.

## Importing a robot

**A mounted arm appears as a walking robot.** Import the model again with **Fixed**. A fixed model must have no free joint. Give the new import a separate name to preserve work on the original.

**The rover cannot steer.** Check for two equal cylindrical driving wheels on a common axle, each with an unlimited powered hinge. A pair of visual meshes does not define a drive. Check the [mounting rules](robots.md#how-mounting-works).

**A mesh is missing.** Keep the meshes inside the robot's folder and choose the whole folder when importing. Check filenames, including capitalization.

**The robot faces the wrong way or stands on the wrong parts.** Review the [profile](robots.md#check-the-profile), especially `frame`, `feet` and the starting pose. Preserve the original model before changing a profile used by saved programs.

## Programs and versions

**I lost a draft.** Return to the same tab, robot and source. Drafts depend on browser storage. A draft may be unavailable after closing the tab or changing a model. Use **Save version** to keep a program in Motions.

**A command is unknown.** Press **Ctrl+Space** in the Python editor to see commands for your robot. A wheel command needs a rover, while some walking commands require a policy. Check the [language reference](programming.md#command-reference) for units and time limits.

**A saved program will not load.** Check the name and version, then confirm the exact robot model is installed. A package carries its program and any policy snapshot. Its geometry lives separately. Use the original model or adapt the program and check a new version.

**The standing or five-step study is unavailable.** Those studies check files from the engineering workspace. See [required sources](motions.md#sources-and-compatibility). The classroom models and program editor work independently.

## Device and hardware

**Find Jetson returns an error.** Device Manager checks an existing paired SSH host. Review [the connection requirements](motions.md) and the reported error. It does not scan the local network. Connect uses a separate direct motor link.

**The Jetson is connected but readings are unavailable.** A reachable computer can have no active controller. Studio ignores old sensor samples and marks aging readings. A missing battery percentage means that the computer supplied no capacity value. Never infer the power or safety state from the connection.

**A fault appears on Connect.** Classroom sessions use simulated motors. Inspect the reported limit and log in the practice session. Physical faults require independent assessment by the qualified adult operator. Studio cannot stop a separate Jetson process. See [hardware boundaries](real-robot.md).

## Still stuck?

Open an [issue](https://github.com/Island-Machines/isla-studio/issues) with what you did, what you expected, what happened, your operating system and whether you used the desktop app or the source launcher. Include the relevant error and the end of the desktop `studio.log` or source terminal output. Check the excerpt for private paths or hardware details before posting it publicly.
