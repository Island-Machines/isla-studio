/** Data from the model compiler. The compiler remains authoritative for every action. */
export interface Joint {
  low: number;
  high: number;
  home: number;
  unit: 'deg' | 'mm' | 'rad/s';
  wheel?: boolean;
}
export interface Skill {
  commands: { forward: [number, number]; sideways: number; turning: number } | null;
  jump_seconds: number | null;
  skill: string;
}
export interface Drive {
  left: { joint: string };
  right: { joint: string };
  track_m: number;
  radius_m: number;
  commands: NonNullable<Skill['commands']>;
}
export const isWheel = (drive: Drive | undefined, joint: string) => drive && [drive.left.joint, drive.right.joint].includes(joint);
export interface Workspace {
  versions: Record<string, string[]>;
  drive?: Drive;
  robot: string;
  name: string;
  model_sha256: string;
  fixed_base: boolean;
  joints: Record<string, Joint>;
  snapshot?: Skill;
  feet: string[];
  runs: Record<string, Skill>;
}
type FieldValue = number | '';
export type Step = {
  action: 'move' | 'pose' | 'drive' | 'wait' | 'jump' | 'home';
  joint?: string;
  target?: FieldValue;
  targets?: Record<string, FieldValue>;
  seconds: FieldValue;
  forward?: FieldValue;
  left?: FieldValue;
  turn?: FieldValue;
};
export const actionTitle = { move: 'Move', pose: 'Move together', drive: 'Drive', wait: 'Wait', home: 'Return home', jump: 'Jump' };
export const unitLabel = (j: Joint) => (j.unit === 'deg' ? '°' : ' ' + j.unit);
const value = (n?: FieldValue) => (n === '' ? '?' : (n ?? 0));
export function toSource(steps: Step[]) {
  return steps
    .map((s) => {
      if (s.action === 'pose') {
        const pairs = Object.entries(s.targets ?? {}).map(([name, target]) => JSON.stringify(name) + ': ' + value(target));
        return 'pose({' + pairs.join(', ') + '}, ' + value(s.seconds) + ')';
      }
      const args =
        s.action === 'move'
          ? [JSON.stringify(s.joint), value(s.target), value(s.seconds)]
          : s.action === 'drive'
            ? [
                value(s.seconds),
                ...(['forward', 'left', 'turn'] as const).filter((k) => s[k] !== undefined).map((k) => k + '=' + value(s[k])),
              ]
            : [value(s.seconds)];
      return s.action + '(' + args.join(', ') + ')';
    })
    .join('\n');
}

export function positions(step: Step): [string, FieldValue][] {
  if (step.action === 'pose') return Object.entries(step.targets ?? {});
  return step.action === 'move' && step.joint ? [[step.joint, step.target ?? '']] : [];
}

/** Build the requested pose locally. A wait keeps the last targets. This makes
 * no prediction of contacts, actuator response, wheel travel or balance. */
export function stepTargets(w: Workspace, rows: Step[], selected: number): Map<string, number> | null {
  const targets = new Map<string, number>();
  for (const row of rows.slice(0, selected + 1)) {
    if (row.action === 'home') targets.clear();
    for (const [key, target] of positions(row)) {
      const joint = w.joints[key];
      if (!joint || joint.wheel || target === '' || !Number.isFinite(target) || target < joint.low || target > joint.high) return null;
      targets.set(key, target);
    }
  }
  return targets;
}

export function posePositions(
  meta: { stand: number[]; joints: { name: string; type: number; qpos: number }[] },
  targets: ReadonlyMap<string, number>,
) {
  const positions = meta.stand.slice();
  for (const j of meta.joints) {
    const value = targets.get(j.name);
    if (value === undefined) continue;
    if (j.type === 2) positions[j.qpos] = value / 1000;
    if (j.type === 3) positions[j.qpos] = (value * Math.PI) / 180;
  }
  return positions;
}

export function initialMove(w: Workspace, joint?: string): Step {
  const names = Object.keys(w.joints).filter((k) => !w.joints[k].wheel);
  const key = joint ?? names.find((k) => /elbow/i.test(k)) ?? names.find((k) => /knee/i.test(k)) ?? names[0];
  const j = w.joints[key];
  const delta = j.unit === 'mm' ? 15 : w.fixed_base ? 30 : 10;
  const target = j.home + (j.high - j.home >= j.home - j.low ? delta : -delta);
  return { action: 'move', joint: key, target: Math.max(j.low, Math.min(j.high, +target.toFixed(4))), seconds: 0.8 };
}

export function examples(w: Workspace, isPolicy: boolean, skill?: Skill) {
  const hold: Step = { action: 'wait', seconds: 0.4 };
  const home: Step = { action: 'home', seconds: 0.8 };
  const moveable = Object.keys(w.joints).filter((k) => !w.joints[k].wheel);
  const first = moveable.length ? initialMove(w) : undefined;
  const read = first?.joint ?? w.drive!.left.joint;
  const steps: Step[] = [];
  const { commands: c, jump_seconds: duration } = skill ?? {};
  if (w.drive) {
    steps.push({ action: 'drive', seconds: 1, forward: 0.2, turn: 0 }, hold, { action: 'drive', seconds: 1, forward: 0, turn: 1 }, hold);
  } else if (isPolicy) {
    if (c) steps.push({ action: 'drive', seconds: 1.6, forward: Math.max(c.forward[0], Math.min(0.2, c.forward[1])), left: 0, turn: 0 });
    else if (duration) steps.push({ action: 'jump', seconds: Math.ceil(duration * 50) / 50 });
    steps.push({ ...hold, seconds: 1 });
  } else {
    steps.push(first!, hold, home);
    if (w.robot === 'studio_quadruped' && w.joints.front_right_knee) steps.push(initialMove(w, 'front_right_knee'), home);
  }
  const snippets = new Map<string, string>();
  const log = (k: string) => 'log(position(' + JSON.stringify(k) + '))';
  if (!isPolicy && first) {
    snippets.set('Move a joint', toSource([first]));
    const other = moveable.filter((k) => k !== first.joint);
    if (other.length) {
      const second = initialMove(w, other.includes('gripper') ? 'gripper' : other[0]);
      snippets.set(
        'Move together',
        `pose({${JSON.stringify(first.joint)}: ${first.target}, ${JSON.stringify(second.joint)}: ${second.target}}, 0.8)`,
      );
    }
    snippets.set('Return home', toSource([home]));
  }
  if (w.drive) snippets.set('Drive', toSource([steps[0]]));
  else if (c || duration) snippets.set(c ? 'Drive' : 'Jump', toSource([steps[0]]));
  snippets.set('Wait', toSource([hold]));
  snippets.set('Repeat', 'for i in range(2):\n    ' + toSource(steps).replaceAll('\n', '\n    '));
  snippets.set('If a joint moves', `if position(${JSON.stringify(read)}) > ${w.joints[read].home}:\n    wait(0.2)\nelse:\n    wait(0.4)`);
  snippets.set('Read joint', log(read));
  snippets.set('Read speed', `log(velocity(${JSON.stringify(read)}))`);
  snippets.set('Time', 'log(elapsed())');
  if (!w.fixed_base) {
    snippets.set('Heading', 'log(heading())');
    snippets.set('Tilt', 'log(tilt())');
    snippets.set('Distance', 'log(distance())');
  }
  for (const foot of w.feet) snippets.set('Load · ' + foot, `log(foot_load(${JSON.stringify(foot)}))`);
  return { steps, snippets };
}

export function nextVersion(version = '1.0.0') {
  const v = version.split('.').map(Number);
  for (let i = 2; i >= 0; i--) {
    if (v[i] < 99999) {
      v[i]++;
      return v.join('.');
    }
    v[i] = 0;
  }
  return '';
}

/** Include archived versions. Their names are still reserved in the library. */
export function availableVersion(existing: string[] = [], base?: string) {
  const names = base ? [...existing, base] : existing;
  if (!names.length) return '1.0.0';
  const latest = names.reduce((max, v) => {
    const a = max.split('.').map(Number),
      b = v.split('.').map(Number);
    for (let i = 0; i < 3; i++) {
      if (a[i] !== b[i]) return a[i] > b[i] ? max : v;
    }
    return max;
  });
  return nextVersion(latest);
}
