// The workbench of the simulator: a board, the parts on its pins, and the time that passes.
// The Python library, the emulated chip and the robots all meet here.
import type { Board, Goal, Kind, Part, PartUse } from '../shared/format.ts'

export interface Reading {
  value: number
  /** Red, green and blue in percent */
  color?: [number, number, number]
  /** What stands on a screen */
  text?: string[]
  /** The world sets this one, not you */
  fixed?: boolean
}
export interface World {
  step(until: number): void
  drive(id: string, kind: Kind, value: number): void
  sense(id: string, kind: Kind): number | undefined
  distance: number
  turned: number
}
interface Signal {
  duty: number
  hz: number
  us: number
}
interface Item {
  id: string
  def: Part
  pins: Record<string, string>
  pin: string
  value: number
  last: number
  changes: number
  since: number
}

export const isInput = (k: Kind) => k === 'button' || k === 'digital' || k === 'analog' || k === 'distance'
/** What the slider of a part starts with */
export const startValue = (p: Part) =>
  p.start ?? (p.kind === 'analog' ? ((p.min ?? 0) + (p.max ?? 100)) / 2 : 0)

export class Bench {
  time = 0
  screen = ['', '']
  world?: World
  readonly pins = new Map<string, Signal>()
  readonly items: Item[]
  readonly board: Board
  private inputs: Int32Array

  /** `inputs` holds the sensor values in thousandths, one for each part. The window writes them, the program reads them. */
  constructor(board: Board, uses: PartUse[], defs: Record<string, Part>, inputs: Int32Array) {
    this.board = board
    this.inputs = inputs
    this.items = uses
      .filter((u) => defs[u.part])
      .map((u) => {
        const def = defs[u.part]
        return {
          id: u.id,
          def,
          pins: u.pins,
          pin: u.pins[Object.keys(def.pins)[0]],
          value: 0,
          last: 0,
          changes: 0,
          since: -1,
        }
      })
    for (const i of this.items) if (i.def.kind === 'servo') i.value = i.last = startValue(i.def)
  }

  // ---- what programs do
  write(pin: string, duty: number) {
    this.pins.set(pin, { duty, hz: 0, us: 0 })
  }
  tone(pin: string, hz: number) {
    this.pins.set(pin, { duty: hz ? 0.5 : 0, hz, us: 0 })
  }
  servo(pin: string, us: number) {
    this.pins.set(pin, { duty: us / 20000, hz: 0, us })
  }
  show(line: number, text: string) {
    this.screen[line - 1] = text
  }

  // ---- what programs ask
  private at(pin: string, ...kinds: Kind[]) {
    return this.items.find((i) => kinds.includes(i.def.kind) && Object.values(i.pins).includes(pin))
  }
  private input(i: Item) {
    return this.world?.sense(i.id, i.def.kind) ?? Atomics.load(this.inputs, this.items.indexOf(i)) / 1000
  }
  read(pin: string, pullup: boolean): boolean {
    const button = this.at(pin, 'button')
    if (button) return !this.input(button)
    const sensor = this.at(pin, 'digital')
    if (sensor) return this.input(sensor) > 0
    if (this.at(pin, 'analog')) return this.measure(pin) > 0.5
    const own = this.pins.get(pin)
    return own ? own.duty > 0.5 : pullup
  }
  /** The voltage on a pin, as a share of the highest the board can measure */
  measure(pin: string): number {
    const i = this.at(pin, 'analog')
    if (!i) return this.read(pin, false) ? 1 : 0
    const { min = 0, max = 100, volts = [0, this.board.volts] } = i.def
    const share = (this.input(i) - min) / (max - min)
    return Math.min(1, Math.max(0, (volts[0] + share * (volts[1] - volts[0])) / this.board.volts))
  }
  distance(trig: string): number {
    const i = this.at(trig, 'distance')
    return i ? this.input(i) : 400
  }

  // ---- time
  advance(dt: number) {
    this.time += dt
    for (const i of this.items) {
      const next = this.output(i, dt)
      if (next === i.value) continue
      i.value = next
      const { kind } = i.def
      const step = kind === 'servo' || kind === 'analog' ? 5 : kind === 'distance' ? 1 : 0.5
      if (Math.abs(next - i.last) >= step) {
        i.changes++
        i.last = next
      }
      this.world?.drive(i.id, kind, next)
    }
    this.world?.step(this.time)
  }
  private output(i: Item, dt: number): number {
    const duty = (pin: string | undefined) => this.pins.get(pin ?? '')?.duty ?? 0
    const signal = this.pins.get(i.pin)
    switch (i.def.kind) {
      case 'light':
        return duty(i.pin) * 100
      case 'rgb':
        return Math.max(duty(i.pins.red), duty(i.pins.green), duty(i.pins.blue)) * 100
      case 'sound':
        return signal?.hz ?? 0
      case 'output':
        return duty(i.pin) > 0.5 ? 1 : 0
      case 'motor':
        return Math.round((duty(i.pins.in1) - duty(i.pins.in2)) * 1000) / 10
      case 'servo': {
        if (!signal?.us) return i.value
        const goal = Math.min(180, Math.max(0, ((signal.us - 544) / (2400 - 544)) * 180))
        const most = 500 * dt // a small servo needs about 0.12 s for 60 degrees
        return Math.abs(goal - i.value) < most ? goal : i.value + Math.sign(goal - i.value) * most
      }
      case 'button':
      case 'digital':
      case 'analog':
      case 'distance':
        return this.input(i)
      default:
        return 0
    }
  }

  readings(): Record<string, Reading> {
    const level = (pin: string) => Math.round((this.pins.get(pin)?.duty ?? 0) * 100)
    return Object.fromEntries(
      this.items.map((i) => {
        const r: Reading = { value: i.value }
        if (i.def.kind === 'rgb') r.color = [level(i.pins.red), level(i.pins.green), level(i.pins.blue)]
        if (i.def.kind === 'screen') r.text = [...this.screen]
        if (isInput(i.def.kind) && this.world?.sense(i.id, i.def.kind) !== undefined) r.fixed = true
        return [i.id, r]
      }),
    )
  }
  /** How strongly each used pin is on, from 0 to 1 */
  levels(): Record<string, number> {
    const out: Record<string, number> = {}
    for (const [pin, s] of this.pins) out[pin] = s.duty
    for (const i of this.items)
      if (i.def.kind === 'analog') out[i.pin] = this.measure(i.pin)
      else if (i.def.kind === 'button' || i.def.kind === 'digital')
        out[i.pin] = this.read(i.pin, true) ? 1 : 0
    return out
  }
}

/** Watches a run and ticks off what a lesson asks for. */
export class Goals {
  readonly done: boolean[]
  private list: Goal[]
  constructor(list: Goal[], uses: (block: string) => boolean) {
    this.list = list
    this.done = list.map((g) => 'uses' in g && uses(g.uses))
  }
  /** Call this often, at least 50 times a second */
  look(b: Bench) {
    this.list.forEach((g, k) => {
      if ('robot' in g) this.done[k] ||= (b.world?.[g.robot] ?? 0) >= g.atLeast
      if (!('part' in g)) return
      const i = b.items.find((x) => x.id === g.part)
      if (i)
        this.done[k] ||= 'changes' in g ? i.changes >= g.changes : Math.abs(i.value - g.reaches) <= g.within
    })
  }
  hear(text: string) {
    this.list.forEach((g, k) => {
      if ('says' in g) this.done[k] ||= text.toLowerCase().includes(g.says.toLowerCase())
    })
  }
}
