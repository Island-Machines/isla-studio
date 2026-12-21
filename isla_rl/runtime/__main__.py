"""Legacy direct motor relay, separate from the management-only LUMA Runtime.

The relay is loopback-only. Classroom practice and a qualified operator's
physical session require distinct explicit modes. No driver opens by default.
"""

from __future__ import annotations

import argparse
import asyncio
import json
import math
import time

from ..hardware.base import DriverError, MotorCommand
from ..hardware.config import HardwareSettings
from ..hardware.remote import PORT
from ..robot.profile import RobotProfile


async def serve(driver, port: int, watchdog: float) -> None:
    from websockets.asyncio.server import serve as ws_serve
    from websockets.exceptions import ConnectionClosed

    clients: set = set()

    async def stream() -> None:
        while True:
            await asyncio.sleep(0.005)
            if not clients:
                continue
            try:
                states = driver.read()
                imu = driver.imu()
            except DriverError:
                continue
            message = json.dumps(
                {
                    "type": "states",
                    "motors": {j: [s.position, s.velocity, s.torque, s.temperature, s.fault, s.age] for j, s in states.items()},
                    "imu": None if imu is None else {"quat": list(imu.quaternion), "gyro": list(imu.gyro)},
                },
                separators=(",", ":"),
            )
            for ws in list(clients):
                try:
                    await ws.send(message)
                except Exception:  # noqa: BLE001
                    await ws.close()

    async def handle(ws) -> None:
        if clients:
            await ws.close(code=1008, reason="This relay already has a controller.")
            return
        clients.add(ws)
        try:
            await control(ws, driver, watchdog)
        except ConnectionClosed:
            pass
        finally:
            clients.discard(ws)
            driver.relax()

    async with ws_serve(handle, "127.0.0.1", port, origins=[None], max_size=2**22):
        print(f"Island Studio hardware relay listening on port {port}", flush=True)
        await stream()


async def control(ws, driver, watchdog: float):
    """A missing command expires even if reads fail or the peer sends other messages."""
    deadline = None
    while True:
        remaining = deadline - time.monotonic() if deadline is not None else None
        try:
            if remaining is not None and remaining <= 0:
                raise asyncio.TimeoutError
            text = await asyncio.wait_for(ws.recv(), remaining)
        except asyncio.TimeoutError:
            driver.relax()
            await ws.close(code=1008, reason="Command timeout")
            return
        message = json.loads(text)
        op, ask = message.get("op"), message.get("id")
        reply = {"id": ask} if ask is not None else {}
        try:
            if op == "relax":
                driver.relax()
                deadline = None
            elif op == "command":
                if deadline is None or not message.get("commands"):
                    raise DriverError("No active control session")
                commands = {j: MotorCommand(*v) for j, v in message["commands"].items()}
                if time.monotonic() >= deadline:
                    driver.relax()
                    await ws.close(code=1008, reason="Command timeout")
                    return
                driver.command(commands)
                deadline = time.monotonic() + watchdog
            elif deadline is not None:
                raise DriverError("This request requires a relaxed driver")
            elif op == "scan":
                reply["joints"] = driver.scan()
            elif op == "enable":
                driver.enable()
                deadline = time.monotonic() + watchdog
            elif op == "set_zero":
                reply["zero"] = driver.set_zero(message["joint"])
            else:
                raise DriverError("Unknown operation")
        except DriverError as error:
            if deadline is not None:
                driver.relax()
                deadline = None
            reply["error"] = str(error)
        if ask is not None:
            await asyncio.wait_for(ws.send(json.dumps(reply)), watchdog if deadline else None)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="python -m isla_rl.runtime")
    parser.add_argument("--robot")
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--operator", action="store_true", help="Qualified adult session for a separately validated hardware configuration")
    mode.add_argument("--practice", action="store_true", help="Serve a practice robot instead of real CAN buses")
    parser.add_argument("--floor", action="store_true", help="Practice robot on the floor instead of a gantry")
    parser.add_argument("--port", type=int, default=PORT)
    parser.add_argument("--watchdog", type=float, default=0.3)
    args = parser.parse_args(argv)
    if args.operator and not args.robot:
        parser.error("An operator session requires an explicit robot.")
    if not math.isfinite(args.watchdog) or args.watchdog <= 0:
        parser.error("The watchdog must be a finite, positive duration.")
    profile = RobotProfile.load(args.robot or "luma_1")
    if not args.practice and profile.simulation_only:
        parser.error("This model is only available in simulation.")
    if args.practice:
        from ..hardware.virtual import VirtualDriver

        driver = VirtualDriver(profile, floor=args.floor)
    else:
        from ..hardware.can_driver import CanDriver

        driver = CanDriver(profile, HardwareSettings.load(profile.id, profile))
    driver.connect()
    try:
        asyncio.run(serve(driver, args.port, args.watchdog))
    except KeyboardInterrupt:
        pass
    finally:
        try:
            driver.relax()
        finally:
            driver.disconnect()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
