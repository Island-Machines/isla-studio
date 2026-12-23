import { expect, it } from 'vitest'
import { execFile } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { lessons, type Progress } from '../src/lessons'

/** What a student who follows the steps ends up with. Every lesson must be possible in the real simulator. */
const answers: Record<string, string> = {
  move: 'robot.arms("up")',
  wave: 'robot.move("shoulder_roll_right", 100)\nfor _ in range(3):\n    robot.move("elbow_pitch_right", 40)\n    robot.move("elbow_pitch_right", -40)',
  say: 'robot.say("One")\nrobot.wait(1)\nrobot.say("Two")',
  walk: 'robot.go(1)',
  turn: 'robot.go(0.5)\nrobot.turn(90)',
  repeat: 'for _ in range(2):\n    robot.go(0.4)\n    robot.turn(45)\n    robot.go(0.4)\n    robot.turn(-45)',
  sense: 'robot.start(0.2)\nwhile not robot.distance > 0.7:\n    robot.wait(0.02)\nrobot.stop()',
  python: 'robot.arms("out")\nrobot.go(1)\nrobot.arms("down")',
}
const python = [process.env.STUDIO_PYTHON, '.venv/bin/python', '.venv/Scripts/python.exe'].find(
  (p) => p && existsSync(p),
)
const rig = JSON.parse(readFileSync('profiles/luma-1/rig.json', 'utf8'))

it.skipIf(!python).concurrent.each(lessons)(
  'lesson "$title" can be completed',
  async (lesson) => {
    const folder = mkdtempSync(join(tmpdir(), 'island-lesson-'))
    const body = answers[lesson.id].replace(/^/gm, '    ')
    writeFileSync(join(folder, 'main.py'), `def program(robot):\n${body}\n`)
    const task = { profile: resolve('profiles/luma-1'), scene: 'free', control_steps: 4000, sample_every: 20 }
    const output = await new Promise<string>((done, fail) =>
      execFile(
        resolve(python!),
        ['-IBu', resolve('python/worker.py'), 'sim', 'main.py'],
        {
          cwd: folder,
          env: { ...process.env, ISLAND_TASK: JSON.stringify(task), OMP_NUM_THREADS: '1' },
          maxBuffer: 1 << 26,
        },
        (error, stdout, stderr) => (error ? fail(new Error(stderr)) : done(stdout)),
      ),
    )
    const lines = output.trim().split('\n')
    const frames = lines.filter((l) => l.startsWith('@island:')).map((l) => JSON.parse(l.slice(8)))
    const end = frames.find((f) => f.robot.done)
    expect(end?.robot.fallen).toBe('')
    const progress: Progress = {
      distance: end.robot.distance,
      heading: end.robot.heading,
      moved: {},
      said: lines.filter((l) => !l.startsWith('@island:')).length,
    }
    rig.joints.forEach((j: { name: string }, i: number) => {
      const swing = frames.map((f) => Math.abs(f.angles[i] - frames[0].angles[i]) * (180 / Math.PI))
      progress.moved[j.name] = Math.max(...swing)
    })
    expect(lesson.reached(progress), JSON.stringify(progress)).toBe(true)
  },
  60000,
)
