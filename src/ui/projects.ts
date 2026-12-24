// Starting, opening and copying projects.
import type { Open } from '../shared/api.ts'
import type { Catalog, PartUse } from '../shared/format.ts'
import { type Blocks, fits, freePins, generate, type Node, pinList } from '../shared/generate.ts'
import { attempt, BLOCKS, boardOf, call, editProject, get, note, save, set, show } from './store.ts'

/** The first program of a new project: small, and it does something you can see at once. */
export function starter(
  all: Catalog,
  ref: string,
): { blocks: Blocks; parts: { id: string; part: string; name: string; pins: Record<string, string> }[] } {
  const board = all.boards[ref]
  const program = (first?: Node) =>
    ({
      blocks: {
        languageVersion: 0,
        blocks: [
          { type: 'core/start', id: 'start', x: 48, y: 40, ...(first ? { next: { block: first } } : {}) },
        ],
      },
    }) as Blocks
  const number = (n: number) => ({ shadow: { type: 'math_number', fields: { NUM: n } } })
  if (all.blocks['luma-1/walk']?.boards?.includes(ref))
    return {
      blocks: program({
        type: 'luma-1/walk',
        inputs: { distance: number(50) },
        next: { block: { type: 'luma-1/wave', fields: { side: '"right"' } } },
      }),
      parts: [],
    }
  if (all.blocks['rover/go']?.boards?.includes(ref))
    return {
      blocks: program({
        type: 'rover/go',
        fields: { direction: '' },
        inputs: { distance: number(50) },
        next: { block: { type: 'rover/turn', fields: { direction: '' }, inputs: { degrees: number(90) } } },
      }),
      parts: [],
    }
  const led = all.parts['parts/led']
  if (!board || !led) return { blocks: program(), parts: [] }
  const own = board.parts.find((p) => p.part === 'parts/led')
  const pins = freePins(board, led, [])
  const parts = own || !pins.pin ? [] : [{ id: 'led', part: 'parts/led', name: 'LED', pins }]
  const id = own?.id ?? parts[0]?.id
  if (!id) return { blocks: program(), parts }
  const blink: Node = {
    type: 'parts/led-toggle',
    fields: { led: id },
    next: { block: { type: 'core/wait', inputs: { seconds: number(0.5) } } },
  }
  return { blocks: program({ type: 'core/forever', inputs: { do: { block: blink } } }), parts }
}

export async function start(name: string, board: string, mode: 'blocks' | 'code') {
  const { all } = get()
  const { blocks, parts } = starter(all, board)
  const project = { name, board, mode, parts, packs: {} }
  const files =
    mode === 'blocks'
      ? { [BLOCKS]: JSON.stringify(blocks, null, 2) + '\n' }
      : {
          [all.boards[board].language === 'python' ? 'main.py' : 'main.ino']: generate(project, blocks, all)
            .code,
        }
  return enter(() => call('createProject', project, files))
}
/** Saves the project that is open now, then opens the next one. */
export async function enter(job: () => Promise<Open | undefined>) {
  await save()
  const open = await attempt(job)
  if (!open) return false
  show(open)
  const info = await attempt(() => call('info'))
  if (info) set({ info })
  return true
}
/** The parts of a project on another board. They keep their pins where that board can use them. */
export function moveParts(all: Catalog, ref: string, parts: PartUse[]): PartUse[] {
  const board = all.boards[ref]
  const list = pinList(board)
  const moved: PartUse[] = []
  for (const p of parts) {
    // The robot has this part itself, such as the eyes of the Rover.
    if (board.parts.some((own) => own.id === p.id && own.part === p.part)) continue
    const def = all.parts[p.part]
    const taken = [...board.parts, ...moved].flatMap((u) => Object.values(u.pins))
    const stays = Object.entries(def?.pins ?? {}).every(([key, need]) => {
      const info = list.find((x) => x.label === p.pins[key])
      return info && fits(info, need.needs) && !taken.includes(info.label)
    })
    moved.push(!def || !list.length || stays ? p : { ...p, pins: freePins(board, def, moved) })
  }
  return moved
}
export function changeBoard(ref: string) {
  const { open, all } = get()
  const { board, parts, world } = open!.project
  editProject({ board: ref, parts: moveParts(all, ref, parts), world: undefined })
  note(`This project is for ${all.boards[ref].name} now. Look at the pins once.`, {
    act: { label: 'Undo', run: () => editProject({ board, parts, world }) },
  })
}
/** Copies a project made of blocks into a project made of code. The blocks stay as they are. */
export async function continueInCode() {
  const { open, written } = get()
  const board = boardOf()
  if (!open || !written || !board) return
  const bad = written.problems.find((p) => !p.warning)
  if (bad) return set({ panel: 'problems', problems: written.problems })
  const { name, lesson: _, ...rest } = open.project
  const done = await enter(() =>
    call(
      'createProject',
      { ...rest, name: `${name} in code`, mode: 'code' },
      { [board.language === 'python' ? 'main.py' : 'main.ino']: written.code },
    ),
  )
  if (done) note('This is a copy. Your project with blocks is still in the list.')
}
