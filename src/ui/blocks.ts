// Makes Blockly blocks out of packs. Built-in blocks and yours take exactly the same way.
import * as Blockly from 'blockly/core'
import 'blockly/blocks'
import * as English from 'blockly/msg/en'
import type { Block, Board, Catalog, Colour, Input } from '../shared/format.ts'
import { type Blocks, fits, type Node, pinList } from '../shared/generate.ts'
import { addPart, boardOf, get, set, usesOf } from './store.ts'

Blockly.setLocale({
  ...English,
  PROCEDURES_DEFNORETURN_TITLE: 'define',
  PROCEDURES_DEFRETURN_TITLE: 'define',
  PROCEDURES_DEFNORETURN_PROCEDURE: 'my block',
  PROCEDURES_DEFRETURN_PROCEDURE: 'my block',
  // Without a text of its own a new block carries no empty note.
  PROCEDURES_DEFNORETURN_COMMENT: '',
  PROCEDURES_DEFRETURN_COMMENT: '',
} as unknown as Record<string, string>)
// Electron has no window.prompt, and ours looks better anyway.
Blockly.dialog.setPrompt((title, value, done) =>
  set({ prompt: { title, value, answer: (v) => done(v ?? null) } }),
)
Blockly.dialog.setAlert((text, done) => set({ prompt: { title: text, answer: () => done?.() } }))
Blockly.dialog.setConfirm((text, done) =>
  set({ prompt: { title: text, answer: (v) => done(v !== undefined) } }),
)
for (const id of ['blockInline', 'blockCollapseExpand', 'collapseWorkspace', 'expandWorkspace', 'blockHelp'])
  if (Blockly.ContextMenuRegistry.registry.getItem(id)) Blockly.ContextMenuRegistry.registry.unregister(id)

// ---- colours. They mean the same everywhere: red does something, yellow senses, orange decides when.
export const paint: Record<Colour, { fill: string; dark: string; ink: string }> = {
  red: { fill: '#C4161C', dark: '#8E0F14', ink: '#FFFFFF' },
  orange: { fill: '#B54A00', dark: '#833500', ink: '#FFFFFF' },
  yellow: { fill: '#F2B705', dark: '#B98A00', ink: '#141200' },
  green: { fill: '#1E7A3E', dark: '#13552A', ink: '#FFFFFF' },
  brown: { fill: '#7B4B2A', dark: '#56331C', ink: '#FFFFFF' },
  grey: { fill: '#5C5C5C', dark: '#3E3E3E', ink: '#FFFFFF' },
  white: { fill: '#E9E9E6', dark: '#B9B9B4', ink: '#141414' },
}
const styles = Object.fromEntries(
  Object.entries(paint).map(([k, c]) => [
    k,
    { colourPrimary: c.fill, colourSecondary: c.dark, colourTertiary: c.dark, hat: '' },
  ]),
)
const own = {
  math_blocks: styles.grey,
  text_blocks: styles.brown,
  variable_blocks: styles.brown,
  procedure_blocks: styles.white,
  logic_blocks: styles.green,
  loop_blocks: styles.orange,
  list_blocks: styles.brown,
}
export const themes = Object.fromEntries(
  (['dark', 'light'] as const).map((name) => {
    const [ground, panel, text, bar] =
      name === 'dark'
        ? ['#0A0A0A', '#101010', '#F2F2F2', '#3A3A3A']
        : ['#F4F4F2', '#FAFAF8', '#121212', '#C2C2BE']
    return [
      name,
      new Blockly.Theme(
        `island-${name}`,
        { ...styles, ...own },
        {},
        {
          workspaceBackgroundColour: ground,
          toolboxBackgroundColour: panel,
          toolboxForegroundColour: text,
          flyoutBackgroundColour: panel,
          flyoutForegroundColour: text,
          flyoutOpacity: 1,
          scrollbarColour: bar,
          scrollbarOpacity: 1,
          insertionMarkerColour: '#FF2B2B',
          insertionMarkerOpacity: 0.55,
        },
      ),
    ]
  }),
) as Record<'dark' | 'light', Blockly.Theme>

// ---- the look: Blockly's own Zelos shapes with the straight corners of Island Machines
class Constants extends Blockly.zelos.ConstantProvider {
  constructor() {
    super()
    this.CORNER_RADIUS = 0
    this.FIELD_BORDER_RECT_RADIUS = 2
    this.FIELD_TEXT_FONTFAMILY = '"Inter Variable", system-ui, sans-serif'
    this.FIELD_TEXT_FONTWEIGHT = '600'
  }
}
class Renderer extends Blockly.zelos.Renderer {
  protected override makeConstants_() {
    return new Constants()
  }
}
Blockly.blockRendering.register('island', Renderer)
Blockly.Scrollbar.scrollbarThickness = 9
/** The list of blocks, with some air around the first one */
export class Flyout extends Blockly.VerticalFlyout {
  override readonly MARGIN = 18
}

// ---- fields that know the project
/** A dropdown with the parts of one kind that are on the board. */
export class PartField extends Blockly.FieldDropdown {
  ref: string
  constructor(ref: string) {
    // The list needs `ref`, so the options come after it.
    super(Blockly.Field.SKIP_SETUP)
    this.ref = ref
    this.setOptions(() => this.list())
  }
  static override fromJson(o: object) {
    return new PartField((o as { part: string }).part)
  }
  private list(): Blockly.MenuOption[] {
    const part = get().all.parts[this.ref]
    const kind = part?.name ?? 'part'
    const uses = usesOf().filter((u) => u.part === this.ref)
    const now = this.getValue()
    const list: Blockly.MenuOption[] = uses.map((u) => [u.name, u.id])
    if (now && now !== '+' && !uses.some((u) => u.id === now)) list.unshift([`${now} (missing)`, now])
    if (!list.length) list.push([kind, ''])
    if (!this.getSourceBlock()?.isInFlyout)
      list.push([
        `Add ${/^[aeiou]/i.test(kind) || /^(LED|LCD)/.test(kind) ? 'an' : 'a'} ${kind[1] === kind[1]?.toUpperCase() ? kind : kind.toLowerCase()}`,
        '+',
      ])
    return list
  }
  protected override doClassValidation_(value?: string) {
    if (value === '+') return addPart(this.ref)?.id ?? null
    return value ?? null
  }
  /** After parts were added, renamed or removed */
  refresh() {
    this.getOptions(false)
    this.doValueUpdate_(this.getValue() ?? '')
    this.forceRerender()
  }
  /** Connects a new block to a part, and puts the part on the board when there is none. */
  connect() {
    if (this.getValue()) return
    const use = usesOf().find((u) => u.part === this.ref) ?? addPart(this.ref)
    if (use) this.setValue(use.id)
  }
}
Blockly.fieldRegistry.register('field_part', PartField)

const pins = (need: string): Blockly.MenuOption[] => {
  const board = boardOf()
  const list = board ? pinList(board).filter((p) => fits(p, need)) : []
  const easy = list.filter((p) => !p.can.has('careful'))
  const rest = list.filter((p) => p.can.has('careful'))
  const options: Blockly.MenuOption[] = [...easy, ...rest].map((p) => [
    p.can.has('serial') ? `${p.label} (USB)` : p.label,
    p.label,
  ])
  return options.length ? options : [['no pin fits', '']]
}

// ---- blocks
export function toJson(type: string, b: Block, colour: Colour, board?: Board) {
  const names: string[] = []
  const message0 = b.text
    .replace(/%(?=\d)/g, '%%')
    .replace(/\{(\w+)\}/g, (_, k: string) => `%${names.indexOf(k) + 1 || names.push(k)}`)
  const args0 = names.map((name) => {
    const i: Input = b.inputs[name]
    switch (i.type) {
      case 'choice':
        return { type: 'field_dropdown', name, options: i.options.map((o) => [o.text, o.value]) }
      case 'part':
        return { type: 'field_part', name, part: i.part }
      case 'pin':
        // Without a list of pins, as on a board you found yourself, any label may be typed.
        return board && !pinList(board).length
          ? { type: 'field_input', name, text: '2' }
          : { type: 'field_dropdown', name, options: pins(i.needs) }
      case 'variable':
        return { type: 'field_variable', name, variable: i.default }
      case 'blocks':
        return { type: 'input_statement', name }
      case 'boolean':
        return { type: 'input_value', name, check: 'Boolean' }
      case 'number':
        return { type: 'input_value', name, check: 'Number' }
      default:
        return { type: 'input_value', name }
    }
  })
  const shape =
    b.shape === 'value'
      ? { output: b.gives === 'boolean' ? 'Boolean' : b.gives === 'text' ? 'String' : 'Number' }
      : {
          ...(b.shape === 'start' ? { hat: 'cap' } : { previousStatement: null }),
          ...(b.shape === 'end' ? {} : { nextStatement: null }),
        }
  return { type, message0, args0, inputsInline: true, style: colour, tooltip: b.help ?? '', ...shape }
}
export function define(all: Catalog, board?: Board) {
  for (const [type, b] of Object.entries(all.blocks)) {
    const colour = all.categories[b.category]?.colour ?? 'grey'
    Blockly.Blocks[type] = {
      init(this: Blockly.BlockSvg) {
        this.jsonInit(toJson(type, b, colour, board))
        this.addClass?.(`ink-${colour}`)
      },
    }
  }
}
for (const [type, colour] of [
  ['procedures_defnoreturn', 'white'],
  ['procedures_defreturn', 'white'],
  ['procedures_callnoreturn', 'white'],
  ['procedures_callreturn', 'white'],
  ['procedures_ifreturn', 'white'],
] as const) {
  const { init } = Blockly.Blocks[type] as { init(this: Blockly.BlockSvg): void }
  Blockly.Blocks[type].init = function (this: Blockly.BlockSvg) {
    init.call(this)
    this.addClass?.(`ink-${colour}`)
  }
}
/** Stand-ins for blocks whose add-on is gone, so that opening and saving a project never loses anything. */
export function defineMissing(blocks: Blocks, all: Catalog) {
  const visit = (n: Node | undefined, value: boolean) => {
    for (; n; n = n.next?.block) {
      const def = all.blocks[n.type]
      const node = n
      const isValue = (key: string) =>
        def
          ? def.inputs[key]?.type !== 'blocks'
          : !['STACK', 'do'].includes(key) &&
            all.blocks[node.inputs?.[key]?.block?.type ?? '']?.shape !== 'action'
      if (!Blockly.Blocks[n.type]) {
        const [fields, inputs] = [Object.keys(n.fields ?? {}), Object.keys(n.inputs ?? {})]
        const args = [
          ...fields.map((name) => ({ type: 'field_input', name })),
          ...inputs.map((name) => ({ type: isValue(name) ? 'input_value' : 'input_statement', name })),
        ]
        const json = {
          message0: `${n.type.replace(/%/g, '')} is missing${args.map((_, i) => ` %${i + 1}`).join('')}`,
          args0: args,
          style: 'grey',
          tooltip: 'This block comes from an add-on that is not installed.',
          ...(value ? { output: null } : { previousStatement: null, nextStatement: null }),
        }
        Blockly.Blocks[n.type] = {
          init(this: Blockly.Block) {
            this.jsonInit(json)
          },
        }
      }
      for (const [key, i] of Object.entries(n.inputs ?? {})) visit(i?.block ?? i?.shadow, isValue(key))
    }
  }
  for (const n of blocks.blocks?.blocks ?? []) visit(n, false)
}

// ---- the toolbox
type Entry = {
  kind: 'block'
  type: string
  inputs?: Record<string, unknown>
  fields?: Record<string, unknown>
}
const shadow = (v: string | number) => ({
  shadow:
    typeof v === 'number'
      ? { type: 'math_number', fields: { NUM: v } }
      : { type: 'text', fields: { TEXT: v } },
})
export function entry(type: string, b: Block): Entry {
  const inputs: Record<string, unknown> = {}
  for (const [key, i] of Object.entries(b.inputs)) {
    if (i.type === 'number') inputs[key] = shadow(i.default ?? 0)
    else if (i.type === 'text') inputs[key] = shadow(i.default ?? '')
    else if (i.type === 'any' && i.default !== undefined) inputs[key] = shadow(i.default)
  }
  return { kind: 'block', type, inputs }
}
/** The blocks that make sense for this board */
export function offered(all: Catalog, ref: string): [string, Block][] {
  const board = all.boards[ref]
  if (!board) return []
  return Object.entries(all.blocks).filter(
    ([, b]) =>
      b.shape !== 'start' &&
      (!b.boards || b.boards.includes(ref)) &&
      (b[board.language] ?? b.python ?? b.arduino) !== undefined,
  )
}
const last = ['core/control', 'core/logic', 'core/math', 'core/text', 'core/variables', 'mine', 'core/pins']
export function toolbox(all: Catalog, ref: string) {
  const groups = new Map<string, [string, Block][]>()
  for (const [type, b] of offered(all, ref))
    groups.set(b.category, [...(groups.get(b.category) ?? []), [type, b]])
  const mine = { key: 'mine', name: 'My blocks', colour: 'white' as Colour, more: { custom: 'PROCEDURE' } }
  const rows = [...groups].flatMap(([key, list]) => {
    const c = all.categories[key]
    if (c?.name === mine.name) return []
    const contents = list.map(([type, b]) => entry(type, b))
    return {
      key,
      name: c?.name ?? key,
      colour: c?.colour ?? ('grey' as Colour),
      more: key === 'core/variables' ? { custom: 'VARIABLES' } : { contents },
      robot: list.some(([, b]) => b.boards),
    }
  })
  const place = (r: { key: string; robot?: boolean }) => (r.robot ? -1 : last.indexOf(r.key) + 1)
  return {
    kind: 'categoryToolbox',
    contents: [...rows, mine]
      .sort((a, b) => place(a) - place(b))
      .map((r) => ({
        kind: 'category',
        name: r.name,
        colour: paint[r.colour].fill,
        ...r.more,
        cssConfig: { icon: `swatch swatch-${r.colour}` },
      })),
  } as Blockly.utils.toolbox.ToolboxDefinition
}
/** My blocks: those of this program first, then those from add-ons that chose this place. */
export const myBlocksMenu = (ws: Blockly.WorkspaceSvg) => {
  const { all, open } = get()
  const more = offered(all, open!.project.board).filter(
    ([, b]) => all.categories[b.category]?.name === 'My blocks',
  )
  return [
    ...Blockly.Procedures.flyoutCategory(ws),
    ...more.map(([type, b]) => entry(type, b)),
  ] as Blockly.utils.toolbox.FlyoutDefinition
}
export function variablesMenu(ws: Blockly.WorkspaceSvg): Blockly.utils.toolbox.FlyoutDefinition {
  const all = get().all
  const names = ws.getVariableMap().getAllVariables()
  return [
    { kind: 'button', text: 'Make a variable', callbackkey: 'makeVariable' },
    ...(names.length
      ? ['core/set', 'core/change'].filter((t) => all.blocks[t]).map((t) => entry(t, all.blocks[t]))
      : []),
    ...names.map((v) => ({
      kind: 'block',
      type: 'variables_get',
      fields: { VAR: { name: v.getName(), type: v.getType() } },
    })),
  ] as Blockly.utils.toolbox.FlyoutDefinition
}
/** Finds blocks by the words on them, their help and their category. */
export function find(all: Catalog, ref: string, words: string): Entry[] {
  const want = words.toLowerCase().split(/\s+/).filter(Boolean)
  const texts = ([type, b]: [string, Block]) => {
    const plain = b.text.replace(/\{(\w+)\}/g, (_, k: string) => {
      const i = b.inputs[k]
      return i.type === 'part'
        ? (all.parts[i.part]?.name ?? k)
        : i.type === 'choice'
          ? i.options.map((o) => o.text).join(' ')
          : k
    })
    return [
      plain.toLowerCase(),
      `${type} ${b.help ?? ''} ${all.categories[b.category]?.name ?? ''}`.toLowerCase(),
    ]
  }
  return offered(all, ref)
    .map((x) => ({ x, text: texts(x) }))
    .filter(({ text }) => want.every((w) => text.some((t) => t.includes(w))))
    .sort(
      (a, b) =>
        Number(want.every((w) => b.text[0].includes(w))) - Number(want.every((w) => a.text[0].includes(w))),
    )
    .slice(0, 25)
    .map(({ x }) => entry(...x))
}

/** The saved form of a program. Stable, so that a project under version control shows only real changes. */
export const serialize = (ws: Blockly.Workspace) =>
  JSON.stringify(Blockly.serialization.workspaces.save(ws), null, 2) + '\n'
export { Blockly }
