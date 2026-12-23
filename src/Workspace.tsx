import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties } from 'react'
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  CirclePause,
  CodeXml,
  Copy,
  Ellipsis,
  FilePenLine,
  RefreshCw,
  Trash2,
  FilePlus2,
  FileText,
  FolderClosed,
  FolderOpen,
  Maximize2,
  Minimize2,
  Mountain,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Save,
  SlidersHorizontal,
  Square,
  StepForward,
  Terminal,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { call } from './api'
import { angle, degrees, fmt, humanize, scenes, type Layer, type Scene, type View } from './model'
import {
  ask,
  attempt,
  chooseFile,
  edit,
  get,
  load,
  navigate,
  notify,
  refreshFiles,
  resetSim,
  saveAll,
  set,
  simControl,
  startJob,
  startSimulation,
  stopJob,
  trusted,
  useData,
  useStream,
  useStudio,
  usesBlocks,
  unless,
} from './store'
import { LessonBar } from './Learn'
import { quickProject } from './Home'
import { Dialog, Field, Head, IconButton, InfoRows, Menu, Tabs, Tag } from './ui'
import { Robot } from './scene/Robot'
import type { CameraName, CameraState, Viewport } from './scene/viewport'
import type { Startup } from './model'

const ShellPane = lazy(() => import('./Terminal'))
const CodeEditor = lazy(() => import('./CodeEditor'))
const BlockEditor = lazy(() => import('./BlockEditor'))
const views: View[] = ['Blocks', 'Scene', 'Split', 'Code']
const cameras: CameraName[] = ['Perspective', 'Front', 'Left', 'Right', 'Back', 'Top']

function Files() {
  const [show, setShow] = useState(false)
  const [newFile, setNew] = useState('')
  const { files } = useData()
  const active = useStudio((s) => s.activeFile)
  const drafts = useStudio((s) => s.drafts)
  const paths = Object.keys(files).sort()
  return (
    <>
      <header className="row between">
        <b>Files</b>
        <div className="row">
          <IconButton
            icon={RefreshCw}
            label="Refresh files"
            onClick={() => void attempt(() => refreshFiles())}
          />
          <IconButton
            label="New file"
            icon={FilePlus2}
            onClick={() => {
              setNew('')
              setShow(true)
            }}
          />
        </div>
      </header>
      <div className="file-list">
        {paths.map((file) => (
          <button
            key={file}
            className={file === active ? 'active' : ''}
            onClick={() => chooseFile(file)}
            title={file}
          >
            {file.endsWith('.py') ? <CodeXml /> : <FileText />}
            <span className="truncate">{file}</span>
            {file in drafts && <i />}
          </button>
        ))}
      </div>
      {show && (
        <Dialog
          title="New file"
          accept="Create file"
          close={() => setShow(false)}
          disabled={!newFile.trim() && 'Type a file name first.'}
          submit={async () => {
            const name = newFile.trim()
            if (name in files) throw Error('This file exists.')
            await call('save', { name, content: '' })
            load(await call<Startup>('data'))
            edit(name, '')
            chooseFile(name)
            setShow(false)
          }}
        >
          <Field label="File path" hint="You can include folders, such as policies/reach.py.">
            <input
              autoFocus
              value={newFile}
              placeholder="helpers.py"
              onChange={(e) => setNew(e.target.value)}
            />
          </Field>
        </Dialog>
      )}
    </>
  )
}

function FileActions({ name }: { name: string }) {
  const { files, project } = useData()
  const [action, open] = useState<'Rename' | 'Save a copy' | null>(null)
  const [target, rename] = useState(name)
  const entry = name === project.entry
  async function move() {
    const path = target.trim()
    if (action === 'Rename') {
      await saveAll()
      load(await call<Startup>('rename_source', { name, target: path, original: get().boot!.files[name] }))
    } else {
      await call('save', { name: path, content: get().drafts[name] ?? files[name] })
      load(await call<Startup>('data'))
    }
    open(null)
    chooseFile(path)
  }
  async function remove() {
    if (
      !(await ask(
        'Remove ' + name + '?',
        'Studio will save this file in the project’s .island-removed folder. Saved program versions stay unchanged.',
        'Remove file',
      ))
    )
      return
    await saveAll()
    load(await call<Startup>('remove_source', { name, original: get().boot!.files[name] }))
    chooseFile(project.entry)
  }
  async function changeEntry() {
    await saveAll()
    load(await call<Startup>('entry', { name }))
    notify('New simulations will start from ' + name)
  }
  return (
    <>
      <Menu className="file-actions" side="right" button={<Ellipsis aria-label="File actions" />}>
        <button
          onClick={() => {
            rename(name)
            open('Save a copy')
          }}
        >
          <Copy />
          Save a copy
        </button>
        <button
          onClick={() => {
            rename(name)
            open('Rename')
          }}
        >
          <FilePenLine />
          Rename
        </button>
        <button onClick={() => void attempt(() => refreshFiles(name))}>
          <RefreshCw />
          Reload from disk
        </button>
        {name.endsWith('.py') && (
          <button {...unless(entry && 'Run already starts this file.', changeEntry)}>
            {entry ? <Check /> : <Play />}
            {entry ? 'Simulation entry' : 'Use for simulation'}
          </button>
        )}
        <hr />
        <button
          {...unless(entry && 'Run starts this file. Choose another file for simulation first.', remove)}
        >
          <Trash2 />
          Remove file
        </button>
      </Menu>
      {action && (
        <Dialog
          title={action}
          accept={action}
          disabled={(!target.trim() || name === target.trim()) && 'Type a new file name first.'}
          close={() => open(null)}
          submit={move}
        >
          <Field label="File path">
            <input autoFocus value={target} onChange={(e) => rename(e.target.value)} />
          </Field>
        </Dialog>
      )}
    </>
  )
}
function Source({ split, hidden }: { split: boolean; hidden: boolean }) {
  const [tree, setTree] = useState(!split)
  const shell = useStudio((s) => s.terminalOpen)
  const setShell = (terminalOpen: boolean) => set({ terminalOpen })
  useEffect(() => {
    if (!hidden) setTree(!split)
  }, [split, hidden])
  const [shellVisible, showShell] = useState(false)
  const { files, project } = useData()
  const open = useStudio((s) => s.consoleOpen)
  const output = useStudio((s) => s.output)
  const name = useStudio((s) => s.activeFile)
  const dirty = useStudio((s) => Object.keys(s.drafts).length > 0)
  const activeJob = useStudio((s) => s.job)
  return (
    <div className="source" hidden={hidden}>
      {tree && (
        <aside className="file-tree">
          {split && (
            <IconButton icon={X} className="file-close" label="Close files" onClick={() => setTree(false)} />
          )}
          <Files />
        </aside>
      )}
      <div className="source-area">
        <div className="editor-head row">
          <IconButton
            icon={tree ? FolderOpen : FolderClosed}
            label="Toggle files"
            aria-pressed={tree}
            onClick={() => setTree(!tree)}
          />
          <span className="separator" />
          <Menu
            button={
              <>
                <span className="truncate">{name}</span>
                <ChevronDown size={17} />
              </>
            }
          >
            {Object.keys(files).map((f) => (
              <button key={f} onClick={() => chooseFile(f)}>
                {f === name ? <Check /> : <FileText />}
                {f}
              </button>
            ))}
          </Menu>
          <span className="grow" />
          {activeJob?.mode === 'file' ? (
            <IconButton label="Stop Python file" icon={Square} onClick={() => void attempt(stopJob)} />
          ) : (
            <IconButton
              label="Run Python file"
              icon={Play}
              {...unless(
                !name.endsWith('.py')
                  ? 'Only Python files can run.'
                  : activeJob && 'Another run is still going. Stop it first.',
                () =>
                  startJob({
                    entry: name,
                    name: name.split('/').at(-1)!,
                    mode: 'file',
                    params: {},
                    args: [],
                    scene: get().scene,
                  }),
              )}
            />
          )}
          <IconButton
            label="Save all files"
            icon={Save}
            {...unless(!dirty && 'Everything is saved.', saveAll)}
          />
          <FileActions name={name} />
        </div>
        {name === project.entry && 'blocks.json' in files && (
          <div className="made-by-blocks row">
            <span className="grow">Your blocks write this file.</span>
            <button
              className="plain"
              onClick={() =>
                void attempt(async () => {
                  if (
                    !(await ask(
                      'Continue in Python?',
                      'You can then type in this file. The blocks go to the project’s .island-removed folder, and this project no longer opens as blocks.',
                      'Edit as Python',
                    ))
                  )
                    return
                  await saveAll()
                  load(
                    await call<Startup>('remove_source', {
                      name: 'blocks.json',
                      original: get().boot!.files['blocks.json'],
                    }),
                  )
                  set({ view: 'Split' })
                })
              }
            >
              <FilePenLine />
              Edit as Python
            </button>
          </div>
        )}
        <Suspense fallback={<div className="loading code-surface">Opening editor…</div>}>
          <CodeEditor />
        </Suspense>
        <div className="editor-foot row">
          <button
            className="plain terminal-button"
            aria-expanded={shellVisible}
            onClick={() =>
              void attempt(async () => {
                if (!shell && !(await trusted())) return
                setShell(true)
                showShell(!shellVisible)
                set({ consoleOpen: false })
              })
            }
          >
            <Terminal />
            Terminal
          </button>
          <button
            className="plain"
            onClick={() => {
              showShell(false)
              set({ consoleOpen: !open })
            }}
            aria-expanded={open}
          >
            Output {output.length > 0 && <small>({output.length})</small>}
            {open ? <ChevronDown /> : <ChevronUp />}
          </button>
          <span className="grow" />
          <button
            className={'plain saved ' + (dirty ? 'dirty' : '')}
            title={dirty ? 'Save changes' : 'All files saved'}
            onClick={() => void attempt(saveAll)}
          >
            {dirty ? <Save /> : <Check />}
            {dirty ? 'Save changes' : 'Saved'}
          </button>
        </div>
        {shell && (
          <div className="terminal-wrap" hidden={!shellVisible || open}>
            <Suspense fallback={<small>Opening local shell…</small>}>
              <ShellPane />
            </Suspense>
            <IconButton
              icon={X}
              label="Close terminal"
              onClick={() => {
                showShell(false)
                setShell(false)
              }}
            />
          </div>
        )}
        {open && <Output />}
      </div>
    </div>
  )
}

function Inspector({
  name,
  select,
  close,
  layer,
  setLayer,
  grid,
  setGrid,
}: {
  name: string | null
  select: (v: string) => void
  close: () => void
  layer: Layer
  setLayer: (l: Layer) => void
  grid: boolean
  setGrid: (v: boolean) => void
}) {
  const { rig } = useData()
  const frame = useStream((s) => s.frame)
  const current = rig.joints.findIndex((j) => j.name === name)
  const joint = rig.joints[current]
  const value = joint && frame ? frame.angles[current] : joint?.ref
  const override = joint ? frame?.overrides[joint.name] : undefined
  return (
    <aside className="inspector stack">
      <header className="row between">
        <h2>Inspector</h2>
        <IconButton icon={X} label="Close inspector" onClick={close} />
      </header>
      <Field label="Display">
        <select value={layer} onChange={(e) => setLayer(e.target.value as Layer)}>
          <option>Assembly</option>
          <option>Motors</option>
          <option>Wireframe</option>
        </select>
      </Field>
      <label className="row">
        <input type="checkbox" checked={grid} onChange={(e) => setGrid(e.target.checked)} /> Ground grid
      </label>
      <hr />
      <div className="row between">
        <b>Simulation</b>
        <Tag>{frame ? (frame.paused ? 'Paused' : 'Running') : 'Ready'}</Tag>
      </div>
      <InfoRows
        items={[
          ['Time', fmt(frame?.time || 0) + ' s'],
          ['Contacts', frame?.contacts ?? '—'],
          ['Physics step', fmt((frame?.timestep ?? rig.dt) * 1000) + ' ms'],
        ]}
      />
      {joint && (
        <>
          <hr />
          <Field label="Joint">
            <select value={joint.name} onChange={(e) => select(e.target.value)}>
              {rig.joints.map((j) => (
                <option key={j.name} value={j.name}>
                  {humanize(j.name)}
                </option>
              ))}
            </select>
          </Field>
          <InfoRows
            items={[
              ['Position', angle(value)],
              ['Speed', frame ? fmt(degrees(frame.velocity[current]), 1) + ' °/s' : '—'],
              ['Effort', frame ? fmt(frame.effort[current]) + ' Nm' : '—'],
              ['Motor', joint.motor?.split('_').at(-1) ?? 'Passive'],
            ]}
          />
          {joint.motor && frame?.position_joints?.includes(joint.name) && (
            <>
              <Field
                label={'Simulation target · ' + angle(override ?? value)}
                hint={
                  frame.paused
                    ? 'Step or resume to see the simulated response.'
                    : override != null
                      ? 'Overriding this joint in simulation.'
                      : 'Adjust to override the simulated controller.'
                }
              >
                <input
                  type="range"
                  min={joint.limits[0]}
                  max={joint.limits[1]}
                  step={0.002}
                  value={override ?? value}
                  onChange={(e) => {
                    const v = Number(e.target.value)
                    void attempt(() => simControl('target', { name: joint.name, value: v }))
                  }}
                />
              </Field>
              {Object.keys(frame.overrides).length > 0 && (
                <button onClick={() => void attempt(() => simControl('release'))}>
                  Release all overrides
                </button>
              )}
            </>
          )}
        </>
      )}
    </aside>
  )
}

function Playback({ compact = false }: { compact?: boolean }) {
  const ready = useStream((s) => s.frame !== null)
  const playing = useStream((s) => s.frame?.paused === false)
  const sim = useStudio((s) => s.sim)
  const speed = useStudio((s) => s.speed)
  const loading = useStudio((s) => s.launching) || Boolean(sim && !ready)
  const done = useStream((s) => s.frame?.robot?.done === true)
  const label = loading ? 'Starting…' : done ? 'Run again' : playing ? 'Pause' : sim ? 'Resume' : 'Run'
  const run = async () => {
    if (!sim) return startSimulation()
    if (!done) return simControl(playing ? 'pause' : 'play')
    await resetSim()
    for (let i = 0; get().sim && i < 60; i++) await new Promise((r) => setTimeout(r, 50))
    await startSimulation()
  }
  return (
    <div className={'playback row' + (compact ? ' compact' : '')}>
      <IconButton
        label="Reset simulation"
        icon={RotateCcw}
        onClick={() => (sim ? void attempt(resetSim) : notify('Nothing is running. Press Run.'))}
      />
      {sim && (
        <IconButton
          label="Advance one control step"
          icon={StepForward}
          {...unless(!ready && 'The simulator is starting.', () => simControl('step'))}
        />
      )}
      <button
        className="primary"
        aria-label={label}
        onClick={() => (loading ? notify('The simulator is starting.') : void attempt(run))}
      >
        {playing && !done ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
        {label}
      </button>
      <Menu
        className="above"
        side="right"
        button={
          <>
            {speed}×<ChevronDown size={16} />
          </>
        }
      >
        {[0.25, 0.5, 1, 2, 4].map((v) => (
          <button
            key={v}
            onClick={() => {
              set({ speed: v })
              void attempt(() => simControl('speed', { value: v }))
            }}
          >
            {v}× {v === speed && <Check />}
          </button>
        ))}
      </Menu>
    </div>
  )
}
function SimulationTime() {
  const time = useStream((s) => (s.frame ? Math.floor(s.frame.time * 10) : null))
  const paused = useStream((s) => s.frame?.paused)
  const walked = useStream((s) => (s.frame?.robot ? Math.max(0, s.frame.robot.distance).toFixed(2) : null))
  const fallen = useStream((s) => s.frame?.robot?.fallen)
  if (time == null) return null
  return (
    <span className="simtime">
      {paused && <CirclePause size={15} />} {(time / 10).toFixed(1)} s{walked && <span>{walked} m</span>}
      {fallen && <b className="bad">Fallen</b>}
    </span>
  )
}
function BlockPane() {
  const output = useStudio((s) => s.output)
  const open = useStudio((s) => s.consoleOpen)
  return (
    <div className="source block-pane">
      <div className="source-area">
        <Suspense fallback={<div className="loading code-surface">Opening blocks…</div>}>
          <BlockEditor />
        </Suspense>
        <div className="editor-foot row">
          <button className="plain" aria-expanded={open} onClick={() => set({ consoleOpen: !open })}>
            Output {output.length > 0 && <small>({output.length})</small>}
            {open ? <ChevronDown /> : <ChevronUp />}
          </button>
          <span className="grow" />
          <button className="plain" onClick={() => set({ view: 'Split' })}>
            <CodeXml />
            See the Python
          </button>
        </div>
        {open && <Output />}
      </div>
    </div>
  )
}
function Output() {
  const output = useStudio((s) => s.output)
  const log = useRef<HTMLPreElement>(null)
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [output])
  return (
    <pre className="output" ref={log}>
      {output.length
        ? output.map((line, i) => (
            <span key={i} className={line.error ? 'bad' : ''}>
              {line.text}
              {'\n'}
            </span>
          ))
        : 'Nothing yet. Use “say” or robot.say() to write here.'}
    </pre>
  )
}
export function Workspace() {
  const { project, profiles, rig, files } = useData()
  const chosen = useStudio((s) => s.view)
  const boot = useData()
  const layout = chosen === 'Blocks' && !usesBlocks(boot) ? 'Split' : chosen
  const drivingNow = useStudio((s) => s.driving)
  const visible = useStudio((s) => s.section === 'Workspace')
  const [editorMounted, mountEditor] = useState(layout === 'Split' || layout === 'Code')
  useEffect(() => {
    if (layout === 'Split' || layout === 'Code') mountEditor(true)
  }, [layout])
  const split = layout === 'Split' || layout === 'Blocks'
  const scene = useStudio((s) => s.scene)
  const sim = useStudio((s) => s.sim)
  const [layer, setLayer] = useState<Layer>('Assembly')
  const [grid, setGrid] = useState(true)
  const [selected, select] = useState<string | null>(null)
  const [inspector, show] = useState(false)
  const [wide, setWide] = useState(false)
  useEffect(() => {
    if (!split) setWide(false)
  }, [split])
  const [ratio, setRatio] = useState(0.5)
  const panel = useRef<HTMLDivElement>(null)
  const viewport = useRef<Viewport | null>(null)
  const cameraState = useRef<CameraState | null>(null)
  function bindCamera(v: Viewport | null) {
    if (!v && viewport.current) cameraState.current = viewport.current.remember()
    if (v && cameraState.current) v.restore(cameraState.current)
    viewport.current = v
  }
  function pick(name: string) {
    select(name)
    show(true)
  }
  const setLayout = (view: View) => {
    if (view === 'Blocks' && !usesBlocks(boot)) {
      void attempt(async () => {
        if (
          await ask(
            'Start a block project?',
            'This project is written in Python, which cannot be turned back into blocks. Your Python project stays as it is.',
            'New block project',
          )
        )
          await quickProject(
            'blocks',
            project.profile,
            boot.recent.map((r) => r.project.name),
          )
      })
      return
    }
    set({ view })
    setWide(false)
  }
  const robot = profiles.find((p) => p.id === project.profile)!
  const moving = useRef(false)
  const camera = (
    <Menu
      className="above camera"
      side="right"
      button={
        <>
          <RotateCw />
          Camera
          <ChevronDown />
        </>
      }
    >
      {cameras.map((c) => (
        <button key={c} onClick={() => viewport.current?.look(c)}>
          {c}
        </button>
      ))}
      <hr />
      <button onClick={() => viewport.current?.center(useStream.getState().frame)}>Center robot</button>
      <button onClick={() => viewport.current?.zoom(0.8)}>
        <ZoomIn />
        Zoom in
      </button>
      <button onClick={() => viewport.current?.zoom(1.25)}>
        <ZoomOut />
        Zoom out
      </button>
    </Menu>
  )
  return (
    <>
      {!wide && (
        <Head
          title={project.name}
          onTitle={() => navigate('Projects')}
          subtitle={
            <>
              {robot.name}
              <span className="dot-divider" />
              Local project
            </>
          }
        >
          <Tabs
            label="Workspace view"
            items={views}
            active={layout}
            onChange={setLayout}
            className="segments"
          />
        </Head>
      )}
      {!wide && <LessonBar />}
      <div
        ref={panel}
        className={
          'workspace ' + layout.toLowerCase() + (wide ? ' maximized' : '') + (inspector ? ' inspecting' : '')
        }
        style={{ '--split': ratio * 100 + '%' } as CSSProperties}
      >
        {(editorMounted || layout === 'Split' || layout === 'Code') && (
          <Source split={split} hidden={layout === 'Scene' || layout === 'Blocks' || wide} />
        )}
        {layout === 'Blocks' && !wide && <BlockPane />}
        {split && !wide && (
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize editor"
            tabIndex={0}
            className="handle"
            onDoubleClick={() => setRatio(0.5)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft' || e.key === 'ArrowRight')
                setRatio(Math.min(0.65, Math.max(0.32, ratio + (e.key === 'ArrowRight' ? 0.04 : -0.04))))
            }}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId)
              moving.current = true
            }}
            onPointerUp={() => {
              moving.current = false
            }}
            onPointerCancel={() => {
              moving.current = false
            }}
            onPointerMove={(e) => {
              if (!moving.current) return
              const r = panel.current!.getBoundingClientRect()
              setRatio(Math.max(0.32, Math.min(0.65, (e.clientX - r.x) / r.width)))
            }}
          />
        )}
        {layout === 'Code' ? (
          <div className="code-actions row">
            <SimulationTime />
            <Playback compact />
            <button onClick={() => setLayout('Split')}>
              Show simulation
              <ArrowUpRight />
            </button>
          </div>
        ) : (
          <div className="scene-wrap">
            <div className="scene">
              {visible && !drivingNow && (
                <Robot
                  profile={project.profile}
                  rig={rig}
                  selected={inspector ? selected : null}
                  select={pick}
                  layer={layer}
                  grid={grid}
                  onReady={bindCamera}
                  showAxis={!split || wide}
                />
              )}
              <div className="tools-left row">
                <Menu
                  button={
                    <>
                      <Mountain />
                      <span>{scenes[scene]}</span>
                      <ChevronDown />
                    </>
                  }
                >
                  {(Object.entries(scenes) as [Scene, string][])
                    .filter(([id]) => id !== 'project' || 'environment.py' in files)
                    .map(([v, label]) => (
                      <button
                        key={v}
                        onClick={() => {
                          if (sim) {
                            notify('Reset the simulation to change the environment.')
                            return
                          }
                          set({ scene: v })
                        }}
                      >
                        {label}
                        {scene === v && <Check />}
                      </button>
                    ))}
                  {'environment.py' in files && (
                    <>
                      <hr />
                      <button onClick={() => chooseFile('environment.py')}>
                        <CodeXml />
                        Edit project scene
                      </button>
                    </>
                  )}
                </Menu>
                <SimulationTime />
              </div>
              <div className="tools-right row">
                {!inspector && (
                  <button
                    className="tool inspect-open"
                    aria-label="Inspector"
                    onClick={() =>
                      pick(
                        selected ||
                          rig.joints.find((j) => j.name === 'shoulder_pitch_left')?.name ||
                          rig.joints[0]?.name ||
                          '',
                      )
                    }
                  >
                    <SlidersHorizontal />
                    <span>Inspector</span>
                  </button>
                )}
                {split && (
                  <IconButton
                    className="tool"
                    label={wide ? 'Restore split' : 'Maximize scene'}
                    icon={wide ? Minimize2 : Maximize2}
                    onClick={() => setWide(!wide)}
                  />
                )}
              </div>
              <Playback compact={split && !wide} />
              {camera}
            </div>
            {inspector && (
              <Inspector
                name={selected}
                select={select}
                close={() => show(false)}
                grid={grid}
                setGrid={setGrid}
                layer={layer}
                setLayer={setLayer}
              />
            )}
          </div>
        )}
      </div>
    </>
  )
}
