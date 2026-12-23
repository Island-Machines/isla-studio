import { useState } from 'react'
import { Check, ChevronDown, ChevronUp, Lightbulb } from 'lucide-react'
import { lessonOf, lessons } from './lessons'
import { attempt, navigate, openLesson, useData } from './store'
import { Head, LinkButton } from './ui'

export function Learn() {
  const { settings } = useData()
  const done = (id: string) => settings.lessons.includes(id)
  const count = lessons.filter((l) => done(l.id)).length
  const next = lessons.findIndex((l) => !done(l.id))
  return (
    <>
      <Head title="Learn" subtitle="Eight short lessons with Luma-1, in the simulator">
        <span className="muted">
          {count} of {lessons.length} done
        </span>
      </Head>
      <div className="page scroll">
        <ol className="lessons">
          {lessons.map((l, i) => (
            <li key={l.id}>
              <button
                className={(done(l.id) ? 'done' : '') + (i === next ? ' next' : '')}
                onClick={() => void attempt(() => openLesson(i))}
              >
                <span className="number">{done(l.id) ? <Check aria-label="Done" /> : i + 1}</span>
                <span className="stack-tight grow">
                  <strong>{l.title}</strong>
                  <span>{l.goal}</span>
                </span>
                <small>{l.python ? 'Python' : 'Blocks'}</small>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}
/** The goal of the open lesson, above its blocks. */
export function LessonBar() {
  const { project, settings } = useData()
  const [open, setOpen] = useState(true)
  const [hint, setHint] = useState(false)
  const lesson = lessonOf(project.name)
  if (!lesson) return null
  const index = lessons.indexOf(lesson)
  const done = settings.lessons.includes(lesson.id)
  return (
    <section className={'lesson-bar' + (done ? ' done' : '')} aria-label="Lesson">
      <div className="row">
        <span className="number">{done ? <Check aria-label="Done" /> : index + 1}</span>
        <strong className="grow">{lesson.goal}</strong>
        <button className="plain" aria-expanded={hint} onClick={() => setHint(!hint)}>
          <Lightbulb />
          Hint
        </button>
        <button className="plain" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <ChevronUp /> : <ChevronDown />}
          Steps
        </button>
        {done && (
          <LinkButton
            onClick={() =>
              index + 1 < lessons.length ? void attempt(() => openLesson(index + 1)) : navigate('Learn')
            }
          >
            {index + 1 < lessons.length ? 'Next lesson' : 'All lessons'}
          </LinkButton>
        )}
      </div>
      {open && (
        <ol>
          {lesson.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      )}
      {hint && <p>{lesson.hint}</p>}
    </section>
  )
}
