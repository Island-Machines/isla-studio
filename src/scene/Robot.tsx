import { useEffect, useRef, useState } from 'react'
import { TriangleAlert } from 'lucide-react'
import { Vector3 } from 'three'
import { mesh, loadRig } from '../api'
import { useStream, useData, useTheme } from '../store'
import { humanize, type Layer, type Rig, type Theme } from '../model'
import { createViewport, type Viewport } from './viewport'

export function Robot({
  rig,
  profile,
  live = false,
  selected,
  select,
  layer = 'Assembly',
  grid = true,
  onReady,
  showAxis = false,
  fault,
  still = false,
}: {
  rig: Rig
  profile: string
  live?: boolean
  selected: string | null
  select: (v: string) => void
  layer?: Layer
  grid?: boolean
  onReady?: (v: Viewport | null) => void
  showAxis?: boolean
  fault?: string
  /** Show the robot at rest, whatever is running elsewhere. */
  still?: boolean
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const pin = useRef<HTMLButtonElement>(null)
  const warning = useRef<HTMLButtonElement>(null)
  const axis = useRef<SVGSVGElement>(null)
  const theme = useTheme()
  const { settings } = useData()
  const view = useRef<Viewport | null>(null)
  const [error, setError] = useState('')
  const [software, setSoftware] = useState(false)
  const [ready, setReady] = useState(false)
  const [over, setOver] = useState<string | null>(null)
  const label = over || selected
  const refs = useRef({ fault, label, select, onReady })
  refs.current = { fault, label, select, onReady }
  useEffect(() => {
    const element = canvas.current!
    let closed = false
    let off: (() => void) | undefined
    let move = 0
    setError('')
    setReady(false)
    function place(node: HTMLElement | null, key: string | undefined | null) {
      if (!node || !key) return
      const point = view.current?.pin(key)
      node.hidden =
        !point ||
        point.x < 0 ||
        point.y < 0 ||
        point.x > element.clientWidth ||
        point.y > element.clientHeight
      if (!point || node.hidden) return
      node.style.left = point.x + 'px'
      node.style.top = point.y + 'px'
      node.classList.toggle('flip', point.x > element.clientWidth - 184)
    }
    function overlay() {
      const v = view.current!
      place(pin.current, refs.current.label)
      place(warning.current, refs.current.fault)
      const dirs = [new Vector3(1, 0, 0), new Vector3(0, 1, 0), new Vector3(0, 0, 1)]
      Array.from(axis.current?.querySelectorAll('g') || []).forEach((it, i) => {
        const { x, y } = v.axis(dirs[i])
        const line = it.firstElementChild!,
          text = it.lastElementChild!
        line.setAttribute('x2', String(x * 27))
        line.setAttribute('y2', String(-y * 27))
        text.setAttribute('x', String(x * 41))
        text.setAttribute('y', String(-y * 41 + 4))
      })
    }
    const pose = () => {
      const s = useStream.getState()
      if (still) view.current?.renderPose(null)
      else if (live) view.current?.renderFeedback(s.last)
      else view.current?.renderPose(s.frame)
    }
    mesh(profile)
      .then((raw) => {
        if (closed) return
        const v = createViewport(element, rig, raw, {
          theme,
          selected,
          layer,
          grid,
          resolution: settings.resolution,
          shadows: settings.shadows,
          twin: live,
        })
        view.current = v
        v.overlay(overlay)
        setSoftware(v.software)
        refs.current.onReady?.(v)
        pose()
        off = useStream.subscribe((s, prev) => {
          if (live ? s.last !== prev.last : s.frame !== prev.frame) pose()
        })
        setReady(true)
      })
      .catch((e) => {
        if (!closed) setError(String(e))
      })
    let down = [0, 0]
    const press = (e: PointerEvent) => {
      down = [e.clientX, e.clientY]
    }
    const hover = (e: PointerEvent) => {
      if (move || e.buttons || view.current?.dragging) return
      move = window.setTimeout(() => {
        const key = view.current?.pick(e.clientX, e.clientY) || null
        setOver(key)
        view.current?.hover(key)
        move = 0
      }, 55)
    }
    const leave = () => {
      clearTimeout(move)
      move = 0
      setOver(null)
      view.current?.hover(null)
    }
    const release = (e: PointerEvent) => {
      if (e.button || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return
      const key = view.current?.pick(e.clientX, e.clientY)
      if (key) refs.current.select(key)
    }
    const lost = () => setError('Graphics context lost. Reopen this view to retry.')
    element.addEventListener('pointerdown', press)
    element.addEventListener('pointerup', release)
    element.addEventListener('pointermove', hover)
    element.addEventListener('pointerleave', leave)
    element.addEventListener('webglcontextlost', lost)
    return () => {
      closed = true
      clearTimeout(move)
      off?.()
      element.removeEventListener('pointerdown', press)
      element.removeEventListener('pointerup', release)
      element.removeEventListener('pointermove', hover)
      element.removeEventListener('pointerleave', leave)
      element.removeEventListener('webglcontextlost', lost)
      refs.current.onReady?.(null)
      view.current?.dispose()
      view.current = null
    }
  }, [rig.sha256, profile, theme, live, settings.resolution])
  useEffect(() => {
    view.current?.update({ selected, layer, grid, shadows: settings.shadows })
  }, [selected, layer, grid, settings.shadows, label, fault, showAxis, ready])
  return (
    <>
      <canvas
        className={'robot' + (over ? ' pointing' : '')}
        tabIndex={0}
        aria-label="3D robot. Drag to rotate, scroll to zoom, right-drag to pan. Press Home to reset the camera."
        ref={canvas}
        onKeyDown={(e) => {
          if (e.key === 'Home') view.current?.look('Perspective')
          if (e.key === '+') view.current?.zoom(0.85)
          if (e.key === '-') view.current?.zoom(1.2)
        }}
      />
      {showAxis && (
        <svg className="axis" viewBox="-51 -51 102 102" ref={axis} aria-hidden>
          {['X', 'Y', 'Z'].map((s) => (
            <g key={s} className={'axis-' + s}>
              <line x1="0" y1="0" strokeWidth="1.8" stroke="currentColor" />
              <text textAnchor="middle" fill="currentColor">
                {s}
              </text>
            </g>
          ))}
          <circle r="4" fill="var(--surface)" stroke="var(--text)" />
        </svg>
      )}
      {label && label !== fault && (
        <button ref={pin} onClick={() => select(label)} className={'pin-label ' + (!selected ? 'hover' : '')}>
          {humanize(label)}
        </button>
      )}
      {fault && (
        <button ref={warning} onClick={() => select(fault)} className="pin-label fault">
          <TriangleAlert size={17} />
          {humanize(fault)} fault
        </button>
      )}
      {software && <small className="renderer">Compatibility view</small>}
      {!ready && (
        <div className={'loading ' + (error ? 'inline-error' : '')} role="status">
          {error || 'Loading robot…'}
        </div>
      )}
    </>
  )
}

const images = new Map<string, Promise<string>>()
export function Poster({
  profile,
  theme: given,
  className = '',
}: {
  profile: string
  theme?: Theme
  className?: string
}) {
  const current = useTheme()
  const theme = given || current
  const [path, setPath] = useState('')
  const data = useData()
  useEffect(() => {
    let active = true
    const key = theme + ':' + profile + ':' + data.settings.resolution
    if (!images.has(key)) {
      if (images.size > 10) images.clear()
      const rig = profile === data.project.profile ? Promise.resolve(data.rig) : loadRig(profile)
      images.set(
        key,
        Promise.all([rig, mesh(profile)]).then(([r, raw]) => {
          const el = document.createElement('canvas')
          const v = createViewport(
            el,
            r,
            raw,
            {
              theme,
              resolution: data.settings.resolution === 'compatibility' ? 'compatibility' : 'balanced',
              shadows: true,
              grid: false,
              layer: 'Assembly',
              selected: null,
              twin: false,
            },
            true,
          )
          const url = v.capture()
          v.dispose()
          return url
        }),
      )
    }
    images
      .get(key)!
      .then((s) => {
        if (active) setPath(s)
      })
      .catch(() => {
        images.delete(key)
        if (active) setPath('error')
      })
    return () => {
      active = false
    }
  }, [profile, theme, data.settings.resolution])
  if (path === 'error') return <span>{profile}</span>
  return path ? <img className={'poster ' + className} src={path} draggable="false" alt="" /> : null
}
