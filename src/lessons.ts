export interface Progress {
  distance: number
  heading: number
  /** Widest swing of each joint since the start, in degrees. */
  moved: Record<string, number>
  said: number
}
export interface Lesson {
  id: string
  title: string
  goal: string
  steps: string[]
  hint: string
  python?: string
  reached: (p: Progress) => boolean
}
const swing = (p: Progress, name: RegExp) =>
  Math.max(0, ...Object.entries(p.moved).map(([k, v]) => (name.test(k) ? v : 0)))
/** Checked when the program has finished and the robot is still standing. */
export const lessons: Lesson[] = [
  {
    id: 'move',
    title: 'First move',
    goal: 'Raise both arms.',
    steps: [
      'Open Move on the left.',
      'Drag “arms up” under “when Run is pressed”.',
      'Press Run and watch the robot.',
    ],
    hint: 'The blocks click together. A block that touches nothing does not run.',
    reached: (p) => swing(p, /shoulder/) > 80,
  },
  {
    id: 'wave',
    title: 'Wave',
    goal: 'Lift the right arm to the side and bend the elbow three times.',
    steps: [
      'Use “move Right shoulder roll to 100”.',
      'Add “repeat 3 times” from Flow.',
      'Inside it, move the right elbow to 40, then to −40.',
    ],
    hint: 'Click the dropdown in the move block to choose another joint.',
    reached: (p) => swing(p, /shoulder_roll_right/) > 60 && swing(p, /elbow_pitch_right/) > 30,
  },
  {
    id: 'say',
    title: 'Tell me more',
    goal: 'Write two lines in Output, one second apart.',
    steps: ['Drag two “say” blocks from Say.', 'Put “wait 1 seconds” between them.', 'Press Run.'],
    hint: 'Output opens under the blocks when the robot says something.',
    reached: (p) => p.said >= 2,
  },
  {
    id: 'walk',
    title: 'First steps',
    goal: 'Walk one metre and stop.',
    steps: ['Use “walk forward 1 metres”.', 'Press Run.', 'Read the distance at the top of the scene.'],
    hint: 'The same balance program walks the real robot, so it also sways a little here.',
    reached: (p) => p.distance > 0.85 && p.distance < 1.4,
  },
  {
    id: 'turn',
    title: 'Turn around',
    goal: 'Walk half a metre, then turn left by 90 degrees.',
    steps: ['Walk 0.5 metres.', 'Add “turn left 90 degrees”.', 'Press Run.'],
    hint: 'Left counts up, right counts down.',
    reached: (p) => p.distance > 0.35 && p.heading > 70 && p.heading < 110,
  },
  {
    id: 'repeat',
    title: 'Walk a zigzag',
    goal: 'Repeat: walk, turn left 45, walk, turn right 45. Get at least 1.5 metres far.',
    steps: [
      'Put four walking blocks inside “repeat 2 times”.',
      'Use short walks of 0.4 metres.',
      'Press Run. Choose 2× or 4× speed if you are in a hurry.',
    ],
    hint: 'One loop is easier to change than eight blocks in a row.',
    reached: (p) => p.distance > 1.5,
  },
  {
    id: 'sense',
    title: 'Stop by sensor',
    goal: 'Start walking, wait until the robot has walked 0.8 metres, then stop.',
    steps: [
      'Use “start walking at 0.2 m/s”.',
      'Add “repeat until” and put “distance walked > 0.7” in it.',
      'Add “stop walking” after the loop.',
    ],
    hint: 'The robot needs a moment to stop, so end the loop a little early.',
    reached: (p) => p.distance > 0.7 && p.distance < 1.3,
  },
  {
    id: 'python',
    title: 'Write it yourself',
    goal: 'In Python: walk one metre with both arms out, then lower them.',
    steps: [
      'Write robot.arms("out") below the first line.',
      'Then robot.go(1) and robot.arms("down").',
      'Press Run. If something is wrong, Output names the line.',
    ],
    hint: 'Keep four spaces in front of each line of the program.',
    python: 'def program(robot):\n    robot.say("Ready")\n',
    reached: (p) => p.distance > 0.8 && swing(p, /shoulder/) > 60,
  },
]
export const lessonOf = (project: string) => lessons.find((_, i) => project === projectName(i))
export const projectName = (i: number) => `Lesson ${i + 1} ${lessons[i].title}`
