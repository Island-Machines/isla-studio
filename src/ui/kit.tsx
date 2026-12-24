// The controls every screen is made of. One look and one behaviour for each kind.
import { type Icon, IconX } from '@tabler/icons-react'
import { type ComponentProps, type CSSProperties, type ReactNode, useEffect, useId, useRef } from 'react'

export type { Icon }

interface ButtonProps extends ComponentProps<'button'> {
  icon?: Icon
  tone?: 'signal' | 'plain' | 'quiet' | 'bad'
  busy?: boolean
}
export function Button({ icon: I, tone = 'plain', busy, children, className = '', ...rest }: ButtonProps) {
  return (
    <button type="button" className={`button ${tone} ${className}`} aria-busy={busy || undefined} {...rest}>
      {busy ? <i className="spinner" /> : I && <I size={17} stroke={1.7} aria-hidden />}
      {children && <span>{children}</span>}
    </button>
  )
}
/** A button with a picture only. The label shows as a tip and is read aloud. */
export function IconButton({
  icon: I,
  label,
  on,
  className = '',
  ...rest
}: ComponentProps<'button'> & { icon: Icon; label: string; on?: boolean }) {
  return (
    <button
      type="button"
      className={`icon-button ${className}`}
      title={label}
      aria-label={label}
      aria-pressed={on}
      {...rest}
    >
      <I size={18} stroke={1.7} aria-hidden />
    </button>
  )
}

export function Field({
  label,
  hint,
  bad,
  children,
}: {
  label: string
  hint?: ReactNode
  bad?: string
  children: ReactNode
}) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {bad ? <span className="field-bad">{bad}</span> : hint && <span className="field-hint">{hint}</span>}
    </label>
  )
}
export const Text = (props: ComponentProps<'input'>) => (
  <input
    type="text"
    spellCheck={false}
    autoComplete="off"
    {...props}
    className={`input ${props.className ?? ''}`}
  />
)

export function Select<T extends string>({
  value,
  options,
  onChange,
  ...rest
}: { value: T; options: { value: T; text: string; group?: string }[]; onChange: (v: T) => void } & Omit<
  ComponentProps<'select'>,
  'onChange' | 'value'
>) {
  const groups = [...new Set(options.map((o) => o.group ?? ''))]
  const list = (g: string) =>
    options
      .filter((o) => (o.group ?? '') === g)
      .map((o) => (
        <option key={o.value} value={o.value}>
          {o.text}
        </option>
      ))
  return (
    <select
      {...rest}
      className={`select ${rest.className ?? ''}`}
      value={value}
      onChange={(e) => onChange(e.target.value as T)}
    >
      {groups.map((g) =>
        g ? (
          <optgroup key={g} label={g}>
            {list(g)}
          </optgroup>
        ) : (
          list(g)
        ),
      )}
    </select>
  )
}
export function Segments<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T
  options: { value: T; text: string; icon?: Icon }[]
  onChange: (v: T) => void
  label: string
}) {
  const name = useId()
  return (
    <div className="segments" role="radiogroup" aria-label={label}>
      {options.map(({ value: v, text, icon: I }) => (
        <label key={v} data-on={v === value || undefined}>
          <input type="radio" name={name} checked={v === value} onChange={() => onChange(v)} />
          {I && <I size={16} stroke={1.7} aria-hidden />}
          {text}
        </label>
      ))}
    </div>
  )
}

/** A window above the others. The browser keeps the focus inside and closes it with Escape. */
export function Dialog({
  title,
  children,
  foot,
  onClose,
  wide,
}: {
  title: string
  children: ReactNode
  foot?: ReactNode
  onClose: () => void
  wide?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const d = ref.current!
    if (!d.open) d.showModal()
  }, [])
  return (
    <dialog
      ref={ref}
      className={`dialog ${wide ? 'wide' : ''}`}
      aria-labelledby={id}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onMouseDown={(e) => e.target === ref.current && onClose()}
    >
      <header>
        <h2 id={id}>{title}</h2>
        <IconButton icon={IconX} label="Close" onClick={onClose} />
      </header>
      <div className="dialog-body">{children}</div>
      {foot && <footer>{foot}</footer>}
    </dialog>
  )
}

export interface MenuItem {
  text: string
  icon?: Icon
  /** A drawing instead of an icon */
  picture?: ReactNode
  hint?: string
  on?: boolean
  bad?: boolean
  run: () => void
}
/** A button that opens a list. Uses the browser's own popover, so nothing can cut it off. */
export function Menu({
  button,
  items,
  label,
  className = '',
  align = 'left',
}: {
  button: ReactNode
  items: (MenuItem | string | undefined | false)[]
  label: string
  className?: string
  align?: 'left' | 'right'
}) {
  const id = useId().replace(/\W/g, '')
  const list = useRef<HTMLDivElement>(null)
  const anchor = `--menu-${id}`
  const move = (e: React.KeyboardEvent) => {
    const all = [...list.current!.querySelectorAll<HTMLElement>('[role=menuitem]')]
    const at = all.indexOf(document.activeElement as HTMLElement)
    const next = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: all.length - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    all[(next + all.length) % all.length]?.focus()
  }
  return (
    <>
      <button
        type="button"
        className={`menu-button ${className}`}
        popoverTarget={id}
        style={{ anchorName: anchor } as CSSProperties}
        aria-haspopup="menu"
        aria-label={label}
        title={label}
      >
        {button}
      </button>
      <div
        ref={list}
        id={id}
        popover="auto"
        role="menu"
        aria-label={label}
        className="menu"
        data-align={align}
        style={{ positionAnchor: anchor } as CSSProperties}
        onKeyDown={move}
        onToggle={(e) =>
          e.newState === 'open' && list.current?.querySelector<HTMLElement>('[role=menuitem]')?.focus()
        }
      >
        {items.map((item, i) =>
          !item ? null : typeof item === 'string' ? (
            <p key={i}>{item}</p>
          ) : (
            <button
              key={i}
              type="button"
              role="menuitem"
              data-on={item.on || undefined}
              aria-current={item.on || undefined}
              data-bad={item.bad || undefined}
              onClick={() => {
                list.current?.hidePopover()
                item.run()
              }}
            >
              {item.picture ??
                (item.icon ? <item.icon size={17} stroke={1.7} aria-hidden /> : <i className="dot" />)}
              <span>
                {item.text}
                {item.hint && <small>{item.hint}</small>}
              </span>
            </button>
          ),
        )}
      </div>
    </>
  )
}

export function Empty({
  title,
  children,
  action,
}: {
  title: string
  children?: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      {children && <p>{children}</p>}
      {action}
    </div>
  )
}

/** The line between two areas. Drag it, or move it with the arrow keys. */
export function Splitter({
  upright,
  value,
  min,
  max,
  onChange,
  label,
}: {
  upright?: boolean
  value: number
  min: number
  max: number
  onChange: (v: number) => void
  label: string
}) {
  const clamp = (v: number) => Math.round(Math.min(max, Math.max(min, v)))
  return (
    <div
      className={`splitter ${upright ? 'upright' : ''}`}
      role="separator"
      tabIndex={0}
      aria-label={label}
      aria-orientation={upright ? 'vertical' : 'horizontal'}
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      onPointerDown={(e) => {
        const from = upright ? e.clientX : e.clientY
        const target = e.currentTarget
        target.setPointerCapture(e.pointerId)
        target.onpointermove = (m) => onChange(clamp(value + from - (upright ? m.clientX : m.clientY)))
        target.onpointerup = () => (target.onpointermove = null)
      }}
      onKeyDown={(e) => {
        const step = { ArrowLeft: 20, ArrowUp: 20, ArrowRight: -20, ArrowDown: -20 }[e.key]
        if (step) onChange(clamp(value + step))
      }}
    />
  )
}
