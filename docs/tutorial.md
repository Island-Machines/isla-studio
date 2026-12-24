# Tutorial

This takes you from a blinking light to a robot that finds its own way, and then to boards and blocks of your own. All you need is a computer: everything runs in the simulator, and the text tells you when real hardware comes in.

1. [Open Studio](#1-open-studio)
2. [Make a light blink](#2-make-a-light-blink)
3. [Run it on a real Arduino](#3-run-it-on-a-real-arduino)
4. [Read a sensor and draw a curve](#4-read-a-sensor-and-draw-a-curve)
5. [Drive a robot](#5-drive-a-robot)
6. [Give a few blocks a name](#6-give-a-few-blocks-a-name)
7. [Write code](#7-write-code)
8. [Walk with Luma-1](#8-walk-with-luma-1)
9. [Add your own blocks, parts and boards](#9-add-your-own-blocks-parts-and-boards)
10. [Share what you made](#10-share-what-you-made)
11. [When something goes wrong](#11-when-something-goes-wrong)

## 1. Open Studio

![The Home screen with the boards and robots](images/home.png)

On the left are five places:

| Place        | What it is for                                               |
| ------------ | ------------------------------------------------------------ |
| **Home**     | Start something new, or open one of your projects            |
| **Program**  | Build the project that is open, and run it                   |
| **Learn**    | Eleven short lessons, and finished programs to take apart    |
| **Add-ons**  | Boards, parts, blocks and Arduino libraries                  |
| **Settings** | Light or dark, text size, the computers your programs run on |

Everything saves itself. Your projects are ordinary folders in `Island Studio/Projects` in your home folder.

**Do you like to be led by the hand?** Open **Learn** and begin with _Make a light blink_. Each lesson tells you what to do and ticks off every goal you reach.

![A lesson beside a program](images/lesson.png)

## 2. Make a light blink

1. On **Home**, press **Arduino Uno**. Give the project a name, choose **Blocks** and press **Start**.
2. A small program is waiting for you. Press **Run**. The light on the board blinks, and in the program you see which block runs at this moment.
3. Read it from top to bottom: **when the program starts**, do this **forever**: **switch Board LED over**, then **wait 0.5 seconds**. Everything you hang under the start block runs in this order.
4. Change the 0.5 to 0.1 and press **Run** again.
5. Now add something of your own. Open **Lights and sound** and drag **play C4 on Buzzer for 0.5 seconds** under the wait block. A buzzer appears beside the board by itself. Run it, and you hear it.

Two things are worth trying now:

- **Slow**, above the board, runs the program in slow motion.
- **Code**, below the program, shows the same program as Arduino C++. It changes with every block you move.

Press **Stop** when you have seen enough. To find a block without opening the lists, type a word into **Find a block**. To throw a block away, drag it into the bin.

## 3. Run it on a real Arduino

1. The first time, open the list next to **Stop**, which says **Simulator**, and choose **Get the tools for the Arduino Uno**. That needs an internet connection and takes a few minutes. After that, Studio works offline.
2. Connect the board with a USB cable. Studio tells you when it sees it. Press **Run programs on it**, or choose the board in the same list.
3. Press **Run**.

Studio translates the program, sends it to the board and shows what it says in the **Console**. The program stays on the board, also after you unplug it. It starts again whenever the board gets power.

**Stop** puts an empty program on the board, so that nothing keeps moving.

> Choose **Simulator** in the same list to go back. A good habit: try it there first, then on the real thing.

A new Raspberry Pi Pico needs one thing more: hold its button **BOOTSEL** while you plug it in. It then shows up as **UF2 Board**. After its first program you can leave the button alone.

## 4. Read a sensor and draw a curve

1. Start a new project for the Arduino Uno. Drag **switch Board LED over** into the bin. The block below it goes along.
2. Press **Add part** on the right and choose **Knob**. Studio picks a pin that can measure and marks it on the board.
3. Press the small plug beside its name. There you read which leg goes where.
4. Put **plot 0 as value** from **Text** inside **forever**, and **wait 1 seconds** from **Control** under it. Change the 1 to 0.1.
5. Drop **position of Knob in %** from **Sensors** on the 0, and write _knob_ in place of _value_.
6. Press **Run**, open the **Plotter** below and move the slider of the knob.

Every name gets its own line with its own scale. You can save the curve as a table for a spreadsheet with the button above the Plotter.

![A curve in the Plotter below a program](images/plotter.png)

All parts work this way: **Button** you can press, **Distance sensor** and **Temperature sensor** have a slider, **LED**, **Servo**, **Motor** and **Text screen** show what they would do. Dragging a block such as **turn LED on** into the program adds the part by itself.

![Parts beside the board, with instructions for connecting one](images/wiring.png)

## 5. Drive a robot

Choose **Rover** on Home. Its motors and sensors are built in, and it has blocks of its own under **Rover**.

![The Rover drives through a maze](images/rover.png)

1. Press **Run**. The program that is there already drives 50 cm forward and turns to the right.
2. Pull **go forward 50 cm** away from the start block. The other block comes along. Hang **repeat 10 times** from **Control** in its place, put your two blocks inside it and change the 10 to 4. Now the Rover drives a square.
3. Choose another world above the robot: **Room**, **Line track** or **Maze**.
4. Turn the view with the mouse. The wheel zooms.

The lessons _Drive without a crash_ and _Follow the line_ show how the Rover uses its sensors. The example _Out of the maze_ puts it all together.

### Build a real one

| You need                                                                 | Connect it to                                        |
| ------------------------------------------------------------------------ | ---------------------------------------------------- |
| Arduino Uno and a chassis with two geared motors and a battery           |                                                      |
| Motor driver with two inputs for each motor, such as a DRV8833 or L9110S | Left motor: pins 5 and 6. Right motor: pins 9 and 10 |
| Distance sensor HC-SR04                                                  | Trig: pin 7. Echo: pin 8                             |
| Two line sensors TCRT5000                                                | Left: pin 2. Right: pin 4                            |
| Buzzer                                                                   | Pin 12                                               |
| LED with a 220 ohm resistor                                              | Pin 3                                                |

Join the grounds of the battery, the driver and the Arduino. The small plug beside each part shows the details. If a wheel turns the wrong way, swap the two wires of its motor.

The Rover has no wheel counters, so it measures a way by time, and every real one is a little different. Tell your program once how fast yours is:

1. Put **my Rover drives 23 cm and turns 190° in a second** at the start of the program.
2. Let it **go forward 100 cm** and measure. If it came 80 cm far, the first number becomes 23 × 80 ÷ 100 = 18.4.
3. Let it **turn right 360°** and do the same with the second number.

## 6. Give a few blocks a name

When you need the same few blocks again and again, make one block out of them:

1. Open **My blocks** and drag **define my block** onto a free place. Change its name, for example to _dance_.
2. Put the moves inside.
3. Open **My blocks** again. Your new block is there. Use it as often as you like.

The gear on the block adds inputs, such as how many times to dance. A block you make this way belongs to its project. Section 9 shows how to make blocks for all projects.

## 7. Write code

There are two ways into code:

- **Continue in code**, above the **Code** view, makes a copy of your project in code. The one with blocks stays as it is.
- Choose **Arduino C++** or **Python** when you start a project.

![An Arduino program in the editor](images/code.png)

|                  | Arduino C++                                               | Python                                                                 |
| ---------------- | --------------------------------------------------------- | ---------------------------------------------------------------------- |
| For              | Arduino, ESP32, Pico, Rover and all compatible boards     | Jetson, Raspberry Pi, Luma-1                                           |
| In the simulator | Runs the real machine code of an Uno, Nano, Mega or Rover | Runs as it is                                                          |
| Libraries        | Everything in the Arduino library list                    | The standard library. On the real computer, everything installed there |

Good to know:

- The editor suggests words while you type. Press `Ctrl+Space` to see all of them.
- `Ctrl+R` compiles an Arduino program without running it. Mistakes appear under **Problems** in plain words. Press one to jump to its line.
- When a program includes a library you do not have, Studio offers to find it. Libraries made by Arduino, such as Servo, come by themselves.
- Numbers printed as `name:value` appear in the **Plotter**, just like in the Arduino IDE.
- The button with the small plus beside `main.ino` or `main.py` adds a file.

This is the whole Python for a blinking light. The same words work in the simulator, on a Jetson and on a Raspberry Pi:

```python
from island import *

led = LED(13)
while True:
    led.toggle()
    wait(0.5)
```

For everything else, the names say what they do. The numbers are pins that can do the job on a Jetson:

|                  |                                                                                                                                               |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Lights and sound | `LED(32)` with `.on()` `.off()` `.toggle()` `.dim(40)`, `ColorLED(15, 32, 33)` with `.color(100, 30, 0)`, `Buzzer(15)` with `.play(440, 0.5)` |
| Motors           | `Servo(33)` with `.turn(90)`, `Motor(32, 33)` with `.run(60)` `.stop()`                                                                       |
| Sensors          | `Button(11).pressed`, `DistanceSensor(16, 18).distance`, `DigitalSensor(22).on`                                                               |
| Words            | `say("Hello", 42)`, `plot(speed=12)`, `read_line()`, `typed()`                                                                                |
| Time             | `wait(1)`, `seconds()`                                                                                                                        |

## 8. Walk with Luma-1

Luma-1 is a humanoid robot, 95 cm tall. In the simulator it keeps its balance with the same trained controller as the real one.

![Luma-1 walks and points with its arm](images/luma.png)

Choose **Luma-1** on Home and open **Luma-1** in the list of blocks:

- **walk 100 cm** goes there and stops. **turn left 90°** turns with small steps, and creeps forward meanwhile.
- **keep walking at …** starts to walk and lets the program go on at once, so that it can do something else on the way.
- **wave**, **move left arm up** and **move … to …°** move its arms.
- **Luma-1 has fallen** tells your program when it needs help.

The same in Python:

```python
from island import *

robot.walk(1)
robot.turn("left", 90)
robot.arm("right", "up")
```

To run a program on a real Luma-1, a Jetson or a Raspberry Pi, read [Jetson, Raspberry Pi and Luma-1](jetson.md).

## 9. Add your own blocks, parts and boards

Open **Add-ons** and press **Make your own**. What you make here appears in all your projects, and works exactly like the built-in ones.

### A block

![The block maker shows the new block and its code](images/block.png)

Choose **A block**. The form opens with a finished example, a block that lets a light blink a few times. Read it from top to bottom:

1. **What the block says** is `blink {led} {times} times`. Every word in braces is a place where something goes in.
2. Below that you say what goes in: `{led}` is **A part on the board**, an **LED**. `{times}` is a **Number**, at first 3.
3. **The code this block writes** is `blink({led}, {times});`
4. **Libraries, setup and functions** holds the rest. Here it is the function `blink`, which does the work.
5. **Python** has the same once more. The simulator uses it, and so do boards that speak Python.

On the right you see the block, and a program that uses it. Press **Save the block**, and you find it under **My blocks** in every project. Then make one of your own: change the words, and the code to go with them.

A block can also give a value back, such as the reading of a sensor. Choose **Gives a value** for that.

### A part

Choose **A part** for a sensor or a motor that is not in the list. Give it a name and choose which part **it works like**. A soil sensor, for example, gives a voltage, just like the light sensor. Studio then knows how to draw it and how to simulate it, and makes a block for it.

### A board

Choose **A board**, type its name, such as _Leonardo_ or _Nano 33_, and press **Search**. Studio looks through all boards of the Arduino world and fills in what it knows. Compare the pins with your board once: Studio offers a pin for a part only if the list says that the pin can do the job. Then press **Add the board**, and it stands on Home beside the others.

For boards of other makers that are not in the search, open **Settings** and put the address from the maker's instructions under **Addresses for boards of other makers**.

### An Arduino library

Press **Arduino libraries** in **Add-ons**, search and install. Then use the library in your code, or in the code of your own blocks.

## 10. Share what you made

| To share                      | Do this                                                    | The other person                                                                     |
| ----------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| A project                     | Press its name above the program, then **Share as a file** | Opens the `.island` file with **Open a file** on Home, or drops it onto the window   |
| Your blocks, parts and boards | In **Add-ons**, press the share button beside your add-on  | Opens the `.islandpack` file with **Import** in Add-ons, or drops it onto the window |

Before an add-on is added, Studio shows who made it and what is in it. Its blocks write code that runs on your boards, so add only what you trust.

If a project needs an add-on that is missing, nothing is lost: Studio says which one, and everything is back in its place when you add it.

Would you like to write a whole add-on, with pictures, robots and lessons? Read [How add-ons are written](add-ons.md).

## 11. When something goes wrong

| What you see                                       | What helps                                                                                                                                                                                |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| My board is not in the list                        | Does the list offer **Get the tools for** your board? Choose that first. Then try another cable, many only charge. Copies of the Uno and Nano may need the driver for a chip called CH340 |
| On Linux: "Your account may not use USB ports yet" | Type `sudo usermod -aG dialout $USER` in a terminal, then log out and in again                                                                                                            |
| "Another program is using this port"               | Close the Arduino IDE, or any other program that talks to the board                                                                                                                       |
| "The board does not answer"                        | Is the project made for this kind of board? Press the project's name and **Change the board** if not                                                                                      |
| An ESP32 or Pico does not take the program         | ESP32: hold its button **BOOT** while Studio sends the program. Pico: unplug it, hold **BOOTSEL** while you plug it in again, and choose **UF2 Board** in the list                        |
| The program does something odd                     | Turn on **Slow** and watch which block lights up. Put **say** where you are not sure                                                                                                      |
| The program does nothing                           | Is every block connected to **when the program starts**? Loose blocks do not run                                                                                                          |
| "This board is missing"                            | The project uses an add-on you do not have. Ask the person you got it from for the `.islandpack` file                                                                                     |
| I moved something to the trash by mistake          | It is in the trash of your computer. Put it back from there                                                                                                                               |

Something else? [Tell us](https://github.com/Island-Machines/island-studio/issues), and describe what you did and what you saw.

## Keys

| Key                         | What it does                                  |
| --------------------------- | --------------------------------------------- |
| `F5` or `Ctrl+Enter`        | Run                                           |
| `Shift+F5` or `Ctrl+.`      | Stop                                          |
| `Ctrl+R`                    | Compile an Arduino program without running it |
| `Ctrl+S`                    | Save now. Studio also saves by itself         |
| `Ctrl+Z` and `Ctrl+Shift+Z` | Undo and redo                                 |

On a Mac, press `Cmd` in place of `Ctrl`.
