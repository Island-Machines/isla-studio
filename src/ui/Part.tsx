// One part on the board: what it does right now, its pins, and a way to touch it while the simulator runs.
import { IconPlugConnected, IconTrash } from '@tabler/icons-react'
import { type CSSProperties, useEffect, useState } from 'react'
import type { Part as Def, Kind, PartUse } from '../shared/format.ts'
import { fits, pinList } from '../shared/generate.ts'
import type { Reading } from '../sim/bench.ts'
import { isInput } from '../sim/bench.ts'
import { IconButton, Text } from './kit.tsx'
import { setInput } from './sim.ts'
import { boardOf, editPart, inputOf, removePart, set, useStore } from './store.ts'

export function Glyph({
  kind,
  value = 0,
  color,
  share = 0,
}: {
  kind: Kind
  value?: number
  color?: [number, number, number]
  share?: number
}) {
  const on = Math.min(1, Math.abs(value) / 100)
  const shapes: Record<Kind, React.ReactNode> = {
    light: (
      <>
        <path d="M14 34h16M19 34v7M25 34v5M14 34V20a8 8 0 0 1 16 0v14" />
        <path className="lit" style={{ opacity: on }} d="M14 34V20a8 8 0 0 1 16 0v14z" />
      </>
    ),
    rgb: (
      <>
        <path d="M14 34h16M16 34v7M20 34v5M24 34v7M28 34v5M14 34V20a8 8 0 0 1 16 0v14" />
        <path
          style={{
            fill: color ? `rgb(${color.map((c) => c * 2.55).join(' ')})` : 'none',
            opacity: color && Math.max(...color) > 0 ? 1 : 0,
            stroke: 'none',
          }}
          d="M14.7 33.3V20a7.3 7.3 0 0 1 14.6 0v13.3z"
        />
      </>
    ),
    sound: (
      <>
        <path d="M9 18h7l8-7v22l-8-7H9z" />
        <path className={value ? 'signal' : 'faint'} d="M29 17a7 7 0 0 1 0 10M33 13a13 13 0 0 1 0 18" />
      </>
    ),
    servo: (
      <>
        <path d="M8 24h28v14H8zM5 29h3M36 29h3" />
        <g style={{ rotate: `${value - 90}deg`, transformOrigin: '22px 20px' }}>
          <path className="signal" d="M22 20V6" strokeWidth={3} />
        </g>
        <circle cx="22" cy="20" r="4" />
      </>
    ),
    motor: (
      <>
        <circle cx="22" cy="22" r="14" />
        <g
          className="spin"
          style={{
            animationDuration: value ? `${Math.max(0.25, 40 / Math.abs(value))}s` : '0s',
            animationDirection: value < 0 ? 'reverse' : 'normal',
            transformOrigin: '22px 22px',
          }}
        >
          <path className={value ? 'signal' : ''} d="M22 11v22M11 22h22" />
        </g>
        <circle cx="22" cy="22" r="3" />
      </>
    ),
    output: (
      <>
        <path d="M4 28h9M31 28h9" />
        <circle cx="15" cy="28" r="2" />
        <circle cx="29" cy="28" r="2" />
        <path className={value ? 'signal' : ''} d={value ? 'M16.5 28h11' : 'M16.7 27 27 17'} />
      </>
    ),
    screen: <path d="M4 12h36v20H4zM9 18h2M14 18h2M19 18h2M24 18h2M9 25h2M14 25h2" />,
    button: (
      <>
        <path d="M8 24h28v12H8z" />
        <path className={value ? 'signal' : ''} d={value ? 'M14 24v-4h16v4' : 'M14 24v-9h16v9'} />
      </>
    ),
    digital: (
      <>
        <path d="M5 22s6-10 17-10 17 10 17 10-6 10-17 10S5 22 5 22z" />
        <circle className={value ? 'lit' : ''} cx="22" cy="22" r="5" />
      </>
    ),
    analog: (
      <>
        <path d="M9 31a16 16 0 1 1 26 0" />
        <g style={{ rotate: `${-128 + 256 * share}deg`, transformOrigin: '22px 22px' }}>
          <path className="signal" d="M22 22V10" />
        </g>
        <circle cx="22" cy="22" r="2.5" />
      </>
    ),
    distance: (
      <>
        <path d="M4 13h36v18H4z" />
        <circle cx="13.5" cy="22" r="5.5" />
        <circle cx="30.5" cy="22" r="5.5" />
      </>
    ),
    other: <path d="M12 12h20v20H12zM12 18H7M12 26H7M32 18h5M32 26h5M18 12V7M26 12V7M18 32v5M26 32v5" />,
  }
  return (
    <svg className="glyph" viewBox="0 0 44 44" aria-hidden>
      {shapes[kind]}
    </svg>
  )
}

/** The state of a part in words */
export function valueText(def: Def, r: Reading | undefined) {
  const v = r?.value ?? 0
  const round = Math.abs(v) >= 100 ? Math.round(v) : Math.round(v * 10) / 10
  switch (def.kind) {
    case 'light':
      return v <= 0 ? 'Off' : v >= 99.5 ? 'On' : `${Math.round(v)} %`
    case 'rgb':
      return r?.color && Math.max(...r.color) > 0 ? r.color.map((c) => `${c} %`).join('  ') : 'Off'
    case 'sound':
      return v ? `${Math.round(v)} Hz` : 'Quiet'
    case 'output':
      return v ? 'On' : 'Off'
    case 'motor':
      return v ? `${Math.round(v)} %` : 'Stopped'
    case 'button':
      return v ? 'Pressed' : 'Released'
    case 'digital':
      return v ? 'Yes' : 'No'
    case 'screen':
    case 'other':
      return ''
    default:
      return `${round} ${def.unit ?? ''}`.trim()
  }
}

function Control({ use, def }: { use: PartUse; def: Def }) {
  const value = useStore((s) => inputOf(use, s))
  if (def.kind === 'button') {
    const press = (v: number) => () => setInput(use.id, v)
    return (
      <button
        type="button"
        className="press"
        onPointerDown={press(1)}
        onPointerUp={press(0)}
        onPointerLeave={(e) => e.buttons && press(0)()}
        onKeyDown={(e) => [' ', 'Enter'].includes(e.key) && !e.repeat && press(1)()}
        onKeyUp={press(0)}
        onBlur={press(0)}
      >
        Hold to press
      </button>
    )
  }
  if (def.kind === 'digital')
    return (
      <label className="switch">
        <input
          type="checkbox"
          role="switch"
          checked={value > 0}
          onChange={(e) => setInput(use.id, e.target.checked ? 1 : 0)}
        />
        <i />
        {value > 0 ? 'It sees something' : 'It sees nothing'}
      </label>
    )
  const [min, max] = [def.min ?? 0, def.max ?? 100]
  return (
    <input
      className="slider"
      type="range"
      aria-label={`${use.name}${def.unit ? ` in ${def.unit}` : ''}`}
      min={min}
      max={max}
      step={max - min > 20 ? 1 : 0.1}
      value={value}
      style={{ '--at': `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
      onChange={(e) => setInput(use.id, Number(e.target.value))}
    />
  )
}

function Pins({ use, def, fixed }: { use: PartUse; def: Def; fixed: boolean }) {
  const board = useStore(boardOf)!
  const list = pinList(board)
  const entries = Object.entries(def.pins)
  return (
    <div className="part-pins">
      {entries.map(([key, need]) => {
        const now = use.pins[key] ?? ''
        const name = entries.length > 1 ? need.name : 'Pin'
        if (fixed)
          return (
            <span key={key} className="chip">
              {name} <b>{now}</b>
            </span>
          )
        const change = (v: string) => editPart(use.id, { pins: { ...use.pins, [key]: v } })
        if (!list.length)
          return (
            <label key={key} className="chip">
              {name}{' '}
              <Text
                value={now}
                onChange={(e) => change(e.target.value.trim())}
                aria-label={`${use.name}: ${name}`}
              />
            </label>
          )
        const options = list.filter((p) => fits(p, need.needs)).map((p) => p.label)
        if (!options.includes(now)) options.unshift(now)
        return (
          <label key={key} className="chip">
            {name}
            <select value={now} onChange={(e) => change(e.target.value)} aria-label={`${use.name}: ${name}`}>
              {options.map((o) => (
                <option key={o} value={o}>
                  {o || 'none'}
                </option>
              ))}
            </select>
          </label>
        )
      })}
    </div>
  )
}

/** The name of a part. It becomes part of the program when you leave the field. */
function Name({ use, onRename }: { use: PartUse; onRename: (name: string) => void }) {
  const [text, setText] = useState(use.name)
  useEffect(() => setText(use.name), [use.name])
  const done = () =>
    text.trim() && text.trim() !== use.name ? onRename(text.trim().slice(0, 60)) : setText(use.name)
  return (
    <input
      className="part-name"
      value={text}
      aria-label="Name of this part"
      spellCheck={false}
      onChange={(e) => setText(e.target.value)}
      onBlur={done}
      onKeyDown={(e) =>
        e.key === 'Enter' ? e.currentTarget.blur() : e.key === 'Escape' && setText(use.name)
      }
    />
  )
}

export default function Part({
  use,
  def,
  reading,
  real,
  fixed,
  onRename,
}: {
  use: PartUse
  def: Def
  reading?: Reading
  /** On a real board Studio cannot see the values */ real: boolean
  fixed: boolean
  onRename: (name: string) => void
}) {
  const start = useStore((s) => inputOf(use, s))
  const input = isInput(def.kind)
  // The eyes of a robot see the walls of its world, so there is nothing to set by hand.
  const seen = useStore((s) => s.scene?.senses[use.id])
  const now: Reading =
    reading ??
    (seen === undefined ? { value: input || def.kind === 'servo' ? start : 0 } : { value: seen, fixed: true })
  const shown = input && !now.fixed ? { ...now, value: start } : now
  const [open, setOpen] = useState(false)
  // The light on a board is soldered on. The parts of a robot are not: somebody has to connect them.
  const board = boardOf()
  const wiring = (board?.weakPins && def.weakWiring) || def.wiring
  const connect = wiring && (!fixed || !!board?.robot)
  const share = (shown.value - (def.min ?? 0)) / ((def.max ?? 100) - (def.min ?? 0))
  return (
    <li
      className="part"
      onPointerEnter={() => set({ part: use.id })}
      onPointerLeave={() => set({ part: undefined })}
      onFocus={() => set({ part: use.id })}
    >
      <Glyph kind={def.kind} value={real ? 0 : shown.value} color={shown.color} share={share} />
      <div className="part-body">
        <div className="part-head">
          {fixed ? <span className="part-name">{use.name}</span> : <Name use={use} onRename={onRename} />}
          {!real && <output>{valueText(def, shown)}</output>}
          {connect && (
            <IconButton
              icon={IconPlugConnected}
              label={`How to connect ${use.name}`}
              on={open}
              onClick={() => setOpen(!open)}
            />
          )}
          {!fixed && (
            <IconButton icon={IconTrash} label={`Remove ${use.name}`} onClick={() => removePart(use.id)} />
          )}
        </div>
        {def.kind === 'screen' && !real && (
          <pre className="lcd">
            {[0, 1].map((i) => (shown.text?.[i] ?? '').slice(0, 16).padEnd(16)).join('\n')}
          </pre>
        )}
        {input && !real && !now.fixed && <Control use={use} def={def} />}
        {(!fixed || real || open) && <Pins use={use} def={def} fixed={fixed} />}
        {open && <p className="part-wiring">{wiring}</p>}
      </div>
    </li>
  )
}
