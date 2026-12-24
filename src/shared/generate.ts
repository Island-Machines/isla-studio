// Blocks in, readable code out. Works on the saved blocks (plain JSON), so it runs anywhere and needs no screen.
import type { Block, Board, Catalog, Code, Input, PartUse, Project } from './format.ts'

export interface Node {
  type: string
  id?: string
  x?: number
  y?: number
  fields?: Record<string, unknown>
  inputs?: Record<string, { block?: Node; shadow?: Node } | undefined>
  next?: { block?: Node }
  extraState?: { name?: string; params?: (string | { name: string; id?: string })[] }
  disabledReasons?: string[]
}
export interface Blocks {
  blocks?: { blocks?: Node[] }
  variables?: { id: string; name: string }[]
}
export type Language = Board['language']
export interface Problem {
  message: string
  block?: string
  file?: string
  line?: number
  column?: number
  warning?: boolean
  /** An Arduino library is missing. These words find it. */
  library?: string
}
export interface Program {
  code: string
  /** The block that wrote each line */
  lines: (string | undefined)[]
  problems: Problem[]
  libraries: string[]
}

type Type = 'boolean' | 'whole' | 'number' | 'text'
interface Value {
  code: string
  type: Type
  literal?: boolean
}
interface Line {
  text: string
  block?: string
}

const cpp: Record<Type, [string, string]> = {
  boolean: ['bool', 'false'],
  whole: ['long', '0'],
  number: ['float', '0'],
  text: ['String', '""'],
}
const python: Record<Type, string> = { boolean: 'False', whole: '0', number: '0', text: '""' }

// Names that already mean something in one of the languages.
const reserved = new Set(
  `auto bool boolean break byte case catch char class const continue default delete do double else enum extern false float for
  friend goto if inline int long namespace new operator private protected public register return short signed sizeof static struct
  switch template this throw true try typedef union unsigned using virtual void volatile while word and or not setup loop String
  Serial HIGH LOW INPUT OUTPUT delay millis micros map abs min max random round sin cos tan sqrt pow tone string
  as assert async await def del elif except finally from global import in is lambda None nonlocal pass raise with yield True False
  print range len str int float list dict set input open type sum all any id time wait seconds say plot typed number scale every robot math drive`.split(
    /\s+/,
  ),
)
/** Turns "My speed" into a name both languages accept, and keeps names apart. */
export function identifier(name: string, taken: Iterable<string> = []) {
  let base = name
    .normalize('NFKD')
    .replace(/[^\w ]/g, '')
    .trim()
    .replace(/\s+/g, '_')
  if (!/^[A-Za-z_]/.test(base)) base = `value_${base}`.replace(/_$/, '')
  const used = new Set(taken)
  let out = base
  for (let i = 2; reserved.has(out) || used.has(out); i++) out = `${base}_${i}`
  return out
}

const parts = (c: Code | undefined) => (typeof c === 'string' ? { code: c } : (c ?? {}))
const number = (n: unknown) => String(Number(n) || 0)
/** Whether a value can stand next to an operator without brackets. */
function whole(code: string) {
  let rest = code.replace(/"(?:[^"\\]|\\.)*"/g, 's')
  for (let last = ''; last !== rest;) [last, rest] = [rest, rest.replace(/\([^()]*\)|\[[^[\]]*\]/g, '')]
  return /^!?-?[\w.]*$/.test(rest)
}
const join = (a: Type | undefined, b: Type | undefined): Type | undefined =>
  !a || a === b
    ? b
    : !b
      ? a
      : a === 'text' || b === 'text'
        ? 'text'
        : a === 'number' || b === 'number'
          ? 'number'
          : 'whole'

export function generate(
  project: Pick<Project, 'name' | 'board' | 'parts'>,
  workspace: Blocks,
  catalog: Catalog,
  language: Language = catalog.boards[project.board]?.language ?? 'python',
): Program {
  const board = catalog.boards[project.board]
  const py = language === 'python'
  const tab = py ? '    ' : '  '
  const problems: Problem[] = []
  const tell = (message: string, block?: Node, warning?: boolean) => {
    if (!problems.some((p) => p.message === message && p.block === block?.id))
      problems.push({ message, block: block?.id, warning })
  }
  if (!board)
    return {
      code: '',
      lines: [],
      problems: [{ message: `The board "${project.board}" is missing. Add its add-on first.` }],
      libraries: [],
    }
  const uses: PartUse[] = [...board.parts, ...project.parts]
  const top = workspace.blocks?.blocks ?? []
  const definitions = top.filter((b) => b.type.startsWith('procedures_def') && !b.disabledReasons?.length)

  // ---- names
  const taken = new Set(uses.map((p) => p.id))
  const variables = new Map<string, string>()
  const byName = new Map<string, string>()
  for (const v of workspace.variables ?? []) {
    const n = identifier(v.name, taken)
    taken.add(n)
    variables.set(v.id, n)
    byName.set(v.name, n)
  }
  const functions = new Map<string, string>()
  for (const d of definitions) {
    const n = identifier(String(d.fields?.NAME ?? 'my block'), taken)
    taken.add(n)
    functions.set(String(d.fields?.NAME), n)
  }
  const params = (n: Node) => (n.extraState?.params ?? []).map((p) => (typeof p === 'string' ? p : p.name))

  // ---- what the program collects on its way
  const includes = new Set<string>()
  const libraries = new Set<string>()
  const declared = new Set<string>()
  const setup = new Set<string>()
  const helpers = new Set<string>()
  const types = new Map<string, Type>() // variable, parameter "f(a", result "f()"
  const used = new Set<string>()
  const numbers = new Map<Node, number>()
  let changed = false
  let scope = '' // the My Block being written
  let assigned = new Set<string>()
  const learn = (key: string, type: Type | undefined) => {
    const next = join(types.get(key), type)
    if (next && next !== types.get(key)) {
      if (!py && types.has(key) && next === 'text')
        tell(
          `"${key.replace(/^.*\(/, '')}" holds text in one place and a number in another. On this board a variable keeps one kind of value.`,
        )
      types.set(key, next)
      changed = true
    }
  }

  function add(c: ReturnType<typeof parts>, fill: (t: string) => string) {
    for (const i of c.include ?? []) {
      const other = !py && board.arduino?.replace?.[i]
      includes.add(other ? other.include : i)
      if (other) libraries.add(other.library)
    }
    for (const l of c.library ?? [])
      if (
        py ||
        !Object.values(board.arduino?.replace ?? {}).some((r) =>
          c.include?.some((i) => board.arduino?.replace?.[i] === r),
        )
      )
        libraries.add(l)
    if (c.declare) declared.add(fill(c.declare))
    if (c.setup) setup.add(fill(c.setup))
    for (const f of c.functions ?? []) helpers.add(fill(f))
  }

  const facts: Record<string, string> = { volts: String(board.volts), steps: String(board.analogMax) }
  const pin = (p: string) => (py && !/^\d+$/.test(p) ? JSON.stringify(p) : p)

  // ---- values
  function value(n: Node | undefined, wanted: Input, owner: Node): Value {
    if (!n || n.disabledReasons?.length) {
      if (wanted.type === 'boolean') {
        tell('This block needs a condition. Drop a six-sided block into the empty slot.', owner)
        return { code: py ? 'False' : 'false', type: 'boolean', literal: true }
      }
      if (wanted.type === 'text') return { code: '""', type: 'text', literal: true }
      return { code: '0', type: 'whole', literal: true }
    }
    if (n.type === 'math_number') {
      const code = number(n.fields?.NUM)
      return { code, type: /^-?\d+$/.test(code) ? 'whole' : 'number', literal: true }
    }
    if (n.type === 'text')
      return { code: JSON.stringify(String(n.fields?.TEXT ?? '')), type: 'text', literal: true }
    if (n.type === 'variables_get') return variable(n.fields?.VAR)
    if (n.type === 'procedures_callreturn') {
      const name = String(n.extraState?.name)
      return { code: call(n), type: types.get(`${name}()`) ?? 'number' }
    }
    const def = catalog.blocks[n.type]
    const c = parts(def?.[language])
    if (!def || !c.code) {
      missing(n, def)
      return { code: '0', type: 'whole' }
    }
    const args = inputs(n, def)
    add(c, (t) => fill(t, n, def, args))
    const same = Object.entries(def.inputs)
      .filter(([, i]) => i.type === 'number' || i.type === 'any')
      .reduce<Type | undefined>((t, [k]) => join(t, args[k]?.type), undefined)
    return {
      code: fill(c.code, n, def, args),
      type: def.gives === 'same' ? (same ?? 'number') : (def.gives ?? 'number'),
    }
  }
  function variable(field: unknown): Value {
    const id = String((field as { id?: string })?.id ?? field ?? '')
    const name = variables.get(id) ?? 'value'
    const own = scope && types.get(`${scope}(${name}`)
    if (!own) used.add(name)
    return { code: name, type: own || types.get(name) || 'whole' }
  }
  function call(n: Node) {
    const name = String(n.extraState?.name)
    if (!functions.has(name)) tell(`The block "${name}" does not exist any more.`, n)
    const args = params(n).map((p, i) => {
      const v = value(n.inputs?.[`ARG${i}`]?.block ?? n.inputs?.[`ARG${i}`]?.shadow, { type: 'any' }, n)
      learn(`${name}(${byName.get(p) ?? identifier(p)}`, v.type)
      return v.code
    })
    return `${functions.get(name) ?? identifier(name)}(${args.join(', ')})`
  }
  function missing(n: Node, def?: Block) {
    const pack = n.type.split('/')[0]
    if (!def) tell(`This block comes from the add-on "${pack}", which is not installed.`, n)
    else
      tell(
        `"${def.text.replace(/\{(\w+)\}/g, '…')}" has no ${py ? 'Python' : 'Arduino'} code, so it cannot run on ${board.name}.`,
        n,
      )
  }

  type Args = Record<string, Value & { body?: Line[]; part?: PartUse }>
  function inputs(n: Node, def: Block): Args {
    const out: Args = {}
    for (const [key, i] of Object.entries(def.inputs)) {
      const field = n.fields?.[key]
      if (i.type === 'blocks') out[key] = { code: '', type: 'text', body: stack(n.inputs?.[key]?.block) }
      else if (i.type === 'choice') {
        const option = i.options.find((o) => o.value === field) ?? i.options[0]
        out[key] = { code: (py && option.python) || option.value, type: 'text' }
      } else if (i.type === 'pin') out[key] = { code: pin(String(field ?? '')), type: 'whole' }
      else if (i.type === 'variable') out[key] = variable(field)
      else if (i.type === 'part') {
        const part = uses.find((p) => p.id === field && p.part === i.part)
        if (!part)
          tell(
            `Choose a part for this block. ${field ? `"${field}" is not on the board any more.` : ''}`.trim(),
            n,
          )
        const label = Object.values(part?.pins ?? {})[0]
        const info = i.needs && pinList(board).find((p) => p.label === label)
        if (part && info && !fits(info, i.needs!)) {
          const others = pinList(board).filter((p) => fits(p, i.needs!) && !p.can.has('careful'))
          tell(
            `${part.name} is on pin ${label}, which cannot do this. ${
              others.length
                ? `${board.parts.some((p) => p.id === part.id) ? 'Use a part of your own on' : 'Move it to'} one of these: ${others
                    .slice(0, 8)
                    .map((p) => p.label)
                    .join(', ')}.`
                : `${board.name} has no pin that can.`
            }`,
            n,
          )
        }
        out[key] = { code: part?.id ?? '0', type: 'text', part }
      } else out[key] = value(n.inputs?.[key]?.block ?? n.inputs?.[key]?.shadow, i, n)
    }
    for (const [key, i] of Object.entries(def.inputs))
      if (i.type === 'variable' && i.gets) {
        const type = i.gets in def.inputs ? out[i.gets].type : (i.gets as Type)
        learn(types.has(`${scope}(${out[key].code}`) ? `${scope}(${out[key].code}` : out[key].code, type)
        assigned.add(out[key].code)
      }
    return out
  }

  /** Puts the values into a template. Adds brackets and conversions only where the result needs them. */
  function fill(template: string, n: Node, def: Block, args: Args): string {
    let out = ''
    let rest = template
    for (;;) {
      const m = /\{(#|[a-z]\w*)(?:\.(\w+))?(?::(\w+))?\}/.exec(rest)
      if (!m) return out + rest
      out += rest.slice(0, m.index)
      rest = rest.slice(m.index + m[0].length)
      const [all, key, sub, to] = m
      if (key === '#') {
        if (!numbers.has(n)) numbers.set(n, numbers.size + 1)
        out += numbers.get(n)
        continue
      }
      const v = args[key]
      const input = def.inputs[key]
      if (!v || !input) {
        out += facts[key] ?? all
        continue
      }
      if (input.type === 'part') {
        out += sub ? pin(v.part?.pins[sub] ?? '0') : v.code
        continue
      }
      if (['choice', 'pin', 'variable'].includes(input.type)) {
        out += v.code
        continue
      }
      // 0.5 * 1000 becomes 500, because that is what a person would write.
      const math =
        v.literal &&
        v.type !== 'text' &&
        /[(,]\s*$/.test(out) &&
        /^\s*([*+/])\s*(\d+(?:\.\d+)?)(?=\s*[),])/.exec(rest)
      if (math) {
        const a = Number(v.code)
        const b = Number(math[2])
        out += number(Number((math[1] === '*' ? a * b : math[1] === '/' ? a / b : a + b).toPrecision(12)))
        rest = rest.slice(math[0].length)
        continue
      }
      const code = convert(v, to)
      const alone = /(^|[(,[\n]|[^=!<>+*/-]=|\breturn)\s*$/.test(out) && /^\s*([),;:\]\n]|$)/.test(rest)
      const bare = alone || (whole(code) && !(/-\s*$/.test(out) && code.startsWith('-')))
      out += bare ? code : `(${code})`
    }
  }
  function convert(v: Value, to: string | undefined) {
    const inner = whole(v.code) ? v.code : `(${v.code})`
    if (to === 'text')
      return py
        ? v.type === 'text'
          ? v.code
          : v.type === 'number'
            ? `format(${v.code}, ".2f")`
            : `str(${v.code})`
        : v.type === 'text' && !v.literal
          ? v.code
          : `String(${v.code})`
    if (to === 'whole' && v.type === 'number') return py ? `int(${v.code})` : `(long)${inner}`
    if (py || v.type === 'number' || v.type === 'text') return v.code
    if (to === 'float') return v.literal ? `${v.code}.0` : `(float)${inner}`
    // An int holds only 32767 on small boards. A long is enough for everything a person counts.
    if (to === 'long') return v.literal ? `${v.code}L` : /^\w+$/.test(v.code) ? v.code : `(long)${inner}`
    return v.code
  }

  // ---- actions
  function stack(n: Node | undefined): Line[] {
    const out: Line[] = []
    for (; n; n = n.next?.block) if (!n.disabledReasons?.length) out.push(...action(n))
    return out
  }
  function action(n: Node): Line[] {
    if (n.type === 'procedures_callnoreturn') return [{ text: call(n) + (py ? '' : ';'), block: n.id }]
    const def = catalog.blocks[n.type]
    const c = parts(def?.[language])
    if (!def || !c.code) {
      missing(n, def)
      return []
    }
    const args = inputs(n, def)
    add(c, (t) => fill(t, n, def, args))
    const out: Line[] = []
    // Bodies go in line by line, so that every line keeps the block that wrote it.
    let text = ''
    const flush = () => {
      if (text)
        out.push(
          ...fill(text.replace(/\n$/, ''), n, def, args)
            .split('\n')
            .map((t) => ({ text: t, block: n.id })),
        )
      text = ''
    }
    for (const row of c.code.split('\n')) {
      const m = /^(\s*)\{([a-z]\w*)\}$/.exec(row)
      const body = m && args[m[2]]?.body
      if (!body) {
        text += row + '\n'
        continue
      }
      flush()
      const inside = body.length ? body : py ? [{ text: 'pass', block: n.id }] : []
      out.push(...indent(inside, m[1].length ? tab : ''))
    }
    flush()
    return out
  }
  const indent = (lines: Line[], by = tab) => lines.map((l) => ({ ...l, text: l.text && by + l.text }))
  const plain = (text: string): Line[] => text.split('\n').map((t) => ({ text: t }))

  function define(d: Node): Line[] {
    const key = String(d.fields?.NAME)
    const name = functions.get(key)!
    scope = key
    const outer = assigned
    assigned = new Set()
    const args = params(d).map((p) => byName.get(p) ?? identifier(p))
    for (const a of args) if (!types.has(`${key}(${a}`)) types.set(`${key}(${a}`, 'whole')
    const body = stack(d.inputs?.STACK?.block)
    let result: Type | undefined
    if (d.type === 'procedures_defreturn') {
      const v = value(d.inputs?.RETURN?.block, { type: 'any' }, d)
      learn(`${key}()`, v.type)
      result = v.type
      body.push({ text: `return ${v.code}${py ? '' : ';'}`, block: d.id })
    }
    const globals = [...assigned].filter((a) => !args.includes(a))
    assigned = outer
    scope = ''
    if (py) {
      if (globals.length) body.unshift({ text: `global ${globals.join(', ')}`, block: d.id })
      return [
        { text: `def ${name}(${args.join(', ')}):`, block: d.id },
        ...indent(body.length ? body : [{ text: 'pass' }]),
      ]
    }
    const list = args.map((a) => `${cpp[types.get(`${key}(${a}`)!][0]} ${a}`).join(', ')
    return [
      { text: `${result ? cpp[result][0] : 'void'} ${name}(${list}) {`, block: d.id },
      ...indent(body),
      { text: '}', block: d.id },
    ]
  }

  // ---- the program. What a variable holds depends on the rest, so repeat until nothing new is learned.
  let once: Line[] = []
  let again: Line[] = []
  let own: Line[][] = []
  const start = top.find((b) => catalog.blocks[b.type]?.shape === 'start')
  for (let round = 0; round < 8; round++) {
    changed = false
    for (const s of [includes, libraries, declared, setup, helpers, used, assigned]) s.clear()
    numbers.clear()
    once = []
    again = []
    for (let n = start?.next?.block; n; n = n.next?.block) {
      if (n.disabledReasons?.length) continue
      if (!py && n.type === 'core/forever') again = stack(n.inputs?.do?.block)
      else once.push(...action(n))
    }
    own = definitions.map(define)
    if (!changed) break
  }

  // ---- parts that the program mentions
  const body = [...once, ...again, ...own.flat(), ...[...helpers, ...setup, ...declared].flatMap(plain)]
    .map((l) => l.text.replace(/"(?:[^"\\]|\\.)*"/g, ''))
    .join('\n')
  const words = new Set(body.match(/[A-Za-z_]\w*/g))
  const ids = uses.map((p) => p.id).sort((a, b) => b.length - a.length)
  const mentioned = new Set([...words].map((w) => ids.find((id) => w === id || w.startsWith(`${id}_`))))
  const wires: string[] = []
  const ready: string[] = []
  for (const p of uses.filter((p) => mentioned.has(p.id))) {
    const part = catalog.parts[p.part]
    if (!part) {
      tell(`The part "${p.name}" comes from an add-on that is not installed: ${p.part.split('/')[0]}.`)
      continue
    }
    const c = parts(part[language])
    const swap = (t: string) =>
      t.replace(/\{(\w+)\}/g, (all, k: string) =>
        k === 'id'
          ? p.id
          : k === 'name'
            ? p.name
            : k in part.pins
              ? pin(p.pins[k] ?? '0')
              : (facts[k] ?? all),
      )
    const [d, s] = [c.declare, c.setup]
    add({ ...c, declare: undefined, setup: undefined }, swap)
    if (d) wires.push(swap(d))
    if (s) ready.push(swap(s))
  }
  problems.push(...wiring(project, catalog))

  // ---- put it on paper
  const out: Line[] = []
  const section = (lines: Line[]) => {
    if (lines.length) out.push(...(out.length ? [{ text: '' }] : []), ...lines)
  }
  const mark = py ? '#' : '//'
  section(plain(`${mark} ${project.name.replace(/\s+/g, ' ')}`))
  const holders = [...new Set([...used, ...assigned])].filter((v) => [...variables.values()].includes(v))
  const values = holders.map((v) => {
    const t = types.get(v) ?? 'whole'
    return { text: py ? `${v} = ${python[t]}` : `${cpp[t][0]} ${v} = ${cpp[t][1]};` }
  })
  const code = (set: Iterable<string>) => [...set].flatMap(plain)
  if (py) {
    section([
      ...[...includes]
        .filter((i) => i !== 'from island import *')
        .sort()
        .map((text) => ({ text })),
      { text: 'from island import *' },
    ])
    section(code([...wires, ...declared]))
    section(values)
    for (const h of helpers) section(plain(h))
    for (const f of own) section(f)
    section([...code([...ready, ...setup]), ...once])
  } else {
    section([...includes].sort().map((i) => ({ text: `#include <${i}>` })))
    section(code([...wires, ...declared]))
    section(values)
    for (const h of helpers) section(plain(h))
    for (const f of own) section(f)
    section([{ text: 'void setup() {' }, ...indent([...code([...ready, ...setup]), ...once]), { text: '}' }])
    section([{ text: 'void loop() {' }, ...indent(again), { text: '}' }])
  }
  return {
    code: out.map((l) => l.text).join('\n') + '\n',
    lines: out.map((l) => l.block),
    problems,
    libraries: [...libraries].sort(),
  }
}

// ---- pins

export const pinList = (board: Board) =>
  [...board.pins.top, ...board.pins.bottom].map((text) => {
    const [label, ...can] = text.split(' ')
    return { label, can: new Set(can) }
  })
export type PinInfo = ReturnType<typeof pinList>[number]

/** Whether this pin can do the job. `power` pins do nothing, and `input` pins only listen. */
export function fits(pin: PinInfo, need: string) {
  if (pin.can.has('power')) return false
  if (pin.can.has('only')) return pin.can.has(need)
  if (need === 'digital') return !pin.can.has('input')
  if (need === 'input') return true
  return pin.can.has(need)
}

const bus = new Set(['sda', 'scl']) // many parts may share these
/** Some chips use one timer for two jobs. A servo or a tone takes these pins away from dimming and motors. */
const timers: Record<string, Partial<Record<string, string[]>>> = {
  atmega328p: { servo: ['9', '10'], sound: ['3', '11'] },
  atmega2560: { servo: ['44', '45', '46'], sound: ['9', '10'] },
}

/** Picks a free pin for every wire of a new part. A pin nothing else needs comes first. */
export function freePins(
  board: Board,
  part: Catalog['parts'][string],
  uses: PartUse[],
): Record<string, string> {
  const taken = new Set([...board.parts, ...uses].flatMap((p) => Object.values(p.pins)))
  const all = pinList(board)
  const shared = Object.values(timers[board.chip ?? ''] ?? {}).flat()
  const out: Record<string, string> = {}
  for (const [key, p] of Object.entries(part.pins)) {
    const cost = (x: PinInfo) =>
      (p.likes && !fits(x, p.likes) ? 100 : 0) +
      (part.kind !== 'servo' && (p.needs === 'pwm' || p.likes === 'pwm') && shared.includes(x.label)
        ? 30
        : 0) +
      (x.can.has('careful') ? 50 : 0) +
      [...x.can].filter((c) => c !== p.needs && c !== p.likes && c !== 'careful').length * 10
    const free = all.filter((x) => fits(x, p.needs) && (bus.has(p.needs) || !taken.has(x.label)))
    const best = free.sort((a, b) => cost(a) - cost(b))[0]
    if (!best) continue
    out[key] = best.label
    taken.add(best.label)
  }
  return out
}

/** Everything that is wrong with how the parts are connected, in plain words. */
export function wiring(project: Pick<Project, 'board' | 'parts'>, catalog: Catalog): Problem[] {
  const board = catalog.boards[project.board]
  if (!board) return []
  const everything = [...board.parts, ...project.parts]
  const clash = Object.entries(timers[board.chip ?? ''] ?? {}).flatMap(([kind, lost]) => {
    const cause = everything.find((u) => catalog.parts[u.part]?.kind === kind)
    if (!cause) return []
    return everything
      .filter((u) => u !== cause && catalog.parts[u.part]?.kind !== kind)
      .flatMap((u) =>
        Object.entries(catalog.parts[u.part]?.pins ?? {})
          .filter(([k, p]) => p.needs === 'pwm' && lost!.includes(u.pins[k]))
          .slice(0, 1)
          .map(
            ([k]) =>
              `${u.name} will not work on pin ${u.pins[k]} while ${cause.name} is connected: both need the same timer of the chip.`,
          ),
      )
  })
  const pins = new Map(pinList(board).map((p) => [p.label, p]))
  const seen = new Map<string, string>()
  const out: Problem[] = clash.map((message) => ({ message, warning: true }))
  const warn = (message: string) => out.push({ message, warning: true })
  for (const use of everything) {
    const part = catalog.parts[use.part]
    if (!part) continue
    for (const [key, need] of Object.entries(part.pins)) {
      const label = use.pins[key]
      if (!label) {
        out.push({ message: `${use.name}: choose a pin for "${need.name}".` })
        continue
      }
      const other = seen.get(label)
      if (other && other !== use.name && !bus.has(need.needs))
        warn(`${use.name} and ${other} both use pin ${label}. Give one of them another pin.`)
      seen.set(label, use.name)
      const info = pins.get(label)
      if (!pins.size || board.parts.includes(use)) continue
      const can: Record<string, string> = {
        pwm: 'cannot be dimmed',
        analog: 'cannot measure a voltage',
        digital: 'can only listen',
        sda: 'has no SDA',
        scl: 'has no SCL',
      }
      if (!info) out.push({ message: `${use.name}: ${board.name} has no pin ${label}.` })
      else if (!fits(info, need.needs))
        warn(`${use.name}: pin ${label} ${can[need.needs] ?? 'cannot be used'}. Choose another pin.`)
    }
  }
  return out
}

/** All blocks that a program contains, also those inside others. A call of your own block counts as "core/my-block". */
export function used(program: Blocks): string[] {
  const visit = (n: Node | undefined): string[] =>
    n
      ? [
          n.type.startsWith('procedures_call') ? 'core/my-block' : n.type,
          ...visit(n.next?.block),
          ...Object.values(n.inputs ?? {}).flatMap((i) => [...visit(i?.block), ...visit(i?.shadow)]),
        ]
      : []
  return (program.blocks?.blocks ?? []).flatMap(visit)
}
