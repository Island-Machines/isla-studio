# Work on Island Studio

Thank you for helping. You do not have to write code: a clear [report](https://github.com/Island-Machines/island-studio/issues) of what you did, what you expected and what you saw is worth a lot. The most useful reports at the moment come from people who try Studio with real boards, on Windows or on a Mac.

If you made a board, a part, a block or a lesson that others would like, read [how add-ons are written](docs/add-ons.md). Things for everybody live in the folder `packs`.

## Set up

You need [Node.js](https://nodejs.org) 22.18 or newer, and Python 3 for some of the tests.

```sh
git clone https://github.com/Island-Machines/island-studio.git
cd island-studio
npm ci
npm run dev
```

| Command            | What it does                                                      |
| ------------------ | ----------------------------------------------------------------- |
| `npm run dev`      | Starts Studio. The window follows your changes                    |
| `npm run check`    | Checks the types and the formatting                               |
| `npm run format`   | Puts the formatting right                                         |
| `npm test`         | Runs all tests without a window                                   |
| `npm run build`    | Builds Studio into `out`                                          |
| `npm run test:app` | Opens the real window and uses it like a beginner. Build first    |
| `npm run package`  | Makes the installer for your system in `dist`                     |
| `npm run schema`   | Writes `docs/pack.schema.json` again after a change to the format |
| `npm run pictures` | Takes the pictures for the guides again. Build first              |

The tests that compile for an Arduino need `arduino-cli` with the core `arduino:avr`. Without it they are skipped. No test needs a real board, and none moves a real robot.

To try things without touching your own projects, give Studio another home: set `ISLAND_STUDIO_HOME` to an empty folder before you start it.

## Where things are

| Folder       | What is in it                                                                                            |
| ------------ | -------------------------------------------------------------------------------------------------------- |
| `packs`      | Everything Studio offers: blocks, parts, boards, robots, worlds, lessons. No program code                |
| `src/shared` | The format of packs and projects, and the generator that turns blocks into code                          |
| `src/sim`    | The simulator: pins and parts, the chip of the Uno and Mega, Python, robots                              |
| `src/ui`     | The window                                                                                               |
| `src/main`   | What needs the computer: files, the Arduino tools, USB, connections to other computers                   |
| `python`     | The library `island` for programs, and `run.py`, which looks after a program on a Jetson or Raspberry Pi |
| `tests`      | The tests. `tests/robot` has stand-ins for pins and for Luma-1                                           |

A program takes this way:

```mermaid
flowchart LR
  B[Blocks] --> G[Generator] --> P[Python] --> S[Simulator]
  G --> C[Arduino C++]
  E[Your own code] --> P
  E --> C
  C -->|Uno, Nano, Mega| S
  C --> U[Board on USB]
  P --> J[Jetson, Raspberry Pi, Luma-1]
```

## What we care about

- **One way for everything.** Built-in things and add-ons use the same format and the same code. If a new board needs an exception in the program, the format is missing something. Change the format.
- **Plain words.** Write for a twelve-year-old who reads English as a second language. A message says what happened and what to do next.
- **Every button answers.** If something has to be done first, the click says so. No button does nothing.
- **Colours mean something.** The colour of a block says what it does. The rest of the window has one accent colour.
- **Real things stay safe.** A change to `src/main/computer.ts`, `python/run.py` or `python/island/_luma.py` needs a test with the stand-ins. Stopping a robot must always work.
- **Say what you tried.** If something was tested only in the simulator, write that.

## Send a change

1. Make one change at a time, with a test if there is something to get wrong.
2. Run `npm run check` and `npm test`.
3. Open a pull request and say in a few words what is better now.

By sending a change you agree that it is published under the [MIT license](LICENSE).
