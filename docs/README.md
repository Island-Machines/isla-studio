# Island Studio manual

For a first lesson, start with [the arm](programming.md#move-an-arm) or [record a route](programming.md#record-a-route). Both exercises run locally and take no training. Learners can start with steps and inspect the same program as Python.

## Find a task

| I want to… | Guide |
| --- | --- |
| Start Studio, change its appearance or learn the shortcuts | [Install and start](getting-started.md) |
| Choose a model, import a robot or inspect the joints | [Robots](robots.md) |
| Write a program, read sensors or record a drive | [Programming](programming.md) |
| Save a version, review a run or inspect a Jetson | [Motion Library, Run and Device Manager](motions.md) |
| Understand a policy or train a legged robot | [Training](training.md) |
| Explore rod lengths, springs and dampers in a compatible model | [Design](hardware-design.md) |
| Understand classroom, operator and onboard boundaries | [Practice and hardware](real-robot.md) |
| Recover a draft, troubleshoot an import or find a log | [Troubleshooting](troubleshooting.md) |

The [release notes](release-notes.md) distinguish this source checkout from earlier packages. For development, see [Architecture](architecture.md), [engineering and teaching references](design-references.md), [desktop packaging](../desktop/README.md), [the native candidate](native-development.md) and [migration status](rust-migration.md).

## Words you will see

- A **joint** lets two parts rotate or slide. A motor tries to move a joint toward a target.
- A **sensor** reports what happened. A motor can miss its target because of gravity, load, contact or a short time limit.
- A **program** describes actions and decisions. A **version** keeps the program and the settings it used.
- A **policy** is a learned controller. It uses observations to calculate motor targets. A program may ask a compatible policy to move at a particular speed.
- A **run** in Train is a learning experiment. The **Run** workspace rehearses a saved program.
- A **gantry** supports a simulated legged robot while you explore its pose.
- An **IMU** measures motion and rotation. Pitch describes forward or backward tilt. Roll describes sideways tilt.
- A **replay** shows existing data. A **simulation** computes a new result. A **supervised record** is an operator's account of a past observation.
