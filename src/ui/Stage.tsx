// The right side: your board or robot, alive while the simulator runs.
import { IconPlus, IconVolume, IconVolumeOff } from '@tabler/icons-react'
import { lazy, Suspense, useEffect } from 'react'
import { identifier } from '../shared/generate.ts'
import BoardPicture from './Board.tsx'
import { Button, Empty, IconButton, Menu, type MenuItem, Select } from './kit.tsx'
import Part, { Glyph } from './Part.tsx'
import { reset, setSlow } from './sim.ts'
import { addPart, boardOf, editPart, editProject, note, set, usesOf, useStore } from './store.ts'

const RobotView = lazy(() => import('./RobotView.tsx'))
/** Tells the block editor that a part has another name in the program now. */
export const renamed: { hear: (from: string, to: string) => void } = { hear: () => {} }

export function AddPart() {
  const all = useStore((s) => s.all)
  const senses = new Set(['button', 'digital', 'analog', 'distance'])
  const items = (want: boolean): MenuItem[] =>
    Object.entries(all.parts)
      .filter(([, p]) => senses.has(p.kind) === want)
      .map(([ref, p]) => ({
        text: p.name,
        picture: <Glyph kind={p.kind} />,
        hint: ref.startsWith('parts/') ? undefined : all.packs[ref.split('/')[0]]?.name,
        run: () => addPart(ref),
      }))
  return (
    <Menu
      label="Add a part"
      className="framed"
      align="right"
      button={
        <>
          <IconPlus size={16} stroke={1.8} aria-hidden /> Add part
        </>
      }
      items={[
        'Does something',
        ...items(false),
        'Senses something',
        ...items(true),
        'Not in the list?',
        { text: 'Make your own part', run: () => set({ screen: 'addons' }) },
      ]}
    />
  )
}

export default function Stage() {
  const s = useStore()
  const board = boardOf(s)
  const project = s.open!.project
  const real = s.target !== 'sim'
  const world = project.world ?? 'rover/open-floor'
  useEffect(reset, [s.open!.path, project.board, project.world, s.all])

  if (!board)
    return (
      <aside className="stage">
        <Empty
          title="This board is missing"
          action={<Button onClick={() => set({ screen: 'addons' })}>Open Add-ons</Button>}
        >
          The project needs the add-on “{project.board.split('/')[0]}”. Import it, and everything is back in
          its place.
        </Empty>
      </aside>
    )
  const uses = usesOf(s)
  const rename = (id: string, name: string) => {
    // In a program made of blocks the name in the code follows. Lessons look for the first name, so there it stays.
    const next =
      project.mode === 'code' || project.lesson
        ? id
        : identifier(
            name.toLowerCase(),
            uses.filter((u) => u.id !== id).map((u) => u.id),
          )
    editPart(id, { name, id: next })
    if (next !== id) renamed.hear(id, next)
  }
  const pins = Object.values(uses.find((u) => u.id === s.part)?.pins ?? {})
  const sound = uses.some((u) => s.all.parts[u.part]?.kind === 'sound')
  return (
    <aside className="stage" aria-label="Your board">
      <header>
        <h2 title={board.about}>{board.name}</h2>
        {board.robot && !real && (
          <Select
            aria-label="World"
            value={world}
            options={Object.entries(s.all.worlds).map(([value, w]) => ({ value, text: w.name }))}
            onChange={(w) =>
              ['idle', 'over'].includes(s.phase)
                ? (set({ phase: 'idle' }), editProject({ world: w }))
                : note('Press Stop first, then change the world.')
            }
          />
        )}
        {!real && sound && (
          <IconButton
            icon={s.sound ? IconVolume : IconVolumeOff}
            label={s.sound ? 'Sound is on' : 'Sound is off'}
            onClick={() => set({ sound: !s.sound })}
          />
        )}
        {!real && (project.mode === 'blocks' || board.language === 'python') && (
          <Button
            className="toggle"
            tone="quiet"
            aria-pressed={s.slow}
            title="Slow motion: see every step of your program"
            onClick={() => setSlow(!s.slow)}
          >
            Slow
          </Button>
        )}
      </header>
      {s.broken ? (
        <Empty title="The robot cannot be shown">{s.broken}</Empty>
      ) : board.robot && !real ? (
        <Suspense fallback={<div className="robot" />}>
          <RobotView
            key={project.board}
            base={`/packs/${project.board.split('/')[0]}/`}
            visual={board.robot.visual}
            world={s.all.worlds[world]}
          />
        </Suspense>
      ) : (
        <BoardPicture board={board} uses={uses} levels={real ? {} : s.frame?.pins} marked={pins} />
      )}
      {real && (
        <p className="stage-hint">Your program runs on the real board. Connect the parts to these pins.</p>
      )}
      <div className="parts-head">
        <h3>Parts</h3>
        <AddPart />
      </div>
      {uses.length ? (
        <ul className="parts">
          {uses.map((u) => {
            const def = s.all.parts[u.part]
            const fixed = board.parts.includes(u)
            if (!def)
              return (
                <li key={u.id} className="part">
                  <p>
                    {u.name} comes from the add-on “{u.part.split('/')[0]}”, which is not installed.
                  </p>
                </li>
              )
            return (
              <Part
                key={u.id}
                use={u}
                def={def}
                reading={s.frame?.parts[u.id]}
                real={real}
                fixed={fixed}
                onRename={(n) => rename(u.id, n)}
              />
            )
          })}
        </ul>
      ) : (
        <Empty title="Nothing is connected yet">
          Add a light, a motor or a sensor. Dragging one of their blocks into your program adds it too.
        </Empty>
      )}
    </aside>
  )
}
