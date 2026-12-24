"""Island: a few plain words for lights, motors, sensors and robots.

The same program runs in the simulator of Island Studio, on a Jetson or Raspberry Pi, and on Luma-1:

    from island import *

    led = LED(13)
    while True:
        led.toggle()
        wait(0.5)
"""

import re as _re

try:
    import _island_simulator as _board  # the simulator inside Studio
except ImportError:
    from . import _gpio as _board  # a real computer with pins

from .robots import robot

__all__ = [
    "LED",
    "AnalogSensor",
    "Button",
    "Buzzer",
    "ColorLED",
    "DigitalSensor",
    "DistanceSensor",
    "Motor",
    "Output",
    "Screen",
    "Servo",
    "dim_pin",
    "every",
    "measure_pin",
    "number",
    "plot",
    "read_line",
    "read_pin",
    "robot",
    "say",
    "scale",
    "seconds",
    "typed",
    "wait",
    "write_pin",
]  # fmt: skip


def _words(x):
    """Numbers read the same as on an Arduino: two digits after the point."""
    return f"{x:.2f}" if isinstance(x, float) else str(x)


def _percent(x, low=0):
    return max(low, min(100, float(x)))


# ---- things that do something


class Output:
    """Anything you switch on and off."""

    def __init__(self, pin):
        self.pin = str(pin)
        self.level = 0.0

    def on(self):
        """Switches it on."""
        self.dim(100)

    def off(self):
        """Switches it off."""
        self.dim(0)

    def toggle(self):
        """Switches it over: on when it was off, off when it was on."""
        self.dim(0 if self.level else 100)

    def dim(self, percent):
        """0 is off, 100 is full power."""
        self.level = _percent(percent) / 100
        _board.write(self.pin, self.level)

    @property
    def is_on(self):
        """True while it is on."""
        return self.level > 0


class LED(Output):
    """led = LED(32), then led.on(), led.off(), led.toggle(), led.dim(30)"""


class ColorLED:
    """light = ColorLED(15, 32, 33), then light.color(100, 50, 0)"""

    def __init__(self, red, green, blue):
        self.pins = str(red), str(green), str(blue)

    def color(self, red, green, blue):
        """Red, green and blue in percent."""
        for pin, level in zip(self.pins, (red, green, blue)):
            _board.write(pin, _percent(level) / 100)

    def off(self):
        """Switches all three colours off."""
        self.color(0, 0, 0)


class Buzzer:
    """buzzer = Buzzer(15), then buzzer.play(440, 0.5)"""

    def __init__(self, pin):
        self.pin = str(pin)

    def play(self, pitch, seconds):
        """Plays one tone and waits until it is over."""
        self.start(pitch)
        wait(seconds)
        self.stop()

    def start(self, pitch):
        """Starts a tone and goes on at once. The pitch is in Hz."""
        _board.tone(self.pin, float(pitch))

    def stop(self):
        """Silence."""
        _board.tone(self.pin, 0)


class Servo:
    """arm = Servo(33), then arm.turn(90)"""

    def __init__(self, pin):
        self.pin = str(pin)
        self.angle = None

    def turn(self, angle):
        """Turns to an angle from 0 to 180 and holds it."""
        self.angle = max(0, min(180, float(angle)))
        _board.servo(self.pin, 544 + self.angle / 180 * (2400 - 544))


class Motor:
    """wheel = Motor(32, 33), then wheel.run(50), wheel.run(-50), wheel.stop()"""

    def __init__(self, in1, in2):
        self.in1, self.in2 = str(in1), str(in2)

    def run(self, speed):
        """100 is full speed forward, -100 is full speed back."""
        speed = _percent(speed, -100) / 100
        _board.write(self.in1, max(0, speed))
        _board.write(self.in2, max(0, -speed))

    def stop(self):
        """Stops the motor."""
        self.run(0)


class Screen:
    """screen = Screen(), then screen.show(1, "Hello")"""

    def show(self, line, text):
        """Writes on line 1 or 2, up to 16 letters."""
        _board.show(int(line), _words(text)[:16])

    def clear(self):
        """Empties both lines."""
        self.show(1, "")
        self.show(2, "")


# ---- things that notice something


class Button:
    """button = Button(11), then: if button.pressed: ..."""

    def __init__(self, pin):
        self.pin = str(pin)

    @property
    def pressed(self):
        """True while somebody holds the button down."""
        return not _board.read(self.pin, True)


class DigitalSensor:
    """line = DigitalSensor(22), then: if line.on: ..."""

    def __init__(self, pin):
        self.pin = str(pin)

    @property
    def on(self):
        """True while the sensor notices something."""
        return bool(_board.read(self.pin, False))


class AnalogSensor:
    """knob = AnalogSensor("A0", 0, 100), then knob.value

    `volts` are the voltages at the lowest and the highest value. Leave it out if the sensor uses the full range."""

    def __init__(self, pin, low=0, high=100, volts=None):
        self.pin, self.low, self.high, self.volts = str(pin), low, high, volts

    @property
    def value(self):
        """What it measures now, between low and high."""
        share = _board.measure(self.pin)
        if self.volts:
            a, b = self.volts
            share = (share * _board.volts() - a) / (b - a)
        return self.low + share * (self.high - self.low)


class DistanceSensor:
    """eyes = DistanceSensor(16, 18), then eyes.distance in centimetres"""

    def __init__(self, trig, echo):
        self.trig, self.echo = str(trig), str(echo)

    @property
    def distance(self):
        """Centimetres to the nearest thing in front. 400 when it sees nothing."""
        return _board.distance(self.trig, self.echo)


# ---- single pins


def write_pin(pin, on):
    """Turns a pin on (True) or off (False)."""
    _board.write(str(pin), 1.0 if on else 0.0)


def dim_pin(pin, percent):
    """Dims a pin, from 0 to 100 percent."""
    _board.write(str(pin), _percent(percent) / 100)


def read_pin(pin):
    """True when there is a voltage on the pin."""
    return bool(_board.read(str(pin), False))


def measure_pin(pin):
    """0 for no voltage, up to 1023 (Arduino Uno) or 4095 (ESP32) for full voltage."""
    return round(_board.measure(str(pin)) * _board.steps())


# ---- time


def wait(seconds):
    """Does nothing for a while. Everything that is on stays on."""
    _board.wait(max(0.0, float(seconds)))


def seconds():
    """Seconds since the program started."""
    return _board.seconds()


_timers = {}


def every(name, seconds):
    """True once every so many seconds. Give each timer its own name: if every("blink", 0.5): ..."""
    now = _board.seconds()
    if now - _timers.setdefault(name, 0.0) < seconds:
        return False
    _timers[name] = now
    return True


# ---- words and numbers


def say(*words):
    """Writes a line in the Console."""
    print(*(_words(w) for w in words), flush=True)


def plot(*pair, **values):
    """Draws values in the Plotter: plot("distance", 12) or plot(left=3, right=5)"""
    if pair:
        values = {pair[0]: pair[1]}
    print(",".join(f"{str(k).replace(',', ' ').replace(':', ' ')}:{float(v):.4g}" for k, v in values.items()), flush=True)


def typed():
    """True when a line typed in the Console is waiting."""
    return bool(_board.typed())


def read_line():
    """The next line typed in the Console. Waits for one if there is none."""
    return str(_board.read_line())


def number(text):
    """The number at the start of a text, or 0."""
    m = _re.match(r"\s*[-+]?(\d+\.?\d*|\.\d+)", str(text))
    return float(m[0]) if m else 0.0


def scale(x, a, b, c, d):
    """Stretches x from the range a to b into the range c to d."""
    return c + (x - a) * (d - c) / (b - a)
