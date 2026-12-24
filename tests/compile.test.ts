// Compiles every Arduino block with the real compiler, and runs the result. Needs arduino-cli with the arduino:avr core; skipped without it.
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from 'vitest'
import type { PartUse } from '../src/shared/format.ts'
import { freePins, generate, type Blocks } from '../src/shared/generate.ts'
import { all, b, program, root, sample } from './helpers.ts'
import { chip, python } from './simulate.ts'

const user = join(root, 'node_modules/.cache/arduino')
const env = { ...process.env, ARDUINO_DIRECTORIES_USER: user }
const cli = (...args: string[]) => execFileSync('arduino-cli', args, { env, encoding: 'utf8', stdio: 'pipe' })
const ready = spawnSync('arduino-cli', ['core', 'list']).stdout?.toString().includes('arduino:avr')
const boards = (process.env.BOARDS ?? 'boards/uno,rover/rover').split(',')

function compile(name: string, board: string, parts: PartUse[], blocks: Blocks) {
  const made = generate({ name, board, parts }, blocks, all)
  expect(made.problems.filter((p) => !p.warning)).toEqual([])
  const folder = join(user, 'sketches', name)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, `${name}.ino`), made.code)
  const have = cli('lib', 'list', '--json')
  for (const l of made.libraries) if (!have.includes(`"name": "${l}"`)) cli('lib', 'install', l)
  const run = spawnSync(
    'arduino-cli',
    [
      'compile',
      '-b',
      all.boards[board].arduino!.fqbn,
      '--warnings',
      'more',
      '--output-dir',
      join(folder, 'out'),
      folder,
    ],
    { env, encoding: 'utf8' },
  )
  const own = run.stderr.split('\n').filter((l) => l.includes(`${name}.ino`))
  expect(run.status, run.stderr.slice(0, 3000)).toBe(0)
  expect(own).toEqual([])
  const hex = join(folder, 'out', `${name}.ino.hex`)
  return existsSync(hex) ? readFileSync(hex, 'utf8') : '' // only the small chips have one
}

test.skipIf(!ready).concurrent.each(boards)(
  'every Arduino block compiles without a warning on %s',
  { timeout: 300_000 },
  (id) => {
    const board = all.boards[id]
    const parts: PartUse[] = []
    // The LED on the board itself cannot be dimmed on every board, so the lights are tried with one of their own.
    const ids: Record<string, string> = Object.fromEntries(
      board.parts.filter((p) => p.id !== 'board_led').map((p) => [p.part, p.id]),
    )
    for (const [full, part] of Object.entries(all.parts))
      if (!ids[full]) {
        const pins = freePins(board, part, parts)
        if (Object.keys(pins).length < Object.keys(part.pins).length) continue // the board is full
        ids[full] = part.id.replace(/-/g, '_')
        parts.push({ id: ids[full], part: full, name: part.name, pins })
      }
    const usable = Object.entries(all.blocks).filter(
      ([, d]) =>
        d.arduino &&
        d.shape !== 'end' &&
        (!d.boards || d.boards.includes(id)) &&
        Object.values(d.inputs).every((i) => i.type !== 'part' || ids[i.part]),
    )
    expect(usable.length).toBeGreaterThan(40)
    const actions = usable.filter(([, d]) => d.shape === 'action').map(([t]) => sample(t, ids))
    const values = usable
      .filter(([, d]) => d.shape === 'value')
      .map(([t]) => b('core/say', { words: sample(t, ids) }))
    compile(
      `all-${id.replace('/', '-')}`,
      id,
      parts,
      program([...actions, ...values, b('core/forever', { do: [b('core/stop')] })], ['n']),
    )
  },
)

const part = (id: string, kind: string, pins: Record<string, string>): PartUse => ({
  id,
  part: `parts/${kind}`,
  name: id,
  pins,
})

/** The same blocks, once as Python in the simulator and once as real machine code on the emulated chip */
async function both(
  name: string,
  board: string,
  parts: PartUse[],
  blocks: Blocks,
  options: Parameters<typeof python>[2],
) {
  const setup = { board, parts }
  const [p, c] = await Promise.all([
    python(setup, generate({ name, ...setup }, blocks, all, 'python').code, options),
    chip(setup, compile(name, board, parts, blocks), options),
  ])
  expect(p.mistake).toBeUndefined()
  return [p, c]
}

const emulated = ['uno', 'mega']
test.skipIf(!ready).each(emulated)(
  'lights, sound and motors do the same in Python and on the chip of the %s',
  { timeout: 120_000 },
  async (board) => {
    const uno = board === 'uno'
    const parts = [
      part('led', 'led', { pin: '6' }),
      part('lamp', 'rgb-led', { red: uno ? '9' : '11', green: uno ? '10' : '12', blue: '5' }),
      part('horn', 'buzzer', { pin: '8' }),
      part('pump', 'relay', { pin: uno ? '4' : '53' }),
      part('lcd', 'screen', uno ? { sda: 'A4', scl: 'A5' } : { sda: '20', scl: '21' }),
      part('lone', 'led', { pin: '7' }),
    ]
    const blocks = program([
      b('parts/led-dim', { led: 'led', brightness: 40 }),
      b('parts/rgb-mix', { light: 'lamp', red: 100, green: 30, blue: 0 }),
      b('parts/buzzer-tone', { pitch: 440, buzzer: 'horn' }),
      b('parts/relay-turn', { relay: 'pump', state: 'HIGH' }),
      b('parts/screen-show', { words: 'Hello Luma', line: '0', screen: 'lcd' }),
      b('parts/screen-show', { words: 42, line: '1', screen: 'lcd' }),
      b('core/repeat', {
        times: 5,
        do: [b('parts/led-toggle', { led: 'lone' }), b('core/wait', { seconds: 0.1 })],
      }),
      b('core/say', { words: 'done' }),
      b('core/forever', { do: [b('core/wait', { seconds: 1 })] }),
    ])
    const runs = await both(`outputs-${board}`, `boards/${board}`, parts, blocks, { seconds: 3 })
    for (const { bench, text } of runs) {
      const r = bench.readings()
      expect(r.led.value).toBeCloseTo(40, -0.5)
      expect(Math.abs(r.lamp.color![1] - 30)).toBeLessThan(2)
      expect([r.lamp.color![0], r.lamp.color![2]]).toEqual([100, 0])
      expect(Math.abs(r.horn.value - 440)).toBeLessThan(3)
      expect(r.pump.value).toBe(1)
      expect(r.lcd.text).toEqual(['Hello Luma', '42'])
      expect(bench.items.find((i) => i.id === 'lone')!.changes).toBe(5)
      expect(text.trim()).toBe('done')
    }
  },
)

test.skipIf(!ready).each(emulated)(
  'sensors, servos and numbers read the same in Python and on the chip of the %s',
  { timeout: 120_000 },
  async (board) => {
    const parts = [
      part('button', 'button', { pin: '2' }),
      part('eyes', 'distance-sensor', { trig: '7', echo: '8' }),
      part('knob', 'knob', { pin: board === 'uno' ? 'A0' : 'A8' }),
      part('warm', 'temperature-sensor', { pin: 'A1' }),
      part('moves', 'motion-sensor', { pin: '4' }),
      part('arm', 'servo', { pin: '3' }),
      part('wheel', 'motor', { in1: '5', in2: '6' }),
    ]
    const n = { var: 'n' }
    const tell = (v: ReturnType<typeof b>) => b('core/say', { words: v })
    const blocks = program(
      [
        b('parts/servo-turn', { servo: 'arm', angle: 45 }),
        b('parts/motor-run', { motor: 'wheel', speed: -60 }),
        tell(b('core/round', { how: 'round', number: b('parts/distance', { sensor: 'eyes' }) })),
        tell(b('core/round', { how: 'round', number: b('parts/knob-read', { knob: 'knob' }) })),
        tell(b('core/round', { how: 'round', number: b('parts/temperature-read', { sensor: 'warm' }) })),
        b('core/if-else', {
          condition: b('parts/button-pressed', { button: 'button' }),
          do: [b('core/say', { words: 'pressed' })],
          otherwise: [b('core/say', { words: 'free' })],
        }),
        b('core/if-else', {
          condition: b('parts/motion-seen', { sensor: 'moves' }),
          do: [b('core/say', { words: 'moving' })],
          otherwise: [b('core/say', { words: 'still' })],
        }),
        b('core/count', { number: n, first: 1, last: 3, do: [b('core/wait', { seconds: 0.01 })] }),
        b('core/set', { variable: n, value: b('core/multiply', { a: 300, b: 200 }) }),
        tell(b('core/divide', { a: n, b: 7 })),
        tell(b('core/multiply', { a: 300, b: 200 })),
        tell(b('core/limit', { number: 150, low: 0, high: 100 })),
        tell(b('core/divide', { a: 7, b: 2 })),
        tell(
          b('core/round', {
            how: 'round',
            number: b('core/scale', { number: 25, a: 0, b: 100, c: 0, d: 180 }),
          }),
        ),
        tell(b('core/length', { words: 'robot' })),
        b('core/forever', { do: [b('core/wait', { seconds: 1 })] }),
      ],
      ['n'],
    )
    const inputs = { button: 1, eyes: 37, knob: 80, warm: 30, moves: 1 }
    const [p, c] = await both(`inputs-${board}`, `boards/${board}`, parts, blocks, {
      seconds: 3,
      inputs,
    })
    expect(p.text.trim().split(/\r?\n/)).toEqual([
      '37',
      '80',
      '30',
      'pressed',
      'moving',
      '8571.43',
      '60000',
      '100',
      '3.50',
      '45',
      '5',
    ])
    expect(c.text.trim().split(/\r?\n/)).toEqual(p.text.trim().split(/\r?\n/))
    for (const { bench } of [p, c]) {
      const r = bench.readings()
      expect(Math.abs(r.arm.value - 45)).toBeLessThan(1.5)
      expect(Math.abs(r.wheel.value + 60)).toBeLessThan(1.5)
    }
  },
)

test.skipIf(!ready)(
  'the Rover goes the same way in Python and on the chip',
  { timeout: 120_000 },
  async () => {
    const blocks = program([
      b('rover/go', { direction: '', distance: 50 }),
      b('rover/turn', { direction: '-', degrees: 90 }),
      b('rover/go', { direction: '', distance: 30 }),
      b('core/say', { words: 'here' }),
    ])
    const runs = await both('way', 'rover/rover', [], blocks, { seconds: 8 })
    for (const { robot, text } of runs) {
      const [x, y] = robot!.data.qpos
      process.stderr.write(
        `rover x ${x.toFixed(3)} y ${y.toFixed(3)} turned ${robot!.turned.toFixed(1)} ${text.trim()}\n`,
      )
      expect(Math.abs(x - 0.5)).toBeLessThan(0.05)
      expect(Math.abs(y - 0.3)).toBeLessThan(0.05)
      expect(Math.abs(robot!.turned - 90)).toBeLessThan(5)
    }
  },
)

test.skipIf(!ready)('a real Rover can be told how fast it is', { timeout: 120_000 }, async () => {
  const go = b('rover/go', { direction: '', distance: 60 })
  const blocks = program([b('rover/tune', { cm: 46, degrees: 190 }), go])
  // Twice as fast as it really is: it stops after half the way.
  for (const { robot } of await both('tune', 'rover/rover', [], blocks, { seconds: 4 }))
    expect(robot!.distance).toBeCloseTo(0.3, 1)
})
