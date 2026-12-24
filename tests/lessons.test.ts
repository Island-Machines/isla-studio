// Every lesson can be solved, none is solved before you begin, and every example runs.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, test } from 'vitest'
import { parse, Project } from '../src/shared/format.ts'
import { type Blocks, generate, type Node, used } from '../src/shared/generate.ts'
import { all, b, program, root } from './helpers.ts'
import { python } from './simulate.ts'

type Options = NonNullable<Parameters<typeof python>[2]>
const read = (folder: string) => {
  const at = join(root, 'packs/learn', folder)
  const project = parse(Project, JSON.parse(readFileSync(join(at, 'island.json'), 'utf8')), folder)
  const file = (name: string) => readFileSync(join(at, name), 'utf8')
  return {
    project,
    blocks: project.mode === 'blocks' ? (JSON.parse(file('program.blocks.json')) as Blocks) : undefined,
    file,
  }
}
const translate = (project: ReturnType<typeof read>['project'], blocks: Blocks) => {
  // Blocks run as Python in the simulator, on every board.
  const made = generate(project, blocks, all, 'python')
  expect(made.problems.filter((p) => !p.warning)).toEqual([])
  return made.code
}

const wait = (seconds: number) => b('core/wait', { seconds })
const forever = (...list: Node[]) => b('core/forever', { do: list })
const led = (name: string, state: string) => b('parts/led-turn', { led: name, state })
const less = (a: Node, than: number) => b('core/compare', { a, is: '<', b: than })
const eyes = b('parts/distance', { sensor: 'eyes' })
const turn = (direction: string, degrees: number) => b('rover/turn', { direction, degrees })
const line = (sensor: string) => b('parts/line-seen', { sensor })
const steer = (left: number, right: number) => b('rover/steer', { left, right })
const dance: Node = { type: 'procedures_callnoreturn', extraState: { name: 'dance' } }
const knob = b('core/scale', { number: b('parts/knob-read', { knob: 'knob' }), a: 0, b: 100, c: 0, d: 180 })

const solutions: Record<string, [Blocks | string, Options?]> = {
  blink: [program([forever(b('parts/led-toggle', { led: 'board_led' }), wait(0.3))])],
  'traffic-light': [
    program([
      forever(
        ...[
          ['red', 2],
          ['green', 2],
          ['yellow', 1],
        ].flatMap(([l, s]) => [led(l as string, 'HIGH'), wait(s as number), led(l as string, 'LOW')]),
      ),
    ]),
    { seconds: 12 },
  ],
  'button-light': [
    program([
      forever(
        b('core/if-else', {
          condition: b('parts/button-pressed', { button: 'button' }),
          do: [led('lamp', 'HIGH')],
          otherwise: [led('lamp', 'LOW')],
        }),
      ),
    ]),
    { hands: (t) => ({ button: t > 1 && t < 2 ? 1 : 0 }) },
  ],
  'knob-arm': [
    program([forever(b('parts/servo-turn', { servo: 'arm', angle: knob }))]),
    { hands: (t) => ({ knob: Math.min(100, Math.abs(t - 3) * 60) }) },
  ],
  'parking-alarm': [
    program([
      forever(
        wait(0.1),
        b('core/plot', { value: eyes, name: 'distance' }),
        b('core/if', {
          condition: less(eyes, 20),
          do: [b('parts/buzzer-note', { note: '523', buzzer: 'horn', seconds: 0.1 })],
        }),
      ),
    ]),
    { hands: (t) => ({ eyes: 100 - 40 * t }) },
  ],
  square: [
    program([
      b('core/repeat', { times: 4, do: [b('rover/go', { direction: '', distance: 30 }), turn('', 90)] }),
    ]),
    { seconds: 12 },
  ],
  'free-ride': [
    program([
      forever(
        b('rover/drive', { direction: '', speed: 40 }),
        b('core/if', { condition: less(eyes, 25), do: [turn('', 100)] }),
      ),
    ]),
    { seconds: 30 },
  ],
  line: [
    program([
      forever(
        b('core/if-else', {
          condition: line('left_line'),
          do: [steer(0, 35)],
          otherwise: [
            b('core/if-else', {
              condition: line('right_line'),
              do: [steer(35, 0)],
              otherwise: [b('rover/drive', { direction: '', speed: 30 })],
            }),
          ],
        }),
      ),
    ]),
    { seconds: 30 },
  ],
  'own-block': [
    program(
      [dance, dance],
      [],
      [
        {
          type: 'procedures_defnoreturn',
          fields: { NAME: 'dance' },
          inputs: {
            STACK: {
              block: {
                ...turn('', 45),
                next: { block: { ...turn('-', 90), next: { block: turn('', 45) } } },
              },
            },
          },
        },
      ],
    ),
    { seconds: 10 },
  ],
  'hello-luma': [
    program([
      b('luma-1/wave', { side: '"right"' }),
      b('luma-1/walk', { distance: 100 }),
      b('luma-1/turn', { direction: '"left"', degrees: 180 }),
      b('luma-1/walk', { distance: 100 }),
    ]),
    { seconds: 25 },
  ],
  'first-code': [
    'from island import *\nled = LED(32)\nfor i in range(5):\n    led.on()\n    say("Round", i + 1)\n    wait(0.5)\n    led.off()\n    wait(0.5)\n',
  ],
}

describe.each(Object.entries(all.lessons).filter(([ref]) => ref.startsWith('learn/')))(
  '%s',
  (ref, lesson) => {
    const { project, blocks, file } = read(lesson.project)
    const run = (code: string, program: Blocks | undefined, o: Options = {}) =>
      python(project, code, { goals: lesson.goals, uses: (x) => used(program ?? {}).includes(x), ...o })
    test('is not solved before you begin', { timeout: 60_000 }, async () => {
      const start = await run(blocks ? translate(project, blocks) : file('main.py'), blocks, { seconds: 6 })
      expect(start.mistake).toBeUndefined()
      expect(start.done.every(Boolean)).toBe(false)
    })
    test('can be solved', { timeout: 60_000 }, async () => {
      const [answer, options] = solutions[ref.split('/')[1]]
      const code = typeof answer === 'string' ? answer : translate(project, answer)
      const end = await run(code, typeof answer === 'string' ? undefined : answer, options)
      expect(end.mistake).toBeUndefined()
      expect(end.robot?.luma?.command('fallen', {}).value ?? false).toBe(false)
      expect(lesson.goals.filter((_, i) => !end.done[i])).toEqual([])
    })
  },
)

const examples: Record<string, [Options, (r: Awaited<ReturnType<typeof python>>) => void]> = {
  'night-light': [
    { seconds: 1, inputs: { daylight: 30 } },
    (r) => expect(r.bench.readings().lamp.value).toBeCloseTo(70, 0),
  ],
  'reaction-game': [
    { seconds: 12, hands: (t) => ({ button: t % 3 > 2.5 ? 1 : 0 }) },
    (r) => expect(r.text).toMatch(/Your time in seconds: \d/),
  ],
  'weather-station': [
    { seconds: 2, inputs: { thermometer: 21 } },
    (r) => expect(r.bench.readings().screen.text).toEqual(['Temperature', '21.00 C']),
  ],
  remote: [
    { seconds: 6, typed: 'w\nd\nw\n' },
    (r) => expect([r.robot!.distance > 0.3, r.robot!.turned > 35]).toEqual([true, true]),
  ],
  maze: [{ seconds: 60 }, (r) => expect(r.text).toContain('I am out!')],
  patrol: [
    { seconds: 45 },
    (r) =>
      expect([
        r.text.match(/Corner \d/g),
        r.robot!.turned > 300,
        r.robot!.luma!.command('fallen', {}).value,
      ]).toEqual([['Corner 1', 'Corner 2', 'Corner 3', 'Corner 4'], true, false]),
  ],
}
test.each(Object.entries(all.examples).filter(([ref]) => ref.startsWith('learn/')))(
  '%s runs',
  { timeout: 90_000 },
  async (ref, example) => {
    const { project, blocks } = read(example.project)
    if (!blocks) return // the C++ one is compiled in compile.test.ts
    const [options, look] = examples[ref.split('/')[1]]
    const end = await python(project, translate(project, blocks), options)
    expect(end.mistake).toBeUndefined()
    look(end)
  },
)
