import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Box,
  Check,
  ChevronRight,
  Folder,
  FolderOpen,
  Import,
  Plus,
  RefreshCw,
  Settings2,
  Trash2,
} from 'lucide-react'
import {
  ask,
  attempt,
  load,
  navigate,
  notify,
  openProject,
  preferences,
  set,
  useData,
  useStudio,
} from './store'
import { call, chooseDir, filePick } from './api'
import type { Profile, Settings, Startup, Theme } from './model'
import { Field, Head, IconButton, InfoRows, LinkButton, Tabs, Tag } from './ui'
import { Poster } from './scene/Robot'

function Preview({ profile }: { profile: Profile }) {
  return (
    <section className="model-preview">
      <div className="preview-stage">
        <Poster profile={profile.id} />
      </div>
      <h2>{profile.name}</h2>
      <p>
        {profile.maker}
        <span className="dot-divider" />v{profile.version}
      </p>
    </section>
  )
}
function NewProject({ cancel }: { cancel: () => void }) {
  const data = useData()
  const [name, setName] = useState('')
  const [id, setId] = useState(data.project.profile)
  const [template, setTemplate] = useState('blocks')
  const [path, setPath] = useState('')
  const [busy, setBusy] = useState(false)
  const profile = data.profiles.find((p) => p.id === id)!
  return (
    <>
      <Head title="New project" subtitle="On this computer">
        <button onClick={cancel}>Cancel</button>
      </Head>
      <form
        className="project-form"
        onSubmit={(e) => {
          e.preventDefault()
          if (busy) return
          if (!name.trim()) return notify('Type a project name first.')
          setBusy(true)
          void attempt(() =>
            openProject('create', { name: name.trim(), profile: id, parent: path || null, template }),
          ).finally(() => setBusy(false))
        }}
      >
        <div className="page scroll two-column project-create">
          <div className="stack">
            <Field label="Project name">
              <input
                value={name}
                autoFocus
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={70}
                placeholder="Project name"
              />
            </Field>
            <Field label="Robot profile">
              <select
                value={id}
                onChange={(e) => {
                  setId(e.target.value)
                  setTemplate('blocks')
                }}
              >
                {data.profiles.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}　/　{p.version}
                  </option>
                ))}
              </select>
            </Field>
            <LinkButton onClick={() => set({ section: 'Settings', settingsPage: 'Robot profiles' })}>
              Manage profiles in Settings
            </LinkButton>
            <Field label="Save in">
              <button
                type="button"
                className="input-button"
                title={path || data.home + '/Projects'}
                onClick={() =>
                  void attempt(async () => {
                    const v = await chooseDir('Save project in')
                    if (v) setPath(v)
                  })
                }
              >
                <Folder />
                <span className="truncate">{path || data.home + '/Projects'}</span>
                <ChevronRight />
              </button>
            </Field>
            <Field label="Start with">
              <select value={template} onChange={(e) => setTemplate(e.target.value)}>
                <option value="blocks">Blocks</option>
                <option value="python">Python program</option>
                <option value="empty">Motor control in Python (advanced)</option>
                {id === 'luma-1' && <option value="reach">Example: train an arm to reach (advanced)</option>}
              </select>
            </Field>
          </div>
          <Preview profile={profile} />
        </div>
        <footer className="action-bar">
          <p>Simulation is available offline.</p>
          <button className="primary" aria-disabled={busy || !name.trim()}>
            <Plus />
            Create project
          </button>
        </footer>
      </form>
    </>
  )
}

export function Projects() {
  const [isNew, create] = useState(false)
  const { recent, project, profiles, settings } = useData()
  const isSim = useStudio((s) => s.sim)
  if (isNew) return <NewProject cancel={() => create(false)} />
  return (
    <>
      <Head title="Projects" subtitle="On this computer">
        <button
          onClick={() =>
            void attempt(async () => {
              const path = await chooseDir('Open Island Studio project')
              if (path) await openProject('open', { path })
            })
          }
        >
          <FolderOpen />
          Open folder
        </button>
        <button className="primary" onClick={() => create(true)}>
          <Plus />
          New project
        </button>
      </Head>
      <div className="page scroll two-column">
        <div className="stack">
          <h2>Recent projects</h2>
          {!!isSim && <p>Reset the simulation in Workspace to switch projects.</p>}
          <div className="list">
            {recent.map(({ project: p, path }) => (
              <button
                key={path}
                title={path}
                onClick={() =>
                  path === settings.project
                    ? navigate('Workspace')
                    : void attempt(() => openProject('open', { path }))
                }
              >
                <Folder size={23} />
                <div className="grow stack-tight">
                  <strong className="truncate">{p.name}</strong>
                  <small className="truncate">{path}</small>
                </div>
                {path === settings.project ? <Tag tone="good">Open</Tag> : <ChevronRight />}
              </button>
            ))}
          </div>
        </div>
        <Preview profile={profiles.find((p) => p.id === project.profile)!} />
      </div>
    </>
  )
}

function ThemeChoice({ theme }: { theme: Theme }) {
  const { project, settings } = useData()
  const isLight = theme === 'default'
  const active = theme === settings.theme
  return (
    <button
      className={'choice ' + (active ? 'chosen' : '')}
      aria-pressed={active}
      onClick={() => void attempt(() => preferences({ theme }))}
    >
      <div data-theme={theme} className="miniature" aria-hidden="true">
        <div className="mini-nav">
          <b>Island Studio</b>
          {['Home', 'Learn', 'Workspace', 'Drive'].map((e) => (
            <span key={e}>{e}</span>
          ))}
        </div>
        <div className="mini-heading">
          <b>{project.name}</b>
          <span>Blocks　　 Scene　　 Code</span>
        </div>
        <div className="mini-stage">
          <Poster profile={project.profile} theme={theme} />
          <span>Run</span>
        </div>
        <div className="mini-bar">Hardware</div>
      </div>
      <div className="choice-caption row">
        <span aria-hidden="true" className="radio" />
        <div className="stack-tight grow">
          <strong>{isLight ? 'Light' : 'Dark'}</strong>
          <small>{isLight ? 'For bright rooms' : 'Island Machines'}</small>
        </div>
        {active && (
          <Tag>
            <Check /> Active
          </Tag>
        )}
      </div>
    </button>
  )
}
function Profiles() {
  const { profiles } = useData()
  const [active, select] = useState(profiles[0].id)
  const p = profiles.find((i) => i.id === active)!
  async function install() {
    const path = await chooseDir('Select a trusted profile folder')
    if (!path) return
    if (
      !(await ask(
        'Install this robot profile?',
        path +
          '\n\nA profile supplies MuJoCo geometry and model data. Only install packages from a source you trust.',
        'Install profile',
      ))
    )
      return
    load(await call<Startup>('install', { path }))
    notify('Profile installed. Select it when creating a project.')
  }
  return (
    <div className="two-column">
      <div className="stack">
        <div className="row between">
          <h2>Installed profiles</h2>
          <button onClick={() => void attempt(install)}>
            <Import />
            Import
          </button>
        </div>
        <div className="list">
          {profiles.map((item) => (
            <button
              className={active === item.id ? 'active' : ''}
              key={item.id}
              onClick={() => select(item.id)}
            >
              <Box />
              <strong className="grow">{item.name}</strong>
              <small>v{item.version}</small>
            </button>
          ))}
        </div>
        <p>{p.description}</p>
        {p.assumed.length > 0 && (
          <>
            <h3>Simulation assumptions</h3>
            <ul className="notes">
              {p.assumed.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </>
        )}
      </div>
      <Preview profile={p} />
    </div>
  )
}
function Environment() {
  const { settings, interpreter } = useData()
  const [versions, setVersions] = useState<{ python: string; mujoco: string } | null>(null)
  const [error, setError] = useState('')
  async function probe() {
    setVersions(null)
    setError('')
    try {
      setVersions(await call('probe'))
    } catch (e) {
      setError(String(e))
    }
  }
  useEffect(() => {
    if (!settings.python) void probe()
  }, [settings.python])
  return (
    <div className="two-column">
      <div className="stack">
        <h2>Editor</h2>
        <Field label={'Font size · ' + settings.font_size + ' px'}>
          <select
            value={settings.font_size}
            onChange={(e) => void attempt(() => preferences({ font_size: Number(e.target.value) }))}
          >
            {[12, 14, 15, 16, 17, 18, 19, 20, 22, 24, 26, 28].map((n) => (
              <option key={n} value={n}>
                {n} px
              </option>
            ))}
          </select>
        </Field>
        <h2>Python</h2>
        <p>
          Simulation and jobs use this interpreter. For custom libraries, choose an environment with MuJoCo
          and NumPy installed.
        </p>
        <button
          className="input-button"
          title={interpreter}
          onClick={() =>
            void attempt(async () => {
              const path = await filePick('Select a trusted Python interpreter')
              if (
                path &&
                (await ask(
                  'Use this Python executable?',
                  path + '\n\nThis executable will run code under your account.',
                  'Use interpreter',
                ))
              ) {
                await preferences({ python: path })
                setVersions(null)
                setError('')
              }
            })
          }
        >
          <FolderOpen />
          <span className="truncate">{interpreter}</span>
        </button>
        <div className="row">
          <button onClick={() => void probe()}>
            <RefreshCw />
            Check environment
          </button>
          {settings.python && (
            <button onClick={() => void attempt(() => preferences({ python: '' }))}>Use default</button>
          )}
        </div>
        {versions && (
          <InfoRows
            items={[
              ['Python', versions.python],
              ['MuJoCo', versions.mujoco],
            ]}
          />
        )}
        {error && <div className="inline-error">{error}</div>}
      </div>
      <div className="stack">
        <h2>Run presets</h2>
        {settings.templates.length === 0 ? (
          <p>No saved presets. Save a configuration from New run to reuse it here.</p>
        ) : (
          settings.templates.map((v, i) => (
            <div key={i} className="row between">
              <div className="stack-tight">
                <b>{v.name}</b>
                <small>{v.entry}</small>
              </div>
              <IconButton
                label={'Remove ' + v.name}
                icon={Trash2}
                onClick={() =>
                  void attempt(() => preferences({ templates: settings.templates.filter((_, n) => n !== i) }))
                }
              />
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export function SettingsPage() {
  const tabs = ['Appearance', 'Editor and Python', 'Robot profiles', 'Shortcuts'] as const
  const page = useStudio((s) => s.settingsPage)
  const choose = (settingsPage: (typeof tabs)[number]) => set({ settingsPage })
  const { settings } = useData()
  return (
    <>
      <Head title="Settings" subtitle="Island Studio" />
      <Tabs label="Settings" items={tabs} active={page} onChange={choose} />
      <div className="page scroll">
        {page === 'Appearance' ? (
          <div className="stack appearance">
            <h2>Theme</h2>
            <p>Choose how Island Studio looks on this computer.</p>
            <div className="theme-grid">
              <ThemeChoice theme="default" />
              <ThemeChoice theme="futuristic" />
            </div>
            <div className="graphics row">
              <Settings2 />
              <strong>Graphics</strong>
              <select
                aria-label="Graphics quality"
                value={settings.resolution}
                onChange={(e) =>
                  void attempt(() => preferences({ resolution: e.target.value as Settings['resolution'] }))
                }
              >
                <option value="economy">Performance</option>
                <option value="balanced">Balanced</option>
                <option value="high">High resolution</option>
                <option value="compatibility">Compatibility · CPU</option>
              </select>
              {settings.resolution !== 'compatibility' && (
                <label className="row">
                  <input
                    type="checkbox"
                    checked={settings.shadows}
                    onChange={(e) => void attempt(() => preferences({ shadows: e.target.checked }))}
                  />
                  Ground shadow
                </label>
              )}
            </div>
          </div>
        ) : page === 'Editor and Python' ? (
          <Environment />
        ) : page === 'Robot profiles' ? (
          <Profiles />
        ) : (
          <div className="shortcut-list stack">
            <h2>Keyboard and camera</h2>
            <InfoRows
              items={[
                ['Save modified files', 'Ctrl / ⌘ + S'],
                ['Run or pause simulation', 'F5'],
                ['Reset simulation', 'Shift + F5'],
                ['Blocks, scene, split and code views', 'Alt + 1, 2, 3 or 4'],
                ['Drive: steer', 'W, A, D or arrow keys'],
                ['Drive: stop', 'Space'],
                ['Hardware panel', 'Alt + H'],
                ['Projects', 'Ctrl / ⌘ + O'],
                ['Find in the editor', 'Ctrl / ⌘ + F'],
                ['Rotate camera', 'Drag'],
                ['Pan camera', 'Right-drag'],
                ['Zoom', 'Scroll or + / −'],
                ['Reset focused camera', 'Home'],
              ]}
            />
            <button onClick={() => navigate('Workspace')}>
              Workspace
              <ArrowRight />
            </button>
          </div>
        )}
      </div>
    </>
  )
}
