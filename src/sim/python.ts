// Runs programs in the simulator. A program blocks its thread, so the host moves time along while it waits.
import type { PyodideInterface } from 'pyodide'
import { fits, pinList } from '../shared/generate.ts'
import type { Bench, Goals } from './bench.ts'
import type { Chip } from './chip.ts'
import type { Robot } from './robot.ts'

/** Memory the window and the running program share. The window cannot send messages to a program that is busy. */
export const LAYOUT = { typedEnd: 0, typedStart: 1, slow: 2, inputs: 8, parts: 64, text: 4096 }
export const memory = (make: typeof SharedArrayBuffer | typeof ArrayBuffer = SharedArrayBuffer) =>
  new make((LAYOUT.inputs + LAYOUT.parts) * 4 + LAYOUT.text)
export const inputsOf = (m: ArrayBufferLike) => new Int32Array(m, LAYOUT.inputs * 4, LAYOUT.parts)
export const flagsOf = (m: ArrayBufferLike) => new Int32Array(m, 0, LAYOUT.inputs)
const textOf = (m: ArrayBufferLike) => new Uint8Array(m, (LAYOUT.inputs + LAYOUT.parts) * 4, LAYOUT.text)

/** Called by the window: hands a typed line to the program. */
export function typeInto(m: ArrayBufferLike, text: string) {
  const [flags, ring] = [flagsOf(m), textOf(m)]
  for (const b of new TextEncoder().encode(text))
    ring[Atomics.add(flags, LAYOUT.typedEnd, 1) % LAYOUT.text] = b
}

export interface Listener {
  text(text: string): void
  frame(line: number): void
}
const TICK = 0.002
const jobs = {
  digital: 'be switched',
  input: 'be read',
  pwm: 'dim, play tones or move a servo',
  analog: 'measure a voltage',
}

export class Host {
  line = 0
  private bench: Bench
  private robot?: Robot
  private goals?: Goals
  private chip?: Chip
  private shared: ArrayBufferLike
  private flags: Int32Array
  private listener: Listener
  private zero = 0
  private drawn = -1
  private looked = 0
  private count = 0
  private out = ''
  private partial: number[] = []
  /** Real time for people. `fast` for tests: time moves only when the program waits or works. */
  private fast: boolean
  /** The lines that count as a step. Left out: every line. */
  private steps?: Set<number>
  /** Pins that were asked before and can do the job */
  private able = new Set<string>()

  constructor(
    bench: Bench,
    shared: ArrayBufferLike,
    listener: Listener,
    options: { robot?: Robot; goals?: Goals; chip?: Chip; fast?: boolean; steps?: number[] } = {},
  ) {
    this.bench = bench
    this.shared = shared
    this.flags = flagsOf(shared)
    this.listener = listener
    this.robot = options.robot
    this.goals = options.goals
    this.chip = options.chip
    this.fast = !!options.fast
    this.steps = options.steps && new Set(options.steps)
  }
  start() {
    this.zero = performance.now() / 1000 - this.bench.time
  }

  // ---- time
  private step() {
    if (this.chip) {
      const typed = this.take()
      if (typed.length) this.chip.type(new TextDecoder().decode(typed))
      this.chip.run(TICK)
    } else this.bench.advance(TICK)
    if (this.goals && this.bench.time - this.looked >= 0.01) {
      this.looked = this.bench.time
      this.goals.look(this.bench)
    }
  }
  /** Brings the simulated time up to the clock on the wall. */
  private sync() {
    const { bench } = this
    if (this.fast) {
      // Pretend every request costs a little time, so that loops without a wait still move on.
      if (++this.count % 40 === 0) this.step()
      return
    }
    const now = performance.now() / 1000
    if (now - this.zero - bench.time > 0.25) this.zero = now - bench.time - 0.05 // too slow for real time: slow motion, no jump
    while (bench.time + TICK <= now - this.zero) this.step()
    if (now - this.drawn > 1 / 60) this.draw(now)
  }
  draw(now = performance.now() / 1000) {
    this.drawn = now
    if (this.out) this.listener.text(this.out)
    this.out = ''
    this.listener.frame(this.line)
  }
  /** Everything that was typed since the last time */
  private take() {
    const [from, to] = [
      Atomics.load(this.flags, LAYOUT.typedStart),
      Atomics.load(this.flags, LAYOUT.typedEnd),
    ]
    Atomics.store(this.flags, LAYOUT.typedStart, to)
    return Uint8Array.from({ length: to - from }, (_, i) => textOf(this.shared)[(from + i) % LAYOUT.text])
  }
  /** Lets the world go on without a program: a chip runs by itself, and a robot still has to keep its balance. */
  live(): never {
    for (;;) this.until(() => false)
  }
  private until(done: () => boolean) {
    while (!done()) {
      if (this.fast) this.step()
      else {
        this.sync()
        if (!done()) Atomics.wait(this.flags, LAYOUT.inputs - 1, 0, 2)
      }
    }
  }

  /** Refuses what the pins of a real computer refuse, so that a program that works here works there too. */
  private use(pin: string, job: keyof typeof jobs) {
    this.sync()
    const { board } = this.bench
    if (board.language !== 'python' || this.able.has(job + pin)) return // blocks for an Arduino are checked before they run
    const list = pinList(board)
    const info = list.find((p) => p.label.split(':')[0] === pin)
    if (list.length && !(info && fits(info, job))) {
      const others = list
        .filter((p) => fits(p, job) && !p.can.has('careful'))
        .map((p) => p.label)
        .sort(new Intl.Collator('en', { numeric: true }).compare)
      const message = others.length
        ? `Pin ${pin} cannot ${jobs[job]}. These can: ${others.slice(0, 8).join(', ')}.`
        : `${board.name} has no pin that can ${jobs[job]}.`
      throw Object.assign(new Error(message), { name: '' }) // without a name, Python shows only the words
    }
    this.able.add(job + pin)
  }

  // ---- what the Python library calls
  readonly module = {
    write: (pin: string, duty: number) => (
      this.use(pin, duty > 0 && duty < 1 ? 'pwm' : 'digital'),
      this.bench.write(pin, duty)
    ),
    tone: (pin: string, hz: number) => (this.use(pin, 'pwm'), this.bench.tone(pin, hz)),
    servo: (pin: string, us: number) => (this.use(pin, 'pwm'), this.bench.servo(pin, us)),
    show: (line: number, text: string) => (this.sync(), this.bench.show(line, text)),
    read: (pin: string, pullup: boolean) => (this.use(pin, 'input'), this.bench.read(pin, pullup)),
    measure: (pin: string) => (this.use(pin, 'analog'), this.bench.measure(pin)),
    distance: (trig: string, echo: string) => (
      this.use(trig, 'digital'),
      this.use(echo, 'input'),
      this.bench.distance(trig)
    ),
    volts: () => this.bench.board.volts,
    steps: () => this.bench.board.analogMax,
    wait: (seconds: number) => {
      const end = this.bench.time + seconds - TICK / 2
      this.until(() => this.bench.time >= end)
    },
    seconds: () => (this.sync(), this.bench.time),
    typed: () => {
      this.sync()
      for (
        let i = Atomics.load(this.flags, LAYOUT.typedStart);
        i < Atomics.load(this.flags, LAYOUT.typedEnd);
        i++
      )
        if (textOf(this.shared)[i % LAYOUT.text] === 10) return true
      return false
    },
    read_line: () => {
      for (;;) {
        this.until(
          () =>
            this.fast ||
            Atomics.load(this.flags, LAYOUT.typedStart) < Atomics.load(this.flags, LAYOUT.typedEnd),
        )
        const at = Atomics.load(this.flags, LAYOUT.typedStart)
        if (at >= Atomics.load(this.flags, LAYOUT.typedEnd)) return ''
        const b = textOf(this.shared)[at % LAYOUT.text]
        Atomics.store(this.flags, LAYOUT.typedStart, at + 1)
        if (b === 10) return new TextDecoder().decode(Uint8Array.from(this.partial.splice(0)))
        this.partial.push(b)
      }
    },
    robot_kind: () => (this.robot?.luma ? 'luma' : ''),
    robot: (command: string, args: string) => {
      this.sync()
      try {
        if (!this.robot?.luma) throw new Error('This project has no robot that can do that.')
        const r = this.robot.luma.command(command, JSON.parse(args))
        if (r.busy) this.until(() => !r.busy!())
        return JSON.stringify({ value: r.value })
      } catch (e) {
        return JSON.stringify({ error: e instanceof Error ? e.message : String(e) })
      }
    },
    /** Called for every line of the program that runs. */
    line: (n: number) => {
      const step = !this.steps || this.steps.has(n)
      if (step) this.line = n
      const slow = step && Atomics.load(this.flags, LAYOUT.slow)
      if (slow) this.module.wait(slow / 1000)
      else if (this.fast || ++this.count % 32 === 0) this.sync()
    },
  }
  text(text: string) {
    this.goals?.hear(text)
    this.out += text
    if (this.fast || this.out.length > 8000) this.draw()
  }
}

const LIB = '/lib/island-library'
const HOME = '/home/pyodide/project'

// Runs main.py the way Python itself would, and reports mistakes with the line of the person's own file.
const RUNNER = `
import builtins, json, linecache, os, sys, time, traceback
import _island_simulator as board

def input_(prompt=""):
    if prompt:
        print(prompt, end="", flush=True)
    return board.read_line()

builtins.input = input_
_epoch = time.time()
time.sleep = lambda s: board.wait(max(0.0, float(s)))
time.monotonic = time.perf_counter = board.seconds
time.time = lambda: _epoch + board.seconds()

def _run(home):
    sys.path[:0] = [home, "${LIB}"]
    os.chdir(home)
    main = "main.py"
    def trace(frame, event, arg):
        if frame.f_code.co_filename != main:
            return None
        if event == "line":
            board.line(frame.f_lineno)
        return trace
    try:
        with open(main, encoding="utf-8") as f:
            source = f.read()
        code = compile(source, main, "exec")
        space = {"__name__": "__main__", "__file__": main, "__builtins__": builtins}
        sys.settrace(trace)
        try:
            exec(code, space)
        finally:
            sys.settrace(None)
    except SystemExit:
        pass
    except BaseException as e:
        file, line = main, 0
        if isinstance(e, SyntaxError) and e.filename:
            file, line = e.filename, e.lineno or 0
        for f in traceback.extract_tb(e.__traceback__):
            name = f.filename
            if name == main or name.startswith(home):
                file, line = name, f.lineno
        kind = "" if type(e).__name__ in ("RobotError", "JsException") else type(e).__name__ + ": "
        hint = traceback.TracebackException.from_exception(e)
        words = list(hint.format_exception_only())[-1].strip().split(": ", 1)
        return json.dumps({"message": kind + (words[1] if len(words) > 1 else str(e)), "file": file.replace(home + "/", ""), "line": line})
    finally:
        sys.stdout.flush()
    return ""
`

export interface Files {
  [name: string]: string
}
/** Gets Python ready. Takes about a second, so do it before anybody presses Run. */
export function prepare(py: PyodideInterface, library: Files) {
  py.FS.mkdirTree(`${LIB}/island`)
  py.FS.mkdirTree(HOME)
  for (const [name, text] of Object.entries(library)) py.FS.writeFile(`${LIB}/island/${name}`, text)
}
export interface Mistake {
  message: string
  file?: string
  line?: number
}
/** Runs main.py until it ends. Gives back the mistake that stopped it, if there was one. */
export function runPython(py: PyodideInterface, host: Host, files: Files): Mistake | undefined {
  for (const [name, text] of Object.entries(files)) {
    if (name.includes('/')) py.FS.mkdirTree(`${HOME}/${name.replace(/\/[^/]*$/, '')}`)
    py.FS.writeFile(`${HOME}/${name}`, text)
  }
  const decoder = new TextDecoder()
  const write = (b: Uint8Array) => (host.text(decoder.decode(b, { stream: true })), b.length)
  py.setStdout({ write, isatty: false })
  py.setStderr({ write, isatty: false })
  py.registerJsModule('_island_simulator', host.module)
  py.runPython(RUNNER)
  host.start()
  const result = py.globals.get('_run')(HOME) as string
  host.draw()
  return result ? (JSON.parse(result) as Mistake) : undefined
}
