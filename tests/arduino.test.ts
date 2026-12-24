// The Arduino tools, with a stand-in for arduino-cli that needs no board and no internet.
import { EventEmitter } from 'node:events'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { PassThrough } from 'node:stream'
import { beforeEach, expect, test, vi } from 'vitest'
import { Arduino, explain, hint } from '../src/main/arduino.ts'
import type { Plugged } from '../src/shared/api.ts'

type Answer = { code?: number; out?: unknown; err?: string }
let cli: (args: string[]) => Answer
/** The tool that watches the cable goes on until Studio ends. */
let cable: PassThrough
const asked: string[] = []
vi.mock('node:child_process', () => ({
  spawn(_: string, args: string[], { env }: { env: NodeJS.ProcessEnv }) {
    expect(env.ARDUINO_LOCALE).toBe('en') // Studio reads its answers, whatever language the computer speaks.
    const p = Object.assign(new EventEmitter(), {
      stdout: new PassThrough(),
      stderr: new PassThrough(),
      kill() {},
    })
    asked.push(args.join(' '))
    if (args.includes('--watch')) {
      cable = p.stdout
      return p
    }
    const { code = 0, out = {}, err = '' } = cli(args)
    p.stdout.end(typeof out === 'string' ? out : JSON.stringify(out))
    p.stderr.end(err)
    setTimeout(() => p.emit('close', code), 5)
    return p
  },
}))

const folder = mkdtempSync(join(tmpdir(), 'studio-arduino-'))
const exe = join(folder, 'arduino-cli')
writeFileSync(exe, '')
const make = () =>
  new Arduino(
    folder,
    () => ({ path: exe, urls: [] }),
    () => {},
  )
const sketch = (fqbn: string, code: string) => ({
  board: { fqbn },
  files: { 'main.ino': code },
  libraries: [],
})
const missing = (header: string): Answer => ({
  code: 1,
  out: {
    success: false,
    compiler_err: `main.ino:1:10: fatal error: ${header}: No such file or directory`,
    builder_result: {
      diagnostics: [
        {
          severity: 'FATAL',
          message: `${header}: No such file or directory\n #include <${header}>\n   ^~~~`,
          file: '',
          line: 1,
          column: 10,
        },
      ],
    },
  },
})
const cores = { platforms: [{ id: 'arduino:avr', installed_version: '1.8.8' }] }
const ready = (a: string[]): Answer => ({ out: a[0] === 'core' ? cores : { success: true } })
/** What the tool says when something is plugged in or out, each with line breaks */
const plug = (address: string, more: object = {}, matching_boards?: object[]) =>
  `${JSON.stringify({ eventType: 'add', matching_boards, port: { address, protocol: 'serial', ...more } }, null, 2)}\n`
const pull = (address: string) =>
  `${JSON.stringify({ eventType: 'remove', port: { address, protocol: 'serial' } }, null, 2)}\n`
const usb = { properties: { vid: '0x2341', pid: '0x0043' } }
beforeEach(() => void (asked.length = 0))

test('compiler messages become plain words, with the original behind them', () => {
  const said = (m: string, ...notes: string[]) =>
    hint(
      m,
      notes.map((message) => ({ message })),
    ).message
  expect(said("expected ';' before '}' token\n }\n ^")).toBe(
    "A semicolon ; is missing before this place, often at the end of the line above. (expected ';' before '}' token)",
  )
  expect(said("'HIHG' was not declared in this scope", "suggested alternative: 'HIGH'")).toMatch(
    /^HIHG is not known here\..* Did you mean HIGH\? \(/,
  )
  expect(said("'servo' does not name a type; did you mean 'perror'?")).not.toMatch(/Did you mean/)
  expect(said("too few arguments to function 'void pinMode(uint8_t, uint8_t)'")).toMatch(
    /^pinMode needs more/,
  )
  expect(said("redefinition of 'void loop()'")).toMatch(/two things called loop/)
  expect(said('something rare\n  x')).toBe('something rare')
  expect(explain("main.cpp:46: undefined reference to `loop'\ncollect2: error: ld returned 1")).toMatch(
    /needs void loop\(\)/,
  )
})

test('a library of Arduino itself is fetched when a program needs it', async () => {
  let have = false
  cli = (a) => {
    if (a[0] === 'core') return { out: cores }
    if (a[0] === 'lib' && a[1] === 'search')
      return {
        out: { libraries: [{ name: 'Servo', latest: { types: ['Arduino'], architectures: ['avr'] } }] },
      }
    if (a[0] === 'lib' && a[1] === 'install') return ((have = true), {})
    if (!have) return missing('Servo.h')
    const out = a[a.indexOf('--output-dir') + 1]
    mkdirSync(out, { recursive: true })
    writeFileSync(join(out, 'main.ino.hex'), ':00000001FF')
    return { out: { success: true } }
  }
  const built = await make().compile(sketch('arduino:avr:uno', '#include <Servo.h>'))
  expect(built).toMatchObject({ ok: true, hex: ':00000001FF' })
  expect(asked.filter((a) => a.startsWith('lib install'))).toEqual(['lib install Servo'])
})

test('any other missing library comes with the words that find it', async () => {
  cli = (a) =>
    a[0] === 'core' ? { out: cores } : a[0] === 'lib' ? { out: {} } : missing('Adafruit_BME280.h')
  const built = await make().compile(sketch('arduino:avr:uno', '#include <Adafruit_BME280.h>'))
  expect(built.ok).toBe(false)
  expect(built.problems).toMatchObject([{ library: 'Adafruit BME280' }])
})

test('a Nano with the old bootloader is found by trying, once', async () => {
  cli = (a) => {
    if (a[0] === 'core') return { out: cores }
    if (a[0] === 'compile') return { out: { success: true } }
    return a.includes('arduino:avr:nano:cpu=atmega328old')
      ? {}
      : { code: 1, err: 'avrdude: stk500_getsync() attempt 10 of 10: not in sync: resp=0x00' }
  }
  const arduino = make()
  const uploads = () => asked.filter((a) => a.startsWith('upload')).map((a) => /nano(:cpu=\w+)?/.exec(a)![0])
  expect((await arduino.upload(sketch('arduino:avr:nano', ''), '/dev/ttyUSB0')).ok).toBe(true)
  expect(uploads()).toEqual(['nano', 'nano:cpu=atmega328old'])
  asked.length = 0
  expect((await arduino.upload(sketch('arduino:avr:nano', ''), '/dev/ttyUSB0')).ok).toBe(true)
  expect(uploads()).toEqual(['nano:cpu=atmega328old'])
})

test('a silent board gets a helpful sentence', async () => {
  cli = (a) =>
    a[0] === 'core'
      ? { out: cores }
      : a[0] === 'compile'
        ? { out: { success: true } }
        : { code: 1, err: "avrdude: ser_open(): can't open device" }
  const built = await make().upload(sketch('arduino:avr:uno', ''), '/dev/ttyACM0')
  expect(built.problems[0].message).toMatch(/does not answer/)
})

test('the list of boards follows the cable', async () => {
  cli = ready
  let now: Plugged = { ports: [] }
  make().watchPorts((n) => (now = n))
  const pico = [
    { name: 'ArtronShop RP2 Nano', fqbn: 'rp2040:rp2040:artronshop_rp2_nano' },
    { name: 'Raspberry Pi Pico', fqbn: 'rp2040:rp2040:rpipico' },
  ]
  const family = [{ name: 'ESP32 Family Device', fqbn: 'esp32:esp32:esp32_family' }]
  const all =
    plug('/dev/ttyS0') + // a part of the computer
    plug('192.168.0.7', { protocol: 'network' }) +
    plug('UF2_Board', { protocol: 'uf2conv', label: 'UF2 Board' }) +
    plug('COM3', usb) +
    plug('COM4', usb, pico) +
    plug('COM5', usb, family)
  cable.write(all.slice(0, 100)) // The pieces that arrive end anywhere.
  cable.write(all.slice(100))
  await vi.waitFor(() => expect(now.ports).toHaveLength(4))
  expect(now).toEqual({
    cores: ['arduino:avr'],
    ports: [
      { address: 'UF2_Board', loader: 'UF2 Board', boards: [] },
      { address: 'COM3', boards: [] },
      { address: 'COM4', boards: pico },
      { address: 'COM5', boards: [{ name: 'ESP32 Family Device' }] }, // can be any ESP32
    ],
  })
  cable.write(pull('COM3'))
  await vi.waitFor(() => expect(now.ports).toHaveLength(3))
})

test('without the tools, Studio knows that it cannot find any board', async () => {
  vi.stubEnv('PATH', '')
  const nothing = new Arduino(
    join(folder, 'new'),
    () => ({ path: '', urls: [] }),
    () => {},
  )
  const now = await new Promise((hear) => nothing.watchPorts(hear))
  vi.unstubAllEnvs()
  expect(now).toEqual({ ports: [], cores: undefined })
})

test('a board that comes back at another address is found again', async () => {
  const arduino = make()
  cli = ready
  arduino.watchPorts(() => {})
  cable.write(plug('UF2_Board', { protocol: 'uf2conv' }) + plug('COM1', usb))
  const goes = (from: string, to: string, says: string, leaves = 0) => {
    cli = (a) => {
      if (a[0] !== 'upload') return ready(a)
      setTimeout(() => cable.write(pull(from)), leaves)
      setTimeout(() => cable.write(plug(to, usb)), 150) // after the tool has ended
      return { out: `New upload port: ${says}\n` }
    }
    return arduino.upload(sketch('rp2040:rp2040:rpipico', ''), from)
  }
  cores.platforms.push({ id: 'rp2040:rp2040', installed_version: '6.5.0' })
  // The drive of a new Pico stays in the list for a while.
  expect((await goes('UF2_Board', 'COM7', 'UF2_Board (uf2conv)', 200)).port).toBe('COM7')
  expect((await goes('COM7', 'COM8', 'COM7 (serial)')).port).toBe('COM8')
  cli = (a) => (a[0] === 'upload' ? { out: 'New upload port: COM8 (serial)\n' } : ready(a))
  expect((await arduino.upload(sketch('rp2040:rp2040:rpipico', ''), 'COM8')).port).toBe('COM8')
})

test('a package from an older tool costs a second try, not a message', async () => {
  let tries = 0
  cli = (a) =>
    a[0] === 'compile' && !tries++
      ? { code: 1, out: { error: 'The instance is no longer valid and needs to be reinitialized' } }
      : ready(a)
  expect((await make().compile(sketch('arduino:avr:uno', ''))).ok).toBe(true)
  expect(tries).toBe(2)
})
