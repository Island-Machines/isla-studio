import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
  type ButtonHTMLAttributes,
  type FormEvent,
} from 'react'
import { ArrowRight, ChevronDown, X, type LucideIcon } from 'lucide-react'
import { attempt, get, set, useStudio } from './store'
import { envelope, stepTicks } from './series'
import { fmt, type Metric } from './model'

export function IconButton({
  icon: Icon,
  label,
  className = '',
  ...props
}: { icon: LucideIcon; label: string } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" title={label} aria-label={label} className={'icon ' + className} {...props}>
      <Icon aria-hidden />
    </button>
  )
}
export function LinkButton({
  children,
  onClick,
  disabled,
}: {
  children: ReactNode
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button className="link" type="button" onClick={onClick} disabled={disabled}>
      {children}
      <ArrowRight size={17} />
    </button>
  )
}
export function Head({
  title,
  subtitle,
  children,
  onTitle,
}: {
  title: string
  subtitle: ReactNode
  children?: ReactNode
  onTitle?: () => void
}) {
  const label = (
    <span className="truncate" title={title}>
      {title}
    </span>
  )
  return (
    <header className="page-head">
      <div className="heading">
        <h1>
          {onTitle ? (
            <button onClick={onTitle} className="title-link">
              {label}
              <ChevronDown />
            </button>
          ) : (
            label
          )}
        </h1>
        <div className="subline">{subtitle}</div>
      </div>
      <div className="row">{children}</div>
    </header>
  )
}
export function Tabs<T extends string>({
  items,
  active,
  onChange,
  label,
  className = '',
}: {
  items: readonly T[]
  active: T
  onChange: (v: T) => void
  label: string
  className?: string
}) {
  return (
    <nav className={'tabs ' + className} aria-label={label}>
      {items.map((tab) => (
        <button
          key={tab}
          aria-current={tab === active ? 'page' : undefined}
          className={tab === active ? 'active' : ''}
          onClick={() => onChange(tab)}
        >
          {tab}
        </button>
      ))}
    </nav>
  )
}
export function Tag({ tone = '', children }: { tone?: string; children: ReactNode }) {
  return <span className={'tag ' + tone}>{children}</span>
}
export function Field({ label, hint, children }: { label: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  )
}
export function Dialog({
  title,
  children,
  close,
  submit,
  accept,
  cancel = 'Cancel',
  disabled = false,
  wide = false,
}: {
  title: string
  children: ReactNode
  close: () => void
  submit?: () => void | Promise<unknown>
  accept?: string
  cancel?: string
  /** What is missing before this can be accepted. */
  disabled?: string | false
  wide?: boolean
}) {
  const node = useRef<HTMLDialogElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const id = useId()
  useEffect(() => {
    const dialog = node.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  async function doSubmit(e: FormEvent) {
    e.preventDefault()
    if (!submit || busy) return
    if (disabled) return setError(disabled)
    setBusy(true)
    setError('')
    try {
      await submit()
    } catch (e) {
      setError(String(e))
    } finally {
      setBusy(false)
    }
  }
  return (
    <dialog
      ref={node}
      className={wide ? 'dialog wide' : 'dialog'}
      onCancel={(e) => {
        e.preventDefault()
        if (!busy) close()
      }}
      aria-labelledby={id}
    >
      <form onSubmit={doSubmit}>
        <div className="dialog-head">
          <h2 id={id}>{title}</h2>
          <IconButton label="Close" icon={X} disabled={busy} onClick={close} />
        </div>
        <div className="dialog-body stack">
          {children}
          {error && (
            <div className="inline-error" role="alert">
              {error}
            </div>
          )}
        </div>
        {submit && (
          <footer className="row end">
            <button type="button" disabled={busy} onClick={close}>
              {cancel}
            </button>
            <button className="primary" aria-disabled={Boolean(disabled)} disabled={busy} type="submit">
              {busy ? 'Working…' : accept || 'Save'}
            </button>
          </footer>
        )}
      </form>
    </dialog>
  )
}
export function GlobalDialogs() {
  const modal = useStudio((s) => s.dialog)
  const notice = useStudio((s) => s.notice)
  const resolve = (result: boolean) => {
    set({ dialog: null })
    modal?.resolve(result)
  }
  return (
    <>
      {modal && (
        <Dialog
          title={modal.title}
          accept={modal.accept}
          close={() => resolve(false)}
          submit={() => resolve(true)}
        >
          <p className="wrap">{modal.message}</p>
        </Dialog>
      )}
      {notice && (
        <div className={'notice ' + (notice.error ? 'error' : '')} role={notice.error ? 'alert' : 'status'}>
          <div className="wrap">{notice.message}</div>
          <IconButton label="Dismiss" icon={X} onClick={() => set({ notice: null })} />
        </div>
      )}
    </>
  )
}
export function InfoRows({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="info-rows">
      {items.map(([term, value]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
export function Empty({
  icon: Icon,
  title,
  children,
  action,
}: {
  icon: LucideIcon
  title: string
  children: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="empty">
      <Icon size={44} strokeWidth={1.45} />
      <h2>{title}</h2>
      <p>{children}</p>
      {action}
    </div>
  )
}
export function Menu({
  button,
  children,
  side = 'left',
  className = '',
}: {
  button: ReactNode
  children: ReactNode
  side?: 'left' | 'right'
  className?: string
}) {
  const ref = useRef<HTMLDetailsElement>(null)
  function hide() {
    if (ref.current) ref.current.open = false
  }
  useEffect(() => {
    const click = (e: Event) => {
      if (!ref.current?.contains(e.target as Node)) hide()
    }
    document.addEventListener('pointerdown', click)
    return () => document.removeEventListener('pointerdown', click)
  }, [])
  return (
    <details
      ref={ref}
      className={'dropdown ' + className}
      onKeyDown={(e) => {
        if (e.key === 'Escape') hide()
      }}
    >
      <summary>{button}</summary>
      <div
        className={'menu ' + side}
        onClick={(e) => {
          if ((e.target as Element).closest('button')) hide()
        }}
      >
        {children}
      </div>
    </details>
  )
}
export function metricSeries(events: unknown[]) {
  return events.filter((x): x is Metric => (x as Metric).kind === 'metric')
}
export function Plot({
  points: series,
  other: reference = [],
  unit = '',
  small = false,
  axis = 'Steps',
}: {
  points: number[][]
  other?: number[][]
  unit?: string
  small?: boolean
  axis?: string
}) {
  const id = useId().replaceAll(':', '')
  const [at, setAt] = useState<number | null>(null)
  const points = envelope(series),
    other = envelope(reference)
  const all = [...points, ...other]
  if (!all.length) return <div className="plot-empty">Waiting for metrics</div>
  const ys = all.map((p) => p[1]),
    xs = all.map((p) => p[0])
  const top = Math.max(...ys),
    bottom = Math.min(...ys),
    pad = Math.max((top - bottom) * 0.12, Math.abs(top) * 0.002, 0.0001)
  const y0 = bottom - pad,
    y1 = top + pad,
    x0 = Math.min(...xs),
    x1 = Math.max(...xs, x0 + (small ? 0.001 : 1))
  const x = (n: number) => (100 * (n - x0)) / (x1 - x0),
    y = (n: number) => 100 - (100 * (n - y0)) / (y1 - y0)
  const path = (items: number[][]) => items.map(([u, v], i) => (i ? 'L' : 'M') + x(u) + ' ' + y(v)).join(' ')
  const selected =
    at !== null
      ? points.reduce((best, p) => (Math.abs(x(p[0]) - at) < Math.abs(x(best[0]) - at) ? p : best), points[0])
      : null
  return (
    <div
      className={'plot ' + (small ? 'mini' : '')}
      role="img"
      aria-label={
        axis + ' from ' + fmt(x0) + ' to ' + fmt(x1) + ', values ' + fmt(bottom, 4) + ' to ' + fmt(top, 4)
      }
    >
      <div
        className="plot-box"
        onPointerLeave={() => setAt(null)}
        onPointerMove={(e) => {
          const b = e.currentTarget.getBoundingClientRect()
          setAt((100 * (e.clientX - b.left)) / b.width)
        }}
      >
        {(small ? [0, 100] : [0, 50, 100]).map((n) => (
          <div key={n} className="guide" style={{ top: n + '%' }}>
            <label>
              {fmt(y1 - ((y1 - y0) * n) / 100, small ? 1 : 3)}
              {unit}
            </label>
          </div>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id={id} x2="0" y2="1">
              <stop stopColor="currentColor" stopOpacity=".15" />
              <stop offset="1" stopColor="currentColor" stopOpacity=".015" />
            </linearGradient>
          </defs>
          {[other, points].map(
            (items, i) =>
              items.length > 0 && (
                <g key={i}>
                  {i === 1 && !small && (
                    <path
                      fill={'url(#' + id + ')'}
                      d={path(items) + 'L' + x(items.at(-1)![0]) + ' 100L' + x(items[0][0]) + ' 100Z'}
                    />
                  )}
                  <path
                    fill="none"
                    stroke={i === 0 ? 'var(--muted)' : 'currentColor'}
                    strokeDasharray={i === 0 ? '6 4' : undefined}
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    d={path(items)}
                  />
                </g>
              ),
          )}
        </svg>
        {points.length > 0 && (
          <i style={{ top: y(points.at(-1)![1]) + '%', left: x(points.at(-1)![0]) + '%' }} />
        )}
        {selected && (
          <span className="plot-tip" style={{ left: Math.min(85, Math.max(15, x(selected[0]))) + '%' }}>
            {fmt(selected[0])} · {fmt(selected[1], 5)}
            {unit}
          </span>
        )}
        {(small ? [x0, x1] : stepTicks(x0, x1)).map((n) => (
          <label className="x-label" key={n} style={{ left: x(n) + '%' }}>
            {small ? (n === x1 ? 'Latest' : fmt(x0, 1) + ' s') : fmt(n)}
          </label>
        ))}
      </div>
      {!small && <small className="axis-name">{axis}</small>}
    </div>
  )
}
export function goToRun() {
  set({ section: 'Training', runId: get().job?.id || get().runId })
}
export function copyText(text: string) {
  void attempt(async () => {
    await navigator.clipboard.writeText(text)
  })
}
