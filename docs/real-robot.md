# Practice and hardware boundaries

**Use the classroom session for lessons.** It opens with a virtual motor link, even on a computer that previously used a physical driver. Practice settings live separately from physical motor settings. Opening Studio, choosing a program and browsing a device do not initiate physical movement.

## Three separate connections

| Tool | What it controls | Where it runs |
| --- | --- | --- |
| **Program**, **Motions**, **Run** | A private simulation or recorded inputs | Laptop |
| **Tools → Connect** and **Evaluate** | The direct link, which is virtual by default | Laptop, with its own driver and safety filter |
| **Device** | Paired Jetson status, diagnostics and an inert review library | Laptop queries an on-demand Jetson manager over verified SSH |

The LUMA-1 standing controller and onboard walking experiments have their own local processes and safeguards. Device Manager has no start, arm or reset operation. A connected Jetson can be online while motor power is off. Missing telemetry cannot establish power or safety state.

## Rehearse with the practice robot

For a classroom walkthrough, leave physical equipment off. Load **LUMA-1** for live tools. Open **Tools → Connect** and confirm **Classroom session** and **Practice robot**. The virtual driver offers a simulated gantry or a simulated floor. Its readings appear in the motor list. The practice controls let a class observe a simulated fault and inspect the log without touching a bus.

![Connect showing a classroom session with the practice robot selected](images/connect.webp)

The arm, rover and classroom quadruped use **Program** for their exercises. The quadruped can also use **Train** and **Evaluate**. For keyboard or touch driving, use **Run → Drive practice** with a suitable model or policy. [Record a route](programming.md#record-a-route) to keep an editable copy.

## Review a policy

Choose **Train → Evaluate** to open the selected policy. **Watch in simulation** loads it into the live view. **Open in Program** starts a separate sequence. **Test in full physics** starts an optional evaluation job. A completed test records simulation evidence only.

![Evaluate with the trained policy and classroom practice options](images/evaluate.webp)

Live steering uses held keys. A view releases its command when it stops viewing live frames, disconnects, resets or changes policy. The simulation keyboard no longer forwards speed commands to an independent physical policy. The explicit engineering **Follow the sim** mode can still mirror live targets. Private previews and Drive practice stay separate from that mode.

## Safety limits

The direct link has a software safety filter. Its configured limits cover target speed, torque and stiffness fractions, soft start, distance from joint stops, telemetry timeout, temperature and tracking error. See the [configuration definitions](../isla_rl/hardware/config.py) for the defaults and [the link](../isla_rl/hardware/link.py) for its state transitions. Practice limits are teaching settings. Physical limits require independent review for the exact robot, power system and controller.

**E-stop** and **Esc** request a stop on Studio's direct motor link and release manual steering. They depend on a functioning link and cannot stop a separate Jetson process. A displayed fault or lost connection cannot verify a physical stop. Independent safeguards remain necessary.

## Engineering boundary

The standard launcher has no physical driver selection, motor-map editing or encoder-zero operation. The separate engineering entry point requires a local-only operator session and a named hardware-capable robot. The mode flags identify the session type. They cannot verify a person's identity. Physical operations require independent engineering validation, verified equipment and control by a qualified adult operator. Keep engineering workstations under appropriate access control.

The legacy motor relay is separate from LUMA Runtime management. It requires an explicit mode, listens on loopback, rejects browser origins and accepts a single client. Command silence triggers its watchdog even when telemetry continues. A generic relay can depend on a laptop policy loop. LUMA-1's existing onboard inference is the preferred path for continuous balance because that loop stays local when Wi-Fi drops.

For LUMA-1, the installed standing source differs from the laptop reference. Historical replay cannot establish the current encoder reference. The five-step study has failures under variation and does not test the physical handoff to standing. See [Motion Library and Device Manager](motions.md) for the evidence and limitations.
