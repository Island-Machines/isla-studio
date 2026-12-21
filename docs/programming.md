# Program a robot

Start in **Home**. Choose a robot and **Create a program**. Program uses a private simulation. Leave the real robot off. The targets, joint names, units and reference examples change with the selected model and controller.

## Lessons in Studio

In **Program**, choose **Lessons**. The **?** menu opens the same guide from any page. Choose an activity to open its own editable draft. Choose **My program** to leave it. **Original example** lets you restore a lesson after an edit. Save your own version before closing the tab. No activity starts physics just by opening it.

![The four Python lessons in the Studio guide](images/lessons.webp)

These classroom links use the default source launcher on this computer. For another address, use the guide.

| Open a lesson | Investigate |
| --- | --- |
| [Make a decision](http://localhost:8848/#program/studio_arm/arm-decision) | What determines whether the gripper moves? |
| [Measure a turn](http://localhost:8848/#program/studio_rover/rover-turn) | How does the turn rate affect heading? |
| [Compare foot loads](http://localhost:8848/#program/studio_quadruped/foot-loads) | How does a change to one leg affect the readings? |
| [Study a walking policy](http://localhost:8848/#program/luma_1/policy-study) | How does the measured distance compare with the request? This needs the `luma1-walk` example run. |

## Move an arm

Choose **Studio Arm**. In **Steps**, change the elbow target to 30° and set the time to 0.8 seconds. Keep the short wait and the return home. Choose **Try in simulation**. Pause on a step and compare the measured position with the target. Try a shorter time and look for a difference.

![Studio Arm in Steps with the joint, position and time fields](images/program-steps.webp)

### Move two joints together

In a Move step, choose **Add joint** and select the gripper. Set it to **28 mm**. Both joints use the same time. Each slider respects its own limits. Enter a number directly for finer control.

![Moving the elbow and gripper together with the target pose on the right](images/program-pose.webp)

- Select a step title or drag a slider. **Target pose** shows the requested positions instantly. The model stays at its starting base location. This view skips gravity, contact and motor response. On a narrow screen, select the title to jump to the pose, then choose **Back to step**.
- **Wait** keeps previous joint targets. **Return home** clears them. The arrows change order. Duplicate a step to try a second pose.
- Choose **Try in simulation** when you want to compare the motion with the target. The playback and trace use the simulation measurements. Changing the program clears the earlier result.

**Python** shows the commands behind the steps. To return to **Steps**, use simple move, pose, wait, drive, jump or home calls with literal values. Studio keeps the Python source when the steps editor cannot represent it.

### Make a decision

Open **Lessons → Make a decision** or select **Python** and use this short study. It asks for a smaller reach the second time. Predict whether the gripper will move on each pass before you run it.

<!-- program studio_arm joints -->
```python
reach = 35
for i in range(2):
    move("elbow", reach - 10 * i, 0.6)
    if position("elbow") > 12:
        pose({"wrist": 10, "gripper": 30}, 0.4)
    else:
        wait(0.2)
    log(position("gripper"))
    home(0.6)
```

![The decision lesson in the Python editor](images/arm-lesson.webp)

Start typing a command or press **Ctrl+Space** to see suggestions for this model. Use the arrow keys and Enter to accept an item. Inside a joint name, the list shows ranges and units. A sensor list appears inside `log(`. The editor keeps Tab available for moving between controls.

**Check code** or **Ctrl+Enter** checks both branches without advancing physics. Review any highlighted line. **Try in simulation** runs the program. Select a trace event to see its source line and replay frame. The gripper moves in millimeters. The wrist and elbow rotate in degrees.

![The Python editor shows joint choices, units and limits as you type](images/suggestions.webp)

## Record a route

1. Choose **Studio Rover → Run and drive → Drive practice**. For a compatible trained walker, choose **Run** and select a practice controller.
2. Hold **Forward**. Add a turn while moving. Release the buttons to stop the request. Try the arrows or **W A S D** on a keyboard. **Q** and **E** also turn. **A** and **D** step sideways on controllers that support that movement.
3. Choose **Route** to inspect the actual path. The endpoint shows displacement from the start and heading change. A robot that turns in place can have a large heading change with almost no displacement.
4. Choose **Edit recording**. Change a duration, replay it in Program and use **Save version** before closing the tab.

![Drive practice on the Studio Rover](images/drive-practice.webp)

Each input requests at least 0.1 seconds of simulated time. Holding a direction combines similar requests. Releasing the last direction adds a 0.4 second stop request. **Stop**, **Esc**, leaving the window or opening a menu also releases steering. The private simulator waits while idle. A recording can contain up to 30 seconds or 96 steps including the final stop. Leaving practice discards a recording you have not opened in Program.

![The route plots the measured path and direction from the start](images/drive-route.webp)

### Read wheel speed

In **Program**, select **Studio Rover**. The two wheels turn together to drive straight. One wheel moves faster to turn. Try changing `turn` to a negative value.

<!-- program studio_rover joints -->
```python
drive(1, forward=0.2)
log(velocity("left_wheel"))
drive(0.6, turn=1)
wait(0.4)
log(heading())
log(distance())
```

![The recording converted to editable drive and wait steps](images/record-steps.webp)

## Compare four feet

Choose **Studio Quadruped** and the joint controller. Start with this measurement, then change the target or duration. Notice how changing one joint affects more than one foot.

<!-- program studio_quadruped joints -->
```python
wait(0.4)
log(foot_load("front_left"))
move("front_left_swing", 5, 0.4)
log(foot_load("front_left"))
log(foot_load("rear_right"))
home(0.6)
```

A supported pose does not demonstrate free balance. Check whether the result says the model used a gantry. To study independent motion, use [Train](training.md) on a supported legged robot.

## Use a trained policy

Choose **LUMA-1** and select the included `luma1-walk` controller. Use this short example to see how far the simulated base moves when given a speed request. This example uses the training run's controller. The separate **Five forward steps** study has its own plant and landing criteria.

<!-- program luma_1 run/luma1-walk -->
```python
drive(1, forward=0.2)
wait(0.6)
log(distance())
log(tilt())
```

The policy controls the motors throughout the program. A wait requests zero speed and keeps the policy active. To enter individual joint targets, choose **Joint positions**.

## Command reference

Use **Commands and sensors** and the example picker for actual names and limits. An unavailable command produces a line-specific message.

| Command | Meaning |
| --- | --- |
| `move("elbow", 30, 0.8)` | Change one joint target over 0.8 seconds. Other position targets stay in place. |
| `pose({"elbow": 20, "wrist": 10}, 1)` | Move several position targets together. Each joint appears once. |
| `home(1)` | Interpolate back to the model's starting targets. A wheel-only drive has no home pose. |
| `drive(1, forward=0.2, left=0, turn=0.4)` | Request motion for one second. Translation uses m/s. Turn uses rad/s. Omitted speeds are zero. Differential drive does not accept sideways movement. |
| `jump(2)` | Request a jump from a compatible policy. Allow the full duration reported by that policy. |
| `wait(0.4)` | Hold position targets or ask for zero drive speed. A stop request can take time to take effect. |
| `log(position("elbow"))` | Record a sensor reading at this point in the trace. |

| Reading | Units and availability |
| --- | --- |
| `elapsed()` | Simulated seconds since the start |
| `position("joint")` | Degrees for a hinge, millimeters for a slide |
| `velocity("joint")` | Radians per second for a hinge or wheel, meters per second for a slide |
| `foot_load("foot")` | Newtons at a configured foot |
| `tilt()`, `heading()` | Degrees from upright or heading change from the initial direction on a mobile base |
| `distance()` | Straight-line horizontal displacement in meters on a mobile base. The playback readout uses millimeters. |

## Limits and saving

Studio parses a small Python subset into simulator actions. It supports numeric constants, `+ - * /`, `for i in range(n)` for 1 to 12 repetitions and a single sensor comparison per `if`. Use a new name for each constant and loop counter. Imports, general function calls, file access, networking, hardware commands and unbounded loops are unavailable.

Each path must include at least one timed action. Use durations from 0.10 seconds in increments of 0.02 seconds. The longest path can take 30 seconds. The checker limits programs to 8 KiB, 200 lines, five nesting levels and 160 expanded statements. Shorter sequences are easier to inspect.

Give the program a name such as `arm-lab` and a version such as `1.0.0`. **Save version** opens the [Motion Library](motions.md). A saved program records the model fingerprint, design, code and any policy snapshot. A new edit gets a new version. Drafts stay in the current tab where browser storage permits. Save before closing the tab, changing computers or switching applications.
