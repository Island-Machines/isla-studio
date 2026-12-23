import { Component, useEffect, type ReactNode } from 'react'
import { getCurrentWindow } from '@tauri-apps/api/window'
import {
  Bot,
  Box,
  ChartNoAxesCombined,
  FolderClosed,
  Gamepad2,
  GraduationCap,
  House,
  LayoutGrid,
  Settings as SettingsIcon,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react'
import {
  get,
  initialize,
  ask,
  attempt,
  notify,
  resetSim,
  saveAll,
  set,
  simControl,
  startSimulation,
  useStudio,
} from './store'
import type { Section, View } from './model'
import { GlobalDialogs } from './ui'
import { Workspace } from './Workspace'
import { Projects, SettingsPage } from './Projects'
import { Training } from './Training'
import { Programs } from './Programs'
import { Devices, Hardware } from './Devices'
import { Home } from './Home'
import { Learn } from './Learn'
import { Drive } from './Drive'

const primary: [Section, LucideIcon][] = [
  ['Home', House],
  ['Learn', GraduationCap],
  ['Workspace', Box],
  ['Drive', Gamepad2],
  ['Devices', Bot],
]
const secondary: [Section, LucideIcon][] = [
  ['Projects', FolderClosed],
  ['Training', ChartNoAxesCombined],
  ['Programs', LayoutGrid],
  ['Settings', SettingsIcon],
]
function Navigation() {
  const section = useStudio((s) => s.section)
  const sim = useStudio((s) => !!s.sim && !s.driving)
  const job = useStudio((s) => !!s.job)
  function link([name, Icon]: [Section, LucideIcon]) {
    const active = section === name
    const inProgress = (name === 'Workspace' && sim) || (name === 'Training' && job)
    return (
      <button
        key={name}
        aria-label={name}
        title={name}
        aria-current={active ? 'page' : undefined}
        className={active ? 'active' : ''}
        onClick={() => set({ section: name })}
      >
        <Icon aria-hidden />
        <span>{name}</span>
        {inProgress && !active && <i title="Active local task" />}
      </button>
    )
  }
  return (
    <aside className="sidebar">
      <div className="brand" aria-label="Island Studio by Island Machines">
        <span>Island Studio</span>
        <small>Island Machines</small>
      </div>
      <nav aria-label="Studio" className="primary-nav">
        {primary.map(link)}
      </nav>
      <div className="grow" />
      <nav aria-label="Manage" className="secondary-nav">
        {secondary.map(link)}
      </nav>
    </aside>
  )
}
function shortcuts(e: KeyboardEvent) {
  if (!get().boot || document.querySelector('dialog[open]')) return
  const save = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's'
  if (save) {
    e.preventDefault()
    e.stopPropagation()
    if (!get().saving) void attempt(saveAll)
    return
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'o') {
    e.preventDefault()
    set({ section: 'Projects' })
  }
  if (e.altKey && ['1', '2', '3', '4'].includes(e.key)) {
    e.preventDefault()
    set({ section: 'Workspace', view: (['Blocks', 'Scene', 'Split', 'Code'] as View[])[Number(e.key) - 1] })
  }
  if (e.altKey && e.key.toLowerCase() === 'h') {
    e.preventDefault()
    set({ expanded: !get().expanded })
  }
  if (e.key === 'F5') {
    e.preventDefault()
    if (get().section !== 'Workspace' || e.repeat) return
    if (e.shiftKey) {
      void attempt(resetSim)
      return
    }
    if (get().sim) void attempt(() => simControl(useStream.getState().frame?.paused ? 'play' : 'pause'))
    else void attempt(() => startSimulation())
  }
}
import { useStream } from './store'
async function interceptClose() {
  const window = getCurrentWindow()
  return window.onCloseRequested(async (e) => {
    const state = get()
    const dirty = Object.keys(state.drafts).length > 0
    if (!dirty && !state.sim && !state.job && !state.terminalOpen) return
    e.preventDefault()
    if (state.dialog) return
    const text = [
      dirty ? 'All modified files will be saved.' : '',
      state.sim ? 'The simulation will stop.' : '',
      state.job ? 'The active Python job will be interrupted.' : '',
      state.terminalOpen ? 'The local terminal will close.' : '',
    ]
      .filter(Boolean)
      .join(' ')
    if (await ask('Close Island Studio?', text, dirty ? 'Save and close' : 'Stop and close')) {
      await attempt(async () => {
        if (dirty) await saveAll()
        await window.destroy()
      })
    }
  })
}

class ScreenBoundary extends Component<{ children: ReactNode }, { error: string }> {
  state = { error: '' }
  static getDerivedStateFromError(e: unknown) {
    return { error: String(e) }
  }
  render() {
    if (this.state.error)
      return (
        <div className="startup">
          <TriangleAlert />
          <h2>This view could not load</h2>
          <p className="wrap">{this.state.error}</p>
          <button onClick={() => this.setState({ error: '' })}>Reopen view</button>
        </div>
      )
    return this.props.children
  }
}
function Screen({ section }: { section: Section }): ReactNode {
  switch (section) {
    case 'Workspace':
      return null
    case 'Home':
      return <Home />
    case 'Learn':
      return <Learn />
    case 'Drive':
      return <Drive />
    case 'Training':
      return <Training />
    case 'Programs':
      return <Programs />
    case 'Projects':
      return <Projects />
    case 'Settings':
      return <SettingsPage />
    case 'Devices':
      return <Devices />
  }
}

export default function App() {
  const ready = useStudio((s) => s.boot?.settings.project)
  const error = useStudio((s) => s.bootError)
  const section = useStudio((s) => s.section)
  const expanded = useStudio((s) => s.expanded)
  useEffect(() => {
    const events = initialize().catch((e) => set({ bootError: String(e) }))
    const close = interceptClose().catch((e) => notify(String(e), true))
    document.addEventListener('keydown', shortcuts, true)
    return () => {
      void events.then((fn) => fn?.())
      void close.then((fn) => fn?.())
      document.removeEventListener('keydown', shortcuts, true)
    }
  }, [])
  if (!ready)
    return (
      <div className="startup">
        {error ? (
          <>
            <TriangleAlert />
            <h2>Studio could not open</h2>
            <p>{error}</p>
            <button onClick={() => location.reload()}>Retry</button>
          </>
        ) : (
          <strong>Island Studio</strong>
        )}
      </div>
    )
  return (
    <div className={'shell' + (expanded ? ' expanded' : '')}>
      <Navigation />
      <main className="surface section-workspace" hidden={section !== 'Workspace'}>
        <ScreenBoundary key={ready}>
          <Workspace />
        </ScreenBoundary>
      </main>
      {section !== 'Workspace' && (
        <main className={'surface section-' + section.toLowerCase()}>
          <ScreenBoundary key={section}>
            <Screen section={section} />
          </ScreenBoundary>
        </main>
      )}
      <Hardware />
      <GlobalDialogs />
    </div>
  )
}
