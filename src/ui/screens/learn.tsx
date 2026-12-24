import { IconCheck, IconRotate } from '@tabler/icons-react'
import { useEffect, useState } from 'react'
import { Button, Empty, IconButton } from '../kit.tsx'
import { startLesson } from '../lessons.ts'
import { enter } from '../projects.ts'
import { call, useStore } from '../store.ts'
import { Picture } from './home.tsx'

/** The board of a project inside an add-on, by the reference of its lesson or example */
function useBoards(list: [string, { project: string }][]) {
  const [boards, setBoards] = useState<Record<string, string>>({})
  useEffect(() => {
    for (const [ref, { project }] of list)
      void fetch(`/packs/${ref.split('/')[0]}/${project}/island.json`)
        .then((r) => r.json())
        .then((p: { board: string }) => setBoards((b) => ({ ...b, [ref]: p.board })))
        .catch(() => {})
  }, [list.length])
  return boards
}

export default function Learn() {
  const { all, info } = useStore()
  const done = info!.settings.lessons
  const lessons = Object.entries(all.lessons)
  const next = lessons.find(([ref]) => !done.includes(ref))?.[0]
  const examples = Object.entries(all.examples)
  const boards = useBoards([...lessons, ...examples])
  const picture = (ref: string) => (
    <span className="thumb">{all.boards[boards[ref]] && <Picture board={boards[ref]} fill />}</span>
  )
  return (
    <div className="page learn">
      <header>
        <div>
          <h1>Learn</h1>
          <p>
            Each lesson is a small project that you finish yourself. Studio watches the simulator and ticks
            off the goals while your program runs.
          </p>
        </div>
      </header>
      {lessons.length ? (
        <ol className="lessons">
          {lessons.map(([ref, l], i) => (
            <li key={ref} data-done={done.includes(ref) || undefined}>
              <span className="number">
                {done.includes(ref) ? <IconCheck size={20} stroke={2} aria-label="Done" /> : i + 1}
              </span>
              {picture(ref)}
              <div className="grow">
                <h3>{l.name}</h3>
                <p>{l.about}</p>
              </div>
              {done.includes(ref) && (
                <IconButton
                  icon={IconRotate}
                  label="Start this lesson again"
                  onClick={() => void startLesson(ref, true)}
                />
              )}
              <Button tone={ref === next ? 'signal' : 'plain'} onClick={() => void startLesson(ref)}>
                {done.includes(ref) ? 'Open' : 'Start'}
              </Button>
            </li>
          ))}
        </ol>
      ) : (
        <Empty title="There are no lessons">
          Lessons come in add-ons. The ones of Studio are missing, so it may help to install Studio again.
        </Empty>
      )}
      {examples.length > 0 && (
        <section>
          <h2>Examples to take apart</h2>
          <ul className="list">
            {examples.map(([ref, e]) => (
              <li key={ref}>
                <button
                  type="button"
                  className="list-main"
                  onClick={() => void enter(() => call('startFrom', ref.split('/')[0], e.project, e.name))}
                >
                  {picture(ref)}
                  <strong>{e.name}</strong>
                  <span>{e.about}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
