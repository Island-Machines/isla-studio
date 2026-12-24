// A robot in a small world, moved by the MuJoCo physics engine.
import type { MainModule, MjData, MjModel } from '@mujoco/mujoco'
import type { Board, Kind, World as WorldDef } from '../shared/format.ts'
import type { World } from './bench.ts'
import { Controller, JOINTS, Network, tensors } from './luma.ts'

const RAD = Math.PI / 180
const [BODY, JOINT, GEOM, SITE, ACTUATOR] = [1, 3, 5, 6, 19]

/** One thing to draw: a simple shape or a mesh, fixed to a body. */
export interface Shape {
  body: string
  type: 'plane' | 'sphere' | 'capsule' | 'ellipsoid' | 'cylinder' | 'box' | 'mesh'
  size: number[]
  pos: number[]
  quat: number[]
  color: number[]
  vertices?: Float32Array
  faces?: Uint32Array
}
const shapes = {
  0: 'plane',
  2: 'sphere',
  3: 'capsule',
  4: 'ellipsoid',
  5: 'cylinder',
  6: 'box',
  7: 'mesh',
} as const

/** How far Luma-1 still goes after it was told to stop, in metres. Measured here, with 0.2 to 1.5 m at three speeds. */
const COAST = 0.12
/** Distance rays pass through shapes with no colour at all, so the boxes of a world keep a trace of it. The window draws them itself. */
const UNSEEN = 0.01
/** Puts the floor and the boxes of a world into the robot's model. */
export function scene(robot: string, world: WorldDef) {
  const box = (b: WorldDef['boxes'][number], i: number) => {
    const half = b.size.map((s) => s / 2).join(' ')
    const place = `pos="${b.at[0]} ${b.at[1]} ${b.size[2] / 2}" euler="0 0 ${b.turn * (/angle="radian"/.test(robot) ? RAD : 1)}"`
    // 60 kg for each cubic metre: a light box of cardboard or foam
    const geom = (extra: string) =>
      `<geom type="box" size="${half}" group="0" contype="1" conaffinity="1" rgba="0 0 0 ${UNSEEN}" ${extra}/>`
    return b.loose
      ? `<body name="box_${i}" ${place}><freejoint/><inertial pos="0 0 0" mass="${(60 * b.size[0] * b.size[1] * b.size[2]).toFixed(4)}" diaginertia="${inertia(b.size)}"/>${geom('')}</body>`
      : geom(place)
  }
  const extra = `<geom name="floor" type="plane" size="0 0 1" group="0" contype="1" conaffinity="1" friction="1 0.005 0.0001"/>${world.boxes.map(box).join('')}`
  const end = robot.lastIndexOf('</worldbody>')
  if (end < 0) throw new Error('The robot model has no <worldbody>.')
  return robot.slice(0, end) + extra + robot.slice(end)
}
const inertia = ([x, y, z]: number[]) => {
  const m = (60 * x * y * z) / 12
  return [y * y + z * z, x * x + z * z, x * x + y * y]
    .map((v) => Math.max(1e-7, m * v).toExponential(3))
    .join(' ')
}

export class Robot implements World {
  /** Metres from the start and degrees turned, the most so far */
  distance = 0
  turned = 0
  readonly bodies: string[]
  readonly luma?: Luma
  private mj: MainModule
  readonly model: MjModel
  readonly data: MjData
  private world: WorldDef
  private start: number[]
  private yaw: number
  private total = 0
  private actuators = new Map<string, number>()
  private sites = new Map<string, number>()
  private hit

  constructor(mj: MainModule, xml: string, board: Board, world: WorldDef, network?: ArrayBuffer) {
    this.mj = mj
    this.world = world
    try {
      this.model = mj.MjModel.from_xml_string(scene(xml, world))
    } catch (e) {
      throw new Error(`The robot model has a mistake. ${e instanceof Error ? e.message : String(e)}`)
    }
    const { model } = this
    this.data = new mj.MjData(model)
    this.hit = new mj.IntBuffer(1)
    this.bodies = Array.from({ length: model.nbody }, (_, i) => mj.mj_id2name(model, BODY, i))
    for (const part of board.parts) {
      const a = mj.mj_name2id(model, ACTUATOR, part.id)
      const s = mj.mj_name2id(model, SITE, part.id)
      if (a >= 0) this.actuators.set(part.id, a)
      if (s >= 0) this.sites.set(part.id, s)
    }
    const q = this.data.qpos as Float64Array
    const [x, y, turn] = world.start
    if (model.nq >= 7) {
      if (board.robot?.driver === 'luma') {
        if (!network) throw new Error('The walking network of this robot is missing.')
        this.luma = new Luma(mj, model, this.data, network)
      }
      // Turn the whole robot about the vertical, then put it on its place. Luma-1 looks along -y in its own model.
      const h = ((turn + (this.luma ? 90 : 0)) * RAD) / 2
      const [w, a, b, c] = q.slice(3, 7)
      q.set(
        [
          Math.cos(h) * w - Math.sin(h) * c,
          Math.cos(h) * a - Math.sin(h) * b,
          Math.cos(h) * b + Math.sin(h) * a,
          Math.cos(h) * c + Math.sin(h) * w,
        ],
        3,
      )
      q[0] += x
      q[1] += y
    }
    mj.mj_forward(model, this.data)
    this.luma?.tick()
    this.start = [q[0], q[1]]
    this.yaw = this.heading()
  }

  private heading() {
    const [w, x, y, z] = (this.data.qpos as Float64Array).subarray(3, 7)
    return Math.atan2(2 * (w * z + x * y), 1 - 2 * (y * y + z * z)) / RAD
  }
  step(until: number) {
    const { mj, model, data } = this
    const h = model.opt.timestep
    while (data.time + h / 2 < until) {
      mj.mj_step(model, data)
      this.luma?.tick()
    }
    if (model.nq < 7) return
    const q = data.qpos as Float64Array
    this.distance = Math.max(this.distance, Math.hypot(q[0] - this.start[0], q[1] - this.start[1]))
    const yaw = this.heading()
    this.total += ((yaw - this.yaw + 540) % 360) - 180
    this.yaw = yaw
    this.turned = Math.max(this.turned, Math.abs(this.total))
  }
  drive(id: string, kind: Kind, value: number) {
    const a = this.actuators.get(id)
    if (a === undefined) return
    const [low, high] = (this.model.actuator_ctrlrange as Float64Array).subarray(2 * a, 2 * a + 2)
    const ctrl = this.data.ctrl as Float64Array
    if (kind === 'servo') ctrl[a] = (value - 90) * RAD
    else ctrl[a] = (value / 100) * (value < 0 ? -(low || -1) : high || 1)
  }
  sense(id: string, kind: Kind): number | undefined {
    const s = this.sites.get(id)
    if (s === undefined) return undefined
    const at = Array.from((this.data.site_xpos as Float64Array).subarray(3 * s, 3 * s + 3))
    if (kind === 'distance') return this.look(s, at)
    if (kind === 'digital' || kind === 'analog')
      return this.line(at[0], at[1]) ? (kind === 'analog' ? 100 : 1) : 0
    return undefined
  }
  /** Sound spreads: a sensor hears the nearest thing within about 12 degrees of where it points. */
  private look(site: number, from: number[]) {
    const m = (this.data.site_xmat as Float64Array).subarray(9 * site, 9 * site + 9)
    const body = (this.model.site_bodyid as Int32Array)[site]
    let near = 4
    for (const a of [-12, -6, 0, 6, 12]) {
      const [c, s] = [Math.cos(a * RAD), Math.sin(a * RAD)]
      const d = [m[0] * c + m[1] * s, m[3] * c + m[4] * s, m[6] * c + m[7] * s]
      const r = this.mj.mj_ray(this.model, this.data, from, d, [1, 1, 1, 1, 1, 1], true, body, this.hit, null)
      if (r >= 0) near = Math.min(near, r)
    }
    return Math.max(2, Math.round(near * 1000) / 10)
  }
  private line(x: number, y: number) {
    const p = this.world.line
    for (let i = 1; i < p.length; i++) {
      const [ax, ay, bx, by] = [...p[i - 1], ...p[i]]
      const [dx, dy] = [bx - ax, by - ay]
      const t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)))
      if (Math.hypot(x - ax - t * dx, y - ay - t * dy) < 0.0125) return true
    }
    return false
  }

  /** Place and turn of every body: x y z, w x y z */
  pose(): Float32Array {
    const out = new Float32Array(this.model.nbody * 7)
    const p = this.data.xpos as Float64Array
    const q = this.data.xquat as Float64Array
    for (let i = 0; i < this.model.nbody; i++) {
      out.set(p.subarray(3 * i, 3 * i + 3), 7 * i)
      out.set(q.subarray(4 * i, 4 * i + 4), 7 * i + 3)
    }
    return out
  }
  /** What to draw, for robots without a 3D file of their own */
  shapes(): Shape[] {
    const m = this.model
    const floor = this.mj.mj_name2id(m, GEOM, 'floor')
    const cut = <T extends Float64Array | Float32Array | Int32Array>(a: unknown, i: number, n: number) =>
      (a as T).slice(i * n, i * n + n)
    const out: Shape[] = []
    for (let g = 0; g < m.ngeom; g++) {
      const material = (m.geom_matid as Int32Array)[g]
      const color = Array.from(
        material >= 0 ? cut<Float32Array>(m.mat_rgba, material, 4) : cut<Float32Array>(m.geom_rgba, g, 4),
      )
      const type = shapes[(m.geom_type as Int32Array)[g] as keyof typeof shapes]
      if (g === floor || !type || color[3] < 2 * UNSEEN) continue
      const shape: Shape = {
        body: this.bodies[(m.geom_bodyid as Int32Array)[g]],
        type,
        size: Array.from(cut<Float64Array>(m.geom_size, g, 3)),
        pos: Array.from(cut<Float64Array>(m.geom_pos, g, 3)),
        quat: Array.from(cut<Float64Array>(m.geom_quat, g, 4)),
        color,
      }
      if (type === 'mesh') {
        const id = (m.geom_dataid as Int32Array)[g]
        const [va, vn, fa, fn] = [m.mesh_vertadr, m.mesh_vertnum, m.mesh_faceadr, m.mesh_facenum].map(
          (a) => (a as Int32Array)[id],
        )
        shape.vertices = (m.mesh_vert as Float32Array).slice(3 * va, 3 * (va + vn))
        shape.faces = Uint32Array.from((m.mesh_face as Int32Array).slice(3 * fa, 3 * (fa + fn)))
      }
      out.push(shape)
    }
    return out
  }
}

// ---- Luma-1

const HOME = 20 * RAD // how far the body leans forward in its stand
const FASTEST = 0.3 // m/s, the limit of the real robot
const TURN = 22 // degrees a second

/** Joint names as people say them, to actuators and their direction */
const arms: Record<string, [string, number]> = {}
for (const [side, s] of [
  ['left', 1],
  ['right', -1],
] as const) {
  arms[`${side} shoulder pitch`] = [`shoulder_pitch_${side}`, s]
  arms[`${side} shoulder roll`] = [`shoulder_roll_${side}`, -s]
  arms[`${side} shoulder yaw`] = [`shoulder_yaw_${side}`, s]
  arms[`${side} elbow`] = [`elbow_pitch_${side}`, s]
  arms[`${side} wrist`] = [`wrist_pitch_${side}`, s]
}

export class Luma {
  readonly control: Controller
  private data: MjData
  private q: number[]
  private v: number[]
  private motors: number[]
  private torso: number
  private gyro: number
  private joints = new Map<string, { motor: number; q: number; sign: number; low: number; high: number }>()
  private moves: { motor: number; from: number; to: number; start: number; seconds: number }[] = []

  constructor(mj: MainModule, model: MjModel, data: MjData, network: ArrayBuffer) {
    this.data = data
    this.control = new Controller(new Network(tensors(network)))
    const id = (type: number, name: string) => {
      const i = mj.mj_name2id(model, type, name)
      if (i < 0) throw new Error(`The model of this robot has no "${name}".`)
      return i
    }
    const at = (name: string) => (model.jnt_qposadr as Int32Array)[id(JOINT, name)]
    this.q = JOINTS.map(at)
    this.v = JOINTS.map((n) => (model.jnt_dofadr as Int32Array)[id(JOINT, n)])
    this.motors = JOINTS.map((n) => id(ACTUATOR, n))
    this.torso = id(SITE, 'torso')
    this.gyro = (model.sensor_adr as Int32Array)[id(20, 'torso')]
    for (const [name, [joint, sign]] of Object.entries(arms)) {
      const j = id(JOINT, joint)
      const free = !(model.jnt_limited as Uint8Array)[j]
      const [a, b] = free ? [-Math.PI, Math.PI] : (model.jnt_range as Float64Array).subarray(2 * j, 2 * j + 2)
      const limits = [a * sign, b * sign].map((x) => x / RAD).sort((x, y) => x - y)
      this.joints.set(name, {
        motor: id(ACTUATOR, joint),
        q: at(joint),
        sign,
        low: limits[0],
        high: limits[1],
      })
    }
    // Stand up straight in the walking stance: soles flat, feet on the floor.
    const q = data.qpos as Float64Array
    q.set([Math.cos(HOME / 2), Math.sin(HOME / 2), 0, 0], 3)
    this.q.forEach((a, i) => (q[a] = this.control.nominal[i] * RAD))
    mj.mj_forward(model, data)
    const soles = ['left', 'right'].map((side) => ({ side, geom: id(GEOM, `sole_${side}`) }))
    for (const { side, geom } of soles) {
      const m = (data.geom_xmat as Float64Array).subarray(9 * geom, 9 * geom + 9)
      const joint = id(JOINT, `ankle_pitch_${side}`)
      q[(model.jnt_qposadr as Int32Array)[joint]] -=
        Math.atan2(m[7], m[8]) * (data.xaxis as Float64Array)[3 * joint]
    }
    mj.mj_forward(model, data)
    q[2] -= Math.min(
      ...soles.map(({ geom }) => {
        const m = (data.geom_xmat as Float64Array).subarray(9 * geom, 9 * geom + 9)
        const s = (model.geom_size as Float64Array).subarray(3 * geom, 3 * geom + 3)
        return (
          (data.geom_xpos as Float64Array)[3 * geom + 2] -
          Math.abs(m[6]) * s[0] -
          Math.abs(m[7]) * s[1] -
          Math.abs(m[8]) * s[2]
        )
      }),
    )
    const ctrl = data.ctrl as Float64Array
    this.motors.forEach((a, i) => (ctrl[a] = this.control.nominal[i] * RAD))
  }

  tick() {
    const d = this.data
    const m = d.site_xmat as Float64Array
    const at = (row: number, col: number) => m[9 * this.torso + 3 * row + col]
    // The balance sensor sits a quarter turn round in the torso.
    const euler = [
      Math.atan2(-at(2, 0), at(2, 2)),
      -Math.asin(Math.min(1, Math.max(-1, at(2, 1)))),
      Math.atan2(-at(0, 1), at(1, 1)),
    ]
    const [q, v, g] = [
      d.qpos as Float64Array,
      d.qvel as Float64Array,
      (d.sensordata as Float64Array).subarray(this.gyro, this.gyro + 3),
    ]
    const orders = this.control.tick(
      this.q.map((a) => q[a] / RAD),
      this.v.map((a) => v[a] / RAD),
      euler.map((x) => x / RAD),
      [g[1], -g[0], g[2]],
    )
    const ctrl = d.ctrl as Float64Array
    this.motors.forEach((a, i) => (ctrl[a] = orders[i] * RAD))
    for (const move of this.moves) {
      const u = Math.min(1, (d.time - move.start) / move.seconds)
      ctrl[move.motor] = move.from + (move.to - move.from) * u * u * (3 - 2 * u)
    }
    this.moves = this.moves.filter((x) => d.time - x.start < x.seconds)
  }

  /** Runs one order. `busy` tells the program how long to wait for it. */
  command(
    name: string,
    a: {
      metres?: number
      speed?: number
      turn?: number
      degrees?: number
      goals?: Record<string, number>
      seconds?: number
      joint?: string
    },
  ): { value?: number | boolean; busy?: () => boolean } {
    const { control: c, data } = this
    const q = data.qpos as Float64Array
    const speed = Math.min(FASTEST, Math.max(0.05, Math.abs(a.speed ?? 0.2)))
    if (c.why && ['walk', 'go', 'turn'].includes(name))
      throw new Error(`Luma-1 has fallen: ${c.why}. Press Run to start again.`)
    if (name === 'walk') {
      const from = [q[0], q[1]]
      const start = data.time
      const limit = (a.metres! / speed) * 3 + 5
      c.walk(speed, 0)
      let stopping = false
      return {
        busy: () => {
          if (stopping) return c.phase === 'walk'
          const left = a.metres! - Math.hypot(q[0] - from[0], q[1] - from[1])
          // The steps get smaller on the way, so that it stops where it should.
          c.walk(Math.min(speed, Math.max(0.06, 0.4 * left)), 0)
          if (left < Math.min(COAST, 0.8 * a.metres!) || data.time - start > limit) {
            c.halt()
            stopping = true
          }
          return true
        },
      }
    }
    if (name === 'turn') {
      const rate = 0.8 * TURN * RAD * -Math.sign(a.degrees!)
      const goal = Math.abs(a.degrees!) * RAD
      c.walk(0, rate)
      const from = c.heading
      let stopping = false
      return {
        busy: () => {
          if (!stopping && Math.abs(c.heading - from) >= goal) {
            c.heading = from + Math.sign(rate) * goal
            c.walk(0, 0)
            c.halt()
            stopping = true
          }
          return c.phase === 'walk'
        },
      }
    }
    if (name === 'go')
      c.walk(Math.min(FASTEST, Math.max(0, a.speed!)), -Math.min(TURN, Math.max(-TURN, a.turn!)) * RAD)
    else if (name === 'halt') {
      c.halt()
      return { busy: () => c.phase === 'walk' }
    } else if (name === 'move') {
      const seconds = Math.max(0.2, a.seconds!)
      const ctrl = data.ctrl as Float64Array
      for (const [name, angle] of Object.entries(a.goals!)) {
        const j = this.joints.get(name)!
        this.moves = this.moves.filter((m) => m.motor !== j.motor)
        this.moves.push({
          motor: j.motor,
          from: ctrl[j.motor],
          to: Math.min(j.high, Math.max(j.low, angle)) * j.sign * RAD,
          start: data.time,
          seconds,
        })
      }
      const end = data.time + seconds
      return { busy: () => data.time < end }
    } else if (name === 'angle') {
      const j = this.joints.get(a.joint!)
      if (!j) throw new Error(`Luma-1 has no joint "${a.joint}".`)
      return { value: (q[j.q] * j.sign) / RAD }
    } else if (name === 'fallen') return { value: !!c.why }
    return {}
  }
}
