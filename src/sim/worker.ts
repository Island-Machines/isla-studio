// The simulator has its own thread, so a busy program never freezes the window.
// One worker runs one program. To stop it, the window ends the worker and prepares a new one.
import loadMujoco from '@mujoco/mujoco'
import mujocoFile from '@mujoco/mujoco/mujoco.wasm?url'
import type { PyodideInterface } from 'pyodide'
import type { Board, Goal, Kind, Part, PartUse, World } from '../shared/format.ts'
import { Bench, Goals, type Reading } from './bench.ts'
import { Chip } from './chip.ts'
import { Host, inputsOf, type Mistake, prepare, runPython } from './python.ts'
import { Robot, type Shape } from './robot.ts'

export interface Setup {
  type: 'setup'
  board: Board
  /** Where the files of the board's pack are */
  base: string
  world: World
  python: boolean
  /** What the board brings along, by the id of the part */
  kinds: Record<string, Kind>
}
export interface Start {
  type: 'start'
  memory: SharedArrayBuffer
  uses: PartUse[]
  parts: Record<string, Part>
  goals: Goal[]
  /** Blocks the program contains */
  blocks: string[]
  /** main.py and its neighbours with the lines that belong to a block, or the machine code of an Arduino */
  program: { python: Record<string, string>; steps?: number[] } | { hex: string }
}
export interface Scene {
  /** What the sensors of a robot measure on its start place */
  senses: Record<string, number>
  bodies: string[]
  shapes: Shape[]
  pose: Float32Array
}
export interface Frame {
  time: number
  line: number
  parts: Record<string, Reading>
  pins: Record<string, number>
  goals: boolean[]
  pose?: Float32Array
}
export type News =
  | { type: 'scene'; scene: Scene }
  | { type: 'ready' }
  | { type: 'frame'; frame: Frame }
  | { type: 'text'; text: string }
  | { type: 'ended'; mistake?: Mistake }
  | { type: 'broken'; message: string }

const tell = (news: News) => postMessage(news)
const words = (e: unknown) => (e instanceof Error ? e.message : String(e))
const get = async (url: string) => {
  const r = await fetch(url)
  if (!r.ok) throw new Error(`The file ${url} is missing.`)
  return r
}

let board: Board
let ready: Promise<[Robot | undefined, PyodideInterface | undefined]>

async function setUpRobot(s: Setup) {
  if (!s.board.robot) return undefined
  const [mj, xml, network] = await Promise.all([
    loadMujoco({ locateFile: () => mujocoFile }),
    get(s.base + s.board.robot.model).then((r) => r.text()),
    s.board.robot.driver === 'luma'
      ? get(`${s.base}walk.safetensors`).then((r) => r.arrayBuffer())
      : undefined,
  ])
  const robot = new Robot(mj, xml, s.board, s.world, network)
  const senses = Object.entries(s.kinds).flatMap(([id, kind]) => {
    const value = robot.sense(id, kind)
    return value === undefined ? [] : [[id, value]]
  })
  tell({
    type: 'scene',
    scene: {
      senses: Object.fromEntries(senses),
      bodies: robot.bodies,
      shapes: s.board.robot.visual ? [] : robot.shapes(),
      pose: robot.pose(),
    },
  })
  return robot
}
async function setUpPython() {
  const { loadPyodide } = (await import(
    /* @vite-ignore */ `${location.origin}/vendor/pyodide/pyodide.mjs`
  )) as typeof import('pyodide')
  const names = ['__init__.py', 'robots.py']
  const [py, ...files] = await Promise.all([
    loadPyodide({ indexURL: `${location.origin}/vendor/pyodide/` }),
    ...names.map((n) => get(`/python/island/${n}`).then((r) => r.text())),
  ])
  prepare(py, Object.fromEntries(names.map((n, i) => [n, files[i]])))
  return py
}

function start(s: Start, robot: Robot | undefined, py: PyodideInterface | undefined) {
  const bench = new Bench(board, s.uses, s.parts, inputsOf(s.memory))
  bench.world = robot
  const goals = new Goals(s.goals, (b) => s.blocks.includes(b))
  const chip = 'hex' in s.program ? new Chip(s.program.hex, board.chip!, bench) : undefined
  const host = new Host(
    bench,
    s.memory,
    {
      text: (text) => tell({ type: 'text', text }),
      frame: (line) =>
        tell({
          type: 'frame',
          frame: {
            time: bench.time,
            line,
            parts: bench.readings(),
            pins: bench.levels(),
            goals: goals.done,
            pose: robot?.pose(),
          },
        }),
    },
    { robot, goals, chip, steps: 'steps' in s.program ? s.program.steps : undefined },
  )
  if (chip) {
    chip.onText = (t) => host.text(t)
    host.start()
  } else if ('python' in s.program) {
    const mistake = runPython(py!, host, s.program.python)
    host.line = 0
    tell({ type: 'ended', mistake })
  }
  host.live()
}

onmessage = async ({ data }: MessageEvent<Setup | Start>) => {
  if (data.type === 'setup') {
    board = data.board
    ready = Promise.all([setUpRobot(data), data.python ? setUpPython() : undefined])
    ready.then(
      () => tell({ type: 'ready' }),
      (e) => tell({ type: 'broken', message: words(e) }),
    )
    return
  }
  try {
    start(data, ...(await ready))
  } catch (e) {
    tell({ type: 'ended', mistake: { message: words(e) } })
  }
}
