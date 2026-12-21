import assert from 'node:assert/strict';
import { test } from 'node:test';
import { examples, toSource, stepTargets, posePositions } from '../ui/src/lib/program.ts';
import { suggestions } from '../ui/src/lib/completions.ts';

const hinge = { unit: 'deg', home: 0, low: -90, high: 90 };
const wheel = { unit: 'rad/s', home: 0, low: -9, high: 9, wheel: true };
const arm = { fixed_base: true, feet: [], joints: { elbow: hinge, gripper: { unit: 'mm', home: 0, low: 0, high: 65 } } };
const rover = {
  fixed_base: false,
  feet: [],
  joints: { left_wheel: wheel, right_wheel: wheel },
  drive: { left: { joint: 'left_wheel' }, right: { joint: 'right_wheel' }, commands: { forward: [-0.5, 0.5], turning: 2, sideways: 0 } },
};
const dog = { fixed_base: false, feet: ['front_left', 'rear_right'], joints: { knee: hinge } };
function choose(w, before = '', after = '', skill) {
  const { snippets } = examples(w, !!skill, skill);
  return suggestions(w, snippets, before, after, true);
}
const labels = (result) => result.options.map((item) => item.label);
test('the Python menu adapts to the controller', () => {
  assert.ok(labels(choose(arm)).includes('move'));
  assert.ok(!labels(choose(arm)).includes('drive'));
  assert.ok(!labels(choose(rover)).includes('move'));
  assert.ok(!labels(choose(rover)).includes('home'));
  const drive = choose(rover).options.find((o) => o.label === 'drive');
  assert.match(drive.apply, /drive\(1, forward=0\.2/);
  assert.doesNotMatch(drive.apply, /left/);
  assert.ok(!labels(choose(dog, '', '', { commands: rover.drive.commands })).includes('move'));
  assert.ok(labels(choose(dog, '', '', { jump_seconds: 1.25 })).includes('jump'));
});
test('joint names carry ranges, sensor names respect available supports', () => {
  const match = choose(arm, '    move("gr', '")');
  assert.equal(match.options.find((o) => o.label === 'gripper').apply, 'gripper"');
  assert.match(match.options.find((o) => o.label === 'gripper').detail, /65 mm/);
  assert.equal(match.from, 10);
  assert.equal(match.to, 13);
  assert.deepEqual(labels(choose(dog, "if foot_load('")), dog.feet);
  assert.ok(!labels(choose(arm, 'log(')).includes('heading'));
  assert.ok(labels(choose(rover, 'log(')).includes('heading'));
  assert.deepEqual(labels(choose(rover, 'log(velocity(')), ['left_wheel', 'right_wheel']);
  assert.equal(choose(rover, 'move("'), null);
});
test('suggestions preserve indentation and existing argument lists', () => {
  const repeat = choose(arm, '    fo').options.find((o) => o.label === 'for');
  assert.match(repeat.apply, /range\(2\):\n        move/);
  assert.equal(choose(arm, 'mo', '("wrist", 10, 1)').options.find((o) => o.label === 'move').apply, 'move');
  assert.equal(choose(arm, '# move('), null);
  assert.equal(choose(arm, 'wait(0.4)'), null);
});

test('joint completions only replace the current argument, even with a missing quote', () => {
  const fill = (before, after) => {
    const match = choose(arm, before, after);
    const text = match.options.find((o) => o.label === 'elbow').apply;
    return before.slice(0, match.from) + text + (before + after).slice(match.to);
  };
  assert.equal(fill('pose({"el', ': 2, "gripper": 40}, 1)'), 'pose({"elbow": 2, "gripper": 40}, 1)');
  assert.equal(fill('pose({"el', 'bow": 2, "gripper": 40}, 1)'), 'pose({"elbow": 2, "gripper": 40}, 1)');
  assert.equal(fill("move('gr", "ipper', 2, 1)"), "move('elbow', 2, 1)");
  assert.equal(fill('move(gr', 'ipper, 2, 1)'), 'move("elbow", 2, 1)');
});

test('a pose keeps mixed units and earlier targets, and never moves the floating base', () => {
  const rows = [
    { action: 'move', joint: 'elbow', target: 45, seconds: 0.8 },
    { action: 'pose', targets: { gripper: 12.5, elbow: -30 }, seconds: 1 },
    { action: 'wait', seconds: 0.4 },
    { action: 'home', seconds: 1 },
  ];
  assert.equal(toSource([rows[1]]), 'pose({"gripper": 12.5, "elbow": -30}, 1)');
  const meta = {
    stand: [0.1, 0.2, 0.3, 1, 0, 0, 0, 0, 0],
    joints: [
      { name: 'elbow', type: 3, qpos: 7 },
      { name: 'gripper', type: 2, qpos: 8 },
      { name: 'root', type: 0, qpos: 0 },
    ],
  };
  const first = stepTargets(arm, rows, 0);
  assert.equal(first.get('elbow'), 45);
  const pose = stepTargets(arm, rows, 2);
  assert.equal(pose.get('elbow'), -30);
  assert.equal(pose.get('gripper'), 12.5);
  const q = posePositions(meta, pose);
  assert.equal(q[7], -Math.PI / 6);
  assert.equal(q[8], 0.0125);
  assert.deepEqual(q.slice(0, 7), meta.stand.slice(0, 7));
  assert.deepEqual(posePositions(meta, stepTargets(arm, rows, 3)), meta.stand);
  assert.equal(meta.stand[7], 0);
  assert.equal(stepTargets(arm, [{ ...rows[0], target: 150 }], 0), null);
  assert.equal(stepTargets(arm, [{ ...rows[0], target: '' }], 0), null);
  assert.equal(stepTargets(rover, [{ ...rows[0], joint: 'left_wheel' }], 0), null);
});
