// Makes packs from what a person fills in: a new block, a new part or a new board. No screen in here, so it can be tested.
import {
  type Block,
  type Board,
  type Catalog,
  type Code,
  type Input,
  type Pack,
  type Part,
  FORMAT,
} from './format.ts'

export const emptyPack = (id: string, name = 'My add-on'): Pack => ({
  format: FORMAT,
  id,
  name,
  version: '1.0.0',
  categories: [],
  boards: [],
  parts: [],
  blocks: [],
  worlds: [],
  examples: [],
  lessons: [],
})

/** "Soil sensor (new)" becomes "soil-sensor-new", and gets a number when that is taken. */
export function slug(name: string, taken: Iterable<string> = []) {
  const plain = name
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, ' ')
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, '-')
    .replace(/^[^a-z]+/, '')
    .slice(0, 34)
    .replace(/-$/, '')
  const base = plain || 'thing'
  const used = new Set(taken)
  for (let i = 1; ; i++) {
    const id = i === 1 ? base : `${base}-${i}`
    if (!used.has(id)) return id
  }
}
/** Makes a new version number, so that others see that something changed. */
export const bump = (v: string) => v.replace(/\d+$/, (n) => String(Number(n) + 1))
export function put<K extends 'blocks' | 'parts' | 'boards' | 'categories'>(
  pack: Pack,
  key: K,
  item: Pack[K][number],
): Pack {
  const list = pack[key] as { id: string }[]
  const at = list.findIndex((x) => x.id === item.id)
  return {
    ...pack,
    version: bump(pack.version),
    [key]: at < 0 ? [...list, item] : list.map((x, i) => (i === at ? item : x)),
  }
}

// ---- blocks
/** The words in braces, in their order */
export const slots = (text: string) => [...new Set([...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]))]
export interface BlockDraft {
  id?: string
  text: string
  category: string
  shape: 'action' | 'value'
  gives: 'number' | 'text' | 'boolean'
  inputs: Record<string, Input>
  arduino: CodeDraft
  python: CodeDraft
  help: string
}
export interface CodeDraft {
  code: string
  include: string
  library: string
  declare: string
  setup: string
  functions: string
}
export const noCode: CodeDraft = { code: '', include: '', library: '', declare: '', setup: '', functions: '' }
const lines = (s: string) =>
  s
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
function toCode(d: CodeDraft): Code | undefined {
  if (!d.code.trim()) return undefined
  const more = {
    ...(lines(d.include).length ? { include: lines(d.include) } : {}),
    ...(lines(d.library).length ? { library: lines(d.library) } : {}),
    ...(d.declare.trim() ? { declare: d.declare.trimEnd() } : {}),
    ...(d.setup.trim() ? { setup: d.setup.trimEnd() } : {}),
    // An empty line ends a function, so that two helpers with the same name in two blocks are written once.
    ...(d.functions.trim() ? { functions: d.functions.trim().split(/\n\s*\n(?=\S)/) } : {}),
  }
  const code = d.code.replace(/\s+$/, '')
  return Object.keys(more).length ? { code, ...more } : code
}
export function fromCode(c: Code | undefined): CodeDraft {
  if (!c) return noCode
  if (typeof c === 'string') return { ...noCode, code: c }
  return {
    code: c.code ?? '',
    include: (c.include ?? []).join('\n'),
    library: (c.library ?? []).join('\n'),
    declare: c.declare ?? '',
    setup: c.setup ?? '',
    functions: (c.functions ?? []).join('\n\n'),
  }
}
export function toBlock(d: BlockDraft, taken: string[]): Block {
  const inputs = Object.fromEntries(
    slots(d.text).map((k) => [k, d.inputs[k] ?? { type: 'number' as const, default: 0 }]),
  )
  const [arduino, python] = [toCode(d.arduino), toCode(d.python)]
  return {
    id: d.id ?? slug(d.text.replace(/\{\w+\}/g, ' '), taken),
    text: d.text.trim(),
    category: d.category,
    shape: d.shape,
    ...(d.shape === 'value' ? { gives: d.gives } : {}),
    inputs,
    ...(arduino ? { arduino } : {}),
    ...(python ? { python } : {}),
    ...(d.help.trim() ? { help: d.help.trim() } : {}),
  }
}
export const fromBlock = (b: Block): BlockDraft => ({
  id: b.id,
  text: b.text,
  category: b.category,
  shape: b.shape === 'value' ? 'value' : 'action',
  gives: b.gives === 'text' || b.gives === 'boolean' ? b.gives : 'number',
  inputs: b.inputs,
  arduino: fromCode(b.arduino),
  python: fromCode(b.python),
  help: b.help ?? '',
})

// ---- parts
export interface PartDraft {
  name: string
  /** The part it works like */
  like: string
  wiring: string
  unit: string
  min: number
  max: number
  volts?: [number, number]
}
const pascal = (s: string) => slug(s).replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase())
const plain = (n: number) => String(Number(n.toPrecision(6)))
/** A new part that behaves like a known one, together with its own blocks. */
export function makePart(all: Catalog, d: PartDraft, pack: Pack): { part: Part; blocks: Block[] } {
  const base = all.parts[d.like]
  const id = slug(
    d.name,
    pack.parts.map((p) => p.id),
  )
  const part: Part = {
    ...base,
    id,
    name: d.name.trim(),
    about: undefined,
    wiring: d.wiring.trim() || undefined,
  }
  const measured = base.kind === 'analog'
  if (measured) {
    const range = d.volts ? `, volts=(${d.volts.map(plain).join(', ')})` : ''
    Object.assign(part, {
      unit: d.unit.trim() || undefined,
      min: d.min,
      max: d.max,
      start: undefined,
      volts: d.volts,
    })
    part.arduino = { declare: 'const int {id} = {pin};' }
    part.python = { declare: `{id} = AnalogSensor({pin}, ${plain(d.min)}, ${plain(d.max)}${range})` }
  }
  const taken = pack.blocks.map((b) => b.id)
  const blocks = Object.entries(all.blocks)
    .filter(([, b]) => Object.values(b.inputs).some((i) => i.type === 'part' && i.part === d.like))
    .map(([, b]): Block => {
      const next = slug(`${id} ${b.id.split('-').slice(1).join(' ') || 'use'}`, taken)
      taken.push(next)
      const inputs = Object.fromEntries(
        Object.entries(b.inputs).map(([k, i]) => [
          k,
          i.type === 'part' && i.part === d.like ? { ...i, part: id } : i,
        ]),
      )
      if (!measured) return { ...b, id: next, inputs, help: undefined }
      const slot = Object.keys(b.inputs)[0]
      const read = `read${pascal(d.name)}`
      const body = d.volts
        ? `  float volts = analogRead(pin) * {volts} / {steps}.0;\n  return ${plain(d.min)} + (volts - ${plain(d.volts[0])}) * ${plain((d.max - d.min) / (d.volts[1] - d.volts[0]))};`
        : `  return ${plain(d.min)} + analogRead(pin) * ${plain(d.max - d.min)}.0 / {steps};`.replace(
            /(\.\d+)\.0/,
            '$1',
          )
      return {
        id: next,
        text: `{${slot}}${d.unit.trim() ? ` in ${d.unit.trim()}` : ''}`,
        category: b.category,
        shape: 'value',
        gives: 'number',
        inputs,
        arduino: { code: `${read}({${slot}})`, functions: [`float ${read}(int pin) {\n${body}\n}`] },
        python: `{${slot}}.value`,
      }
    })
  return { part, blocks }
}

// ---- boards
/** Pins as text, one in each line, so that a whole board can be typed or pasted. */
export const pinText = (pins: string[]) => pins.join('\n')
export const pinLines = (text: string) => lines(text).map((l) => l.replace(/\s+/g, ' '))
export interface BoardDraft {
  id?: string
  name: string
  about: string
  language: Board['language']
  fqbn: string
  url: string
  volts: number
  analogMax: number
  weakPins?: boolean
  top: string
  bottom: string
  /** The drawing of the board it is the same as, and what is soldered onto that board */
  looks?: Board['looks']
  parts: Board['parts']
}
export function toBoard(d: BoardDraft, pack: Pack): Board {
  const chip = d.language === 'arduino' ? chipOf(d.fqbn) : undefined
  const pins = { top: pinLines(d.top), bottom: pinLines(d.bottom) }
  const labels = [...pins.top, ...pins.bottom].map((l) => l.split(' ')[0])
  return {
    id:
      d.id ??
      slug(
        d.name,
        pack.boards.map((b) => b.id),
      ),
    name: d.name.trim(),
    kind: d.language === 'python' ? 'computer' : 'board',
    ...(d.about.trim() ? { about: d.about.trim() } : {}),
    language: d.language,
    ...(d.language === 'arduino'
      ? { arduino: { fqbn: d.fqbn.trim(), ...(d.url.trim() ? { url: d.url.trim() } : {}) } }
      : {}),
    ...(chip ? { chip } : {}),
    volts: d.volts,
    analogMax: d.analogMax,
    ...(d.weakPins ? { weakPins: true } : {}),
    pins,
    // The words on a chip belong to the other board.
    ...(d.looks
      ? { looks: { ...d.looks, shapes: d.looks.shapes.map(({ text: _, ...shape }) => shape) } }
      : {}),
    parts: d.parts.filter((p) => Object.values(p.pins).every((pin) => labels.includes(pin))),
  }
}
/** Boards that carry one of the two chips the simulator knows */
export function chipOf(fqbn: string): Board['chip'] {
  if (
    /^arduino:avr:(uno|nano|mini|pro|ethernet|fio|diecimila|unomini)(:|$)/.test(fqbn) &&
    !/atmega168|atmega8/.test(fqbn)
  )
    return 'atmega328p'
  if (/^arduino:avr:(mega|megaADK)(:|$)/.test(fqbn) && !/atmega1280/.test(fqbn)) return 'atmega2560'
  return undefined
}
