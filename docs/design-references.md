# Design decisions and references

## From a first lesson to code

The [EV3 software guide](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blta17299b86de85c10/5f8806b7ed5ccb12e4342e8e/ev3_user_guide_engb.pdf?locale=en-gb#page=47) groups actions into recognizable categories. [FIRST's programming tools](https://ftc-docs.firstinspires.org/en/latest/programming_resources/shared/choosing_program_lang/choosing-program-lang.html) offer visual and text programming at different levels. Island Studio uses one sequence with two ways to edit it. The Steps editor shows joint limits, duration and simultaneous joint targets. Python adds constants, loops and sensor decisions.

[MakeCode's explanation of code that cannot convert to blocks](https://makecode.microbit.org/blocks/javascript-blocks) informed an important editing rule. If a visual conversion would lose comments or structure, Studio keeps the source and explains why. The [CodeMirror completion API](https://codemirror.net/examples/autocompletion/) lets Studio suggest only names and commands for the current model. [Python's syntax tree API](https://docs.python.org/3/library/ast.html) supplies the parser. Studio interprets a checked command list and never runs pasted Python in the host interpreter.

[FTC's program manager](https://ftc-docs.firstinspires.org/en/latest/programming_resources/tutorial_specific/blocks/managing_opmodes/managing-opmodes.html) separates program selection from editing. Studio gives a saved version its own Run screen. The optional Drive practice session turns manual input into timed commands that a class can inspect, edit and replay.

## Different robots in one project

The [ROS 2 hardware interface model](https://control.ros.org/jazzy/doc/ros2_control/hardware_interface/doc/hardware_interface_types_userdoc.html) distinguishes commands from measurements. [MoveIt's model description guide](https://moveit.picknik.ai/main/doc/examples/urdf_srdf/urdf_srdf_tutorial.html) distinguishes geometry and joints from higher-level planning information. Studio uses an explicit profile for base mounting, supports, axes, joint types and controllers. It compiles the model locally using [MuJoCo model conventions](https://mujoco.readthedocs.io/en/stable/XMLreference.html). The project does not require ROS or MoveIt.

The [ROS joint state publisher GUI](https://index.ros.org/p/joint_state_publisher_gui/) shows the value of direct joint sliders. Studio applies the targets locally to a copy of the model's initial pose. Only **Try in simulation** runs physics. The student can compare desired positions and measured results without starting a new run for each small edit.

To interpolate position targets, Studio uses a cubic with zero endpoint velocity. Compare [ROS 2 joint trajectory interpolation](https://control.ros.org/jazzy/doc/ros2_controllers/joint_trajectory_controller/doc/trajectory.html). For the rover, wheel speeds follow from forward speed, turn rate, axle width and radius, using the conventions described by [WPILib](https://docs.wpilib.org/en/stable/docs/software/kinematics-and-odometry/differential-drive-kinematics.html) and [the ROS 2 differential drive controller](https://control.ros.org/jazzy/doc/ros2_controllers/diff_drive_controller/doc/userdoc.html). The displayed trail uses simulated position measurements. Slipping wheels can produce a shorter path than the request implies.

## Appearance and access

[Visual Studio Code's theme selector](https://code.visualstudio.com/docs/configure/themes) informed the live theme preview and system color mode. Studio separates the design theme, light or dark background, editor type size and movement preferences. Color changes never alter a program or simulation.

We checked the interface against W3C guidance on [text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [target sizes](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) and [motion](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html). Labels and units accompany color, joint selection has a keyboard alternative, single-key shortcuts can be disabled and recordings have explicit play controls. Automated scans cover selected states. Classroom trials with keyboard users, screen readers, projectors and touch devices remain valuable.

## Onboard computing

The [ROS 2 controller manager](https://control.ros.org/jazzy/doc/ros2_control/controller_manager/doc/userdoc.html) describes why timing matters to a control loop. LUMA-1 already has a local inference path. Keep observation, inference, actuator control and independent safety supervision onboard. Studio requests status, manages inert program copies and compares actor outputs. Neither a matching actor nor a green network indicator verifies a physical controller.

The [Jetson system statistics guide](https://docs.nvidia.com/jetson/archives/r36.4.4/DeveloperGuide/AT/JetsonLinuxDevelopmentTools/TegrastatsUtility.html) describes device-level resource metrics. Studio treats missing sensors as unknown. The management session requires the existing paired SSH host. The separate legacy relay uses the [WebSocket server's origin checks](https://websockets.readthedocs.io/en/stable/reference/asyncio/server.html) and a command watchdog.
