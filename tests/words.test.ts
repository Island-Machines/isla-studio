// The suggestions of the code editor come from the Python library itself.
import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { kindOf, offers } from '../src/ui/words.ts'

const read = (name: string) => readFileSync(`python/island/${name}.py`, 'utf8')
const { words, kinds } = offers(read('__init__'))
const insert = (list: typeof words, name: string) => list.find(([n]) => n === name)?.[1]

test('everything the library offers is suggested, and says what it does', () => {
  const all = /__all__ = \[([^\]]+)/.exec(read('__init__'))![1].match(/\w+/g)!
  expect([...words.map(([n]) => n), 'robot'].sort()).toEqual([...all].sort())
  const robot = offers(read('robots')).kinds.Luma
  for (const [name, , about] of [...words, ...Object.values(kinds).flat(), ...robot])
    expect(about, name).toMatch(/\w/)
  expect(insert(robot, 'turn')).toBe('turn(${1:direction}, ${2:degrees})')
})
test('gaps are what a call needs', () => {
  expect(insert(words, 'LED')).toBe('LED(${1:pin})')
  expect(insert(words, 'AnalogSensor')).toBe('AnalogSensor(${1:pin})')
  expect(insert(words, 'say')).toBe('say($0)')
  expect(insert(kinds.LED, 'dim')).toBe('dim(${1:percent})')
  expect(insert(kinds.Button, 'pressed')).toBe('pressed')
})
test('names lead to what they stand for', () => {
  expect(kindOf('led', 'from island import *\nled = LED(13)\n')).toBe('LED')
  expect(kindOf('arm', '#include <Servo.h>\nServo leg, arm;\n')).toBe('Servo')
  expect(kindOf('lcd', 'LiquidCrystal_I2C lcd(0x27, 16, 2);')).toBe('LiquidCrystal_I2C')
  expect(kindOf('x', 'print(x)')).toBe('')
})
