// Make your own blocks, parts and boards. All of them end up in an add-on that you can share.
import { IconSearch } from '@tabler/icons-react'
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import type { FoundBoard, InstalledPack } from '../shared/api.ts'
import {
  type Board,
  type Catalog,
  type Category,
  catalog,
  type Colour,
  colours,
  type Input,
  needs,
  Pack,
  parse,
} from '../shared/format.ts'
import { freePins, generate, type Node } from '../shared/generate.ts'
import {
  type BlockDraft,
  type BoardDraft,
  type CodeDraft,
  emptyPack,
  fromBlock,
  makePart,
  noCode,
  type PartDraft,
  pinText,
  put,
  slots,
  slug,
  toBlock,
  toBoard,
} from '../shared/make.ts'
import BoardPicture from './Board.tsx'
import { Blockly, entry, paint, themes, toJson } from './blocks.ts'
import { Button, Dialog, Field, Segments, Select, Text } from './kit.tsx'
import { attempt, call, get, learnInfo, note, useStore } from './store.ts'
import { useDark } from './theme.ts'

const CodeEditor = lazy(() => import('./CodeEditor.tsx'))

/** The add-on that new things go into */
function myPack(id = get().info!.settings.mine): Pack {
  const found = get().info!.packs.find((p) => p.id === id && !p.builtin)
  if (!found) return emptyPack(id)
  const { builtin: _, base: __, ...pack } = found
  return pack
}
async function keep(pack: Pack, text: string) {
  const info = await attempt(() => call('savePack', pack))
  if (!info) return false
  learnInfo(info)
  note(text)
  return true
}
const full = (pack: Pack, id: string) => `${pack.id}/${id}`
const Extra = ({
  label,
  hint,
  value,
  onChange,
  rows = 2,
}: {
  label: string
  hint: string
  value: string
  onChange: (v: string) => void
  rows?: number
}) => (
  <Field label={label} hint={hint}>
    <textarea
      className="input"
      rows={rows}
      spellCheck={false}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </Field>
)
const Num = ({
  label,
  value,
  onChange,
  step,
}: {
  label: string
  value: number
  onChange: (v: number) => void
  step?: number
}) => (
  <Field label={label}>
    <Text
      type="number"
      step={step ?? 'any'}
      value={Number.isFinite(value) ? value : ''}
      onChange={(e) => onChange(e.target.valueAsNumber)}
    />
  </Field>
)

// ---- blocks

/** Shows a block the way the editor will show it. */
function Preview({
  block,
  colour,
  all,
}: {
  block: ReturnType<typeof toBlock>
  colour: Colour
  all: Catalog
}) {
  const box = useRef<HTMLDivElement>(null)
  const dark = useDark()
  const key = JSON.stringify([block.text, block.inputs, block.shape, block.gives, colour])
  useEffect(() => {
    Blockly.Blocks['studio-preview'] = {
      init(this: Blockly.BlockSvg) {
        this.jsonInit(toJson('studio-preview', block, colour))
        this.addClass?.(`ink-${colour}`)
      },
    }
    const ws = Blockly.inject(box.current!, {
      renderer: 'island',
      theme: themes[dark ? 'dark' : 'light'],
      readOnly: true,
      media: '/vendor/blockly/',
      sounds: false,
      zoom: { startScale: 0.9 },
      move: { scrollbars: false, drag: false, wheel: false },
    })
    // In the middle, and smaller when it is long. The size of the box is known a moment later.
    let shown: Blockly.BlockSvg | undefined
    const fit = new ResizeObserver(([{ contentRect: r }]) => {
      if (!shown || !r.width) return
      Blockly.svgResize(ws)
      const { width, height } = shown.getHeightWidth()
      const scale = Math.min(0.9, (r.width - 32) / width, (r.height - 24) / height)
      ws.setScale(scale)
      ws.translate((r.width - width * scale) / 2, (r.height - height * scale) / 2)
    })
    try {
      shown = Blockly.serialization.blocks.append(
        entry('studio-preview', block) as Blockly.serialization.blocks.State,
        ws,
      ) as Blockly.BlockSvg
      fit.observe(box.current!)
    } catch {
      // Half a word in braces is no block yet.
    }
    return () => {
      fit.disconnect()
      ws.dispose()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, dark, all])
  return <div ref={box} className="preview-block" />
}

const kindNames: Record<Input['type'], string> = {
  number: 'Number',
  text: 'Text',
  any: 'Number or text',
  boolean: 'Yes or no',
  choice: 'A list to choose from',
  part: 'A part on the board',
  pin: 'A pin',
  variable: 'A variable',
  blocks: 'Blocks inside',
}
function first(type: Input['type'], all: Catalog): Input {
  if (type === 'number') return { type, default: 1 }
  if (type === 'text') return { type, default: 'hello' }
  if (type === 'any') return { type, default: 'hello' }
  if (type === 'choice')
    return {
      type,
      options: [
        { text: 'on', value: 'HIGH' },
        { text: 'off', value: 'LOW' },
      ],
    }
  if (type === 'part') return { type, part: Object.keys(all.parts)[0] }
  if (type === 'pin') return { type, needs: 'digital' }
  if (type === 'variable') return { type, default: 'number' }
  return { type }
}
const optionText = (o: { text: string; value: string; python?: string }) =>
  `${o.text} = ${o.value}${o.python === undefined ? '' : ` | ${o.python}`}`
const readOptions = (s: string) =>
  s
    .split('\n')
    .filter((l) => l.trim())
    .map((l) => {
      const [text, rest = text] = l.split(/=(.*)/s).map((x) => x.trim())
      const [value, python] = rest.split('|').map((x) => x.trim())
      return { text, value, ...(python === undefined ? {} : { python }) }
    })

function InputRow({
  name,
  input,
  all,
  onChange,
}: {
  name: string
  input: Input
  all: Catalog
  onChange: (i: Input) => void
}) {
  const [options, setOptions] = useState(
    input.type === 'choice' ? input.options.map(optionText).join('\n') : '',
  )
  return (
    <li className="slot">
      <code>{`{${name}}`}</code>
      <Select
        aria-label={`What goes into ${name}`}
        value={input.type}
        options={(Object.keys(kindNames) as Input['type'][]).map((value) => ({
          value,
          text: kindNames[value],
        }))}
        onChange={(t) => {
          const next = first(t, all)
          if (next.type === 'choice') setOptions(next.options.map(optionText).join('\n'))
          onChange(next)
        }}
      />
      {input.type === 'number' && (
        <Text
          type="number"
          step="any"
          aria-label={`${name} at first`}
          value={input.default ?? ''}
          onChange={(e) =>
            onChange({
              type: 'number',
              default: Number.isFinite(e.target.valueAsNumber) ? e.target.valueAsNumber : undefined,
            })
          }
        />
      )}
      {(input.type === 'text' || input.type === 'any') && (
        <Text
          aria-label={`${name} at first`}
          value={String(input.default ?? '')}
          onChange={(e) =>
            onChange({
              type: input.type,
              default:
                input.type === 'any' && e.target.value.trim() && Number.isFinite(Number(e.target.value))
                  ? Number(e.target.value)
                  : e.target.value,
            } as Input)
          }
        />
      )}
      {input.type === 'part' && (
        <Select
          aria-label={`Kind of part for ${name}`}
          value={input.part}
          options={Object.entries(all.parts).map(([value, p]) => ({ value, text: p.name }))}
          onChange={(part) => onChange({ type: 'part', part })}
        />
      )}
      {input.type === 'pin' && (
        <Select
          aria-label={`What the pin of ${name} can do`}
          value={input.needs}
          options={needs.map((value) => ({
            value,
            text: {
              digital: 'Any pin',
              input: 'Listens',
              pwm: 'Can dim (PWM)',
              analog: 'Can measure (analog)',
              sda: 'SDA',
              scl: 'SCL',
            }[value],
          }))}
          onChange={(n) => onChange({ type: 'pin', needs: n })}
        />
      )}
      {input.type === 'choice' && (
        <textarea
          className="input"
          rows={3}
          spellCheck={false}
          aria-label={`The list for ${name}`}
          title="One choice in each line: what you see = what goes into the code. For another word in Python add | and the word."
          value={options}
          onChange={(e) => {
            setOptions(e.target.value)
            const list = readOptions(e.target.value)
            if (list.length) onChange({ type: 'choice', options: list })
          }}
        />
      )}
    </li>
  )
}

function CodeFields({
  draft,
  python,
  words,
  onChange,
}: {
  draft: CodeDraft
  python: boolean
  /** What goes into the block */
  words: string[]
  onChange: (d: CodeDraft) => void
}) {
  const field = (key: keyof CodeDraft) => ({
    value: draft[key],
    onChange: (v: string) => onChange({ ...draft, [key]: v }),
  })
  const more = (['include', 'library', 'declare', 'setup', 'functions'] as const).some((k) => draft[k])
  const unused = draft.code.trim() ? words.filter((w) => !JSON.stringify(draft).includes(`{${w}}`)) : []
  return (
    <>
      <Extra
        label="The code this block writes"
        hint={
          unused.length
            ? `Not used in the code yet: {${unused.join('}, {')}}`
            : python
              ? 'Python has no semicolons. Use the words in braces from above.'
              : 'End every line with a semicolon. A block that gives a value has none.'
        }
        rows={3}
        {...field('code')}
      />
      <details open={more || undefined}>
        <summary>Libraries, setup and functions</summary>
        <div className="stack">
          {python ? (
            <Extra label="Import lines" hint="Such as: import math" {...field('include')} />
          ) : (
            <Extra label="Header files" hint="One in each line, such as Servo.h" {...field('include')} />
          )}
          {!python && (
            <Extra
              label="Arduino libraries"
              hint="Their names in the library list. Studio installs them for you."
              {...field('library')}
            />
          )}
          <Extra
            label="At the top of the program"
            hint="Written once, however often the block is used."
            {...field('declare')}
          />
          <Extra
            label="At the start"
            hint={python ? 'Runs once before your program.' : 'Goes into setup().'}
            {...field('setup')}
          />
          <Extra
            label="Functions"
            hint="Leave one empty line between two functions."
            rows={5}
            {...field('functions')}
          />
        </div>
      </details>
    </>
  )
}

const newBlock: BlockDraft = {
  text: 'blink {led} {times} times',
  category: '',
  shape: 'action',
  gives: 'number',
  inputs: { led: { type: 'part', part: 'parts/led' }, times: { type: 'number', default: 3 } },
  arduino: {
    ...noCode,
    code: 'blink({led}, {times});',
    functions:
      'void blink(int pin, int times) {\n  for (int i = 0; i < times; i++) {\n    digitalWrite(pin, HIGH);\n    delay(200);\n    digitalWrite(pin, LOW);\n    delay(200);\n  }\n}',
  },
  python: {
    ...noCode,
    code: 'blink({led}, {times})',
    functions:
      'def blink(led, times):\n    for i in range(times):\n        led.on()\n        wait(0.2)\n        led.off()\n        wait(0.2)',
  },
  help: '',
}
export function BlockMaker({
  pack: packId,
  id,
  onClose,
}: {
  pack?: string
  id?: string
  onClose: () => void
}) {
  const all = useStore((s) => s.all)
  const pack = useMemo(() => myPack(packId), [packId])
  const old = pack.blocks.find((b) => b.id === id)
  const [d, setD] = useState<BlockDraft>(() =>
    old ? fromBlock(old) : { ...newBlock, category: pack.categories[0]?.id ?? 'my-blocks' },
  )
  const own: Category[] = pack.categories.length
    ? pack.categories
    : [{ id: 'my-blocks', name: pack.name === 'My add-on' ? 'My blocks' : pack.name, colour: 'white' }]
  const [colour, setColour] = useState<Colour>(own.find((c) => c.id === d.category)?.colour ?? 'white')
  const [language, setLanguage] = useState<'arduino' | 'python'>('arduino')
  const [bad, setBad] = useState('')
  const isOwn = !d.category.includes('/')
  const shownColour = isOwn ? colour : (all.categories[d.category]?.colour ?? 'grey')
  const block = toBlock(
    d,
    pack.blocks.filter((b) => b !== old).map((b) => b.id),
  )

  // The catalog as it will be after saving. The example below the picture comes from it.
  const categories = own.map((c) => (c.id === d.category ? { ...c, colour } : c))
  const next = put({ ...pack, categories }, 'blocks', block)
  const example = useMemo(() => {
    const show = (lang: 'arduino' | 'python') => {
      if (!block[lang]) return ''
      const board = lang === 'python' ? 'boards/raspberry-pi' : 'boards/uno'
      const later = catalog([
        ...Object.values(all.packs).filter((p) => p.id !== pack.id),
        { ...next, builtin: false },
      ])
      const parts = Object.entries(block.inputs).flatMap(([k, i]) =>
        i.type === 'part' && later.parts[i.part]
          ? [
              {
                id: k,
                part: i.part,
                name: later.parts[i.part].name,
                pins: freePins(later.boards[board], later.parts[i.part], []),
              },
            ]
          : [],
      )
      const type = full(pack, block.id)
      const node: Node = {
        ...entry(type, block),
        fields: Object.fromEntries(
          Object.entries(block.inputs).flatMap(([k, i]): [string, unknown][] =>
            i.type === 'part'
              ? [[k, k]]
              : i.type === 'choice'
                ? [[k, i.options[0]?.value]]
                : i.type === 'pin'
                  ? [[k, '7']]
                  : i.type === 'variable'
                    ? [[k, { id: 'v' }]]
                    : [],
          ),
        ),
      } as Node
      const body: Node =
        block.shape === 'value' ? { type: 'core/say', inputs: { words: { block: node } } } : node
      return generate(
        { name: 'Example', board, parts },
        {
          blocks: { blocks: [{ type: 'core/start', next: { block: body } }] },
          variables: [{ id: 'v', name: 'number' }],
        },
        later,
        lang,
      ).code
    }
    try {
      return { arduino: show('arduino'), python: show('python') }
    } catch {
      return { arduino: '', python: '' }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(next)])

  const done = async () => {
    try {
      parse(Pack, next, 'The block')
    } catch (e) {
      return setBad((e as Error).message.replace(/^.*\n/, ''))
    }
    if (
      await keep(
        next,
        `The block is ready. You find it under “${isOwn ? own.find((c) => c.id === d.category)?.name : all.categories[d.category]?.name}”.`,
      )
    )
      onClose()
  }
  return (
    <Dialog
      wide
      title={old ? 'Change your block' : 'Make a block'}
      onClose={onClose}
      foot={
        <>
          {bad && <p className="field-bad grow">{bad}</p>}
          <Button onClick={onClose}>Cancel</Button>
          <Button tone="signal" onClick={() => void done()}>
            Save the block
          </Button>
        </>
      }
    >
      <div className="maker">
        <div className="stack">
          <Field
            label="What the block says"
            hint="Write a word in braces where something goes in: blink {led} {times} times"
          >
            <Text
              autoFocus
              value={d.text}
              onChange={(e) =>
                setD({
                  ...d,
                  text: e.target.value,
                  inputs: {
                    ...Object.fromEntries(
                      slots(e.target.value).map((k) => [k, { type: 'number', default: 1 }]),
                    ),
                    ...d.inputs,
                  } as BlockDraft['inputs'],
                })
              }
            />
          </Field>
          {slots(d.text).length > 0 && (
            <ul className="slots">
              {slots(d.text).map((k) => (
                <InputRow
                  key={k}
                  name={k}
                  input={d.inputs[k] ?? { type: 'number', default: 1 }}
                  all={all}
                  onChange={(i) => setD({ ...d, inputs: { ...d.inputs, [k]: i } })}
                />
              ))}
            </ul>
          )}
          <div className="row">
            <Segments
              label="What the block is"
              value={d.shape}
              onChange={(shape) => setD({ ...d, shape })}
              options={[
                { value: 'action', text: 'Does something' },
                { value: 'value', text: 'Gives a value' },
              ]}
            />
            {d.shape === 'value' && (
              <Select
                aria-label="Kind of value"
                value={d.gives}
                onChange={(gives) => setD({ ...d, gives })}
                options={[
                  { value: 'number', text: 'Number' },
                  { value: 'text', text: 'Text' },
                  { value: 'boolean', text: 'Yes or no' },
                ]}
              />
            )}
          </div>
          <div className="row">
            <Field label="Where you find it">
              <Select
                value={d.category}
                onChange={(category) => setD({ ...d, category })}
                options={[
                  ...own.map((c) => ({ value: c.id, text: c.name, group: 'Yours' })),
                  ...Object.entries(all.categories)
                    .filter(([ref]) => ref.split('/')[0] !== pack.id)
                    .map(([value, c]) => ({ value, text: c.name, group: 'From Studio and add-ons' })),
                ]}
              />
            </Field>
            {isOwn && (
              <div className="field">
                <span className="field-label">Colour</span>
                <div className="swatches" role="radiogroup" aria-label="Colour">
                  {colours.map((c) => (
                    <button
                      key={c}
                      type="button"
                      role="radio"
                      aria-checked={c === colour}
                      aria-label={c}
                      title={c}
                      style={{ background: paint[c].fill }}
                      onClick={() => setColour(c)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
          <Segments
            label="Language"
            value={language}
            onChange={setLanguage}
            options={[
              { value: 'arduino', text: 'Arduino C++' },
              { value: 'python', text: 'Python' },
            ]}
          />
          <CodeFields
            key={language}
            python={language === 'python'}
            words={slots(d.text)}
            draft={d[language]}
            onChange={(code) => setD({ ...d, [language]: code })}
          />
          <p className="field-hint">
            {language === 'arduino'
              ? 'Arduino boards use this code. The simulator uses the Python code, so write both if you can.'
              : 'The simulator, a Jetson, a Raspberry Pi and Luma-1 use this code.'}
          </p>
          <Field label="Help" hint="Shows when somebody holds the pointer over the block.">
            <Text value={d.help} onChange={(e) => setD({ ...d, help: e.target.value })} />
          </Field>
        </div>
        <div className="maker-side">
          <Preview block={block} colour={shownColour} all={all} />
          <h3>A program with this block</h3>
          <pre className="selectable">
            {example[language] ||
              (language === 'arduino'
                ? 'No Arduino code yet. The block will not show up for Arduino boards.'
                : 'No Python code yet. The block will not run in the simulator.')}
          </pre>
        </div>
      </div>
    </Dialog>
  )
}

// ---- parts
export function PartMaker({ onClose }: { onClose: () => void }) {
  const all = useStore((s) => s.all)
  const pack = useMemo(() => myPack(), [])
  const [d, setD] = useState<PartDraft>({
    name: '',
    like: 'parts/light-sensor',
    wiring: '',
    unit: '%',
    min: 0,
    max: 100,
  })
  const [bad, setBad] = useState('')
  const base = all.parts[d.like]
  const measured = base.kind === 'analog'
  const done = async () => {
    if (!d.name.trim()) return setBad('Give the part a name.')
    if (measured && !(d.max > d.min)) return setBad('The highest value has to be above the lowest.')
    if (measured && d.volts && !(Math.abs(d.volts[1] - d.volts[0]) > 0))
      return setBad('The two voltages have to be different.')
    const { part, blocks } = makePart(all, d, pack)
    let next = put(pack, 'parts', part)
    for (const b of blocks) next = put(next, 'blocks', b)
    if (
      await keep(
        { ...next, version: pack.parts.length || pack.blocks.length ? next.version : '1.0.0' },
        `${part.name} is ready. Add it beside your board, and find its blocks under “${all.categories[blocks[0]?.category]?.name ?? 'Sensors'}”.`,
      )
    )
      onClose()
  }
  return (
    <Dialog
      title="Make a part"
      onClose={onClose}
      foot={
        <>
          {bad && <p className="field-bad grow">{bad}</p>}
          <Button onClick={onClose}>Cancel</Button>
          <Button tone="signal" onClick={() => void done()}>
            Save the part
          </Button>
        </>
      }
    >
      <Field label="Name">
        <Text
          autoFocus
          value={d.name}
          placeholder="Soil sensor"
          maxLength={60}
          onChange={(e) => setD({ ...d, name: e.target.value })}
        />
      </Field>
      <Field
        label="It works like"
        hint={
          measured
            ? 'It gives a voltage that Studio turns into your unit.'
            : 'The new part gets its own copy of the blocks. You can change them afterwards.'
        }
      >
        <Select
          value={d.like}
          onChange={(like) => setD({ ...d, like })}
          options={Object.entries(all.parts).map(([value, p]) => ({ value, text: p.name }))}
        />
      </Field>
      {measured && (
        <>
          <div className="row even">
            <Num label="Lowest value" value={d.min} onChange={(min) => setD({ ...d, min })} />
            <Num label="Highest value" value={d.max} onChange={(max) => setD({ ...d, max })} />
            <Field label="Unit">
              <Text value={d.unit} maxLength={12} onChange={(e) => setD({ ...d, unit: e.target.value })} />
            </Field>
          </div>
          <label className="check">
            <input
              type="checkbox"
              checked={!d.volts}
              onChange={(e) => setD({ ...d, volts: e.target.checked ? undefined : [0, 3.3] })}
            />
            It goes from 0 V to the full voltage of the board
          </label>
          {d.volts && (
            <div className="row even">
              <Num
                label="Volts at the lowest value"
                value={d.volts[0]}
                onChange={(v) => setD({ ...d, volts: [v, d.volts![1]] })}
              />
              <Num
                label="Volts at the highest value"
                value={d.volts[1]}
                onChange={(v) => setD({ ...d, volts: [d.volts![0], v] })}
              />
            </div>
          )}
        </>
      )}
      <Field label="How to connect it" hint="Shows beside the board. You can leave it empty.">
        <textarea
          className="input plain"
          rows={2}
          value={d.wiring}
          onChange={(e) => setD({ ...d, wiring: e.target.value })}
        />
      </Field>
    </Dialog>
  )
}

// ---- boards
const typed = 'typed'
export function BoardMaker({ onClose, onDone }: { onClose: () => void; onDone: (ref: string) => void }) {
  const all = useStore((s) => s.all)
  const pack = useMemo(() => myPack(), [])
  const [words, setWords] = useState('')
  const [found, setFound] = useState<FoundBoard[]>()
  const [busy, setBusy] = useState(false)
  const [like, setLike] = useState('boards/uno')
  const [d, setD] = useState<BoardDraft>(() => ({
    name: '',
    about: '',
    language: 'arduino',
    fqbn: '',
    url: '',
    ...pinsOf(all.boards['boards/uno']),
  }))
  const [bad, setBad] = useState('')
  const board = toBoard({ ...d, name: d.name || 'Your board' }, pack)
  const search = async () => {
    if (!(await call('arduino')))
      return setBad(
        'The Arduino tools are not installed yet. You can get them under Settings. Or type the board name yourself below.',
      )
    setBusy(true)
    setFound(await attempt(() => call('findBoards', words)))
    setBusy(false)
  }
  const done = async () => {
    if (!d.name.trim()) return setBad('Give the board a name.')
    if (d.language === 'arduino' && !d.fqbn.trim())
      return setBad('Search for the board, or type its Arduino name, such as arduino:avr:uno.')
    const next = put(pack, 'boards', board)
    try {
      parse(Pack, next, 'The board')
    } catch (e) {
      return setBad((e as Error).message.replace(/^.*\n/, ''))
    }
    if (await keep(next, `${board.name} is ready.`)) onDone(full(pack, board.id))
  }
  return (
    <Dialog
      wide
      title="Add another board"
      onClose={onClose}
      foot={
        <>
          {bad && <p className="field-bad grow">{bad}</p>}
          <Button onClick={onClose}>Cancel</Button>
          <Button tone="signal" onClick={() => void done()}>
            Add the board
          </Button>
        </>
      }
    >
      <div className="maker">
        <div className="stack">
          <Segments
            label="Kind of board"
            value={d.language}
            onChange={(language) => (
              setD({
                ...d,
                language,
                ...pinsOf(all.boards[language === 'python' ? 'boards/raspberry-pi' : 'boards/uno']),
              }),
              setLike(language === 'python' ? 'boards/raspberry-pi' : 'boards/uno')
            )}
            options={[
              { value: 'arduino', text: 'Arduino or compatible' },
              { value: 'python', text: 'Computer with Python' },
            ]}
          />
          {d.language === 'arduino' && (
            <>
              <Field
                label="Search all Arduino boards"
                hint="Hundreds of boards of many makers. Studio installs what a board needs when you use it for the first time."
              >
                <form
                  className="row"
                  onSubmit={(e) => {
                    e.preventDefault()
                    void search()
                  }}
                >
                  <Text
                    autoFocus
                    value={words}
                    placeholder="Leonardo, Nano 33, ESP32-S3"
                    onChange={(e) => setWords(e.target.value)}
                  />
                  <Button type="submit" icon={IconSearch} busy={busy}>
                    Search
                  </Button>
                </form>
              </Field>
              {found && (
                <ul className="found">
                  {found.length === 0 && (
                    <li>
                      No board has this name. Boards of other makers need an extra address: add it under
                      Settings, then search again.
                    </li>
                  )}
                  {found.slice(0, 40).map((b, i) => (
                    <li key={i}>
                      <button
                        type="button"
                        onClick={() => {
                          if (!b.fqbn)
                            return setBad(
                              `Studio has to install “${b.coreName || b.core}” before it can use this board. Press Install beside it.`,
                            )
                          setBad('')
                          setD({ ...d, name: b.name, fqbn: b.fqbn })
                        }}
                        data-on={(b.fqbn && b.fqbn === d.fqbn) || undefined}
                      >
                        <strong>{b.name}</strong>
                        <small>{b.fqbn ?? b.coreName}</small>
                      </button>
                      {!b.fqbn && (
                        <Button
                          busy={busy}
                          onClick={async () => {
                            setBusy(true)
                            const done = await attempt(async () => (await call('installCore', b.core), true))
                            if (done) await search()
                            setBusy(false)
                          }}
                        >
                          Install
                        </Button>
                      )}
                    </li>
                  ))}
                </ul>
              )}
              <details>
                <summary>Not in the list? Type its Arduino name</summary>
                <div className="row even">
                  <Field label="Arduino name" hint="maker:core:board">
                    <Text
                      value={d.fqbn}
                      placeholder="arduino:avr:leonardo"
                      onChange={(e) => setD({ ...d, fqbn: e.target.value })}
                    />
                  </Field>
                  <Field
                    label="Address for the Boards Manager"
                    hint="Only for boards that are not in the search."
                  >
                    <Text
                      value={d.url}
                      placeholder="https://"
                      onChange={(e) => setD({ ...d, url: e.target.value })}
                    />
                  </Field>
                </div>
              </details>
            </>
          )}
          <Field label="Name">
            <Text value={d.name} maxLength={60} onChange={(e) => setD({ ...d, name: e.target.value })} />
          </Field>
          <div className="row even">
            <Num label="Volts" value={d.volts} onChange={(volts) => setD({ ...d, volts })} />
            {d.language === 'arduino' && (
              <Num
                label="Highest analogRead"
                value={d.analogMax}
                onChange={(analogMax) => setD({ ...d, analogMax })}
                step={1}
              />
            )}
          </div>
          <Field
            label="Pins"
            hint="Studio offers only pins that can do the job, so this list is worth a look."
          >
            <Select
              value={like}
              onChange={(v) => {
                setLike(v)
                if (v === typed) setD({ ...d, top: '', bottom: '', looks: undefined, parts: [] })
                else setD({ ...d, ...pinsOf(all.boards[v]) })
              }}
              options={[
                ...Object.entries(all.boards)
                  .filter(([, b]) => b.pins.top.length && !b.robot)
                  .map(([value, b]) => ({ value, text: `The same as ${b.name}` })),
                { value: typed, text: 'No list: I type the pin each time' },
              ]}
            />
          </Field>
          {like !== typed && (
            <details>
              <summary>Change the pins</summary>
              <div className="row even top">
                <Extra
                  label="Upper row"
                  hint="One pin in each line, from left to right: its name, then what it can do."
                  rows={9}
                  value={d.top}
                  onChange={(top) => setD({ ...d, top })}
                />
                <Extra
                  label="Lower row"
                  hint="pwm, analog, input, sda, scl, serial, careful, power"
                  rows={9}
                  value={d.bottom}
                  onChange={(bottom) => setD({ ...d, bottom })}
                />
              </div>
            </details>
          )}
        </div>
        <div className="maker-side">
          <BoardPicture board={board} />
          <p className="dim">
            {board.chip
              ? 'The simulator can run the real program of this board.'
              : d.language === 'python'
                ? 'The simulator can run every program for this board.'
                : 'Programs made of blocks run in the simulator. Your own C++ needs the real board.'}
          </p>
        </div>
      </div>
    </Dialog>
  )
}
const pinsOf = (b: Board) => ({
  volts: b.volts,
  analogMax: b.analogMax,
  weakPins: b.weakPins,
  top: pinText(b.pins.top),
  bottom: pinText(b.pins.bottom),
  looks: b.looks,
  parts: b.parts,
})

// ---- the whole add-on as text: boards, parts, blocks, worlds, lessons and everything else the format can do
export function PackText({ pack, onClose }: { pack: InstalledPack; onClose: () => void }) {
  const { builtin, base: _, ...plain } = pack
  const [text, setText] = useState(() =>
    JSON.stringify(plain, (_, v) => (Array.isArray(v) && !v.length ? undefined : v), 2),
  )
  const [schema, setSchema] = useState<object>()
  const [bad, setBad] = useState('')
  useEffect(
    () => void fetch('/docs/pack.schema.json').then(async (r) => r.ok && setSchema(await r.json())),
    [],
  )
  const done = async () => {
    try {
      const next = parse(Pack, JSON.parse(text), 'The add-on')
      if (next.id !== pack.id)
        return setBad('The id has to stay the same. To make another add-on, use “New add-on”.')
      if (await keep(next, `${next.name} is saved.`)) onClose()
    } catch (e) {
      setBad((e as Error).message)
    }
  }
  return (
    <Dialog
      wide
      title={pack.name}
      onClose={onClose}
      foot={
        <>
          {bad && <p className="field-bad grow">{bad}</p>}
          <Button onClick={onClose}>{builtin ? 'Close' : 'Cancel'}</Button>
          {!builtin && (
            <Button tone="signal" onClick={() => void done()}>
              Save
            </Button>
          )}
        </>
      }
    >
      <p>
        {builtin
          ? 'This is how an add-on of Studio is written. Copy anything you like into your own.'
          : 'The whole add-on. Press Ctrl+Space to see what is possible at the cursor.'}
      </p>
      <div className="pack-text">
        <Suspense fallback={null}>
          {(schema || builtin) && (
            <CodeEditor
              id={`pack-${pack.id}`}
              file="pack.json"
              text={text}
              schema={schema}
              onChange={builtin ? undefined : setText}
            />
          )}
        </Suspense>
      </div>
    </Dialog>
  )
}

export async function newPack(name: string) {
  const packs = get().info!.packs.map((p) => p.id)
  return keep(
    emptyPack(slug(name, packs), name.trim()),
    `${name.trim()} is ready. Edit it as text, or share it when it is done.`,
  )
}
