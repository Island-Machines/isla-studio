import { expect, test } from 'vitest'
import { freePins, generate, identifier, wiring } from '../src/shared/generate.ts'
import type { PartUse } from '../src/shared/format.ts'
import { all, b, program } from './helpers.ts'

const led: PartUse = { id: 'led', part: 'parts/led', name: 'LED', pins: { pin: '7' } }
const project = (parts: PartUse[] = [led], board = 'boards/uno') => ({ name: 'Blink', board, parts })
const blink = [
  b('core/forever', {
    do: [
      b('parts/led-turn', { led: 'led', state: 'HIGH' }),
      b('core/wait', { seconds: 0.5 }),
      b('parts/led-turn', { led: 'led', state: 'LOW' }),
      b('core/wait', { seconds: 0.5 }),
    ],
  }),
]

test('blink reads like a person wrote it, in both languages', () => {
  const c = generate(project(), program(blink), all)
  expect(c.problems).toEqual([])
  expect(c.code).toMatchInlineSnapshot(`
    "// Blink

    const int led = 7;

    void setup() {
      pinMode(led, OUTPUT);
    }

    void loop() {
      digitalWrite(led, HIGH);
      delay(500);
      digitalWrite(led, LOW);
      delay(500);
    }
    "
  `)
  expect(generate(project(), program(blink), all, 'python').code).toMatchInlineSnapshot(`
    "# Blink

    from island import *

    led = LED(7)

    while True:
        led.on()
        wait(0.5)
        led.off()
        wait(0.5)
    "
  `)
})

test('every line knows the block that wrote it', () => {
  const p = generate(project(), program(blink), all)
  const at = p.code.split('\n').indexOf('  delay(500);')
  expect(p.lines[at]).toBe('core/wait#0.5')
  const py = generate(
    project(),
    program([b('core/if-else', { condition: true, do: [b('core/say', { words: 'yes' })], otherwise: [] })]),
    all,
    'python',
  )
  expect(py.code).toContain('if True:\n    say("yes")\nelse:\n    pass')
  expect(py.lines.length).toBe(py.code.split('\n').length - 1)
})

test('variables get the type they need, brackets and conversions appear only where needed', () => {
  const v = { var: 'my speed' }
  const p = program(
    [
      b('core/set', { variable: v, value: 5 }),
      b('core/set', { variable: v, value: b('core/divide', { a: v, b: 2 }) }),
      b('core/set', {
        variable: { var: 'n' },
        value: b('core/multiply', { a: b('core/add', { a: { var: 'n' }, b: 1 }), b: 3 }),
      }),
      b('core/wait', { seconds: b('core/add', { a: v, b: 1 }) }),
      b('core/say', { words: b('core/join', { a: 'n = ', b: { var: 'n' } }) }),
    ],
    ['my speed', 'n'],
  )
  const c = generate(project([]), p, all)
  expect(c.code).toContain('float my_speed = 0;\nlong n = 0;')
  expect(c.code).toContain('my_speed = my_speed / 2;')
  expect(c.code).toContain('n = (long)(n + 1) * 3;')
  expect(c.code).toContain('delay((my_speed + 1) * 1000);')
  expect(c.code).toContain('Serial.println(String("n = ") + String(n));')
  const py = generate(project([]), p, all, 'python').code
  expect(py).toContain('n = (n + 1) * 3')
  expect(py).toContain('say("n = " + str(n))')
})

test('one variable cannot hold text and a number on an Arduino', () => {
  const p = program(
    [
      b('core/set', { variable: { var: 'x' }, value: 5 }),
      b('core/set', { variable: { var: 'x' }, value: 'five' }),
    ],
    ['x'],
  )
  expect(generate(project([]), p, all).problems[0].message).toMatch(
    /text in one place and a number in another/,
  )
  expect(generate(project([]), p, all, 'python').problems).toEqual([])
})

test('My Blocks become functions with typed inputs and a result', () => {
  const definitions = [
    {
      type: 'procedures_defnoreturn',
      id: 'd1',
      fields: { NAME: 'flash' },
      extraState: { params: [{ name: 'times', id: 'times' }] },
      inputs: {
        STACK: {
          block: b('core/repeat', {
            times: { var: 'times' },
            do: [
              b('parts/led-toggle', { led: 'led' }),
              b('core/change', { variable: { var: 'total' }, amount: 1 }),
            ],
          }),
        },
      },
    },
    {
      type: 'procedures_defreturn',
      id: 'd2',
      fields: { NAME: 'half of' },
      extraState: { params: [{ name: 'x', id: 'x' }] },
      inputs: { RETURN: { block: b('core/divide', { a: { var: 'x' }, b: 2 }) } },
    },
  ]
  const p = program(
    [
      {
        type: 'procedures_callnoreturn',
        id: 'c1',
        extraState: { name: 'flash', params: ['times'] },
        inputs: { ARG0: { block: { type: 'math_number', fields: { NUM: 3 } } } },
      },
      b('core/say', {
        words: {
          type: 'procedures_callreturn',
          id: 'c2',
          extraState: { name: 'half of', params: ['x'] },
          inputs: { ARG0: { block: { type: 'math_number', fields: { NUM: 2.5 } } } },
        },
      }),
    ],
    ['times', 'total', 'x'],
    definitions,
  )
  const c = generate(project(), p, all)
  expect(c.problems).toEqual([])
  expect(c.code).toContain('void flash(long times) {\n  for (long i = 0; i < times; i++) {')
  expect(c.code).toContain('float half_of(float x) {\n  return x / 2;\n}')
  expect(c.code).toContain('long total = 0;')
  expect(c.code).not.toContain('float x = 0')
  const py = generate(project(), p, all, 'python').code
  expect(py).toContain('def flash(times):\n    global total\n    for _ in range(times):')
  expect(py).toContain('say(half_of(2.5))')
})

test('problems are told in plain words, with the block they belong to', () => {
  const gone = generate(project([]), program(blink), all).problems[0]
  expect(gone.message).toBe('Choose a part for this block. "led" is not on the board any more.')
  expect(gone.block).toBe('parts/led-turn#led,HIGH')
  expect(
    generate(project(), program([b('parts/led-dim', { led: 'led', brightness: 20 })]), all).problems[0]
      .message,
  ).toMatch(/LED is on pin 7, which cannot do this. Move it to one of these: 11, 10, 9/)
  expect(generate(project(), program([{ type: 'other/thing', id: 'x' }]), all).problems[0].message).toMatch(
    /add-on "other", which is not installed/,
  )
  expect(generate(project(), program([b('core/if', { do: [] })]), all).problems[0].message).toMatch(
    /needs a condition/,
  )
})

test('names are safe in both languages', () => {
  expect(identifier('My speed')).toBe('My_speed')
  expect(identifier('delay')).toBe('delay_2')
  expect(identifier('2 fast', ['value_2_fast'])).toBe('value_2_fast_2')
  expect(identifier('café')).toBe('cafe')
  expect(identifier('速度')).toBe('value')
})

test('a new part lands on pins that can do its job', () => {
  const uno = all.boards['boards/uno']
  expect(freePins(uno, all.parts['parts/led'], [])).toEqual({ pin: '6' })
  expect(freePins(uno, all.parts['parts/knob'], [])).toEqual({ pin: 'A0' })
  expect(freePins(uno, all.parts['parts/button'], [])).toEqual({ pin: '12' }) // 13 belongs to the LED on the board
  const esp = all.boards['boards/esp32']
  for (const part of Object.values(all.parts)) {
    const pins = freePins(esp, part, [])
    expect(
      wiring({ board: 'boards/esp32', parts: [{ id: 'x', part: `parts/${part.id}`, name: 'X', pins }] }, all),
      part.id,
    ).toEqual([])
  }
  expect(freePins(all.boards['boards/jetson-orin-nano'], all.parts['parts/knob'], [])).toEqual({})
  expect(freePins(all.boards['boards/jetson-orin-nano'], all.parts['parts/servo'], []).pin).toMatch(
    /^(15|32|33)$/,
  )
})

test('wiring mistakes are found', () => {
  const two = [led, { ...led, id: 'led_2', name: 'Red LED' }]
  expect(wiring(project(two), all)).toEqual([
    { message: 'Red LED and LED both use pin 7. Give one of them another pin.', warning: true },
  ])
  const servo = { id: 'servo', part: 'parts/servo', name: 'Servo', pins: { pin: '3' } }
  expect(wiring({ board: 'rover/rover', parts: [servo] }, all)[0].message).toMatch(
    /Right motor will not work on pin 9 while Servo is connected/,
  )
})
