// Runs the real machine code of an Arduino on an emulated chip, wired to the workbench.
import * as avr from 'avr8js'
import type { Bench } from './bench.ts'

type Port = [letter: string, bit: number]
const uno: Record<string, Port> = {}
for (let i = 0; i < 8; i++) uno[i] = ['D', i]
for (let i = 0; i < 6; i++) {
  uno[8 + i] = ['B', i]
  uno[`A${i}`] = ['C', i]
}
const mega: Record<string, Port> = {}
'E0 E1 E4 E5 G5 E3 H3 H4 H5 H6 B4 B5 B6 B7 J1 J0 H1 H0 D3 D2 D1 D0 A0 A1 A2 A3 A4 A5 A6 A7 C7 C6 C5 C4 C3 C2 C1 C0 D7 G2 G1 G0 L7 L6 L5 L4 L3 L2 L1 L0 B3 B2 B1 B0'
  .split(' ')
  .forEach((p, i) => (mega[i] = [p[0], Number(p[1])]))
for (let i = 0; i < 16; i++) mega[`A${i}`] = [i < 8 ? 'F' : 'K', i % 8]

const {
  portBConfig: B,
  portCConfig: C,
  portDConfig: D,
  timer0Config: t0,
  timer1Config: t1,
  timer2Config: t2,
} = avr
// The Mega keeps its interrupt vectors and some timers at other places than the Uno.
const vector = (n: number) => n * 2
const mega1 = {
  ...t1,
  captureInterrupt: vector(16),
  compAInterrupt: vector(17),
  compBInterrupt: vector(18),
  compCInterrupt: vector(19),
  ovfInterrupt: vector(20),
}
const wide = (
  n: number,
  base: number,
  mask: number,
  flag: number,
  first: number,
  ports: [Port, Port, Port],
) => ({
  ...t1,
  captureInterrupt: vector(first),
  compAInterrupt: vector(first + 1),
  compBInterrupt: vector(first + 2),
  compCInterrupt: vector(first + 3),
  ovfInterrupt: vector(first + 4),
  TIFR: flag,
  TIMSK: mask,
  TCCRA: base,
  TCCRB: base + 1,
  TCCRC: base + 2,
  TCNT: base + 4,
  ICR: base + 6,
  OCRA: base + 8,
  OCRB: base + 10,
  OCRC: base + 12,
  compPortA: address(ports[0][0]),
  compPinA: ports[0][1],
  compPortB: address(ports[1][0]),
  compPinB: ports[1][1],
  compPortC: address(ports[2][0]),
  compPinC: ports[2][1],
  name: n,
})
const address = (letter: string) => configs[letter].PORT
const configs: Record<string, typeof B> = {
  A: avr.portAConfig,
  B,
  C,
  D,
  E: avr.portEConfig,
  F: avr.portFConfig,
  G: avr.portGConfig,
  H: avr.portHConfig,
  J: avr.portJConfig,
  K: avr.portKConfig,
  L: avr.portLConfig,
}

const int = (index: number) => ({
  ...avr.INT0,
  EICR: index < 4 ? 0x69 : 0x6a,
  index,
  iscOffset: (index % 4) * 2,
  interrupt: vector(index + 1),
})
const megaConfigs: typeof configs = {
  ...configs,
  B: { ...B, pinChange: { ...avr.PCINT0, pinChangeInterrupt: vector(9) } },
  C: { ...C, pinChange: undefined },
  D: { ...D, pinChange: undefined, externalInterrupts: [0, 1, 2, 3].map(int) },
  E: { ...configs.E, externalInterrupts: [null, null, null, null, ...[4, 5, 6, 7].map(int)] },
  K: { ...configs.K, pinChange: { ...avr.PCINT2, pinChangeInterrupt: vector(11) } },
}
const megaChannels: avr.ADCMuxConfiguration = {}
for (let channel = 0; channel < 16; channel++)
  megaChannels[channel < 8 ? channel : 0x18 + channel] = { type: avr.ADCMuxInputType.SingleEnded, channel }

export const chips = {
  atmega328p: { flash: 32768, ram: 2048, pins: uno, ports: 'BCD', configs },
  // 256 more than its 8 KB: the Mega has more registers than the emulator sets aside, and they lie before the memory.
  atmega2560: { flash: 262144, ram: 8192 + 256, pins: mega, ports: 'ABCDEFGHJKL', configs: megaConfigs },
}
export type ChipName = keyof typeof chips
const MHZ = 16

/** Reads the Intel HEX format that compilers write. */
export function readHex(hex: string, size: number) {
  const bytes = new Uint8Array(size)
  let base = 0
  for (const line of hex.split(/\r?\n/)) {
    if (line[0] !== ':') continue
    const data = Uint8Array.from(line.slice(1).match(/../g)!, (h) => parseInt(h, 16))
    if (data.reduce((a, b) => a + b, 0) & 255)
      throw new Error('The compiled program is damaged. Compile it again.')
    const [count, high, low, type] = data
    if (type === 0) bytes.set(data.subarray(4, 4 + count), base + high * 256 + low)
    else if (type === 2) base = (data[4] * 256 + data[5]) * 16
    else if (type === 4) base = (data[4] * 256 + data[5]) * 65536
  }
  return bytes
}

export class Chip {
  onText: (text: string) => void = () => {}
  private cpu: avr.CPU
  private ports: Record<string, avr.AVRIOPort> = {}
  private pins: Record<string, Port>
  private adc: avr.AVRADC
  private usart: avr.AVRUSART
  private typed: number[] = []
  private edges = new Map<
    string,
    { high: boolean; rise: number; fall: number; period: number; width: number }
  >()
  private bench: Bench
  private levels = new Map<string, boolean>()
  private decoder = new TextDecoder()

  constructor(hex: string, name: ChipName, bench: Bench) {
    const c = chips[name]
    this.bench = bench
    this.pins = c.pins
    const cpu = (this.cpu = new avr.CPU(new Uint16Array(readHex(hex, c.flash).buffer), c.ram))
    for (const letter of c.ports) {
      const port = (this.ports[letter] = new avr.AVRIOPort(cpu, c.configs[letter]))
      port.addListener(() => this.changed(letter))
    }
    if (name === 'atmega328p') for (const t of [t0, t1, t2]) new avr.AVRTimer(cpu, t)
    else {
      const eight = { captureInterrupt: 0, compCInterrupt: 0 }
      new avr.AVRTimer(cpu, {
        ...t0,
        ...eight,
        compAInterrupt: vector(21),
        compBInterrupt: vector(22),
        ovfInterrupt: vector(23),
        compPortA: address('B'),
        compPinA: 7,
        compPortB: address('G'),
        compPinB: 5,
      })
      new avr.AVRTimer(cpu, {
        ...t2,
        ...eight,
        compAInterrupt: vector(13),
        compBInterrupt: vector(14),
        ovfInterrupt: vector(15),
        compPortA: address('B'),
        compPinA: 4,
        compPortB: address('H'),
        compPinB: 6,
      })
      new avr.AVRTimer(cpu, {
        ...mega1,
        compPortA: address('B'),
        compPinA: 5,
        compPortB: address('B'),
        compPinB: 6,
        compPortC: address('B'),
        compPinC: 7,
      })
      new avr.AVRTimer(
        cpu,
        wide(3, 0x90, 0x71, 0x38, 31, [
          ['E', 3],
          ['E', 4],
          ['E', 5],
        ]),
      )
      new avr.AVRTimer(
        cpu,
        wide(4, 0xa0, 0x72, 0x39, 41, [
          ['H', 3],
          ['H', 4],
          ['H', 5],
        ]),
      )
      new avr.AVRTimer(
        cpu,
        wide(5, 0x120, 0x73, 0x3a, 46, [
          ['L', 3],
          ['L', 4],
          ['L', 5],
        ]),
      )
    }
    new avr.AVRClock(cpu, MHZ * 1e6, avr.clockConfig)
    const big = name === 'atmega2560'
    new avr.AVRSPI(cpu, big ? { ...avr.spiConfig, spiInterrupt: vector(24) } : avr.spiConfig, MHZ * 1e6)
    new avr.AVREEPROM(
      cpu,
      new avr.EEPROMMemoryBackend(big ? 4096 : 1024),
      big ? { ...avr.eepromConfig, eepromReadyInterrupt: vector(30) } : avr.eepromConfig,
    )
    this.adc = new avr.AVRADC(
      cpu,
      big
        ? {
            ...avr.adcConfig,
            adcInterrupt: vector(29),
            numChannels: 16,
            muxInputMask: 0x3f,
            muxChannels: megaChannels,
          }
        : avr.adcConfig,
    )
    this.usart = new avr.AVRUSART(
      cpu,
      big
        ? {
            ...avr.usart0Config,
            rxCompleteInterrupt: vector(25),
            dataRegisterEmptyInterrupt: vector(26),
            txCompleteInterrupt: vector(27),
          }
        : avr.usart0Config,
      MHZ * 1e6,
    )
    this.usart.onByteTransmit = (b) => {
      const text = this.decoder.decode(Uint8Array.of(b), { stream: true })
      if (text) this.onText(text)
    }
    this.usart.onRxComplete = () => this.feed()
    const twi = new avr.AVRTWI(
      cpu,
      big ? { ...avr.twiConfig, twiInterrupt: vector(39) } : avr.twiConfig,
      MHZ * 1e6,
    )
    twi.eventHandler = new Bus(
      twi,
      (line, text) => bench.show(line, text),
      bench.items.some((i) => i.def.kind === 'screen'),
    )
    for (const [letter, bit] of Object.values(this.pins))
      this.edges.set(letter + bit, { high: false, rise: 0, fall: 0, period: 0, width: 0 })
  }

  type(text: string) {
    this.typed.push(...new TextEncoder().encode(text))
    this.feed()
  }
  private feed() {
    if (this.typed.length && !this.usart.rxBusy && this.usart.rxEnable)
      if (this.usart.writeByte(this.typed[0])) this.typed.shift()
  }

  private changed(letter: string) {
    const port = this.ports[letter]
    const now = this.cpu.cycles
    for (let bit = 0; bit < 8; bit++) {
      const e = this.edges.get(letter + bit)
      if (!e) continue
      const high = port.pinState(bit) === avr.PinState.High
      if (high === e.high) continue
      e.high = high
      if (high) {
        e.period = now - e.rise
        e.rise = now
      } else {
        e.width = now - e.rise
        e.fall = now
        if (e.width >= 8 * MHZ) this.echo(letter, bit)
      }
    }
  }
  /** A distance sensor answers a short pulse on Trig with a pulse on Echo. Its length is the time the sound was away. */
  private echo(letter: string, bit: number) {
    const sensor = this.bench.items.find(
      (i) =>
        i.def.kind === 'distance' &&
        this.pins[i.pins.trig]?.[0] === letter &&
        this.pins[i.pins.trig][1] === bit,
    )
    const out = sensor && this.pins[sensor.pins.echo]
    if (!out) return
    const us = Math.min(400, this.bench.distance(sensor.pins.trig)) * 58
    this.cpu.addClockEvent(() => {
      this.ports[out[0]].setPin(out[1], true)
      this.cpu.addClockEvent(() => this.ports[out[0]].setPin(out[1], false), us * MHZ)
    }, 450 * MHZ)
  }

  /** Runs the chip for some seconds of its own time. */
  run(seconds: number) {
    const b = this.bench
    for (const i of b.items) {
      const at = this.pins[i.pin]
      if (!at) continue
      if (i.def.kind === 'button' || i.def.kind === 'digital') {
        const level = b.read(i.pin, true)
        if (this.levels.get(i.pin) !== level) this.ports[at[0]].setPin(at[1], level)
        this.levels.set(i.pin, level)
      } else if (i.def.kind === 'analog')
        this.adc.channelValues[(at[0] === 'K' ? 8 : 0) + at[1]] = b.measure(i.pin) * b.board.volts
    }
    if (this.typed.length) this.feed()
    const { cpu } = this
    const end = cpu.cycles + seconds * MHZ * 1e6
    while (cpu.cycles < end) {
      avr.avrInstruction(cpu)
      cpu.tick()
    }
    for (const i of b.items) for (const pin of Object.values(i.pins)) this.report(pin, i.def.kind)
    b.advance(seconds)
  }
  /** Turns what the pin did lately into a brightness, a tone or a servo pulse. */
  private report(pin: string, kind: string) {
    const at = this.pins[pin]
    if (!at || !this.ports[at[0]]) return
    const state = this.ports[at[0]].pinState(at[1])
    if (state === avr.PinState.Input || state === avr.PinState.InputPullUp) return
    const e = this.edges.get(at[0] + at[1])!
    const quiet = this.cpu.cycles - Math.max(e.rise, e.fall)
    const steady = quiet > 25_000 * MHZ || e.period <= 0 || e.period > 40_000 * MHZ
    if (kind === 'servo') {
      if (e.width > 400 * MHZ && e.width < 2600 * MHZ && !steady) this.bench.servo(pin, e.width / MHZ)
    } else if (steady) this.bench.write(pin, e.high ? 1 : 0)
    else if (kind === 'sound') this.bench.tone(pin, Math.round((MHZ * 1e6) / e.period))
    else this.bench.write(pin, Math.min(1, e.width / e.period))
  }
}

/** The I2C bus with one device on it: a text screen (HD44780) behind a PCF8574 port expander. */
class Bus {
  private twi: avr.AVRTWI
  private show: (line: number, text: string) => void
  private present: boolean
  private last = 0
  private half: number | undefined
  private wide = true // the screen starts in 8-bit mode
  private cells = Array.from({ length: 2 }, () => new Array<string>(40).fill(' '))
  private at = 0
  constructor(twi: avr.AVRTWI, show: (line: number, text: string) => void, present: boolean) {
    this.twi = twi
    this.show = show
    this.present = present
  }
  start() {
    this.twi.completeStart()
  }
  stop() {
    this.twi.completeStop()
  }
  connectToSlave(address: number) {
    this.twi.completeConnect(this.present && (address === 0x27 || address === 0x3f))
  }
  readByte() {
    this.twi.completeRead(0xff)
  }
  writeByte(v: number) {
    // Bits: 0 = letter or command, 2 = clock, 4 to 7 = half a byte. The screen reads when the clock falls.
    if (this.last & 4 && !(v & 4)) this.nibble(this.last >> 4, !!(this.last & 1))
    this.last = v
    this.twi.completeWrite(true)
  }
  private nibble(n: number, letter: boolean) {
    if (this.wide) {
      if (n === 2) this.wide = false
      return
    }
    if (this.half === undefined) {
      this.half = n
      return
    }
    const byte = (this.half << 4) | n
    this.half = undefined
    if (letter) {
      const row = this.at >= 0x40 ? 1 : 0
      this.cells[row][this.at % 0x40] = String.fromCharCode(byte)
      this.at++
    } else if (byte & 0x80) this.at = byte & 0x7f
    else if (byte === 1) {
      for (const r of this.cells) r.fill(' ')
      this.at = 0
    } else if (byte === 2 || byte === 3) this.at = 0
    this.cells.forEach((r, i) => this.show(i + 1, r.slice(0, 16).join('').trimEnd()))
  }
}
