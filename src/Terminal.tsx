import { useEffect, useRef } from 'react'
import { Terminal } from '@xterm/xterm'
import { FitAddon } from '@xterm/addon-fit'
import '@xterm/xterm/css/xterm.css'
import { call } from './api'
import { listen } from '@tauri-apps/api/event'
import { attempt, fail, get, useTheme } from './store'
import type { Theme } from './model'

function palette(theme: Theme) {
  return theme === 'default'
    ? { foreground: '#172536', background: '#ffffff', cursor: '#075eed', selectionBackground: '#b4d2ff' }
    : { foreground: '#f2f2f2', background: '#050505', cursor: '#ff2b2b', selectionBackground: '#7d2e2e' }
}
type TermPacket = { id: string; data: { bytes?: string; exit?: number | null } }
export default function ShellPane() {
  const div = useRef<HTMLDivElement>(null)
  const term = useRef<Terminal | null>(null)
  const theme = useTheme()
  useEffect(() => {
    const id = String(performance.now())
    const t = new Terminal({
      theme: palette(theme),
      fontFamily: '"JetBrains Mono Variable",monospace',
      fontSize: 14,
      scrollback: 2000,
      allowProposedApi: false,
    })
    const fit = new FitAddon()
    t.loadAddon(fit)
    t.open(div.current!)
    fit.fit()
    term.current = t
    let active = true
    let ready = false
    const observer = new ResizeObserver(() => {
      if (div.current?.clientWidth) fit.fit()
    })
    observer.observe(div.current!)
    const subscribe = listen<TermPacket>('terminal-data', ({ payload: p }) => {
      if (!active || p.id !== id) return
      if (p.data.bytes) t.write(Uint8Array.from(atob(p.data.bytes), (c) => c.charCodeAt(0)))
      if ('exit' in p.data) {
        ready = false
        t.writeln('\r\nLocal shell closed. Reopen Terminal to start a session.')
      }
    })
    const startup = subscribe
      .then(async () => {
        if (!active) return
        await call('terminal', {
          op: 'open',
          id,
          cols: t.cols,
          rows: t.rows,
          path: get().boot!.settings.project,
        })
        ready = active
        if (ready) t.focus()
      })
      .catch(fail)
    t.onData((input) => {
      if (ready) void attempt(() => call('terminal', { op: 'write', id, input }))
    })
    t.onResize(({ rows, cols }) => {
      if (ready) void attempt(() => call('terminal', { op: 'resize', id, rows, cols }))
    })
    return () => {
      active = false
      ready = false
      term.current = null
      void subscribe.then((off) => off())
      void startup.then(() => call('terminal', { op: 'close', id })).catch(() => {})
      observer.disconnect()
      t.dispose()
    }
  }, [])
  useEffect(() => {
    if (term.current) term.current.options.theme = palette(theme)
  }, [theme])
  return <div className="shell-pane" ref={div} />
}
