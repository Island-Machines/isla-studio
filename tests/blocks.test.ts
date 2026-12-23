import { expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { Blockly, starter, toPython, toolbox, setJoints } from '../src/blocks'
import { lessons } from '../src/lessons'

const load = (json: string) => {
  const ws = new Blockly.Workspace()
  Blockly.serialization.workspaces.load(JSON.parse(json), ws)
  return ws
}
const num = (n: number) => ({ shadow: { type: 'math_number', fields: { NUM: n } } })
it('the first project shows exactly the Python its blocks write', () => {
  const { code, blocks } = toPython(load(readFileSync('templates/blocks/blocks.json', 'utf8')))
  expect(code).toBe(readFileSync('templates/blocks/main.py', 'utf8'))
  const line = code.split('\n').indexOf('    robot.arms("up", seconds=1)') + 1
  expect(blocks[line]).toBe('up')
  expect(toPython(load(starter)).code).toContain('def program(robot):\n    pass\n')
})
it('sensor loops give the robot time, and variables stay inside the program', () => {
  const ws = load(starter)
  const v = ws.getVariableMap().createVariable('steps')
  const set = Blockly.serialization.blocks.append(
    {
      type: 'variables_set',
      fields: { VAR: { id: v.getId() } },
      inputs: { VALUE: num(2) },
      next: {
        block: {
          type: 'controls_whileUntil',
          fields: { MODE: 'UNTIL' },
          inputs: {
            BOOL: {
              block: {
                type: 'logic_compare',
                fields: { OP: 'GT' },
                inputs: { A: { block: { type: 'robot_sensor' } }, B: num(1) },
              },
            },
          },
          next: { block: { type: 'robot_turn', fields: { SIDE: '-' }, inputs: { DEG: num(90) } } },
        },
      },
    },
    ws,
  )
  ws.getBlocksByType('robot_start')[0].getInput('DO')!.connection!.connect(set.previousConnection!)
  expect(toPython(ws).code).toBe(
    '"""Made by your blocks."""\n\n\ndef program(robot):\n    steps = 0\n    steps = 2\n' +
      '    while not robot.distance > 1:\n        robot.wait(0.05)\n    robot.turn(-90)\n',
  )
})
it('every toolbox block exists, and every lesson has a goal that is not met at once', () => {
  setJoints(JSON.parse(readFileSync('profiles/luma-1/rig.json', 'utf8')))
  for (const group of toolbox(true).contents)
    for (const b of group.contents as { type: string }[]) expect(Blockly.Blocks[b.type], b.type).toBeTruthy()
  expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length)
  for (const l of lessons)
    expect(l.reached({ distance: 0, heading: 0, moved: {}, said: 0 }), l.id).toBe(false)
})

it('every drawer has blocks', () => {
  for (const group of toolbox(true).contents)
    expect('custom' in group ? group.custom : group.contents.length, group.name).toBeTruthy()
  expect(toolbox(true).contents.filter((g) => 'custom' in g)).toHaveLength(1)
})
