// The steps of a lesson beside your program. The goals tick themselves off while it runs.
import { IconArrowRight, IconCheck, IconSquare } from '@tabler/icons-react'
import { Fragment, type ReactNode, useEffect, useState } from 'react'
import type { Catalog, Colour, Goal, Lesson as Def } from '../shared/format.ts'
import { paint } from './blocks.ts'
import { Button } from './kit.tsx'
import { startLesson } from './lessons.ts'
import { change, set, usesOf, useStore } from './store.ts'

/** How well a quoted word fits the text of a block. Its gaps may be filled, and the end may be left out. */
function fit(word: string, text: string) {
  let [at, score] = [0, 0]
  for (const [i, piece] of text.split(/\{\w+\}/).entries()) {
    const p = piece.trim()
    if (!p) continue
    const found = word.indexOf(p, at)
    if (found < 0 || (i === 0 && found > 0)) return i === 0 ? 0 : score
    score += p.length
    at = found + p.length
  }
  return score
}
const more = [{ text: 'define my block', colour: 'white' as Colour }]
/** Draws “forever” as the block it means, “Control” as a group of blocks, and `code` as code. */
export function Words({ text }: { text: string }): ReactNode {
  const all = useStore((s) => s.all)
  return text.split(/(“[^”]+”|`[^`]+`)/).map((t, i) => {
    const word = t.slice(1, -1)
    if (t[0] === '`') return <code key={i}>{word}</code>
    const found = t[0] === '“' && meaning(word, all)
    if (!found) return <Fragment key={i}>{t}</Fragment>
    const { fill, ink } = paint[found.colour]
    return found.group ? (
      <span key={i} className="said-group">
        <i style={{ background: fill }} />
        {word}
      </span>
    ) : (
      <span key={i} className="said-block" style={{ background: fill, color: ink }}>
        {word}
      </span>
    )
  })
}
function meaning(word: string, all: Catalog): { colour: Colour; group?: boolean } | undefined {
  if (word === 'My blocks') return { colour: 'white', group: true }
  const group = Object.values(all.categories).find((c) => c.name === word)
  if (group) return { colour: group.colour, group: true }
  const blocks = Object.values(all.blocks).map((b) => ({
    text: b.text,
    colour: all.categories[b.category]?.colour ?? 'grey',
  }))
  const best = [...more, ...blocks]
    .map((b) => ({ colour: b.colour, score: fit(word, b.text) }))
    .sort((a, b) => b.score - a.score)[0]
  return best.score ? best : undefined
}

function words(
  g: Goal,
  name: (id: string) => string,
  unit: (id: string) => string,
  block: (ref: string) => string,
) {
  if ('uses' in g && g.uses === 'core/my-block') return 'Your program uses a block of your own'
  if ('uses' in g) return `Your program has the block “${block(g.uses)}”`
  if ('says' in g) return `The console shows “${g.says}”`
  if ('robot' in g)
    return g.robot === 'distance'
      ? `The robot gets ${Math.round(g.atLeast * 100)} cm away from its start`
      : `The robot turns by ${g.atLeast}°`
  if ('changes' in g) return `${name(g.part)} changes ${g.changes} times`
  return `${name(g.part)} reaches ${g.reaches}${unit(g.part)}`
}

export default function Lesson({ lesson }: { lesson: Def }) {
  const { goals, all, open, info } = useStore()
  const uses = usesOf()
  const ref = open!.project.lesson!
  const [hint, setHint] = useState(false)
  const done = lesson.goals.length > 0 && lesson.goals.every((_, i) => goals[i])
  const list = Object.keys(all.lessons)
  const next = list[list.indexOf(ref) + 1]
  const known = info!.settings.lessons
  useEffect(() => {
    if (done && !known.includes(ref)) void change({ lessons: [...known, ref] })
  }, [done])
  const name = (id: string) => uses.find((u) => u.id === id)?.name ?? id
  const unit = (id: string) => {
    const u = all.parts[uses.find((x) => x.id === id)?.part ?? '']?.unit ?? ''
    return u && u !== '°' ? ` ${u}` : u
  }
  const block = (ref: string) => {
    const b = all.blocks[ref]
    if (!b) return ref
    const text = b.text.replace(/\{(\w+)\}/g, '…')
    if (/\p{L}/u.test(text)) return text
    // A block without words of its own, such as “… = …”, is known by its first choice.
    return b.text.replace(/\{(\w+)\}/g, (_, slot) => {
      const input = b.inputs[slot]
      return input?.type === 'choice' ? input.options[0].text : '…'
    })
  }
  return (
    <aside className="lesson" aria-label="Lesson">
      <h2>{lesson.name}</h2>
      <p>
        <Words text={lesson.about} />
      </p>
      <ol>
        {lesson.steps.map((s, i) => (
          <li key={i}>
            <Words text={s} />
          </li>
        ))}
      </ol>
      <h3>Goals</h3>
      <ul aria-live="polite">
        {lesson.goals.map((g, i) => (
          <li key={i} data-done={goals[i] || undefined}>
            {goals[i] ? (
              <IconCheck size={17} stroke={2.4} aria-label="Done" />
            ) : (
              <IconSquare size={17} stroke={1.5} aria-label="Not yet" />
            )}
            <span>
              <Words text={words(g, name, unit, block)} />
            </span>
          </li>
        ))}
      </ul>
      {done ? (
        <div className="lesson-done">
          <p>
            <Words text={lesson.done ?? 'You did it.'} />
          </p>
          {next ? (
            <Button tone="signal" icon={IconArrowRight} onClick={() => void startLesson(next)}>
              {all.lessons[next].name}
            </Button>
          ) : (
            <Button onClick={() => set({ screen: 'home' })}>Start your own project</Button>
          )}
        </div>
      ) : (
        lesson.hint &&
        (hint ? (
          <p className="lesson-hint">
            <Words text={lesson.hint} />
          </p>
        ) : (
          <Button onClick={() => setHint(true)}>Give me a hint</Button>
        ))
      )}
    </aside>
  )
}
