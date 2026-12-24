"""Runs a program on a Jetson, a Raspberry Pi or a robot.

Studio keeps this script company over the network. When Studio asks for a stop, or falls silent for five seconds,
the program ends, a walking robot plants its feet, and every pin goes off."""

import json
import os
import queue
import signal
import sys
import threading
import time
import traceback

HOME = os.path.dirname(os.path.abspath(__file__))
SILENCE = 5


def main():
    os.chdir(HOME)
    sys.path.insert(0, HOME)
    from island import _gpio

    _gpio.lines = queue.Queue()
    heard = time.monotonic()
    one_at_a_time = threading.Lock()

    def finish():
        luma = sys.modules.get("island._luma")
        with one_at_a_time:
            for end in (luma and luma.last_halt, _gpio.cleanup):
                try:
                    if end:
                        end()
                except Exception as e:  # the next thing must still be switched off
                    print(e, file=sys.stderr)

    def stop():
        if hasattr(signal, "pthread_kill"):
            signal.pthread_kill(threading.main_thread().ident, signal.SIGINT)  # also wakes a program that waits
        time.sleep(2)  # a program may tidy up, but it may not refuse
        finish()
        os._exit(130)

    def listen():
        nonlocal heard
        for line in sys.stdin:
            heard = time.monotonic()
            if line == "\x01stop\n":
                break
            if line != "\x01here\n":
                _gpio.lines.put(line.rstrip("\n"))
        stop()

    def watch():
        while time.monotonic() - heard < SILENCE:
            time.sleep(0.25)
        stop()

    for job in (listen, watch):
        threading.Thread(target=job, daemon=True).start()

    mistake = None
    try:
        with open("main.py", encoding="utf-8") as f:
            code = compile(f.read(), "main.py", "exec")
        exec(code, {"__name__": "__main__", "__file__": "main.py"})
    except (SystemExit, KeyboardInterrupt):
        pass
    except BaseException as e:
        file, line = ("main.py", 0) if not isinstance(e, SyntaxError) else (e.filename or "main.py", e.lineno or 0)
        for frame in traceback.extract_tb(e.__traceback__):
            if frame.filename == "main.py" or os.path.dirname(frame.filename) == HOME and not frame.filename.endswith("run.py"):
                file, line = os.path.basename(frame.filename), frame.lineno
        words = list(traceback.TracebackException.from_exception(e).format_exception_only())[-1].strip()
        plain = type(e).__name__ in ("RobotError", "PinError")
        mistake = {"message": str(e) if plain else words, "file": file, "line": line}
    signal.signal(signal.SIGINT, signal.SIG_IGN)  # a late Stop must not break off what follows
    finish()
    if mistake:
        print("\x01mistake " + json.dumps(mistake), flush=True)
    sys.stdout.flush()
    os._exit(1 if mistake else 0)


if __name__ == "__main__":
    main()
