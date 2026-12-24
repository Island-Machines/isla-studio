// Everything the window knows, in one place. Screens read it, and the functions below change it.
import { create } from 'zustand'
import type { Info, Open, Port, Settings } from '../shared/api.ts'
import { catalog, type Catalog, type PartUse, type Project } from '../shared/format.ts'
import {
  type Blocks,
  freePins,
  generate,
  identifier,
  type Problem,
  type Program,
} from '../shared/generate.ts'
import { startValue } from '../sim/bench.ts'
import type { Frame, Scene } from '../sim/worker.ts'

export type Screen = 'home' | 'program' | 'learn' | 'addons' | 'settings'
/** over: the program has ended by itself, and the world still goes on */
export type Phase = 'idle' | 'starting' | 'running' | 'stopping' | 'over'
export type Panel = 'console' | 'plotter' | 'problems' | 'code'
export interface Note {
  id: number
  text: string
  bad?: boolean
  act?: { label: string; run: () => void }
}
interface State {
  info?: Info
  all: Catalog
  screen: Screen
  open?: Open
  /** What to look for among the Arduino libraries when Add-ons opens */
  library?: string
  /** The file in the code editor */
  file: string
  saved: boolean
  /** The program that the blocks write, for this board */
  written?: Program
  problems: Problem[]
  /** Where programs run: "sim", "port:" with an address, or "pc:" with a computer */
  target: string
  ports: Port[]
  /** The Arduino board packages on this computer. Undefined without the Arduino tools. */
  cores?: string[]
  phase: Phase
  /** What Studio is doing right now, in a few words */
  work: string
  console: string
  panel?: Panel
  scene?: Scene
  /** Why the simulator cannot show this robot */
  broken?: string
  frame?: Frame
  /** Sensor values that a person set, by part */
  inputs: Record<string, number>
  goals: boolean[]
  slow: boolean
  sound: boolean
  /** The part under the pointer, so that its pins light up on the board */
  part?: string
  /** The block whose lines light up in the code */
  block?: string
  notes: Note[]
  /** Somebody has to answer: the password of a computer, or whether to download the Arduino tools */
  password?: { name: string; answer: (word?: string) => void }
  install?: (yes: boolean) => void
  /** A question from the block editor. Without `value` there is nothing to type. */
  prompt?: { title: string; value?: string; answer: (value?: string) => void }
}
export const useStore = create<State>()(() => ({
  all: catalog([]),
  screen: 'home',
  file: '',
  saved: true,
  problems: [],
  target: 'sim',
  ports: [],
  phase: 'idle',
  work: '',
  console: '',
  panel: 'console',
  inputs: {},
  goals: [],
  slow: false,
  sound: true,
  notes: [],
}))
export const { getState: get, setState: set } = useStore
export const call = window.island.call

// ---- messages
let count = 0
export function note(text: string, more: Omit<Note, 'id' | 'text'> = {}) {
  const id = ++count
  set((s) => ({ notes: [...s.notes.filter((n) => n.text !== text), { id, text, ...more }].slice(-4) }))
  setTimeout(() => forget(id), Math.max(more.act || more.bad ? 12_000 : 5000, text.length * 80))
}
export const forget = (id: number) => set((s) => ({ notes: s.notes.filter((n) => n.id !== id) }))
/** Runs something that can fail, and says so when it does. */
export async function attempt<T>(job: () => Promise<T>): Promise<T | undefined> {
  try {
    return await job()
  } catch (e) {
    note(e instanceof Error ? e.message : String(e), { bad: true })
    return undefined
  }
}

// ---- the start, settings and add-ons
export function learnInfo(info: Info) {
  set({ info, all: catalog(info.packs) })
  write()
}
export async function change(settings: Partial<Settings>) {
  const next = await attempt(() => call('settings', settings))
  if (next) set((s) => ({ info: { ...s.info!, settings: next } }))
}

// ---- the open project
export const BLOCKS = 'program.blocks.json'
export const boardOf = (s: Pick<State, 'open' | 'all'> = get()) =>
  s.open ? s.all.boards[s.open.project.board] : undefined
/** All parts: those of the board first, then those a person added. The simulator counts them in this order. */
export const usesOf = (s: Pick<State, 'open' | 'all'> = get()): PartUse[] => [
  ...(boardOf(s)?.parts ?? []),
  ...(s.open?.project.parts ?? []),
]
export const mainFile = (s: Pick<State, 'open' | 'all'> = get()) =>
  s.open?.project.mode === 'blocks' ? BLOCKS : boardOf(s)?.language === 'arduino' ? 'main.ino' : 'main.py'
export const lessonOf = (s: Pick<State, 'open' | 'all'> = get()) =>
  s.open?.project.lesson ? s.all.lessons[s.open.project.lesson] : undefined
export function blocksOf(o = get().open): Blocks {
  try {
    return JSON.parse(o?.files[BLOCKS] || '{}') as Blocks
  } catch {
    return {}
  }
}

export function show(open: Open) {
  clearTimeout(timer)
  dirty.clear()
  const s = { open, all: get().all }
  set({
    open,
    file: mainFile(s),
    saved: true,
    screen: 'program',
    target: 'sim',
    phase: 'idle',
    work: '',
    console: '',
    problems: [],
    frame: undefined,
    scene: undefined,
    broken: undefined,
    inputs: {},
    goals: [],
    block: undefined,
    part: undefined,
    panel: 'console',
  })
  write()
}

// Saving happens by itself, half a second after the last change.
const dirty = new Set<string>()
let timer: ReturnType<typeof setTimeout> | undefined
function touch(name?: string) {
  if (name) dirty.add(name)
  set({ saved: false })
  clearTimeout(timer)
  timer = setTimeout(() => void save(), 500)
}
/** The add-ons this project cannot do without */
export function packsOf({ project, files }: Pick<Open, 'project' | 'files'>): Record<string, string> {
  const { packs } = get().all
  const types = [...(files[BLOCKS] ?? '').matchAll(/"type": "([a-z][a-z0-9-]*)\//g)].map((m) => m[1])
  const names = [project.board, ...project.parts.map((p) => p.part)].map((r) => r.split('/')[0])
  const own = [...new Set([...names, ...types])].filter((id) => !packs[id]?.builtin).sort()
  return Object.fromEntries(own.map((id) => [id, packs[id]?.version ?? project.packs[id] ?? '1.0.0']))
}
export async function save() {
  clearTimeout(timer)
  const { open, saved } = get()
  if (!open || saved) return
  const names = [...dirty]
  dirty.clear()
  try {
    await call(
      'saveProject',
      open.path,
      { ...open.project, packs: packsOf(open) },
      Object.fromEntries(names.map((n) => [n, open.files[n] ?? null])),
    )
    if (!dirty.size && get().open?.path === open.path) set({ saved: true })
  } catch (e) {
    for (const n of names) dirty.add(n)
    note(`Studio could not save. ${(e as Error).message}`, {
      bad: true,
      act: { label: 'Try again', run: () => void save() },
    })
  }
}
export function editFile(name: string, text: string | undefined) {
  const { open } = get()
  if (!open || open.files[name] === text) return
  const files = { ...open.files }
  if (text === undefined) delete files[name]
  else files[name] = text
  set({ open: { ...open, files } })
  touch(name)
  if (name === BLOCKS) writeSoon()
}
export function editProject(change: Partial<Project>) {
  const { open } = get()
  if (!open) return
  set({ open: { ...open, project: { ...open.project, ...change } } })
  touch()
  write()
}

// ---- blocks to code
let writing: ReturnType<typeof setTimeout> | undefined
const writeSoon = () => {
  clearTimeout(writing)
  writing = setTimeout(write, 120)
}
export function write() {
  clearTimeout(writing)
  const { open, all, phase } = get()
  if (open?.project.mode !== 'blocks') return set({ written: undefined })
  const written = generate(open.project, blocksOf(open), all)
  set(phase === 'idle' || phase === 'over' ? { written, problems: written.problems } : { written })
}

// ---- parts
export function addPart(ref: string): PartUse | undefined {
  const s = get()
  const [part, board] = [s.all.parts[ref], boardOf(s)]
  if (!part || !board || !s.open) return
  const uses = usesOf(s)
  const same = uses.filter((u) => u.part === ref).length
  const name = same ? `${part.name} ${same + 1}` : part.name
  const id = identifier(
    name.toLowerCase(),
    uses.map((u) => u.id),
  )
  const pins = freePins(board, part, s.open.project.parts)
  const use = { id, part: ref, name, pins }
  editProject({ parts: [...s.open.project.parts, use] })
  const list = Object.values(pins)
  const missing = Object.keys(part.pins).length - list.length
  if (missing)
    note(`${name}: ${board.name} has no free pin left that fits. Choose one yourself.`, { bad: true })
  else if (list.length)
    note(
      `${name} is on ${list.length > 1 ? `pins ${list.slice(0, -1).join(', ')} and ${list.at(-1)}` : `pin ${list[0]}`}. You can change that beside the board.`,
    )
  return use
}
export const editPart = (id: string, change: Partial<PartUse>) =>
  editProject({ parts: get().open!.project.parts.map((p) => (p.id === id ? { ...p, ...change } : p)) })
export function removePart(id: string) {
  const parts = get().open!.project.parts
  const gone = parts.find((p) => p.id === id)
  editProject({ parts: parts.filter((p) => p.id !== id) })
  if (gone) note(`${gone.name} is gone.`, { act: { label: 'Undo', run: () => editProject({ parts }) } })
}
export const inputOf = (use: PartUse, s = get()) => s.inputs[use.id] ?? startValue(s.all.parts[use.part])

export const say = (text: string) => set((s) => ({ console: (s.console + text).slice(-200_000) }))
