import { useEffect, useState } from 'react'
import {
  Blocks,
  ChevronLeft,
  ChevronRight,
  CodeXml,
  Gamepad2,
  GraduationCap,
  Plus,
  Wifi,
  WifiOff,
} from 'lucide-react'
import { loadRig } from './api'
import { lessons } from './lessons'
import {
  attempt,
  goDevice,
  navigate,
  notify,
  openLesson,
  openProject,
  preferences,
  set,
  useData,
  useStudio,
  usesBlocks,
} from './store'
import type { Rig } from './model'
import { IconButton } from './ui'
import { Robot } from './scene/Robot'

/** A new project gets the first free name, so one click is enough to begin. */
export async function quickProject(template: 'blocks' | 'python', profile: string, taken: string[]) {
  const base = template === 'blocks' ? 'My blocks' : 'My program'
  let name = base
  for (let n = 2; taken.includes(name); n++) name = `${base} ${n}`
  await openProject('create', { name, profile, template })
}
export function Home() {
  const data = useData()
  const { profiles, settings, project, recent } = data
  const device = useStudio((s) => s.device)
  const connected = useStudio((s) => s.connected)
  const index = Math.max(
    0,
    profiles.findIndex((p) => p.id === settings.robot),
  )
  const robot = profiles[index]
  const [rig, setRig] = useState<{ id: string; rig: Rig } | null>(null)
  useEffect(() => {
    let open = true
    if (robot.id === project.profile) setRig({ id: robot.id, rig: data.rig })
    else
      void attempt(async () => {
        const next = await loadRig(robot.id)
        if (open) setRig({ id: robot.id, rig: next })
      })
    return () => {
      open = false
    }
  }, [robot.id, project.profile])
  const go = (step: number) =>
    void attempt(() =>
      preferences({ robot: profiles[(index + step + profiles.length) % profiles.length].id }),
    )
  const next = lessons.findIndex((l) => !settings.lessons.includes(l.id))
  const mine = device?.profile === robot.id
  const latest = (blocks: boolean) =>
    project.profile === robot.id && usesBlocks(data) === blocks && !project.name.startsWith('Lesson ')
  const begin = (template: 'blocks' | 'python') =>
    void attempt(async () => {
      if (latest(template === 'blocks')) {
        set({ section: 'Workspace', view: template === 'blocks' ? 'Blocks' : 'Split' })
      } else
        await quickProject(
          template,
          robot.id,
          recent.map((r) => r.project.name),
        )
    })
  return (
    <div className="home">
      <div className="home-stage">
        {rig?.id === robot.id && (
          <Robot
            key={robot.id}
            profile={robot.id}
            rig={rig.rig}
            still
            selected={null}
            select={() => notify('Open Blocks or Code, then the Inspector, to look at single joints.')}
          />
        )}
      </div>
      <header className="home-title">
        <small>{[robot.maker, robot.kind].filter(Boolean).join(' / ')}</small>
        <h1>{robot.name}</h1>
        <p>{robot.description}</p>
        <button className="plain status" onClick={() => goDevice('Live twin')}>
          {connected && mine ? <Wifi /> : <WifiOff />}
          {connected && mine ? 'Connected to ' + device!.name : 'No robot connected. Simulation is ready.'}
        </button>
      </header>
      <div className="home-picker row">
        {profiles.length > 1 && (
          <IconButton label="Previous robot" icon={ChevronLeft} className="framed" onClick={() => go(-1)} />
        )}
        <span>
          {index + 1} / {profiles.length}
        </span>
        {profiles.length > 1 && (
          <IconButton label="Next robot" icon={ChevronRight} className="framed" onClick={() => go(1)} />
        )}
        <button
          className="plain"
          onClick={() => set({ section: 'Settings', settingsPage: 'Robot profiles' })}
        >
          <Plus />
          Add a robot
        </button>
      </div>
      <nav className="home-actions" aria-label="Start">
        <button
          className="primary"
          onClick={() =>
            robot.id !== 'luma-1'
              ? notify('The lessons are made for Luma-1. Choose it to start learning.')
              : next < 0
                ? navigate('Learn')
                : void attempt(() => openLesson(next))
          }
        >
          <GraduationCap />
          <b>Learn</b>
          <small>{next < 0 ? 'All lessons done' : `Lesson ${next + 1}: ${lessons[next].title}`}</small>
        </button>
        <button onClick={() => begin('blocks')}>
          <Blocks />
          <b>Blocks</b>
          <small>{latest(true) ? 'Continue ' + project.name : 'Snap a program together'}</small>
        </button>
        <button onClick={() => begin('python')}>
          <CodeXml />
          <b>Code</b>
          <small>{latest(false) ? 'Continue ' + project.name : 'Write it in Python'}</small>
        </button>
        <button onClick={() => navigate('Drive')}>
          <Gamepad2 />
          <b>Drive</b>
          <small>Keys or a gamepad</small>
        </button>
      </nav>
    </div>
  )
}
