/** The blocks, the toolbox and the Python they write. No screen code, so it can be tested on its own. */
import * as Blockly from 'blockly/core'
import 'blockly/blocks'
import * as En from 'blockly/msg/en'
import { pythonGenerator as python, Order } from 'blockly/python'
import { humanize, type Rig } from './model'

Blockly.setLocale(En as unknown as Record<string, string>)
const color = {
  start: '#c81e1e',
  walk: '#c81e1e',
  arms: '#b4530a',
  flow: '#8a6a00',
  sense: '#3f7a35',
  say: '#7a5230',
  math: '#5f5f5f',
}
let joints: [string, string][] = [['Left elbow', 'elbow pitch left']]
export function setJoints(rig: Rig) {
  const powered = rig.joints.filter((j) => j.motor)
  const arm = (name: string) => /shoulder|elbow|wrist/.test(name)
  powered.sort((a, b) => Number(arm(b.name)) - Number(arm(a.name)))
  if (powered.length) joints = powered.map((j) => [humanize(j.name), j.name.replaceAll('_', ' ')])
}
const number = (name: string) => ({ type: 'input_value', name, check: 'Number' })
const line = { previousStatement: null, nextStatement: null, inputsInline: true }
Blockly.common.defineBlocksWithJsonArray([
  {
    type: 'robot_start',
    message0: 'when Run is pressed %1 %2',
    args0: [{ type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }],
    colour: color.start,
    tooltip: 'Your program starts here and runs from top to bottom.',
  },
  {
    type: 'robot_go',
    message0: 'walk forward %1 metres',
    args0: [number('M')],
    ...line,
    colour: color.walk,
    tooltip: 'Walks this far, then stops and stands.',
  },
  {
    type: 'robot_walk',
    message0: 'walk at %1 m/s for %2 seconds',
    args0: [number('SPEED'), number('S')],
    ...line,
    colour: color.walk,
    tooltip: 'Speed up to 0.3 metres per second.',
  },
  {
    type: 'robot_turn',
    message0: 'turn %1 %2 degrees',
    args0: [
      {
        type: 'field_dropdown',
        name: 'SIDE',
        options: [
          ['left', ''],
          ['right', '-'],
        ],
      },
      number('DEG'),
    ],
    ...line,
    colour: color.walk,
    tooltip: 'Turns on the spot with small steps.',
  },
  {
    type: 'robot_begin',
    message0: 'start walking at %1 m/s',
    args0: [number('SPEED')],
    ...line,
    colour: color.walk,
    tooltip: 'Keeps walking while the next blocks run. Use stop walking to end it.',
  },
  { type: 'robot_stop', message0: 'stop walking', ...line, colour: color.walk, tooltip: 'Stops and stands.' },
  {
    type: 'robot_arms',
    message0: 'arms %1 in %2 seconds',
    args0: [
      {
        type: 'field_dropdown',
        name: 'POSE',
        options: ['down', 'forward', 'out', 'up'].map((v) => [v, v]),
      },
      number('S'),
    ],
    ...line,
    colour: color.arms,
    tooltip: 'Moves both arms together.',
  },
  {
    type: 'robot_move',
    message0: 'move %1 to %2 ° in %3 seconds',
    args0: [{ type: 'field_dropdown', name: 'JOINT', options: () => joints }, number('DEG'), number('S')],
    ...line,
    colour: color.arms,
    tooltip: 'Turns one joint. Open the Inspector and drag a slider to find a good angle.',
  },
  {
    type: 'robot_wait',
    message0: 'wait %1 seconds',
    args0: [number('S')],
    ...line,
    colour: color.flow,
  },
  {
    type: 'robot_say',
    message0: 'say %1',
    args0: [{ type: 'input_value', name: 'TEXT' }],
    ...line,
    colour: color.say,
    tooltip: 'Writes a line in Output.',
  },
  {
    type: 'robot_sensor',
    message0: '%1',
    args0: [
      {
        type: 'field_dropdown',
        name: 'KIND',
        options: [
          ['distance walked (m)', 'distance'],
          ['degrees turned', 'heading'],
          ['body tilt (°)', 'tilt'],
          ['seconds since start', 'time'],
        ],
      },
    ],
    output: 'Number',
    colour: color.sense,
  },
  {
    type: 'robot_angle',
    message0: 'angle of %1',
    args0: [{ type: 'field_dropdown', name: 'JOINT', options: () => joints }],
    output: 'Number',
    colour: color.sense,
  },
])
const value = (b: Blockly.Block, name: string) => python.valueToCode(b, name, Order.NONE) || '0'
Object.assign(python.forBlock, {
  robot_start: (b: Blockly.Block) => python.statementToCode(b, 'DO'),
  robot_go: (b: Blockly.Block) => `robot.go(${value(b, 'M')})\n`,
  robot_walk: (b: Blockly.Block) => `robot.walk(${value(b, 'SPEED')}, seconds=${value(b, 'S')})\n`,
  robot_turn: (b: Blockly.Block) => {
    const sign = b.getFieldValue('SIDE')
    return `robot.turn(${sign}${python.valueToCode(b, 'DEG', sign ? Order.UNARY_SIGN : Order.NONE) || '0'})\n`
  },
  robot_begin: (b: Blockly.Block) => `robot.start(${value(b, 'SPEED')})\n`,
  robot_stop: () => 'robot.stop()\n',
  robot_arms: (b: Blockly.Block) => `robot.arms("${b.getFieldValue('POSE')}", seconds=${value(b, 'S')})\n`,
  robot_move: (b: Blockly.Block) =>
    `robot.move("${b.getFieldValue('JOINT')}", ${value(b, 'DEG')}, seconds=${value(b, 'S')})\n`,
  robot_wait: (b: Blockly.Block) => `robot.wait(${value(b, 'S')})\n`,
  robot_say: (b: Blockly.Block) => `robot.say(${value(b, 'TEXT')})\n`,
  robot_sensor: (b: Blockly.Block) => [`robot.${b.getFieldValue('KIND')}`, Order.MEMBER],
  robot_angle: (b: Blockly.Block) => [`robot.angle("${b.getFieldValue('JOINT')}")`, Order.FUNCTION_CALL],
})
// "Repeat until" checks a sensor again and again. It has to give the robot time to move in between.
const loop = python.forBlock['controls_whileUntil']
python.forBlock['controls_whileUntil'] = (b, g) => {
  const [head] = String(loop(b, g)).split('\n')
  return `${head}\n${g.statementToCode(b, 'DO')}${g.INDENT}robot.wait(0.05)\n`
}
python.INDENT = '    '
python.addReservedWords('robot,program')

/** Python for the workspace, and which block wrote which line. Loose blocks are left out, as they never run. */
export function toPython(ws: Blockly.Workspace) {
  python.STATEMENT_PREFIX = '#@%1\n'
  python.init(ws)
  const start = ws.getBlocksByType('robot_start')[0]
  const body = start ? String(python.blockToCode(start)) : ''
  const parts = { ...(python as unknown as { definitions_: Record<string, string> }).definitions_ }
  const names = (parts.variables ?? '').split('\n').filter(Boolean)
  delete parts.variables
  python.finish('')
  const imports = Object.values(parts).filter(Boolean)
  const raw = [
    '"""Made by your blocks."""',
    '',
    ...imports,
    '',
    'def program(robot):',
    ...names.map((n) => '    ' + n.replace('None', '0')),
    ...body.split('\n'),
  ]
  const lines: string[] = []
  const blocks: Record<number, string> = {}
  let id = ''
  for (const text of raw) {
    const mark = text.match(/^\s*#@'(.*)'\s*$/)
    if (mark) id = mark[1]
    else {
      lines.push(text.replace(/\s+$/, ''))
      if (id && text.trim()) blocks[lines.length] = id
      if (text.trim()) id = ''
    }
  }
  while (lines.at(-1) === '') lines.pop()
  if (lines.at(-1) === 'def program(robot):') lines.push('    pass')
  return { code: lines.join('\n').replace(/\n{3,}/g, '\n\n\n') + '\n', blocks }
}

const num = (n: number) => ({ shadow: { type: 'math_number', fields: { NUM: n } } })
const text = (s: string) => ({ shadow: { type: 'text', fields: { TEXT: s } } })
const block = (type: string, inputs?: object, fields?: object) => ({ kind: 'block', type, inputs, fields })
export function toolbox(walks: boolean) {
  const group = (name: string, colour: string, contents: object[], custom?: string) => ({
    kind: 'category',
    name,
    colour,
    contents,
    // Blockly looks for the key, not its value: an empty "custom" leaves the drawer without blocks.
    ...(custom ? { custom } : {}),
  })
  return {
    kind: 'categoryToolbox',
    contents: [
      ...(walks
        ? [
            group('Walk', color.walk, [
              block('robot_go', { M: num(1) }),
              block('robot_walk', { SPEED: num(0.2), S: num(4) }),
              block('robot_turn', { DEG: num(90) }),
              block('robot_begin', { SPEED: num(0.2) }),
              block('robot_stop'),
            ]),
          ]
        : []),
      group('Move', color.arms, [
        ...(walks ? [block('robot_arms', { S: num(1) }, { POSE: 'up' })] : []),
        block('robot_move', { DEG: num(45), S: num(1) }),
      ]),
      group('Flow', color.flow, [
        block('robot_wait', { S: num(1) }),
        block('controls_repeat_ext', { TIMES: num(3) }),
        block('controls_whileUntil', undefined, { MODE: 'UNTIL' }),
        block('controls_if'),
        block('controls_ifelse'),
      ]),
      group('Sense', color.sense, [
        block('robot_sensor'),
        block('robot_angle'),
        block('logic_compare', { B: num(1) }, { OP: 'GT' }),
        block('logic_operation'),
        block('logic_negate'),
      ]),
      group('Say', color.say, [block('robot_say', { TEXT: text('Hello') }), block('text_join')]),
      group('Numbers', color.math, [
        block('math_number'),
        block('math_arithmetic', { A: num(1), B: num(1) }),
        block('math_random_int', { FROM: num(1), TO: num(10) }),
        block('math_round', { NUM: num(3.1) }),
      ]),
      group('Variables', color.math, [], 'VARIABLE'),
    ],
  }
}
export const starter = JSON.stringify({
  blocks: {
    languageVersion: 0,
    blocks: [{ type: 'robot_start', id: 'start', x: 40, y: 32, deletable: false }],
  },
})
export { Blockly }
