// Runs the simulator. A running program cannot be interrupted, so Stop ends its worker and shows a fresh world.
import type { World } from '../shared/format.ts'
import { flagsOf, inputsOf, LAYOUT, memory, typeInto } from '../sim/python.ts'
import type { Frame, News, Scene, Setup, Start } from '../sim/worker.ts'
import { boardOf, get, inputOf, lessonOf, say, set, usesOf } from './store.ts'

interface Slot {
  key: string
  worker: Worker
  ready: Promise<void>
  used: boolean
  scene?: Scene
}
let live: Slot | undefined
let spare: Slot | undefined
let shared: SharedArrayBuffer | undefined
let ended: (mistake?: Extract<News, { type: 'ended' }>['mistake']) => void = () => {}
/** The 3D view and the block editor listen here, 60 times a second, without going through the screen's state. */
export const onFrame = new Set<(f: Frame) => void>()

const plain: World = { id: 'open-floor', name: 'Open floor', start: [0, 0, 0], boxes: [], line: [] }
function setup(): Setup | undefined {
  const s = get()
  const board = boardOf(s)
  if (!s.open || !board) return undefined
  const python = s.open.project.mode === 'blocks' || board.language === 'python'
  return {
    type: 'setup',
    board,
    base: `/packs/${s.open.project.board.split('/')[0]}/`,
    world: s.all.worlds[s.open.project.world ?? 'rover/open-floor'] ?? plain,
    python,
    kinds: Object.fromEntries(
      board.parts.flatMap((p) => (s.all.parts[p.part] ? [[p.id, s.all.parts[p.part].kind]] : [])),
    ),
  }
}
function make(order: Setup): Slot {
  const worker = new Worker(new URL('../sim/worker.ts', import.meta.url), {
    type: 'module',
    name: 'simulator',
  })
  let [done, fail] = [() => {}, (_: Error) => {}]
  const ready = new Promise<void>((a, b) => ([done, fail] = [a, b]))
  ready.catch(() => {})
  const slot: Slot = { key: JSON.stringify(order), worker, ready, used: false }
  let drawn = 0
  worker.onerror = (e) => fail(new Error(e.message || 'The simulator could not start.'))
  worker.onmessage = ({ data }: MessageEvent<News>) => {
    if (data.type === 'ready') done()
    else if (data.type === 'broken') {
      fail(new Error(data.message))
      if (slot === live) set({ broken: data.message })
    } else if (data.type === 'scene') {
      slot.scene = data.scene
      if (slot === live) set({ scene: data.scene })
    }
    if (slot !== live) return
    if (data.type === 'text') say(data.text)
    else if (data.type === 'ended') ended(data.mistake)
    else if (data.type === 'frame') {
      for (const hear of onFrame) hear(data.frame)
      const now = performance.now()
      if (now - drawn < 33 && !data.frame.goals.some((g, i) => g && !get().goals[i])) return
      drawn = now
      set({ frame: data.frame, goals: data.frame.goals })
    }
  }
  worker.postMessage(order)
  return slot
}
const end = (s: Slot | undefined) => s?.worker.terminate()

/** Puts the robot of this project on its start place. Does nothing when it is there already. */
export function reset() {
  const order = setup()
  const key = JSON.stringify(order)
  if (live && !live.used && live.key === key) return
  end(live)
  live = undefined
  if (spare && spare.key !== key) {
    end(spare)
    spare = undefined
  }
  set({ frame: undefined, broken: undefined })
  if (!order) return set({ scene: undefined })
  live = spare ?? make(order)
  spare = undefined
  set({ scene: live.scene ?? (order.board.robot ? get().scene : undefined) })
}
/** Gets the next run ready while the last world is still on the stage. */
export function warm() {
  const order = setup()
  if (order && !spare) spare = make(order)
}

/** `cancelled` tells whether somebody pressed Stop while the simulator was still getting ready. */
export async function play(
  program: Start['program'],
  blocks: string[],
  onEnd: typeof ended,
  cancelled: () => boolean,
) {
  reset()
  const slot = live
  if (!slot) return
  const s = get()
  const uses = usesOf(s)
  const mine = (shared = memory() as SharedArrayBuffer)
  uses.forEach((u, i) => (inputsOf(mine)[i] = Math.round((s.all.parts[u.part] ? inputOf(u, s) : 0) * 1000)))
  flagsOf(mine)[LAYOUT.slow] = s.slow ? 400 : 0
  await slot.ready
  if (slot !== live || cancelled()) return
  slot.used = true
  ended = onEnd
  const order: Start = {
    type: 'start',
    memory: mine,
    uses,
    parts: s.all.parts,
    goals: lessonOf(s)?.goals ?? [],
    blocks,
    program,
  }
  slot.worker.postMessage(order)
}
export const typeToSim = (text: string) => shared && typeInto(shared, text)

export function setInput(id: string, value: number) {
  set((s) => ({ inputs: { ...s.inputs, [id]: value } }))
  const i = usesOf().findIndex((u) => u.id === id)
  if (shared && i >= 0) Atomics.store(inputsOf(shared), i, Math.round(value * 1000))
}
export function setSlow(slow: boolean) {
  set({ slow })
  if (shared) Atomics.store(flagsOf(shared), LAYOUT.slow, slow ? 400 : 0)
}
