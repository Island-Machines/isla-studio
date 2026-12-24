// Runs programs in the simulator without a window, as fast as the computer can.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import loadMujoco from '@mujoco/mujoco'
import { loadPyodide } from 'pyodide'
import type { Goal, Project } from '../src/shared/format.ts'
import { Bench, Goals, startValue } from '../src/sim/bench.ts'
import { Chip, type ChipName } from '../src/sim/chip.ts'
import { Host, inputsOf, memory, prepare, runPython, typeInto } from '../src/sim/python.ts'
import { Robot } from '../src/sim/robot.ts'
import { all, root } from './helpers.ts'

const library = Object.fromEntries(
  ['__init__.py', 'robots.py'].map((f) => [f, readFileSync(join(root, 'python/island', f), 'utf8')]),
)
let mujoco: ReturnType<typeof loadMujoco> | undefined

type Setup = Pick<Project, 'board' | 'parts' | 'world'>
interface Options {
  seconds?: number
  goals?: Goal[]
  uses?: (b: string) => boolean
  typed?: string
  /** Sensor values, by part */
  inputs?: Record<string, number>
  /** Somebody who moves the sensors while the program runs */
  hands?: (time: number) => Record<string, number>
  /** Called every 10 ms of simulated time */
  watch?: (b: Bench, r?: Robot) => void
}
async function setUp(p: Setup, o: Options) {
  const board = all.boards[p.board]
  const shared = memory()
  const uses = [...board.parts, ...p.parts]
  uses.forEach(
    (u, i) => (inputsOf(shared)[i] = Math.round((o.inputs?.[u.id] ?? startValue(all.parts[u.part])) * 1000)),
  )
  const bench = new Bench(board, uses, all.parts, inputsOf(shared))
  let robot: Robot | undefined
  if (board.robot) {
    const at = join(root, 'packs', p.board.split('/')[0])
    const net =
      board.robot.driver === 'luma'
        ? (new Uint8Array(readFileSync(join(at, 'walk.safetensors'))).buffer as ArrayBuffer)
        : undefined
    robot = new Robot(
      await (mujoco ??= loadMujoco()),
      readFileSync(join(at, board.robot.model), 'utf8'),
      board,
      all.worlds[p.world ?? 'rover/open-floor'],
      net,
    )
    bench.world = robot
  }
  const goals = new Goals(o.goals ?? [], o.uses ?? (() => false))
  if (o.typed) typeInto(shared, o.typed)
  const move = () => {
    for (const [id, v] of Object.entries(o.hands?.(bench.time) ?? {}))
      inputsOf(shared)[uses.findIndex((u) => u.id === id)] = Math.round(v * 1000)
  }
  return { bench, robot, goals, shared, move }
}

class Enough extends Error {}
export async function python(p: Setup, code: string, o: Options = {}) {
  const { bench, robot, goals, shared, move } = await setUp(p, o)
  const py = await loadPyodide({ indexURL: join(root, 'node_modules/pyodide') })
  prepare(py, library)
  let text = ''
  const host = new Host(
    bench,
    shared,
    { text: (t) => (text += t), frame: () => {} },
    { robot, goals, fast: true },
  )
  const look = goals.look.bind(goals)
  goals.look = (b) => {
    look(b)
    move()
    o.watch?.(b, robot)
    if (b.time >= (o.seconds ?? 10)) throw new Enough('Enough')
  }
  let mistake
  try {
    mistake = runPython(py, host, { 'main.py': code })
  } catch (e) {
    if (!(e instanceof Enough) && !String(e).includes('Enough')) throw e
  }
  return {
    text,
    mistake: mistake?.message.includes('Enough') ? undefined : mistake,
    bench,
    robot,
    done: goals.done,
  }
}
export async function chip(p: Setup, hex: string, o: Options = {}) {
  const { bench, robot, goals, move } = await setUp(p, o)
  const c = new Chip(hex, all.boards[p.board].chip as ChipName, bench)
  let text = ''
  c.onText = (t) => ((text += t), goals.hear(text))
  if (o.typed) c.type(o.typed)
  while (bench.time < (o.seconds ?? 10)) {
    c.run(0.001)
    goals.look(bench)
    move()
    o.watch?.(bench, robot)
  }
  return { text, bench, robot, done: goals.done }
}
