import {
  IconBlocks,
  IconCode,
  IconCopy,
  IconDots,
  IconFileExport,
  IconFolderOpen,
  IconPlus,
  IconTrash,
} from '@tabler/icons-react'
import { useEffect, useState } from 'react'
import type { Card } from '../../shared/api.ts'
import BoardPicture from '../Board.tsx'
import { Button, Dialog, Empty, Field, Menu, Segments, Text } from '../kit.tsx'
import { startLesson } from '../lessons.ts'
import { BoardMaker } from '../Makers.tsx'
import { enter, start } from '../projects.ts'
import { attempt, call, get, note, set, useStore } from '../store.ts'

/** The picture of a board: its own, or a drawing of its pins */
export function Picture({ board, fill }: { board: string; fill?: boolean }) {
  const b = useStore((s) => s.all.boards[board])
  const base = `/packs/${board.split('/')[0]}/`
  return b.picture ? (
    <img src={base + b.picture} alt="" draggable={false} />
  ) : (
    <BoardPicture board={b} small fill={fill} />
  )
}

export function NewProject({ board, onClose }: { board: string; onClose: () => void }) {
  const b = useStore((s) => s.all.boards[board])
  const [name, setName] = useState(`My ${b.name}`)
  const [mode, setMode] = useState<'blocks' | 'code'>('blocks')
  const [busy, setBusy] = useState(false)
  const make = async () => {
    if (!name.trim()) return note('Give your project a name first.')
    setBusy(true)
    if (!(await start(name.trim(), board, mode))) setBusy(false)
  }
  return (
    <Dialog
      title={`New project for ${b.name}`}
      onClose={onClose}
      foot={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button tone="signal" busy={busy} onClick={() => void make()}>
            Start
          </Button>
        </>
      }
    >
      {b.about && <p>{b.about}</p>}
      <Field label="Name">
        <Text
          value={name}
          autoFocus
          maxLength={60}
          onFocus={(e) => e.target.select()}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && void make()}
        />
      </Field>
      <div className="field">
        <span className="field-label">How do you want to program?</span>
        <Segments
          label="How do you want to program?"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'blocks', text: 'Blocks', icon: IconBlocks },
            { value: 'code', text: b.language === 'python' ? 'Python' : 'Arduino C++', icon: IconCode },
          ]}
        />
        <span className="field-hint">
          {mode === 'blocks'
            ? 'Drag blocks together. You can see the code they write, and continue in code whenever you like.'
            : 'A full editor for your own code. Every library works.'}
        </span>
      </div>
    </Dialog>
  )
}

const ago = (t: number) => {
  const days = Math.floor((Date.now() - t) / 86_400_000)
  if (new Date(t).toDateString() === new Date().toDateString())
    return new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  return days < 7 ? new Date(t).toLocaleDateString([], { weekday: 'long' }) : new Date(t).toLocaleDateString()
}

const SHOWN = 5
function Projects({ list, load }: { list: Card[]; load: () => void }) {
  const all = useStore((s) => s.all)
  const [more, setMore] = useState(false)
  const now = list.filter((c) => !c.old)
  const old = list.length - now.length
  return (
    <>
      {now.length ? (
        <ul className="list">
          {now.slice(0, more ? undefined : SHOWN).map((c) => (
            <li key={c.path}>
              <button
                type="button"
                className="list-main"
                onClick={() => void enter(() => call('openProject', c.path))}
              >
                {c.mode === 'blocks' ? (
                  <IconBlocks size={19} stroke={1.6} aria-label="Blocks" />
                ) : (
                  <IconCode size={19} stroke={1.6} aria-label="Code" />
                )}
                <strong>{c.name}</strong>
                <span>{all.boards[c.board]?.name ?? c.board}</span>
                <time>{ago(c.changed)}</time>
              </button>
              <Menu
                label={`More for ${c.name}`}
                className="icon"
                align="right"
                button={<IconDots size={18} aria-hidden />}
                items={[
                  {
                    text: 'Make a copy',
                    icon: IconCopy,
                    run: () => void enter(() => call('copyProject', c.path, `${c.name} copy`)),
                  },
                  {
                    text: 'Share as a file',
                    icon: IconFileExport,
                    run: () =>
                      void attempt(() => call('shareProject', c.path)).then(
                        (to) => to && note('Saved as one file. Send it to anybody who has Studio.'),
                      ),
                  },
                  {
                    text: 'Move to the trash',
                    icon: IconTrash,
                    bad: true,
                    run: () =>
                      void attempt(() => call('deleteProject', c.path)).then(
                        () => (get().open?.path === c.path && set({ open: undefined }), load()),
                      ),
                  },
                ]}
              />
            </li>
          ))}
        </ul>
      ) : (
        <Empty
          title="No projects yet"
          action={
            Object.keys(all.lessons)[0] && (
              <Button onClick={() => void startLesson(Object.keys(all.lessons)[0])}>
                Take the first lesson
              </Button>
            )
          }
        >
          Choose a board or a robot above. It needs no hardware: the simulator is always there. New to this?
          The first lesson takes five minutes.
        </Empty>
      )}
      {!more && now.length > SHOWN && (
        <Button className="more" onClick={() => setMore(true)}>
          Show all {now.length} projects
        </Button>
      )}
      {old > 0 && (
        <p className="dim">
          {old === 1 ? 'One project was' : `${old} projects were`} made with the first Island Studio, which
          worked in another way. {old === 1 ? 'Its' : 'Their'} files are untouched in{' '}
          <code>{get().info!.folder}</code>.
        </p>
      )}
    </>
  )
}

export default function Home() {
  const { all } = useStore()
  const [board, setBoard] = useState<string>()
  const [finding, setFinding] = useState(false)
  const [list, setList] = useState<Card[]>()
  const load = () => void attempt(() => call('projects')).then((l) => setList(l ?? []))
  useEffect(load, [])
  const boards = Object.entries(all.boards)
  const robots = boards.filter(([, b]) => b.kind === 'robot')
  const rest = boards.filter(([, b]) => b.kind !== 'robot')
  // People who have projects want to go on with them. Everybody else starts with a board.
  const sections = (list: Card[]) => {
    const mine = (
      <section key="mine">
        <h2>Your projects</h2>
        <Projects list={list} load={load} />
      </section>
    )
    const fresh = (
      <section key="new">
        <h2>Start something new</h2>
        <div className="robots">
          {robots.map(([ref, b]) => (
            <button key={ref} type="button" className="machine" onClick={() => setBoard(ref)}>
              <Picture board={ref} />
              <span>
                <strong>{b.name}</strong>
                <small>{b.about?.split('. ')[0]}.</small>
              </span>
            </button>
          ))}
        </div>
        <div className="boards">
          {rest.map(([ref, b]) => (
            <button key={ref} type="button" className="machine" onClick={() => setBoard(ref)} title={b.about}>
              <Picture board={ref} />
              <strong>{b.name}</strong>
            </button>
          ))}
          <button type="button" className="machine other" onClick={() => setFinding(true)}>
            <IconPlus size={26} stroke={1.4} aria-hidden />
            <strong>Another board</strong>
          </button>
        </div>
      </section>
    )
    return list.some((c) => !c.old) ? [mine, fresh] : [fresh, mine]
  }
  return (
    <div className="page home">
      <header>
        <div>
          <h1>Island Studio</h1>
          <p>
            Program any board or robot with blocks or code. Try it in the simulator, then run it on the real
            one.
          </p>
        </div>
        <Button icon={IconFolderOpen} onClick={() => void enter(() => call('chooseProject'))}>
          Open a file
        </Button>
      </header>
      {list && sections(list)}
      {board && <NewProject board={board} onClose={() => setBoard(undefined)} />}
      {finding && (
        <BoardMaker
          onClose={() => setFinding(false)}
          onDone={(ref) => {
            setFinding(false)
            setBoard(ref)
          }}
        />
      )}
    </div>
  )
}
