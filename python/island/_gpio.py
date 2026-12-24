"""Pins of a Jetson or Raspberry Pi, numbered by their place on the 40-pin header.

Tried with the GPIO libraries that a Jetson and a Raspberry Pi 5 use, but not on real hardware yet."""

import contextlib
import io
import os
import queue
import re
import sys
import threading
import time

_start = time.monotonic()
_gpio = None
_ready = {}  # pin: "in", "out" or its PWM object
_pitch = {}  # pin: how often it goes on and off in a second
_over = False
_bus = None
lines = None  # typed lines; run.py puts its own queue here


class PinError(Exception):
    pass


def _load():
    try:
        with open("/proc/device-tree/compatible") as f:
            if re.search("p3767-000[345]", f.read()):  # JetPack 6.2.1 brings a library that does not know the Super
                os.environ.setdefault("JETSON_MODEL_NAME", "JETSON_ORIN_NANO")
    except OSError:
        pass
    try:
        with contextlib.redirect_stderr(io.StringIO()):  # it has doubts about every board that is newer than itself
            import Jetson.GPIO as g
    except ImportError:
        try:
            import RPi.GPIO as g
        except ImportError:
            raise PinError(
                "This computer has no library for its pins. On a Jetson, run: sudo apt install python3-jetson-gpio. "
                "On a Raspberry Pi, run: sudo apt install python3-rpi-lgpio"
            ) from None
    g.setwarnings(False)
    g.setmode(g.BOARD)
    return g


def _pins():
    """Loads the GPIO library the first time a pin is used, so that programs without pins run everywhere."""
    global _gpio
    if _over:
        raise PinError("The program has ended.")
    if _gpio is None:
        try:
            _gpio = _load()
        except PinError:
            raise
        except Exception as e:  # the libraries are no more precise than this
            old = "sudo pip3 install --upgrade Jetson.GPIO"
            locked = "sudo usermod -aG gpio $USER, and restart it"
            raise PinError(
                f"The pins cannot be used: {str(e).split('. ')[0]}. "
                f"At that computer, run: {old if 'model' in str(e) else locked}"
            ) from e
    return _gpio


def _on_jetson():
    return _pins().__name__.startswith("Jetson")


def _number(pin):
    if not str(pin).isdigit():
        raise PinError(f"Pin {pin} cannot be used here. Use a number from 1 to 40, its place on the header.")
    return int(pin)


def _silent(n, e):
    more = "" if _on_jetson() else " A Raspberry Pi 5 also needs: sudo apt install python3-rpi-lgpio"
    return PinError(f"Pin {n} does not answer ({e}). Perhaps another program is using it.{more}")


def _setup(n, *way, **more):
    g = _pins()
    try:
        g.setup(n, *way, **more)
    except ValueError:  # what the GPIO libraries say about pins that are not theirs
        raise PinError(f"Pin {n} cannot be used by a program. It carries power, or the computer keeps it for itself.") from None
    except Exception as e:  # a Raspberry Pi has a kind of its own
        raise _silent(n, e) from e


def _pulse(pin, hz, percent):
    """Switches a pin on and off by itself: for dimming, motors, servos and tones."""
    g, n = _pins(), _number(pin)
    pwm = _ready.get(n)
    if pwm in (None, "in", "out"):
        if not _on_jetson():  # there the PWM chip takes over the pin, and setting it up before is in its way
            _setup(n, g.OUT, initial=g.LOW)
        try:
            pwm = g.PWM(n, hz)
        except ValueError as e:
            with contextlib.redirect_stderr(io.StringIO()):  # NVIDIA's half-made object complains when it goes
                e.__traceback__ = None
            raise PinError(
                f"Pin {n} cannot dim, play tones or move a servo. On a Jetson Orin Nano use pin 15, 32 or 33, "
                "and switch PWM on for it with: sudo /opt/nvidia/jetson-io/jetson-io.py"
            ) from e
        except Exception as e:
            raise _silent(n, e) from e
        pwm.start(percent)
        _ready[n], _pitch[n] = pwm, hz
        return
    if percent and hz != _pitch[n]:  # every new pitch makes a short gap
        pwm.ChangeFrequency(hz)
        _pitch[n] = hz
    pwm.ChangeDutyCycle(percent)


def write(pin, level):
    g, n = _pins(), _number(pin)
    if 0 < level < 1 or _ready.get(n) not in (None, "in", "out"):
        return _pulse(pin, 1000, level * 100)
    level = g.HIGH if level else g.LOW
    if _ready.get(n) == "out":
        g.output(n, level)
    else:
        _setup(n, g.OUT, initial=level)  # left out, a Jetson begins with HIGH
        _ready[n] = "out"


def tone(pin, hz):
    # A Jetson cannot go below 13 Hz, and a Raspberry Pi not above 10000.
    _pulse(pin, min(10000, max(20, hz)), 50 if hz > 0 else 0)


def servo(pin, us):
    _pulse(pin, 50, us / 200)


def _listen(n, pullup=False):
    g = _pins()
    if _ready.get(n) != "in":
        # The pins of a Jetson have no resistors to switch on, and its library complains when it is asked for them.
        _setup(n, g.IN, **({} if _on_jetson() else {"pull_up_down": g.PUD_UP if pullup else g.PUD_OFF}))
        _ready[n] = "in"


def read(pin, pullup):
    n = _number(pin)
    _listen(n, pullup)
    return _pins().input(n) == _pins().HIGH


def measure(pin):
    raise PinError("The pins of this computer cannot measure a voltage. Use an Arduino, ESP32 or Pico for knobs and light sensors.")


def volts():
    return 3.3


def steps():
    return 1


def distance(trig, echo):
    """Times the echo of an HC-SR04 in centimetres. 400 when nothing comes back."""
    g, t, e = _pins(), _number(trig), _number(echo)
    _listen(e)
    write(trig, 0)
    time.sleep(0.00001)
    g.output(t, g.HIGH)
    time.sleep(0.00001)
    g.output(t, g.LOW)
    give_up = time.perf_counter() + 0.03
    while g.input(e) == g.LOW:
        if time.perf_counter() > give_up:
            return 400.0
    start = time.perf_counter()
    while g.input(e) == g.HIGH:
        if time.perf_counter() > give_up:
            return 400.0
    return max(2.0, min(400.0, (time.perf_counter() - start) * 1e6 / 58))


def _send(byte, letter):
    """One byte for the text screen, in two halves. Bit 0 says letter, bit 2 is the clock, bit 3 the light behind it."""
    for half in (byte & 0xF0, byte << 4 & 0xF0):
        for clock in (0, 4, 0):
            _bus.write_byte(0x27, half | 8 | clock | letter)
            time.sleep(0.00005)


def _screen():
    try:
        from smbus2 import SMBus
    except ImportError:
        try:
            from smbus import SMBus
        except ImportError:
            raise PinError("The screen needs one more library. Run: sudo apt install python3-smbus2") from None
    return SMBus(7 if _on_jetson() else 1)  # what pins 3 and 5 are on a Jetson Orin Nano and on a Raspberry Pi


def show(line, text):
    global _bus
    try:
        if _bus is None:
            _bus = _screen()
            time.sleep(0.05)
            for start in (0x33, 0x32, 0x28, 0x0C, 0x06, 0x01):
                _send(start, 0)
                time.sleep(0.005)
        _send(0x80 | (0x40 if line == 2 else 0), 0)
        for letter in text.ljust(16):
            _send(ord(letter) if ord(letter) < 128 else ord("?"), 1)
    except OSError as e:
        _bus = None  # it has to start again
        raise PinError(f"The text screen does not answer ({e}). Check its four wires, and that I2C is switched on.") from e


def wait(seconds):
    time.sleep(seconds)


def seconds():
    return time.monotonic() - _start


def _typed():
    global lines
    if lines is None:  # started by hand in a terminal, without run.py
        lines = queue.Queue()

        def listen():
            for line in sys.stdin:
                lines.put(line.rstrip("\n"))

        threading.Thread(target=listen, daemon=True).start()
    return lines


def typed():
    return not _typed().empty()


def read_line():
    return _typed().get()


def cleanup():
    """Everything off, for good."""
    global _over
    _over = True
    if _gpio is None:
        return
    time.sleep(0.05)  # a program that refuses to end may be in the middle of switching something on
    for n, use in list(_ready.items()):
        with contextlib.suppress(Exception):  # the others must still go off
            if use == "out":
                _gpio.output(n, _gpio.LOW)  # a Jetson only lets go of a pin, and that may leave it on
            elif use != "in":
                use.stop()
    _gpio.cleanup()
