import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from 'vitest'
import { Controller, Network, tensors } from '../src/sim/luma.ts'
import { root } from './helpers.ts'

const file = (p: string) => new Uint8Array(readFileSync(join(root, p))).buffer as ArrayBuffer

// 7.4 s of the Python original in MuJoCo: stand, walk, turn while walking, stop. Each row: 24 sensor values, 9 orders.
test('the walking controller gives the same orders as the Python original', () => {
  const rows = new Float32Array(file('tests/data/luma-walk.f32'))
  const c = new Controller(new Network(tensors(file('packs/luma-1/walk.safetensors'))))
  let worst = 0
  for (let i = 0; i < rows.length / 33; i++) {
    if (i === 250) c.walk(0.2, 0)
    if (i === 1500) c.walk(0.15, 0.3)
    if (i === 3000) c.halt()
    const row = Array.from(rows.subarray(i * 33, i * 33 + 33))
    const out = c.tick(row.slice(0, 9), row.slice(9, 18), row.slice(18, 21), row.slice(21, 24))
    out.forEach((x, k) => (worst = Math.max(worst, Math.abs(x - row[24 + k]))))
  }
  expect(worst).toBeLessThan(0.01) // degrees
})
