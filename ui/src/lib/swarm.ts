import type { SwarmMessage } from './types';

export interface Clip {
  data: Float32Array;
  frames: number;
  robots: number;
  nq: number;
  dt: number;
  designs: Record<string, number>[];
}

/** Give each practice robot its own grid origin without changing its recorded motion. */
export function decodeSwarm(message: SwarmMessage, keys: string[], base?: number): Clip {
  const bytes = Uint8Array.from(atob(message.qpos), (c) => c.charCodeAt(0));
  const data = new Float32Array(bytes.buffer);
  const [frames, robots, nq] = message.shape;
  if (base != null && base + 1 < nq) {
    // A clip can begin many metres into independently randomized training episodes.
    // Translate only this display copy. Keep height, orientation and joint poses intact.
    for (let robot = 0; robot < robots; robot++) {
      const start = robot * nq + base;
      const x = data[start], y = data[start + 1];
      for (let frame = 0; frame < frames; frame++) {
        const i = frame * robots * nq + start;
        data[i] -= x;
        data[i + 1] -= y;
      }
    }
  }
  const designs = (message.designs ?? []).map((vector) => Object.fromEntries(keys.map((k, i) => [k, vector[i]])));
  return { data, frames, robots, nq, dt: message.dt, designs };
}
