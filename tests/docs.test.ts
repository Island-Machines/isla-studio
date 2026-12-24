// The guides stay true: their links lead somewhere and their examples work.
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { expect, test } from 'vitest'
import { catalog, Pack, parse } from '../src/shared/format.ts'
import { generate, type Node } from '../src/shared/generate.ts'
import { schema } from '../tools/schema.ts'
import { all, b, program, root } from './helpers.ts'
import { python } from './simulate.ts'

const guides = ['README.md', 'CONTRIBUTING.md', 'docs/tutorial.md', 'docs/add-ons.md', 'docs/jetson.md']
const read = (file: string) => readFileSync(join(root, file), 'utf8')

test('every link leads somewhere', () => {
  // The names GitHub gives to headings
  const headings = (file: string) =>
    [...read(file).matchAll(/^#+ (.*)$/gm)].map(([, h]) =>
      h
        .toLowerCase()
        .replace(/[^\w\- ]/g, '')
        .replace(/ /g, '-'),
    )
  const lost: string[] = []
  for (const guide of guides)
    for (const [, link] of read(guide).matchAll(/\]\((?!https?:)([^)\s]+)\)/g)) {
      const [file, heading] = link.split('#')
      const to = file ? join(dirname(guide), file) : guide
      if (!existsSync(join(root, to)) || (heading && !headings(to).includes(heading)))
        lost.push(`${guide}: ${link}`)
    }
  expect(lost).toEqual([])
})

test('the add-on in the guide works', () => {
  const [pack, world] = [...read('docs/add-ons.md').matchAll(/```json\n([\s\S]*?)```/g)].map((m) =>
    JSON.parse(m[1]),
  )
  const garden = { ...parse(Pack, { ...pack, worlds: [world] }, 'docs/add-ons.md'), builtin: false }
  const more = catalog([...Object.values(all.packs), garden])
  const parts = [{ id: 'soil', part: 'garden/soil-sensor', name: 'Soil', pins: { pin: 'A0' } }]
  const moisture: Node = { type: 'garden/moisture', id: 'm', fields: { sensor: 'soil' } }
  const write = (language: 'arduino' | 'python') =>
    generate(
      { name: 'Plant', board: 'boards/uno', parts },
      program([b('core/say', { words: moisture })]),
      more,
      language,
    )
  expect([...write('arduino').problems, ...write('python').problems]).toEqual([])
  expect(write('arduino').code).toContain('analogRead(soil) * 100.0 / 1023')
  expect(write('python').code).toContain('say(soil.value)')
})

test('the schema for editors fits the format', () => {
  expect(read('docs/pack.schema.json')).toBe(schema())
})

test('all the Python in the tutorial runs on a Jetson', async () => {
  const lines: string[] = []
  // `LED(32)` makes a thing, and the `.on()` after it is something that thing can do.
  for (const [row] of read('docs/tutorial.md').matchAll(/^\| (Lights|Motors|Sensors|Words|Time)\b.*$/gm))
    for (const [, code] of row.matchAll(/`([^`]+)`/g))
      if (/^[A-Z]\w+\(.*\)$/.test(code)) lines.push(`thing = ${code}`)
      else if (code.startsWith('.')) lines.push(`thing${code}`)
      else if (/^([A-Z]\w+\(|(say|plot|typed|wait|seconds)\()/.test(code)) lines.push(code)
  expect(lines.length).toBeGreaterThan(20)
  const r = await python(
    { board: 'boards/jetson-orin-nano', parts: [] },
    ['from island import *', ...lines, 'say("done")'].join('\n'),
  )
  expect(r.mistake).toBeUndefined()
  expect(r.text).toMatch(/done\n$/)
})
