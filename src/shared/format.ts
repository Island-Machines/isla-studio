// The Island standard: how boards, parts, blocks, lessons and projects are written down.
// Everything that ships with Studio uses exactly this format, so a pack you write is equal to ours.
import { z } from 'zod'

export const FORMAT = 1

const id = z
  .string()
  .regex(/^[a-z][a-z0-9-]{0,39}$/, 'use small letters, digits and hyphens, such as "my-sensor"')
/** Points at something in a pack: "parts/led". Inside the same pack "led" is enough. */
const ref = z
  .string()
  .regex(/^([a-z][a-z0-9-]*\/)?[a-z][a-z0-9-]*$/, 'use the form "pack/thing", such as "parts/led"')
const name = z.string().trim().min(1, 'give it a name').max(60)
const text = z.string().max(4000)
const variable = z
  .string()
  .regex(/^[a-z][a-z0-9_]{0,39}$/, 'use small letters, digits and _, such as "left_wheel"')

/** What a pack adds to the program in one language. A plain string means only `code`.
 *  {name} puts in an input. {volts} and {steps} are the board's voltage and its highest analogRead value. */
const Code = z.union([
  z.string(),
  z.strictObject({
    code: z.string().optional().describe('The line or lines this block writes'),
    include: z.array(z.string()).optional().describe('Arduino: header files. Python: whole import lines'),
    library: z.array(z.string()).optional().describe('Arduino library names, or pip packages'),
    declare: z.string().optional().describe('Goes above the program, once'),
    setup: z.string().optional().describe('Runs once at the start'),
    functions: z
      .array(z.string())
      .optional()
      .describe('Helper functions, one per entry. Each is written once, however many blocks bring it'),
  }),
])
export type Code = z.infer<typeof Code>

export const colours = ['red', 'orange', 'yellow', 'green', 'brown', 'grey', 'white'] as const
export type Colour = (typeof colours)[number]

/** What a pin has to be able to do. Every pin that is not `power` is digital. */
export const needs = ['digital', 'input', 'pwm', 'analog', 'sda', 'scl'] as const
export type Need = (typeof needs)[number]

/** One pin in short form: its label, then what it can do. "9 pwm", "A0 analog", "GND power", "13".
 *  input: only listens. only: does nothing but the things listed. careful: also has another job. */
const Pin = z
  .string()
  .regex(
    /^[A-Za-z0-9_.:+-]+( (pwm|analog|input|sda|scl|serial|only|careful|power))*$/,
    'write the label, then any of: pwm analog input sda scl serial only careful power. For example "9 pwm"',
  )

const PartUse = z.strictObject({
  id: variable,
  part: ref,
  name,
  pins: z.record(z.string(), z.string()).default({}),
})
export type PartUse = z.infer<typeof PartUse>

const Board = z.strictObject({
  id,
  name,
  maker: z.string().max(60).optional(),
  kind: z.enum(['board', 'computer', 'robot']).default('board'),
  about: text.optional(),
  picture: z
    .string()
    .optional()
    .describe('SVG, PNG or WebP file in this pack. Left out: Studio draws the pins'),
  looks: z
    .strictObject({
      size: z
        .tuple([z.number().positive(), z.number().positive()])
        .describe('Width and height in millimetres'),
      header: z
        .boolean()
        .default(false)
        .describe('Both rows of pins sit side by side along the upper edge, as on a Raspberry Pi'),
      shapes: z
        .array(
          z.strictObject({
            at: z.tuple([z.number(), z.number()]),
            size: z.tuple([z.number().positive(), z.number().positive()]),
            round: z.boolean().optional(),
            turn: z.number().optional(),
            text: z.string().max(24).optional(),
          }),
        )
        .default([])
        .describe('Plugs, chips and holes, in millimetres from the upper left corner'),
    })
    .optional()
    .describe('How Studio draws the board'),
  language: z.enum(['arduino', 'python']),
  arduino: z
    .strictObject({
      fqbn: z
        .string()
        .regex(
          /^[\w.-]+:[\w.-]+:[\w.-]+(:[\w.,=-]+)?$/,
          'use an Arduino board name, such as "arduino:avr:uno"',
        ),
      url: z.url().optional().describe('Boards Manager address, when the board is not in the Arduino index'),
      plug: text
        .optional()
        .describe('What helps when the board does not show up, such as a button to hold or a driver'),
      replace: z
        .record(z.string(), z.strictObject({ include: z.string(), library: z.string() }))
        .optional()
        .describe('Header files that have another name on this board'),
    })
    .optional(),
  chip: z.enum(['atmega328p', 'atmega2560']).optional().describe('Lets the simulator run the real firmware'),
  volts: z.number().positive().default(5),
  analogMax: z.int().positive().default(1023),
  weakPins: z
    .boolean()
    .optional()
    .describe('The pins give a signal, but too little current for an LED, as on a Jetson'),
  pins: z
    .strictObject({ top: z.array(Pin).default([]), bottom: z.array(Pin).default([]) })
    .default({ top: [], bottom: [] }),
  parts: z.array(PartUse).default([]).describe('Parts that are built in'),
  robot: z
    .strictObject({
      model: z
        .string()
        .describe(
          'MuJoCo model file in this pack. Actuators and sites named like a part belong to that part',
        ),
      visual: z
        .string()
        .optional()
        .describe('GLB file for the 3D view, with one node for each body of the model'),
      driver: z
        .enum(['parts', 'luma'])
        .default('parts')
        .describe('What moves the robot: its parts, or the walking controller of Luma-1'),
    })
    .optional(),
})
export type Board = z.infer<typeof Board>

/** What a part is to the simulator and to the drawing on the stage. */
export const kinds = [
  'light',
  'rgb',
  'sound',
  'servo',
  'motor',
  'output',
  'button',
  'digital',
  'analog',
  'distance',
  'screen',
  'other',
] as const
export type Kind = (typeof kinds)[number]

/** Pins the simulator looks for. A kind that is not listed here uses its first pin. */
export const roles: Partial<Record<Kind, string[]>> = {
  rgb: ['red', 'green', 'blue'],
  motor: ['in1', 'in2'],
  distance: ['trig', 'echo'],
}

const Part = z
  .strictObject({
    id,
    name,
    kind: z.enum(kinds),
    about: text.optional(),
    wiring: text.optional().describe('How to connect the real thing'),
    weakWiring: text.optional().describe('The same for a board with weak pins, if it is different there'),
    pins: z.record(
      variable,
      z.strictObject({ name, needs: z.enum(needs).default('digital'), likes: z.enum(needs).optional() }),
    ),
    unit: z.string().max(12).optional(),
    min: z.number().optional(),
    max: z.number().optional(),
    start: z.number().optional().describe('Value in the simulator before you change it'),
    volts: z
      .tuple([z.number(), z.number()])
      .optional()
      .describe('Voltage at min and at max. Left out: from 0 to full'),
    arduino: Code.optional(),
    python: Code.optional(),
  })
  .superRefine((p, ctx) => {
    for (const role of roles[p.kind] ?? [])
      if (!p.pins[role])
        ctx.addIssue({
          code: 'custom',
          path: ['pins'],
          message: `a part of the kind "${p.kind}" needs a pin called "${role}"`,
        })
  })
export type Part = z.infer<typeof Part>

const Input = z.discriminatedUnion('type', [
  z.strictObject({ type: z.literal('number'), default: z.number().optional() }),
  z.strictObject({ type: z.literal('text'), default: z.string().optional() }),
  z.strictObject({ type: z.literal('boolean') }),
  z.strictObject({ type: z.literal('any'), default: z.union([z.number(), z.string()]).optional() }),
  z.strictObject({
    type: z.literal('choice'),
    options: z
      .array(z.strictObject({ text: z.string().min(1), value: z.string(), python: z.string().optional() }))
      .min(1, 'give at least one option'),
  }),
  z.strictObject({ type: z.literal('part'), part: ref, needs: z.enum(needs).optional() }),
  z.strictObject({ type: z.literal('pin'), needs: z.enum(needs).default('digital') }),
  z.strictObject({
    type: z.literal('variable'),
    default: z.string().default('number'),
    gets: z
      .string()
      .optional()
      .describe(
        'What the block puts in it: number, whole, text, boolean, or the name of an input of this block',
      ),
  }),
  z.strictObject({ type: z.literal('blocks') }),
])
export type Input = z.infer<typeof Input>

const Block = z
  .strictObject({
    id,
    text: z.string().min(1).max(200).describe('What the block says. {names} in braces are its inputs'),
    category: ref,
    shape: z.enum(['action', 'value', 'start', 'end']).default('action'),
    gives: z
      .enum(['number', 'whole', 'same', 'text', 'boolean'])
      .optional()
      .describe('What a value block gives back'),
    inputs: z.record(variable, Input).default({}),
    arduino: Code.optional(),
    python: Code.optional(),
    help: text.optional(),
    boards: z.array(ref).optional().describe('Show it only for these boards'),
  })
  .superRefine((b, ctx) => {
    const said = [...b.text.matchAll(/\{(\w+)\}/g)].map((m) => m[1])
    for (const n of said)
      if (!(n in b.inputs))
        ctx.addIssue({ code: 'custom', path: ['text'], message: `{${n}} is not listed under inputs` })
    for (const n of Object.keys(b.inputs))
      if (!said.includes(n))
        ctx.addIssue({ code: 'custom', path: ['inputs', n], message: `the text never uses {${n}}` })
    if (b.shape === 'value' && !b.gives)
      ctx.addIssue({ code: 'custom', path: ['gives'], message: 'say what this value block gives back' })
    if (b.shape !== 'start' && !b.arduino && !b.python)
      ctx.addIssue({
        code: 'custom',
        path: ['arduino'],
        message: 'write code for Arduino, for Python, or for both',
      })
  })
export type Block = z.infer<typeof Block>

const Category = z.strictObject({ id, name, colour: z.enum(colours) })
export type Category = z.infer<typeof Category>

/** Something that has to be true before a lesson is done. */
const Goal = z.union([
  z
    .strictObject({ part: variable, changes: z.int().positive() })
    .describe('The part switches this many times'),
  z.strictObject({ part: variable, reaches: z.number(), within: z.number().default(3) }),
  z.strictObject({ says: z.string() }).describe('The console shows this text'),
  z.strictObject({ uses: ref }).describe('The program contains this block'),
  z.strictObject({ robot: z.enum(['distance', 'turned']), atLeast: z.number() }),
])
export type Goal = z.infer<typeof Goal>

const Example = z.strictObject({
  id,
  name,
  about: text,
  project: z.string().describe('Folder in this pack with a complete project'),
})
export type Example = z.infer<typeof Example>
const Lesson = Example.extend({
  steps: z.array(text).min(1),
  hint: text.optional(),
  goals: z.array(Goal).min(1),
  done: text.optional(),
})
export type Lesson = z.infer<typeof Lesson>

const World = z.strictObject({
  id,
  name,
  start: z
    .tuple([z.number(), z.number(), z.number()])
    .default([0, 0, 0])
    .describe('x, y in metres and degrees'),
  boxes: z
    .array(
      z.strictObject({
        at: z.tuple([z.number(), z.number()]),
        size: z.tuple([z.number(), z.number(), z.number()]),
        turn: z.number().default(0),
        loose: z.boolean().default(false),
      }),
    )
    .default([]),
  line: z
    .array(z.tuple([z.number(), z.number()]))
    .default([])
    .describe('A black line on the floor, point by point'),
})
export type World = z.infer<typeof World>

const list = <T extends z.ZodType<{ id: string }>>(item: T) =>
  z
    .array(item)
    .default([])
    .superRefine((all, ctx) => {
      const seen = new Set<string>()
      all.forEach((v, i) => {
        if (seen.has(v.id))
          ctx.addIssue({ code: 'custom', path: [i, 'id'], message: `"${v.id}" is used twice` })
        seen.add(v.id)
      })
    })

export const Pack = z.strictObject({
  $schema: z.string().optional(),
  format: z.literal(FORMAT, 'this pack needs another version of Island Studio'),
  id,
  name,
  version: z.string().regex(/^\d+\.\d+\.\d+$/, 'use three numbers, such as "1.0.0"'),
  author: z.string().max(80).optional(),
  about: text.optional(),
  website: z.url().optional(),
  license: z.string().max(40).optional(),
  categories: list(Category),
  boards: list(Board),
  parts: list(Part),
  blocks: list(Block),
  worlds: list(World),
  examples: list(Example),
  lessons: list(Lesson),
})
export type Pack = z.infer<typeof Pack>

export const Project = z.strictObject({
  format: z.literal(FORMAT, 'this project needs another version of Island Studio'),
  name,
  board: ref,
  mode: z.enum(['blocks', 'code']),
  parts: z.array(PartUse).default([]),
  world: ref.optional(),
  packs: z
    .record(z.string(), z.string())
    .default({})
    .describe('Packs this project needs, with their versions'),
  lesson: ref.optional(),
})
export type Project = z.infer<typeof Project>

/** Checks a file and explains the first problems in plain words, with the place where they are. */
export function parse<T>(schema: z.ZodType<T>, value: unknown, file: string): T {
  const result = schema.safeParse(value)
  if (result.success) return result.data
  const lines = result.error.issues.slice(0, 5).map((i) => {
    // A union reports every way it failed. The branch that got furthest is the one the author meant.
    const deep =
      'errors' in i && Array.isArray(i.errors)
        ? (i.errors as z.core.$ZodIssue[][]).flat().sort((a, b) => b.path.length - a.path.length)[0]
        : i
    return `${where([...i.path, ...(deep === i ? [] : (deep?.path ?? []))], value)}: ${deep?.message ?? i.message}`
  })
  throw new Error(`${file} has a mistake.\n${lines.join('\n')}`)
}
function where(path: PropertyKey[], value: unknown) {
  // Names say more than positions: "blocks › beep › text", not "blocks[3].text".
  const out: string[] = []
  let at = value
  for (const key of path) {
    at = (at as Record<PropertyKey, unknown> | undefined)?.[key]
    const named = (at as { id?: unknown } | undefined)?.id
    out.push(
      typeof key === 'number' && typeof named === 'string'
        ? named
        : typeof key === 'number'
          ? `${key + 1}`
          : String(key),
    )
  }
  return out.join(' › ') || 'file'
}

/** Everything from all packs, found by its full name such as "parts/led". */
export interface Catalog {
  packs: Record<string, Pack & { builtin: boolean }>
  categories: Record<string, Category>
  boards: Record<string, Board>
  parts: Record<string, Part>
  blocks: Record<string, Block>
  worlds: Record<string, World>
  examples: Record<string, Example>
  lessons: Record<string, Lesson>
}
export function catalog(packs: (Pack & { builtin: boolean })[]): Catalog {
  const all: Catalog = {
    packs: {},
    categories: {},
    boards: {},
    parts: {},
    blocks: {},
    worlds: {},
    examples: {},
    lessons: {},
  }
  for (const pack of packs) {
    const full = (r: string) => (r.includes('/') ? r : `${pack.id}/${r}`)
    all.packs[pack.id] = pack
    for (const key of ['categories', 'parts', 'worlds', 'examples'] as const)
      for (const item of pack[key]) (all[key] as Record<string, unknown>)[full(item.id)] = item
    for (const b of pack.boards)
      all.boards[full(b.id)] = { ...b, parts: b.parts.map((p) => ({ ...p, part: full(p.part) })) }
    for (const b of pack.blocks) {
      const inputs = Object.fromEntries(
        Object.entries(b.inputs).map(([k, v]) => [k, v.type === 'part' ? { ...v, part: full(v.part) } : v]),
      )
      all.blocks[full(b.id)] = { ...b, category: full(b.category), inputs, boards: b.boards?.map(full) }
    }
    for (const l of pack.lessons)
      all.lessons[full(l.id)] = {
        ...l,
        goals: l.goals.map((g) => ('uses' in g ? { ...g, uses: full(g.uses) } : g)),
      }
  }
  return all
}
