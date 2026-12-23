import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUp, Gamepad2, OctagonX, Play, RotateCcw, Square } from 'lucide-react'
import { loadRig } from './api'
import {
  ask,
  attempt,
  deviceCall,
  fail,
  get,
  goDevice,
  notify,
  resetSim,
  simControl,
  startDriving,
  useData,
  useStream,
  useStudio,
} from './store'
import { fmt, programStatus, type Rig } from './model'
import { useStatus } from './feedback'
import { Field, Head, InfoRows, LinkButton, Tabs } from './ui'
import { Robot } from './scene/Robot'

const targets = ['Simulation', 'Robot'] as const
type Target = (typeof targets)[number]
type Way = 'forward' | 'left' | 'right'
const keys: Record<string, Way> = {
  w: 'forward',
  arrowup: 'forward',
  a: 'left',
  arrowleft: 'left',
  d: 'right',
  arrowright: 'right',
}
export function Drive() {
  const { profiles, settings, project, rig: own } = useData()
  const robot = profiles.find((p) => p.id === settings.robot) ?? profiles[0]
  const [target, setTarget] = useState<Target>('Simulation')
  const [rig, setRig] = useState<Rig | null>(robot.id === project.profile ? own : null)
  useEffect(() => {
    if (robot.id !== project.profile) void attempt(async () => setRig(await loadRig(robot.id)))
  }, [robot.id])
  return (
    <>
      <Head title="Drive" subtitle={robot.name}>
        <Tabs
          label="What to drive"
          items={targets}
          active={target}
          onChange={setTarget}
          className="segments"
        />
      </Head>
      {!rig ? null : target === 'Simulation' ? (
        <Simulated rig={rig} profile={robot.id} limits={robot.limits} />
      ) : (
        <Real rig={rig} profile={robot.id} />
      )}
    </>
  )
}
function Simulated({
  rig,
  profile,
  limits,
}: {
  rig: Rig
  profile: string
  limits: { speed?: number; turn?: number }
}) {
  const top = limits.speed ?? 0
  const sim = useStudio((s) => s.sim)
  const driving = useStudio((s) => s.driving)
  const launching = useStudio((s) => s.launching)
  const state = useStream((s) => s.frame?.robot)
  const [speed, setSpeed] = useState(Math.round(top * 70) / 100)
  const [held, setHeld] = useState<ReadonlySet<Way>>(new Set())
  const [pad, setPad] = useState(false)
  const sent = useRef('0,0')
  const active = Boolean(sim && driving)
  const live = useRef({ active, speed, top, turn: limits.turn ?? 0 })
  live.current = { active, speed, top, turn: limits.turn ?? 0 }
  const pressed = useRef<ReadonlySet<Way>>(held)
  function steer(forward: number, turn: number) {
    const order = [Math.max(0, forward) * live.current.speed, turn * live.current.turn]
    const key = order.map((v) => v.toFixed(2)).join()
    if (key === sent.current || !live.current.active) return
    sent.current = key
    void simControl('drive', { speed: order[0], turn: order[1] }).catch(fail)
  }
  function press(way: Way, down: boolean) {
    const next = new Set(pressed.current)
    if (down) next.add(way)
    else next.delete(way)
    pressed.current = next
    setHeld(next)
    if (down && !live.current.active) notify('Press Start first.')
    steer(Number(next.has('forward')), Number(next.has('left')) - Number(next.has('right')))
  }
  function stop() {
    pressed.current = new Set()
    setHeld(pressed.current)
    sent.current = ''
    steer(0, 0)
  }
  useEffect(() => {
    if (active) steer(Number(pressed.current.has('forward')), 0)
  }, [speed])
  useEffect(() => {
    sent.current = '0,0'
  }, [sim?.id])
  useEffect(() => {
    const typing = (e: KeyboardEvent) =>
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      Boolean(document.querySelector('dialog[open]')) ||
      /^(SELECT|TEXTAREA)$/.test((e.target as HTMLElement).tagName)
    const down = (e: KeyboardEvent) => {
      if (typing(e)) return
      const way = keys[e.key.toLowerCase()]
      if (!way && e.key !== ' ') return
      e.preventDefault()
      if (e.repeat) return
      if (way) press(way, true)
      else stop()
    }
    const up = (e: KeyboardEvent) => {
      const way = keys[e.key.toLowerCase()]
      if (way && pressed.current.has(way)) press(way, false)
    }
    // A key that is still held when the window loses focus would never be released.
    const poll = window.setInterval(() => {
      const stick = navigator.getGamepads?.().find((g) => g?.connected)
      setPad(Boolean(stick))
      if (!stick) return
      if (stick.buttons[1]?.pressed) return stop()
      const dead = (v: number) => (Math.abs(v) < 0.15 ? 0 : v)
      const [x, y] = [dead(stick.axes[0] ?? 0), dead(stick.axes[1] ?? 0)]
      if (x || y || !pressed.current.size) steer(-y, -x)
    }, 60)
    addEventListener('keydown', down)
    addEventListener('keyup', up)
    addEventListener('blur', stop)
    return () => {
      clearInterval(poll)
      removeEventListener('keydown', down)
      removeEventListener('keyup', up)
      removeEventListener('blur', stop)
      if (get().driving) void attempt(resetSim)
    }
  }, [])
  const button = (way: Way, label: string, Icon: typeof ArrowUp) => (
    <button
      className={'pad-' + way + (held.has(way) ? ' held' : '')}
      aria-label={label}
      aria-pressed={held.has(way)}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        press(way, true)
      }}
      onPointerUp={() => press(way, false)}
      onPointerCancel={() => press(way, false)}
    >
      <Icon />
    </button>
  )
  return (
    <div className="drive">
      <div className="scene">
        <Robot profile={profile} rig={rig} selected={null} select={() => {}} />
        {state?.fallen && (
          <div className="drive-note" role="alert">
            <b>The robot fell: {state.fallen}.</b> Press Start again to put it back on its feet.
          </div>
        )}
      </div>
      <div className="drive-panel">
        <div className="pad" role="group" aria-label="Steering">
          {button('forward', 'Forward', ArrowUp)}
          {button('left', 'Turn left', ArrowLeft)}
          <button className="pad-stop" aria-label="Stand still" onClick={stop}>
            <Square />
          </button>
          {button('right', 'Turn right', ArrowRight)}
        </div>
        <div className="stack drive-middle">
          <Field label={'Speed · ' + fmt(speed, 2) + ' m/s'}>
            <input
              type="range"
              min={0.05}
              max={top}
              step={0.01}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
            />
          </Field>
          <small>
            Hold W, A, D or the arrow keys. Space stops.
            <br />
            <Gamepad2 size={15} />{' '}
            {pad ? 'Gamepad connected: left stick steers, B stops.' : 'Plug in a gamepad to use its stick.'}
          </small>
        </div>
        <InfoRows
          items={[
            ['State', !active ? 'Off' : state?.fallen ? 'Fallen' : state?.moving ? 'Walking' : 'Standing'],
            ['Distance', fmt(Math.max(0, state?.distance ?? 0), 2) + ' m'],
            ['Turned', fmt(state?.heading ?? 0, 0) + '°'],
          ]}
        />
        <div className="stack drive-go">
          <button
            onClick={() =>
              void attempt(async () => {
                if (launching) return notify('Starting…')
                if (sim) {
                  if (
                    !driving &&
                    !state?.done &&
                    !(await ask('Start driving?', 'Your running program will stop.', 'Stop it and drive'))
                  )
                    return
                  await resetSim()
                  for (let i = 0; get().sim && i < 60; i++) await new Promise((r) => setTimeout(r, 50))
                }
                await startDriving()
              })
            }
          >
            {active ? <RotateCcw /> : <Play fill="currentColor" />}
            {active ? 'Start again' : 'Start'}
          </button>
          <button className="stop" onClick={stop}>
            <OctagonX />
            Stop
          </button>
        </div>
      </div>
    </div>
  )
}
/** One button is one named movement of the robot's own `movement` package. The robot checks every limit again. */
function Real({ rig, profile }: { rig: Rig; profile: string }) {
  const device = useStudio((s) => s.device)
  const connected = useStudio((s) => s.connected)
  const { current, status } = useStatus()
  const [armed, arm] = useState(false)
  const [speed, setSpeed] = useState(0.2)
  const [seconds, setSeconds] = useState(5)
  const [answer, setAnswer] = useState('')
  const problem =
    !device || !connected
      ? 'Connect your robot first.'
      : device.profile !== profile
        ? 'The connected robot is a different model.'
        : !device.motion
          ? 'Motion is switched off on this robot. Its owner can switch it on: see docs/jetson.md.'
          : ''
  async function send(name: string, numbers: number[] = [], safe = false) {
    if (problem) return notify(problem, true)
    if (!armed && !safe) {
      if (
        !(await ask(
          'Is the robot safe to move?',
          'The chains carry it, nobody is near the legs, and someone can reach the power switch.',
          'Yes, unlock the controls',
        ))
      )
        return
      arm(true)
      return notify('Controls unlocked. Press the movement again.')
    }
    const r = await deviceCall<{ message: string }>('move', { name, numbers })
    setAnswer(name + ': ' + (r.message || 'sent'))
  }
  const act = (name: string, numbers?: number[], safe?: boolean) => () =>
    void attempt(() => send(name, numbers, safe))
  return (
    <div className="drive">
      <div className="scene">
        <Robot profile={profile} rig={rig} live selected={null} select={() => {}} />
        {problem && (
          <div className="drive-note">
            <b>{problem}</b>
            {!connected && <LinkButton onClick={() => goDevice('Live twin')}>Connect a robot</LinkButton>}
          </div>
        )}
      </div>
      <div className="drive-panel real">
        <div className="movements" role="group" aria-label="Movements">
          <button onClick={act('stand')}>Stand up</button>
          <button onClick={act('walk', [speed, seconds, 0])}>
            <ArrowUp />
            Walk
          </button>
          <button onClick={act('halt', [], true)}>Stand still</button>
          <button onClick={act('left')}>
            <ArrowLeft />
            Curve left
          </button>
          <button onClick={act('right')}>
            <ArrowRight />
            Curve right
          </button>
          <button onClick={act('sit', [], true)}>Sit down</button>
        </div>
        <div className="stack drive-middle">
          <Field label={'Speed · ' + fmt(speed, 2) + ' m/s'}>
            <input
              type="range"
              min={0.1}
              max={0.3}
              step={0.01}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
            />
          </Field>
          <Field label={'Time · ' + seconds + ' s'}>
            <input
              type="range"
              min={1}
              max={15}
              step={1}
              value={seconds}
              onChange={(e) => setSeconds(Number(e.target.value))}
            />
          </Field>
        </div>
        <InfoRows
          items={[
            ['Readings', status],
            ['Doing', programStatus(current, connected)],
            ['Answer', answer || '—'],
          ]}
        />
        <button className="stop big" onClick={act('stop', [], true)}>
          <OctagonX />
          Stop
        </button>
      </div>
    </div>
  )
}
