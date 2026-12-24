# How add-ons are written

An add-on brings new boards, parts, blocks, worlds, examples and lessons into Studio. **Everything that comes with Studio is written in the same way.** Nothing is reserved for us: look into the folder [`packs`](../packs) and copy what you like.

Most people never need this page, because **Add-ons**, **Make your own** writes the file for them. Read on if you would like to add a picture, a robot or a lesson, or if you simply prefer typing.

- [A small add-on](#a-small-add-on)
- [Try it and share it](#try-it-and-share-it)
- [The code of a block](#the-code-of-a-block)
- [Blocks](#blocks)
- [Parts](#parts)
- [Boards](#boards)
- [Robots and worlds](#robots-and-worlds)
- [Examples and lessons](#examples-and-lessons)

## A small add-on

An add-on is a folder with a file called `pack.json`. This one is complete. It adds a soil sensor and a block that reads it:

```json
{
  "$schema": "https://raw.githubusercontent.com/Island-Machines/island-studio/main/docs/pack.schema.json",
  "format": 1,
  "id": "garden",
  "name": "Garden",
  "version": "1.0.0",
  "author": "Ada",
  "about": "Tells you when a plant is thirsty.",
  "parts": [
    {
      "id": "soil-sensor",
      "name": "Soil sensor",
      "kind": "analog",
      "wiring": "VCC to 5V, GND to GND, AO to the pin.",
      "pins": { "pin": { "name": "Pin", "needs": "analog" } },
      "unit": "%",
      "min": 0,
      "max": 100,
      "start": 60,
      "arduino": { "declare": "const int {id} = {pin};" },
      "python": { "declare": "{id} = AnalogSensor({pin}, 0, 100)" }
    }
  ],
  "blocks": [
    {
      "id": "moisture",
      "text": "moisture of {sensor} in %",
      "category": "parts/sensors",
      "shape": "value",
      "gives": "number",
      "inputs": { "sensor": { "type": "part", "part": "soil-sensor" } },
      "arduino": "analogRead({sensor}) * 100.0 / {steps}",
      "python": "{sensor}.value",
      "help": "0 is dry, 100 is wet."
    }
  ]
}
```

The first line lets editors such as VS Code complete the names for you and mark mistakes while you type.

| Field                                                                      | What goes in                                                                        |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `format`                                                                   | Always `1`                                                                          |
| `id`                                                                       | The short name: small letters, digits and hyphens. Choose one that nobody else uses |
| `name`, `about`, `author`, `website`, `license`                            | For the person who decides whether to add it                                        |
| `version`                                                                  | Three numbers, such as `1.2.0`. Raise it when you change something                  |
| `categories`, `boards`, `parts`, `blocks`, `worlds`, `examples`, `lessons` | The things it brings. Leave out what you do not need                                |

Every thing has an `id` too. Together they make its full name: this part is `garden/soil-sensor`. Inside the same add-on `soil-sensor` is enough. Things of other add-ons need the full name, such as `parts/sensors` in the example.

## Try it and share it

1. In Studio, open **Add-ons**, press **Import** and choose your `pack.json`. For a folder with pictures or models, put the whole content into a zip file and give it the ending `.islandpack`.
2. If something is wrong, Studio names the place and says what it expects there.
3. Change it with **Edit as text**. When you save, open projects use the new version at once.
4. Press the share button beside it. You get one `.islandpack` file for others.

The checks of this repository also run every block that is in `packs` through the Arduino compiler. If you think that your add-on is useful to everybody, [suggest it](../CONTRIBUTING.md).

## The code of a block

`arduino` and `python` say what a thing writes into the program. Give both if you can: the simulator runs blocks as Python on every board. A block without Python works on the real board only.

In the simplest case it is one text. If more is needed, it is a list of places:

| Place       | What goes in                                                                             | Written                            |
| ----------- | ---------------------------------------------------------------------------------------- | ---------------------------------- |
| `code`      | The line or lines of the block                                                           | Every time                         |
| `include`   | Arduino: header files, such as `"Servo.h"`. Python: whole lines, such as `"import math"` | Once                               |
| `library`   | Names from the Arduino library list. Studio installs them                                |                                    |
| `declare`   | Lines above the program, such as `Servo {id};`                                           | Once                               |
| `setup`     | Lines that run once at the start                                                         | Once                               |
| `functions` | A list of functions, one text for each                                                   | Once, however many blocks bring it |

Words in braces are replaced:

| In the text               | Becomes                                                                           |
| ------------------------- | --------------------------------------------------------------------------------- |
| `{angle}`                 | What is in the slot called `angle`. Brackets are added only where they are needed |
| `{angle:whole}`           | The same as a whole number. Also `:float`, `:long` and `:text`                    |
| `{sensor}`                | The name of the part in the program                                               |
| `{sensor.trig}`           | Its pin called `trig`                                                             |
| `{do}`, alone in its line | The blocks inside this block, moved in by one step                                |
| `{volts}`, `{steps}`      | The voltage of the board, and its highest `analogRead` value                      |
| `{#}`                     | A number that is different for every use, for names of your own                   |

In a part, `{id}` is its name in the program, `{name}` is what the person called it, and every pin has its own word, such as `{pin}`.

## Blocks

| Field      | What goes in                                                                                                                                                                  |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `text`     | What the block says. Every `{word}` is a slot, described under `inputs`                                                                                                       |
| `category` | Where it is found: one of your own, or `core/control`, `core/logic`, `core/math`, `core/text`, `core/variables`, `core/pins`, `parts/lights`, `parts/motors`, `parts/sensors` |
| `shape`    | `action` hangs in the program, `value` fits into a slot, `end` has nothing below it. Left out: `action`                                                                       |
| `gives`    | For a value: `number`, `whole`, `text`, `boolean`, or `same` as what goes in                                                                                                  |
| `help`     | Appears when somebody holds the pointer over the block                                                                                                                        |
| `boards`   | Shows the block only for these boards, such as `["rover/rover"]`                                                                                                              |

The slots:

| `type`           | What the person sees                                                  | More fields                                                                            |
| ---------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `number`, `text` | A field to type in, or to drop a value on                             | `default`                                                                              |
| `any`            | The same, takes both                                                  | `default`                                                                              |
| `boolean`        | A six-sided gap for a condition                                       |                                                                                        |
| `choice`         | A list                                                                | `options`, each with `text` and `value`, and `python` if the word is another one there |
| `part`           | A list of the parts on the board. Dragging the block in adds the part | `part`, such as `parts/servo`                                                          |
| `pin`            | A list of the pins that can do the job                                | `needs`, as below                                                                      |
| `variable`       | A list of the variables                                               | `default`, and `gets` for what the block puts in                                       |
| `blocks`         | Room for other blocks                                                 |                                                                                        |

A category of your own has an `id`, a `name` and a `colour`. The colours have a meaning, so that every add-on feels familiar: `red` does something, `orange` steers the program, `yellow` senses, `green` decides, `grey` is for numbers and pins, `brown` for words and variables, `white` for blocks people make themselves.

## Parts

The `kind` tells the simulator what the part does and how to draw it:

| `kind`     | Pins it needs          | In the simulator                                 |
| ---------- | ---------------------- | ------------------------------------------------ |
| `light`    | any one                | Shines, also dimmed                              |
| `rgb`      | `red`, `green`, `blue` | Mixes a colour                                   |
| `sound`    | any one                | You hear it                                      |
| `servo`    | any one                | Turns to an angle                                |
| `motor`    | `in1`, `in2`           | Turns forward and back                           |
| `output`   | any one                | On or off                                        |
| `screen`   | `sda`, `scl`           | Shows two lines of text                          |
| `button`   | any one                | You press it                                     |
| `digital`  | any one                | You switch it: sees something, or not            |
| `analog`   | any one                | A slider from `min` to `max`                     |
| `distance` | `trig`, `echo`         | A slider in centimetres, or the walls of a world |
| `other`    | any                    | Nothing. For parts that only need code           |

In `wiring` you say how to connect the real thing. `weakWiring` says it for boards with `weakPins`, if it is different there.

A pin can say what it `needs`: `digital`, `input`, `pwm`, `analog`, `sda` or `scl`. Studio then offers only pins that can do it. For `analog`, two `volts` say what the sensor gives at `min` and at `max`. Without them, it is from 0 to the full voltage of the board.

## Boards

The shortest way is **Make your own**, **A board**, and then **Edit as text** for the fine points.

| Field                     | What goes in                                                                                                                       |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `language`                | `arduino` or `python`                                                                                                              |
| `arduino.fqbn`            | The Arduino name of the board, such as `arduino:avr:leonardo`                                                                      |
| `arduino.url`             | The address for the Boards Manager, if the board is not in the list of Arduino itself                                              |
| `arduino.plug`            | What helps when the board does not show up, such as a button to hold or a driver. Studio says it while it finds no board           |
| `pins.top`, `pins.bottom` | The pins of both edges, from left to right. First the label, then what the pin can do: `"9 pwm"`, `"A4 analog sda"`, `"GND power"` |
| `volts`, `analogMax`      | Such as `3.3` and `4095`                                                                                                           |
| `weakPins`                | `true` if the pins give a signal but too little current for an LED, as on a Jetson                                                 |
| `parts`                   | What is built in, such as the light on the board                                                                                   |
| `chip`                    | `atmega328p` or `atmega2560`, if it has one of these. The simulator then runs its real machine code                                |
| `picture`                 | An SVG, PNG or WebP file for the card on Home. Left out: Studio draws the board                                                    |
| `looks`                   | The size of the board and the shapes on it, in millimetres, for that drawing                                                       |

Words for pins: `pwm`, `analog`, `sda`, `scl` and `serial` are abilities. `input` means that it can only listen. `only` means that it can do nothing but what is listed. `careful` means that it has another job too, so Studio offers it last. `power` is not a pin for programs. If the pins of a board have numbers, the number comes first and the name after a colon: `"9:GND power"`.

## Robots and worlds

A robot is a board with a field `robot`. Its `model` is a [MuJoCo](https://mujoco.readthedocs.io/en/stable/XMLreference.html) file. The one rule: **an actuator or a site with the name of a part belongs to that part.** When the program runs the part `left_motor`, the actuator `left_motor` turns. The part `eyes` measures from the site `eyes`. See [`packs/rover`](../packs/rover) for a small, complete one.

A world has a `start`, `boxes` and a `line`, all in metres:

```json
{
  "id": "two-walls",
  "name": "Two walls",
  "start": [0, 0, 90],
  "boxes": [
    { "at": [0, 1], "size": [1, 0.04, 0.3] },
    { "at": [0.5, 0.5], "size": [0.04, 1, 0.3] },
    { "at": [-0.3, 0.4], "size": [0.1, 0.1, 0.1], "loose": true }
  ]
}
```

A `loose` box can be pushed around.

## Examples and lessons

Both point to a folder in the add-on with a complete project. The easiest way to get one: build it in Studio, press its name, choose **Show the folder**, and copy that folder.

A lesson also has `steps`, a `hint`, a text for when it is `done`, and `goals`. Studio ticks off a goal as soon as it is true:

| Goal                                             | Is reached when                                                   |
| ------------------------------------------------ | ----------------------------------------------------------------- |
| `{ "uses": "core/repeat" }`                      | The program contains this block                                   |
| `{ "part": "lamp", "changes": 6 }`               | The part has switched six times                                   |
| `{ "part": "arm", "reaches": 175, "within": 8 }` | The part comes this close to a value                              |
| `{ "says": "Hello" }`                            | The console shows this text                                       |
| `{ "robot": "distance", "atLeast": 0.5 }`        | The robot is half a metre from its start. `turned` counts degrees |

Good lessons are short. Let the project begin with something that runs but is not finished, and make sure that no goal is reached before the person has done something.
