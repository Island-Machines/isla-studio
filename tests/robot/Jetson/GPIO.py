"""A stand-in for the pins of a Jetson Orin Nano. It writes down what a program does with them.

It is as awkward as the library of NVIDIA: an output begins with HIGH unless the program says otherwise, only pins 15, 32
and 33 can pulse and not slower than 13 times a second, pins have no resistors of their own, and at the end it lets go of
every pin as it is, also of one that is on."""

import os
import time
import warnings

BOARD, OUT, IN, LOW, HIGH, PUD_OFF, PUD_UP = "BOARD", "out", "in", 0, 1, "free", "up"
_file = open(os.path.expanduser("~/pins.txt"), "a", buffering=1)
_mode = None
_pins = {}  # pin: its level, None for an input, or its PWM object
_sent = 0.0


def _note(*words):
    print(*words, file=_file)


def setwarnings(on):
    pass


def setmode(mode):
    global _mode
    assert mode == BOARD
    _mode = mode


def _check(pin):
    if not _mode:
        raise RuntimeError("Please set pin numbering mode using GPIO.setmode(GPIO.BOARD)")
    if pin in (1, 2, 4, 6, 9, 14, 17, 20, 25, 30, 34, 39) or pin > 40:
        raise ValueError(f"Channel {pin} is invalid")


def setup(pin, way, initial=None, pull_up_down=None):
    _check(pin)
    if pull_up_down is not None:
        warnings.warn("Jetson.GPIO ignores setup()'s pull_up_down parameter")
    _pins[pin] = None if way == IN else HIGH if initial is None else initial
    _note(pin, way, *([] if way == IN else [_pins[pin]]))


def output(pin, level):
    global _sent
    if _pins.get(pin) not in (LOW, HIGH):
        raise RuntimeError("The GPIO channel has not been set up as an OUTPUT")
    _pins[pin] = level
    _note(pin, level)
    if level == LOW:
        _sent = time.perf_counter()


def input(pin):
    """Pin 11 hears an echo from 20 cm away. All others have no voltage."""
    if pin not in _pins:
        raise RuntimeError("You must setup() the GPIO channel first")
    return HIGH if pin == 11 and 0.0002 < time.perf_counter() - _sent < 0.0002 + 20 * 58e-6 else LOW


class PWM:
    def __init__(self, pin, hz):
        _check(pin)
        if pin not in (15, 32, 33):
            raise ValueError(f"Channel {pin} is not a PWM")
        if pin in _pins:
            _let_go(pin)
        self.pin, self.on = pin, False
        self.ChangeFrequency(hz)
        _pins[pin] = self

    def __del__(self):
        if _pins.get(self.pin) is self:
            self.stop()

    def start(self, percent):
        self.on, self.percent = True, percent
        _note(self.pin, f"{self.hz:g} Hz {percent:.1f} %")

    def ChangeFrequency(self, hz):
        if not 12.5 <= hz:
            raise OSError(22, "Invalid argument")
        self.hz = hz
        if self.on:
            self.start(self.percent)

    def ChangeDutyCycle(self, percent):
        self.start(percent)

    def stop(self):
        self.on = False
        _note(self.pin, "off")


def _let_go(pin):
    if _pins.pop(pin) == HIGH:
        _note(pin, "is left on")


def cleanup():
    global _mode
    for pin in list(_pins):
        _let_go(pin)
    _mode = None
    _note("the end")
