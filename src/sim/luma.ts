// The balance and stepping controller of Luma-1, the same program and the same trained network as on the real robot.
// Ported from its Python original (movement/controller.py), without the parts a simulated robot never needs:
// standing up from the chain and sitting down. tests/luma.test.ts holds it to the numbers of the original.
const RAD = Math.PI / 180
const DT = 0.002
const EVERY = 10 // the network runs every tenth tick
const PERIOD = 0.8
const SCALE = 0.25 / RAD
const LAGS = [1, 2, 3, 5]
const LOW = [-45, -30, -45, -30, -127, -30, -45, -126, -35]
const HIGH = [127, 30, 45, 126, 45, 30, 45, 30, 35]
/** Hips, knees and lean are this much further bent than in training */
const BEND = [22, 0, 0, 20, -22, 0, 0, -20, 0]
const TILT = 12 * RAD
const SOFT = 0.8

export const JOINTS = [
  'hip_pitch_left',
  'hip_roll_left',
  'hip_yaw_left',
  'knee_pitch_left',
  'hip_pitch_right',
  'hip_roll_right',
  'hip_yaw_right',
  'knee_pitch_right',
  'waist_yaw',
]

const clip = (x: number, low: number, high: number) => Math.min(high, Math.max(low, x))
const smooth = (x: number) => {
  const u = clip(x, 0, 1)
  return u * u * u * (10 + u * (6 * u - 15))
}

/** Reads a safetensors file: a JSON header, then plain numbers. */
export function tensors(file: ArrayBuffer): Record<string, Float32Array> {
  const size = Number(new DataView(file).getBigUint64(0, true))
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(file, 8, size))) as Record<
    string,
    { data_offsets?: [number, number] }
  >
  return Object.fromEntries(
    Object.entries(head).flatMap(([name, t]) =>
      t.data_offsets
        ? [[name, new Float32Array(file.slice(8 + size + t.data_offsets[0], 8 + size + t.data_offsets[1]))]]
        : [],
    ),
  )
}

export class Network {
  readonly default: number[]
  private t: Record<string, Float32Array>
  private layers: number
  constructor(t: Record<string, Float32Array>) {
    this.t = t
    this.default = Array.from(t.default, (x) => x / RAD)
    this.layers = Object.keys(t).filter((k) => /^w\d+$/.test(k)).length
  }
  run(input: number[]): number[] {
    const { mean, std } = this.t
    let x = Float32Array.from(input, (v, i) => clip((v - mean[i]) / std[i], -10, 10))
    for (let l = 0; l < this.layers; l++) {
      const w = this.t[`w${l}`]
      const bias = this.t[`b${l}`]
      const y = new Float32Array(bias)
      for (let i = 0; i < x.length; i++)
        for (let j = 0, k = i * y.length; j < y.length; j++, k++) y[j] += x[i] * w[k]
      if (l < this.layers - 1) for (let j = 0; j < y.length; j++) if (y[j] <= 0) y[j] = Math.expm1(y[j])
      x = y
    }
    return Array.from(x, (v) => clip(v, -5, 5))
  }
}

export class Controller {
  phase: 'stand' | 'walk' | 'freeze' | 'fold' | 'rest' = 'stand'
  /** Why it gave up, such as "tipping forward" */
  why = ''
  /** Metres and radians per second */
  goal = [0, 0]
  heading = 0
  yaw = 0
  /** The stand, in degrees, in the order of JOINTS */
  readonly nominal: number[]
  private net: Network
  private t = 0
  private n = 0
  private q: number[]
  private raw: number[]
  private mid: number[]
  private out: number[]
  private from: number[]
  private hold: number[]
  private act: number[] = Array(9).fill(0)
  private past: number[][] = []
  private command = [0, 0]
  private clock = 0
  private on = false
  private want = false
  private until = Infinity
  private bad = 0
  private calm = 1

  constructor(net: Network) {
    this.net = net
    this.nominal = net.default.map((d, i) => d + BEND[i])
    this.q = this.raw = this.mid = this.out = this.from = this.hold = this.nominal
  }

  /** Speed in m/s, turn in rad/s to the left. */
  walk(speed: number, turn: number) {
    if (this.phase === 'stand') {
      this.phase = 'walk'
      this.t = 0
      this.want = true
      this.until = Infinity
      this.goal = [speed, turn]
      this.heading = this.yaw
    } else if (this.phase === 'walk' && this.want) {
      this.until = Infinity
      this.goal = [speed, turn]
    }
  }
  /** Steps in place for a moment, then plants both feet. */
  halt() {
    if (this.phase === 'walk') this.until = Math.min(this.until, this.t)
  }

  /** Every 2 ms: joint angles and speeds in degrees, the torso's roll, pitch and yaw in degrees, its turn rates in rad/s. */
  tick(q: number[], speed: number[], euler: number[], gyro: number[]): number[] {
    this.q = q
    this.yaw = (euler[2] + q[8]) * RAD
    this.t += DT
    this.watch(Math.abs(euler[0]), -euler[1])
    if (this.n++ % EVERY === 0) this.think(speed, euler, gyro)
    let goal = this.out
    if (this.phase === 'stand' || this.phase === 'walk') {
      goal = this.nominal.map((x, i) => x + SCALE * this.act[i])
      if (this.phase === 'walk') {
        if (this.t > this.until) this.goal = [0, 0]
        if (this.t > this.until + 1.2) this.want = false
        if (!this.want && !this.on) this.enter('stand')
      }
    } else if (this.phase === 'freeze') {
      // Hold where the legs really are, not where they were being sent.
      if (this.t < 0.15)
        this.hold = this.from.map((x, i) => x + smooth(this.t / 0.15) * (clip(q[i], LOW[i], HIGH[i]) - x))
      goal = this.hold
      if (this.t > 1.5) this.enter('fold')
    } else if (this.phase === 'fold') {
      goal = this.from.map((x, i) => x + smooth(this.t / 6) * (this.nominal[i] - x))
      if (this.t > 6.2) this.enter('rest')
    }
    this.raw = this.raw.map((x, i) => x + 0.125 * (clip(goal[i], LOW[i], HIGH[i]) - x))
    this.mid = this.mid.map((x, i) => x + (DT / 0.35) * (this.raw[i] - x))
    this.calm += clip((this.phase === 'stand' ? 1 : 0) - this.calm, -DT / 0.5, DT / 0.5)
    this.out = this.raw.map((x, i) => x + this.calm * (SOFT - 1) * (x - this.mid[i]))
    return this.out
  }
  private enter(phase: Controller['phase']) {
    this.phase = phase
    this.t = 0
    this.from = this.out
  }

  /** Something is wrong: go soft where we are, then fold the legs slowly. Never cut the motors in mid-air. */
  private watch(roll: number, lean: number) {
    if (this.phase !== 'stand' && this.phase !== 'walk') return
    const why =
      roll > 15 ? 'tipping sideways' : lean > 36 ? 'tipping forward' : lean < -14 ? 'tipping back' : ''
    this.bad = why ? this.bad + 1 : 0
    if (this.bad < 5) return
    this.why = why
    this.want = this.on = false
    this.enter('freeze')
  }

  private think(speed: number[], euler: number[], gyro: number[]) {
    const dt = EVERY * DT
    const phase = this.clock + (this.on ? dt / PERIOD : 0)
    const near = phase % 0.5 < 0.06
    this.clock = phase % 1
    if (this.want && !this.on) {
      this.clock = 0
      this.on = true
    } else if (this.on && !this.want && near) this.on = false
    if (this.on) this.heading += this.goal[1] * dt
    const turn = 2 * Math.PI
    const error = ((((this.heading - this.yaw + Math.PI) % turn) + turn) % turn) - Math.PI
    this.command[0] += clip(this.goal[0] - this.command[0], -0.4 * dt, 0.4 * dt)
    this.command[1] = this.on ? clip(this.goal[1] + 1.5 * error, -0.5, 0.5) : 0
    const [r, p] = [euler[0] * RAD, euler[1] * RAD]
    const [c, s] = [Math.cos(TILT), Math.sin(TILT)]
    const [wx, wz, dx, dz] = [-gyro[0] * 0.25, gyro[2] * 0.25, -Math.sin(p), -Math.cos(r) * Math.cos(p)]
    const f = [
      c * wx + s * wz,
      -gyro[1] * 0.25,
      c * wz - s * wx,
      c * dx + s * dz,
      Math.sin(r) * Math.cos(p),
      c * dz - s * dx,
      ...this.q.map((x, i) => (x - this.nominal[i]) * RAD),
      ...speed.map((x) => x * RAD * 0.05),
      ...this.act,
    ]
    this.past = this.past.length ? [f, ...this.past.slice(0, 5)] : Array(6).fill(f)
    if (this.phase !== 'stand' && this.phase !== 'walk') {
      this.act = Array(9).fill(0)
      return
    }
    const step = turn * this.clock
    const on = this.on ? 1 : 0
    this.act = this.net.run([
      ...f.slice(0, 6),
      this.command[0] * 2,
      0,
      this.command[1] * 0.25,
      ...f.slice(6),
      Math.sin(step) * on,
      Math.cos(step) * on,
      ...LAGS.flatMap((l) => this.past[l]),
    ])
  }
}
