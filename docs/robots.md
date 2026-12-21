# Robots

In **Home**, choose a model along the bottom to see its size, joint count and activities. **Robot details** expands the figures behind the model. **Create a program** opens a private workspace for this model. **Load for inspection** or **Load for training** changes the shared live model. Studio remembers the loaded model between sessions.

![Studio Quadruped and the model picker](images/hangar-robots.webp)

## Choose by activity

| Model | First activity | Available controls | Limits |
| --- | --- | --- | --- |
| Studio Arm | Move the elbow, then open the gripper | Fixed-base hinge and slide targets, measured position and speed | Joint-space control. No inverse kinematics, grasp planner or locomotion training. |
| Studio Rover | Hold Forward, turn, then edit the recording | Differential wheel drive, velocity, heading and displacement | Two equal powered wheels on one axle. No lateral command. |
| Studio Quadruped | Compare front and rear foot loads | Joint poses, four support readings and legged policy training | No pretrained quadruped gait. Driving requires a compatible policy. |
| LUMA-1 | Review historic standing or study five landings | Joint poses, example policies, locomotion training, design and paired Jetson tools | The historical balance reference and specialized walking study require the matching engineering workspace. |

The arm, rover and quadruped are simulation models. The classroom launcher uses a virtual motor link for all robots. Model support and controller evaluation are separate from hardware validation.

## Bring your own robot

![The import screen with base mounting choices and model folder selection](images/import.webp)

1. In **Home**, choose **Import a robot**. Start with a trusted single-robot MJCF (`.xml` or `.mjcf`) or URDF (`.urdf`). Keep meshes together with the model. Include STL, OBJ or MSH files.
2. Pick **Base mounting**. Start with **Detect from the model** or choose the intended mechanism explicitly.
3. Use **Choose the robot's folder**, select the main model file and name the robot. The file path option refers to the computer running Studio.
4. After import, inspect the geometry, orientation, joint limits, actuator assumptions and support locations. Try a small target in Program. Verify that the direction and units match your model.

### How mounting works

- **Fixed** fits an arm or mounted mechanism. The model must have no free joint. Studio keeps the base in place. A rotating or sliding joint can still be part of the mechanism.
- **Legged** uses a floating base and ground supports. A model needs separate links that reach the floor in its initial pose. The importer prefers a named standing keyframe where present. Check which parts it identified as feet. A two-foot model can infer axes from the left and right names. A four-foot model assumes local +X forward and +Y left, and orders its supports front-left, front-right, rear-right and rear-left.
- **Two driving wheels** fits a rover facing +X with +Y to its left. Use two powered, unlimited hinges along the local Y axis with equal cylindrical tires centered on one axle. Studio reads radius, spacing and direction from the model and derives left and right wheel speeds. A mesh alone is insufficient for wheel detection.
- **Automatic** recognizes a pair of wheel-named unlimited joints and checks the wheel geometry. MJCF without a free joint otherwise defaults to fixed. For URDF, Studio estimates the mounting from the root and the lowest links. Override this choice if your model is ambiguous.

Use one robot with at most one free joint. Studio supports motors on named hinge and slide joints. A sliding joint needs a finite position range in meters in the model. Position and servo limits must overlap. For models without appropriate actuators, the importer can generate simulated motors and estimate gains. Check the assumptions before interpreting the results. Ball joints, tendon transmissions, tracks, arbitrary wheel layouts and multiple independently moving robots are outside the current command model.

## Check the profile

Studio keeps `robot.json` and the model's `source/` files under `robots/<id>/`. See [project locations](getting-started.md#your-files-updates-and-removal). On first use the desktop application offers each bundled model once. It preserves folders with matching names.

| Profile field | Check |
| --- | --- |
| `mount`, `frame` | Base behavior, forward axis and left axis |
| `motors`, `operating_ranges` | Joint names, types, limits and the intended units |
| `actuator_types` | Peak torque or force, gains, speed and any estimated values under `assumed` |
| `feet` | Each support's label, link and sole |
| `drive` | Wheel joints, axis signs, radius, track width and command ranges on a rover |
| `name`, `about` | Labels and descriptions for Home |

Keep the original model and profile when you change an experiment. A saved program checks the model fingerprint. A geometry, joint or controller change may prevent replay with the edited model. Import a new model with a new name for a comparison. Studio protects models used by saved programs, including archived ones.

## The Robot page

![Robot details, actuators and the Anatomy panel](images/robot.webp)

Use **Tools → Robot** to see the loaded model's mass, joints, actuator types and notes. The motor map for physical hardware is unavailable in classroom sessions. Use the joint list in **Anatomy** or select the model to inspect one joint at a time.

For the next exercise, [program a sequence](programming.md) or [explore a training run](training.md).
