// Below the program: what it says, what it measures, what is wrong with it, and the code behind the blocks.
import {
  IconAlertTriangle,
  IconArrowRight,
  IconChevronDown,
  IconCircleX,
  IconCode,
  IconCopy,
  IconDownload,
  IconEraser,
  IconSearch,
} from '@tabler/icons-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { goTo } from './BlockEditor.tsx'
import { Button, Empty, IconButton, Text } from './kit.tsx'
import { Plot, ticks } from './plot.ts'
import { continueInCode } from './projects.ts'
import { check, type } from './run.ts'
import { boardOf, get, note, type Panel as Name, set, useStore } from './store.ts'
import { useDark } from './theme.ts'

const CodeEditor = lazy(() => import('./CodeEditor.tsx'))

export const plot = new Plot()
// The plotter reads the console. Time comes from the simulator, or from the clock when a real board speaks.
let began = 0
let read = 0
useStore.subscribe((s, before) => {
  if (s.console === before.console) return
  if (!s.console || s.console.length < read) {
    plot.clear()
    read = 0
    began = performance.now()
  }
  const now = s.target === 'sim' ? (s.frame?.time ?? 0) : (performance.now() - began) / 1000
  if (s.console.length > read) plot.hear(s.console.slice(read), now)
  read = s.console.length
})

function Console() {
  const text = useStore((s) => s.console)
  const [line, setLine] = useState('')
  const box = useRef<HTMLPreElement>(null)
  const stick = useRef(true)
  useEffect(() => {
    if (stick.current) box.current?.scrollTo(0, box.current.scrollHeight)
  }, [text])
  return (
    <div className="console">
      {text ? (
        <pre
          ref={box}
          className="selectable"
          tabIndex={0}
          aria-label="What the program says"
          onScroll={(e) =>
            (stick.current =
              e.currentTarget.scrollHeight - e.currentTarget.scrollTop - e.currentTarget.clientHeight < 24)
          }
        >
          {text.slice(-60_000)}
        </pre>
      ) : (
        <p className="console-empty">
          What your program says shows up here. Use the block “say”, Serial.println() or say().
        </p>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          type(line)
          setLine('')
        }}
      >
        <Text
          value={line}
          onChange={(e) => setLine(e.target.value)}
          placeholder="Type something for your program and press Enter"
          aria-label="Type something for your program"
        />
      </form>
    </div>
  )
}

/** Every value has its own lane with its own scale, because centimetres and percent do not belong on one axis. */
function Plotter() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const mouse = useRef<number>(undefined)
  const [any, setAny] = useState(plot.series.length > 0)
  const dark = useDark()
  useEffect(() => {
    const c = canvas.current
    const g = c?.getContext('2d')
    const css = getComputedStyle(document.documentElement)
    const [text, dim, grid, signal, ground] = ['--text', '--dim', '--line', '--signal', '--ground'].map((n) =>
      css.getPropertyValue(n),
    )
    let [timer, drawn, size, last] = [0, -1, '', undefined as number | undefined]
    const draw = () => {
      timer = requestAnimationFrame(draw)
      setAny(plot.series.length > 0)
      if (!c || !g) return
      const [w, h, d] = [c.clientWidth, c.clientHeight, devicePixelRatio]
      if (drawn === plot.version && size === `${w} ${h} ${d}` && last === mouse.current) return
      ;[drawn, size, last] = [plot.version, `${w} ${h} ${d}`, mouse.current]
      if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d))
        [c.width, c.height] = [Math.round(w * d), Math.round(h * d)]
      g.setTransform(d, 0, 0, d, 0, 0)
      g.clearRect(0, 0, w, h)
      const list = plot.series
      if (!list.length) return
      const [left, right, bottom] = [150, 16, 22]
      const lane = (h - bottom - 6) / list.length
      const end = Math.max(...list.map((s) => s.times.at(-1)!))
      const start = Math.max(Math.min(...list.map((s) => s.times[0])), end - 20)
      const span = Math.max(1, end - start)
      const x = (t: number) => left + ((t - start) / span) * (w - left - right)
      const at =
        mouse.current !== undefined && mouse.current >= left
          ? start + ((mouse.current - left) / (w - left - right)) * span
          : undefined
      g.font = '12px "Inter Variable", sans-serif'
      g.textBaseline = 'middle'
      list.forEach((s, k) => {
        const [top, low] = [6 + k * lane + 8, 6 + (k + 1) * lane - 8]
        const from = Math.max(
          0,
          s.times.findLastIndex((t) => t < start),
        )
        const seen = s.values.slice(from)
        let [min, max] = [Math.min(...seen), Math.max(...seen)]
        if (max - min < 1e-9) [min, max] = [min - 1, max + 1]
        const pad = (max - min) * 0.08
        ;[min, max] = [min - pad, max + pad]
        const y = (v: number) => low - ((v - min) / (max - min)) * (low - top)
        for (const v of ticks(min, max, Math.max(1, Math.floor((low - top) / 34)))) {
          g.fillStyle = grid
          g.fillRect(left, Math.round(y(v)), w - left - right, 1)
          g.fillStyle = dim
          g.textAlign = 'right'
          g.fillText(String(v), left - 8, y(v))
        }
        g.save()
        g.beginPath()
        g.rect(left, top - 6, w - left - right, low - top + 12)
        g.clip()
        g.beginPath()
        for (let i = from; i < s.times.length; i++) g.lineTo(x(s.times[i]), y(s.values[i]))
        g.strokeStyle = signal
        g.lineWidth = 2
        g.lineJoin = 'round'
        g.stroke()
        g.restore()
        let i = s.times.length - 1
        if (at !== undefined) while (i > 0 && Math.abs(s.times[i - 1] - at) <= Math.abs(s.times[i] - at)) i--
        g.beginPath()
        g.arc(x(s.times[i]), y(s.values[i]), 4, 0, 7)
        g.fillStyle = signal
        g.fill()
        g.strokeStyle = ground
        g.stroke()
        g.textAlign = 'left'
        g.fillStyle = text
        g.font = '600 15px "Chakra Petch", sans-serif'
        g.fillText(String(Number(s.values[i].toFixed(2))), 14, top + 26, 80)
        g.font = '12px "Inter Variable", sans-serif'
        g.fillStyle = dim
        g.fillText(s.name.length > 13 ? `${s.name.slice(0, 12)}…` : s.name, 14, top + 8)
      })
      if (at !== undefined) {
        g.fillStyle = dim
        g.fillRect(Math.round(x(at)), 6, 1, h - bottom - 6)
      }
      g.textAlign = 'center'
      g.fillStyle = dim
      const every = Math.max(2, Math.floor((w - left) / 90))
      for (const t of ticks(start, start + span, every))
        if (at === undefined || Math.abs(x(t) - x(at)) > 40) g.fillText(`${t} s`, x(t), h - bottom / 2)
      if (at !== undefined) {
        g.fillStyle = text
        g.fillText(`${at.toFixed(2)} s`, Math.min(w - 30, x(at)), h - bottom / 2)
      }
    }
    draw()
    return () => cancelAnimationFrame(timer)
  }, [dark, any])
  if (!any)
    return (
      <Empty title="No values yet">
        Use the block “plot”, or print a line such as <code>distance:42</code>. Every name gets its own line
        here.
      </Empty>
    )
  return (
    <canvas
      ref={canvas}
      className="plot"
      role="img"
      aria-label="Values over time. The console shows the same numbers as text."
      onPointerMove={(e) => (mouse.current = e.nativeEvent.offsetX)}
      onPointerLeave={() => (mouse.current = undefined)}
    />
  )
}

function Problems() {
  const problems = useStore((s) => s.problems)
  const board = useStore(boardOf)
  if (!problems.length)
    return (
      <Empty
        title="No problems"
        action={
          board?.language === 'arduino' && <Button onClick={() => void check()}>Check the program</Button>
        }
      >
        {board?.language === 'arduino'
          ? 'Studio can compile the program without running it, to be sure.'
          : 'Mistakes in your program show up here, with the place where they are.'}
      </Empty>
    )
  return (
    <ul className="problems">
      {problems.map((p, i) => (
        <li key={i}>
          <button
            type="button"
            onClick={() => {
              if (p.block) goTo(p.block)
              else if (p.line) {
                const { open } = get()
                if (p.file && open?.files[p.file] !== undefined) set({ file: p.file })
                // The other file needs a moment to appear.
                setTimeout(
                  () => void import('./CodeEditor.tsx').then((m) => m.goToLine(p.line!, p.column)),
                  60,
                )
              }
            }}
          >
            {p.warning ? (
              <IconAlertTriangle size={18} stroke={1.7} aria-label="Warning" />
            ) : (
              <IconCircleX size={18} stroke={1.7} aria-label="Mistake" className="signal" />
            )}
            <span>{p.message}</span>
            {p.block ? (
              <small>Show the block</small>
            ) : p.line ? (
              <small>{`${p.file ?? ''} line ${p.line}`.trim()}</small>
            ) : null}
          </button>
          {p.library && (
            <Button icon={IconSearch} onClick={() => set({ screen: 'addons', library: p.library })}>
              Find the library
            </Button>
          )}
        </li>
      ))}
    </ul>
  )
}

function Written() {
  const written = useStore((s) => s.written)
  const path = useStore((s) => s.open!.path)
  const block = useStore((s) => s.block)
  const board = useStore(boardOf)
  if (!written) return null
  const marked = block ? written.lines.flatMap((b, i) => (b === block ? [i + 1] : [])) : []
  return (
    <Suspense fallback={null}>
      <CodeEditor
        id={`${path}#written`}
        file={board?.language === 'python' ? 'program.py' : 'program.ino'}
        text={written.code}
        marked={marked}
      />
    </Suspense>
  )
}

const save = (name: string, text: string) => {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' }))
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000)
}

export default function Panel() {
  const { panel, problems, open } = useStore()
  const blocks = open!.project.mode === 'blocks'
  const bad = problems.length
  const tabs: [Name, string][] = [
    ['console', 'Console'],
    ['plotter', 'Plotter'],
    ['problems', bad ? `Problems (${bad})` : 'Problems'],
    ...(blocks ? [['code', 'Code'] as [Name, string]] : []),
  ]
  return (
    <section className="panel" data-open={!!panel || undefined}>
      <header
        role="tablist"
        aria-label="Below the program"
        onKeyDown={(e) => {
          const at = tabs.findIndex(([n]) => n === panel)
          const next = tabs[(at + ({ ArrowRight: 1, ArrowLeft: -1 }[e.key] ?? 0) + tabs.length) % tabs.length]
          if (['ArrowRight', 'ArrowLeft'].includes(e.key))
            (set({ panel: next[0] }), e.currentTarget.querySelector<HTMLElement>(`#tab-${next[0]}`)?.focus())
        }}
      >
        {tabs.map(([name, text]) => (
          <button
            key={name}
            id={`tab-${name}`}
            type="button"
            role="tab"
            aria-selected={panel === name}
            tabIndex={panel === name || (!panel && name === 'console') ? 0 : -1}
            data-bad={(name === 'problems' && problems.some((p) => !p.warning)) || undefined}
            onClick={() => set({ panel: panel === name ? undefined : name })}
          >
            {text}
          </button>
        ))}
        <span className="grow" />
        {panel === 'code' && (
          <Button tone="quiet" icon={IconArrowRight} onClick={() => void continueInCode()}>
            Continue in code
          </Button>
        )}
        {panel === 'console' && (
          <>
            <IconButton
              icon={IconCopy}
              label="Copy everything"
              onClick={() => {
                const text = get().console
                if (!text) return note('The console is empty.')
                void navigator.clipboard.writeText(text).then(() => note('Copied.'))
              }}
            />
            <IconButton icon={IconEraser} label="Empty the console" onClick={() => set({ console: '' })} />
          </>
        )}
        {panel === 'plotter' && (
          <>
            <IconButton
              icon={IconDownload}
              label="Save the values as a table (CSV)"
              onClick={() =>
                plot.series.length
                  ? save(`${open!.project.name}.csv`, plot.csv())
                  : note('There are no values to save yet.')
              }
            />
            <IconButton icon={IconEraser} label="Empty the plotter" onClick={() => plot.clear()} />
          </>
        )}
        <IconButton
          icon={panel ? IconChevronDown : IconCode}
          label={panel ? 'Hide this area' : 'Show this area'}
          onClick={() => set({ panel: panel ? undefined : 'console' })}
        />
      </header>
      {panel && (
        <div className="panel-body" role="tabpanel" aria-labelledby={`tab-${panel}`}>
          {panel === 'console' ? (
            <Console />
          ) : panel === 'plotter' ? (
            <Plotter />
          ) : panel === 'problems' ? (
            <Problems />
          ) : (
            <Written />
          )}
        </div>
      )}
    </section>
  )
}
