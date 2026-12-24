import { expect, test } from 'vitest'
import { python } from './simulate.ts'

const uno = { board: 'boards/uno', parts: [] }
const luma = { board: 'luma-1/luma-1', parts: [] }

test('a program prints, waits and ends', async () => {
  const r = await python(
    uno,
    'from island import *\nsay("a", 1.5)\nwait(2)\nsay(round(seconds()))\nplot("x", 3)\nimport time\ntime.sleep(1)\nprint(round(time.monotonic()))',
  )
  expect(r.mistake).toBeUndefined()
  expect(r.text).toBe('a 1.50\n2\nx:3\n3\n')
})

test('a mistake names the line and gives Python its own hint', async () => {
  expect((await python(uno, 'from island import *\nled = LED(13)\nleds.on()')).mistake).toEqual({
    message: "NameError: name 'leds' is not defined. Did you mean: 'led'?",
    file: 'main.py',
    line: 3,
  })
  expect((await python(uno, 'x = 1\nif x\n  pass')).mistake).toMatchObject({
    message: "SyntaxError: expected ':'",
    line: 2,
  })
  expect((await python(uno, 'from island import *\nrobot.walk(1)')).mistake!.message).toMatch(
    /no robot that can walk/,
  )
})

test('a pin that the real computer would refuse is refused here too', async () => {
  const uses = [
    'LED(13).on()',
    'LED(32).dim(40)',
    'LED(9).on()',
    'Servo(11).turn(90)',
    'measure_pin(11)',
    'Button("A0").pressed',
  ]
  const r = await python(
    { board: 'boards/jetson-orin-nano', parts: [] },
    `from island import *
for use in (${uses.map((u) => `lambda: ${u}`).join(', ')}):
    try:
        use()
        say("fine")
    except Exception as e:
        say(e)
LED(99).on()`,
  )
  expect(r.text.trim().split('\n')).toEqual([
    'fine',
    'fine',
    expect.stringMatching(/^Pin 9 cannot be switched\. These can: 7, 11, /),
    'Pin 11 cannot dim, play tones or move a servo. These can: 15, 32, 33.',
    'Jetson Orin Nano Super has no pin that can measure a voltage.',
    expect.stringMatching(/^Pin A0 cannot be read\. These can: 7, 11, /),
  ])
  expect(r.mistake).toMatchObject({ message: expect.stringMatching(/^Pin 99 cannot be switched\./), line: 8 })
})

test('typed lines reach the program', async () => {
  const r = await python(
    uno,
    'from island import *\nname = read_line()\nsay("Hi", name)\nage = input("Age? ")\nsay(number(age) + 1, typed())',
    { typed: 'Ada\n36\n' },
  )
  expect(r.text).toBe('Hi Ada\nAge? 37.00 False\n')
})

test('Luma-1 walks, turns, moves an arm and stays on its feet', { timeout: 60_000 }, async () => {
  const heights: number[] = []
  const r = await python(
    luma,
    `from island import *
robot.arm("left", "up")
say(round(robot.angle("left shoulder pitch")))
robot.walk(1)
robot.turn("left", 90)
say("fallen" if robot.fallen else "standing")
robot.move("left knee", 3)`,
    { seconds: 60, watch: (_, b) => heights.push(b!.data.qpos[2]) },
  )
  expect(r.text).toMatch(/^1[67]\d\nstanding\n$/)
  expect(r.mistake!.message).toMatch(/^Luma-1 has no joint "left knee" you can move/)
  expect(r.robot!.distance).toBeGreaterThan(0.9)
  expect(Math.min(...heights)).toBeGreaterThan(0.05) // it lies far lower when it falls
  expect(r.robot!.turned).toBeGreaterThan(80)
  expect(r.robot!.turned).toBeLessThan(100)
})

test('Luma-1 stops where it should', { timeout: 60_000 }, async () => {
  const r = await python(luma, 'from island import *\nrobot.walk(0.5)', { seconds: 30 })
  expect(Math.abs(r.robot!.distance - 0.5)).toBeLessThan(0.06)
})
