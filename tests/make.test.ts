// What people make themselves: blocks, parts and boards. Everything here has to work like the things that come with Studio.
import { expect, test, vi } from 'vitest'
import { catalog, Pack, parse } from '../src/shared/format.ts'
import { generate } from '../src/shared/generate.ts'
import * as make from '../src/shared/make.ts'
import { all, b, folders, program } from './helpers.ts'
import { readPack } from '../src/shared/packs.ts'

vi.stubGlobal('window', { island: { call() {}, on() {} } })
const { moveParts, starter } = await import('../src/ui/projects.ts')

const mine = make.emptyPack('my-1234')
const withMine = (pack: Pack) =>
  catalog([
    ...folders.map((f) => ({ ...readPack(f), builtin: true })),
    { ...parse(Pack, pack, 'mine'), builtin: false },
  ])
const uno = {
  volts: 5,
  analogMax: 1023,
  top: make.pinText(all.boards['boards/uno'].pins.top),
  bottom: make.pinText(all.boards['boards/uno'].pins.bottom),
  looks: all.boards['boards/uno'].looks,
  parts: all.boards['boards/uno'].parts,
}

test('names become ids that are free', () => {
  expect(make.slug('Soil sensor (new)')).toBe('soil-sensor-new')
  expect(make.slug('3 lights')).toBe('lights')
  expect(make.slug('机器人')).toBe('thing')
  expect(make.slug('Arm', ['arm', 'arm-2'])).toBe('arm-3')
})

test('a block of your own runs in both languages', () => {
  const block = make.toBlock(
    {
      text: 'flash {led} {times} times',
      category: 'parts/lights',
      shape: 'action',
      gives: 'number',
      inputs: { led: { type: 'part', part: 'parts/led' }, times: { type: 'number', default: 3 } },
      arduino: {
        ...make.noCode,
        code: 'flash({led}, {times});',
        functions: 'void flash(int pin, int times) {\n  digitalWrite(pin, HIGH);\n\n  delay(times);\n}',
      },
      python: { ...make.noCode, code: 'for i in range({times}):\n    {led}.toggle()' },
      help: '',
    },
    [],
  )
  expect(block.id).toBe('flash-times')
  // The same block comes back when somebody changes it.
  expect(make.toBlock(make.fromBlock(block), [])).toEqual(block)
  const pack = make.put(mine, 'blocks', block)
  expect(pack.version).toBe('1.0.1')
  const everything = withMine(pack)
  const p = { name: 'T', board: 'boards/uno', mode: 'blocks' as const, packs: {}, parts: [] }
  const blocks = program([
    {
      ...b('core/wait', { seconds: 1 }),
      type: 'my-1234/flash-times',
      inputs: { times: { block: { type: 'math_number', fields: { NUM: 4 } } } },
      fields: { led: 'board-led' },
    },
  ])
  const own = everything.boards['boards/uno'].parts[0].id
  blocks.blocks!.blocks![0].next!.block!.fields = { led: own }
  const cpp = generate(p, blocks, everything)
  expect(cpp.problems).toEqual([])
  expect(cpp.code).toMatch(/void flash\(int pin, int times\)/)
  expect(cpp.code).toMatch(/flash\(\w+, 4\);/)
  expect(generate(p, blocks, everything, 'python').code).toMatch(/for i in range\(4\):\n {4}\w+\.toggle\(\)/)
})

test('a sensor of your own measures in your unit', () => {
  const { part, blocks } = make.makePart(
    all,
    {
      name: 'Soil sensor',
      like: 'parts/light-sensor',
      wiring: '',
      unit: '%',
      min: 0,
      max: 100,
      volts: [0.5, 2.5],
    },
    mine,
  )
  expect(part).toMatchObject({
    id: 'soil-sensor',
    kind: 'analog',
    unit: '%',
    min: 0,
    max: 100,
    volts: [0.5, 2.5],
  })
  let pack = make.put(mine, 'parts', part)
  for (const x of blocks) pack = make.put(pack, 'blocks', x)
  const everything = withMine(pack)
  const [ref] = Object.keys(everything.blocks).filter((r) => r.startsWith('my-1234/'))
  const p = {
    name: 'T',
    board: 'boards/uno',
    mode: 'blocks' as const,
    packs: {},
    parts: [{ id: 'soil', part: 'my-1234/soil-sensor', name: 'Soil', pins: { pin: 'A0' } }],
  }
  const read = { type: ref, id: 'x', fields: { [Object.keys(everything.blocks[ref].inputs)[0]]: 'soil' } }
  const blocks2 = program([b('core/say', { words: read })])
  const cpp = generate(p, blocks2, everything)
  expect(cpp.problems).toEqual([])
  expect(cpp.code).toMatch(/return 0 \+ \(volts - 0\.5\) \* 50;/)
  expect(generate(p, blocks2, everything, 'python').code).toMatch(
    /AnalogSensor\("A0", 0, 100, volts=\(0\.5, 2\.5\)\)/,
  )
})

test('a board like the Uno keeps its drawing and its LED, and knows whether the simulator has its chip', () => {
  const draft = {
    name: 'Leonardo',
    about: '',
    language: 'arduino' as const,
    url: '',
    fqbn: 'arduino:avr:leonardo',
    ...uno,
  }
  const board = make.toBoard(draft, mine)
  expect(parse(Pack, make.put(mine, 'boards', board), 'mine').boards).toHaveLength(1)
  expect(board.chip).toBeUndefined()
  expect(board.parts).toEqual(all.boards['boards/uno'].parts)
  expect(board.looks?.shapes.length).toBeGreaterThan(0)
  expect(JSON.stringify(board.looks)).not.toMatch(/ATmega/)
  // Without pin 13 there is nothing for the LED to sit on.
  expect(make.toBoard({ ...draft, top: '1\n2 pwm' }, mine).parts).toEqual([])
  expect(make.chipOf('arduino:avr:nano:cpu=atmega328old')).toBe('atmega328p')
  expect(make.chipOf('arduino:avr:nano:cpu=atmega168')).toBeUndefined()
  expect(make.chipOf('arduino:avr:mega')).toBe('atmega2560')
})

test('every board gets a first program without problems', () => {
  for (const [ref, board] of Object.entries(all.boards)) {
    const { blocks, parts } = starter(all, ref)
    const p = { name: 'T', board: ref, mode: 'blocks' as const, packs: {}, parts }
    expect(generate(p, blocks, all).problems, board.name).toEqual([])
  }
})

test('parts move to another board, onto pins that can do their job', () => {
  const parts = [
    { id: 'arm', part: 'parts/servo', name: 'Arm', pins: { pin: '9' } },
    { id: 'knob', part: 'parts/knob', name: 'Knob', pins: { pin: 'A0' } },
  ]
  // An Uno and a Mega have the same names for these pins.
  expect(moveParts(all, 'boards/mega', parts)).toEqual(parts)
  const p = {
    name: 'T',
    board: 'boards/esp32',
    mode: 'blocks' as const,
    packs: {},
    parts: moveParts(all, 'boards/esp32', parts),
  }
  expect(p.parts.map((x) => x.name)).toEqual(['Arm', 'Knob'])
  expect(p.parts[1].pins.pin).not.toBe('A0')
  const turn = b('parts/servo-turn', { servo: 'arm', angle: b('parts/knob-read', { knob: 'knob' }) })
  expect(generate(p, program([turn]), all).problems).toEqual([])
})
