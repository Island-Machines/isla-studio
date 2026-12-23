# Connect the real Luma-1

This is for when the robot's Jetson is with you. It takes one copy and one command. Nothing here moves the robot.

## 1. Copy the package

`build/Island Runtime linux-aarch64` holds everything for the Jetson. From this computer (put in your own login and address):

```sh
scp -r "build/Island Runtime linux-aarch64" LOGIN@ROBOT:island-runtime
ssh LOGIN@ROBOT
cd island-runtime && ./install.sh
```

The installer asks for the Jetson's password, starts two small services and prints a pairing code.

| Service | Work |
| --- | --- |
| `island-runtime` | Answers Studio over an encrypted connection on port 48165 |
| `island-bridge` | Reads `/dev/shm/luma_walk.json`, the status of the `movement` service, and passes it on as readings |

If an older Island Runtime is already on the robot, the installer replaces its service and keeps the robot's identity and stored programs. The old program file `/usr/local/bin/island-runtime` is no longer used and can be deleted.

## 2. Connect Studio

In Studio open **Devices**, paste the code and press **Connect**. If you need the code again, run `island-pair` on the Jetson. Keep the code private: whoever has it and is on the same network can use the connection.

Readings appear while the `movement` service runs. Without it Studio says "Awaiting sensors". That is correct, not a fault.

Good first check, with the robot carried by the chains: move one leg by hand and compare the live twin with the real robot. Do every joint that reports an angle.

## 3. Allow movement, only when the robot is ready

Movement stays off until its owner switches it on. Do this after the actuators are reinforced and the joint zeros are set again.

```sh
./install.sh --allow-motion /path/to/repo   # the folder that contains movement/
```

Then **Drive → Robot** works. Its buttons run exactly these commands of the `movement` package and nothing else: `stand`, `walk SPEED SECONDS TURN`, `left`, `right`, `halt`, `sit`, `stop`. The runtime checks the limits itself (0.3 m/s, 30 s, 0.4 rad/s) and `movement` checks them again.

- **Stop** never waits for another command. It folds the robot down slowly and then releases the motors. A second Stop releases them at once.
- If Wi-Fi drops, Studio's Stop cannot reach the robot. Keep a hand on the 48 V switch. The software Stop does not replace it.
- `movement` needs `sudo` without a password for the login user, as it does today.

Run `./install.sh` without the option to switch movement off again, or `./install.sh --remove` to take everything off.

## What has been tested

| Check | State |
| --- | --- |
| ARM64 program starts | Tested in an ARM emulator, not on a Jetson |
| Pairing, live twin, Drive buttons, Stop during another command | Tested on one computer with a stand-in for `movement` |
| Installer files and "motion off" default | Tested in a scratch folder. The services themselves have not run on a Jetson |
| Real readings, real movement | **Not tested.** Needs the robot |
