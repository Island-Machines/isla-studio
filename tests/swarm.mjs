import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { decodeSwarm } from '../ui/src/lib/swarm.ts';

test('practice clips retain every joint and the travel of each independent episode', () => {
  const log = readFileSync(new URL('../examples/runs/luma1-walk/train.log', import.meta.url), 'utf8');
  // Separate progress records include undefined early statistics (NaN).
  const message = JSON.parse(log.split('\n').find((line) => /"type"\s*:\s*"swarm"/.test(line)));
  const encoded = message.qpos;
  const recorded = decodeSwarm(message, []);
  const { data, frames, robots, nq } = decodeSwarm(message, [], 0);
  assert.equal(robots, 16);
  assert.ok(frames > 1 && nq > 7);
  assert.equal(data.length, frames * robots * nq);
  assert.equal(message.qpos, encoded);
  for (let r = 0; r < robots; r++) {
    const first = nq * r;
    for (let tick = 0; tick < frames; tick++) {
      const i = tick * robots * nq + first;
      assert.ok(Math.abs(data[i] - (recorded.data[i] - recorded.data[first])) < 1e-6);
      assert.ok(Math.abs(data[i + 1] - (recorded.data[i + 1] - recorded.data[first + 1])) < 1e-6);
      assert.deepEqual(data.slice(i + 2, i + nq), recorded.data.slice(i + 2, i + nq));
    }
  }
});

test('the display honours the model’s free joint address and per-robot designs', () => {
  const values = Float32Array.of(9, 11, -7, 0.5, 8, 11.25, -6.75, 0.625);
  const qpos = Buffer.from(values.buffer).toString('base64');
  const message = { qpos, shape: [2, 1, 4], dt: 0.04, designs: [[10]] };
  const clip = decodeSwarm(message, ['rod'], 1);
  assert.deepEqual([...clip.data], [9, 0, 0, 0.5, 8, 0.25, 0.25, 0.625]);
  assert.deepEqual(clip.designs, [{ rod: 10 }]);
});
