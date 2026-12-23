import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  Cpu,
  FolderOpen,
  History,
  Plus,
  Save,
  Square,
} from 'lucide-react'
import { call } from './api'
import {
  attempt,
  chooseFile,
  fail,
  get,
  load,
  notify,
  preferences,
  refreshRuns,
  saveAll,
  set,
  startJob,
  stopJob,
  useData,
  useStudio,
  unless,
} from './store'
import {
  date,
  fmt,
  humanize,
  scenes,
  type Entry,
  type Run,
  type RunData,
  type RunInput,
  type Scene,
  type Startup,
} from './model'
import { Dialog, Empty, Field, Head, InfoRows, LinkButton, Menu, metricSeries, Plot, Tabs, Tag } from './ui'

function NewRun({ close, initial }: { close: () => void; initial: RunInput | null }) {
  const { files, project, settings, profiles } = useData()
  const scripts = Object.keys(files).filter((f) => f.endsWith('.py'))
  const tabs = ['Train', 'Evaluate', 'Custom'] as const
  const [mode, setMode] = useState<(typeof tabs)[number]>(
    initial?.mode === 'evaluate'
      ? 'Evaluate'
      : initial?.mode === 'custom' || initial?.mode === 'file'
        ? 'Custom'
        : scripts.includes('train.py')
          ? 'Train'
          : 'Evaluate',
  )
  const [name, setName] = useState(
    initial?.name ||
      project.name +
        ' ' +
        String(get().runs.filter((r) => r.project === project.name).length + 1).padStart(2, '0'),
  )
  const [entry, setEntry] = useState(initial?.entry || (mode === 'Train' ? 'train.py' : 'evaluate.py'))
  const [scene, setScene] = useState<Scene>(initial?.scene || get().scene)
  const [params, setParams] = useState(
    JSON.stringify(initial?.params ?? (mode === 'Train' ? { steps: 12, batch: 10, seed: 7 } : {}), null, 2),
  )
  const [args, setArgs] = useState(JSON.stringify(initial?.args ?? []))
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const presets = settings.templates.filter((r) => scripts.includes(r.entry))
  function preset(r: RunInput) {
    setName(r.name)
    setMode(r.mode === 'evaluate' ? 'Evaluate' : r.mode === 'train' ? 'Train' : 'Custom')
    setEntry(r.entry)
    setScene(r.scene)
    setParams(JSON.stringify(r.params, null, 2))
    setArgs(JSON.stringify(r.args))
  }
  function changeMode(next: (typeof tabs)[number]) {
    setMode(next)
    const suggested = next === 'Train' ? 'train.py' : next === 'Evaluate' ? 'evaluate.py' : get().activeFile
    setEntry(scripts.includes(suggested) ? suggested : '')
    setParams(next === 'Train' ? '{"steps": 12, "batch": 10, "seed": 7}' : '{}')
    setArgs('[]')
  }
  function config(): RunInput {
    const p = JSON.parse(params),
      a = JSON.parse(args)
    if (
      !p ||
      Array.isArray(p) ||
      typeof p !== 'object' ||
      !Array.isArray(a) ||
      !a.every((s) => typeof s === 'string')
    )
      throw new Error('Use a JSON object for parameters and a list of strings for arguments.')
    return {
      name: name.trim(),
      mode: mode.toLowerCase() as RunInput['mode'],
      entry,
      scene,
      params: p,
      args: a,
    }
  }
  async function run(save = false) {
    setError('')
    setBusy(true)
    try {
      const input = config()
      if (save) {
        await preferences({ templates: [input, ...settings.templates.filter((p) => p.name !== input.name)] })
        notify('Preset saved')
      } else if (await startJob(input)) close()
    } catch (e) {
      setError(String(e))
    } finally {
      setBusy(false)
    }
  }
  const missing = busy
    ? 'The run is being prepared.'
    : !name.trim()
      ? 'Type a name first.'
      : !scripts.includes(entry)
        ? 'Choose a Python file of this project first.'
        : scene === 'project' &&
          !('environment.py' in files) &&
          'Project scene needs a file named environment.py.'
  return (
    <>
      <Head
        title="New run"
        subtitle={
          project.name + '   /   ' + (profiles.find((p) => p.id === project.profile)?.name || project.profile)
        }
      >
        <button onClick={close}>Cancel</button>
      </Head>
      <div className="page scroll stack">
        <div className="row between">
          <Tabs label="Job type" items={tabs} active={mode} onChange={changeMode} className="segments" />
          {presets.length > 0 && (
            <Menu
              side="right"
              button={
                <>
                  Load preset
                  <ChevronDown />
                </>
              }
            >
              {presets.map((r, i) => (
                <button key={i} onClick={() => preset(r)}>
                  {r.name}
                </button>
              ))}
            </Menu>
          )}
        </div>
        <div className="two-column run-form">
          <div className="stack">
            <Field label="Run name">
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={70} />
            </Field>
            <Field label="Entry point" hint="The script runs from a copy of your project.">
              <select value={entry} onChange={(e) => setEntry(e.target.value)}>
                <option value="" disabled>
                  Select a file
                </option>
                {scripts.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            </Field>
            <LinkButton onClick={() => chooseFile(entry || project.entry)}>Edit in Workspace</LinkButton>
            <Field label="Environment">
              <select value={scene} onChange={(e) => setScene(e.target.value as Scene)}>
                {Object.entries(scenes)
                  .filter(([id]) => id !== 'project' || 'environment.py' in files)
                  .map(([id, s]) => (
                    <option key={id} value={id}>
                      {s}
                    </option>
                  ))}
              </select>
            </Field>
          </div>
          <div className="stack">
            <div className="row">
              <Cpu />
              <b>This computer</b>
              <Tag>Local Python</Tag>
            </div>
            <Field label="Parameters (JSON)" hint="Available in Python as island.params.">
              <textarea
                spellCheck={false}
                rows={5}
                value={params}
                onChange={(e) => setParams(e.target.value)}
              />
            </Field>
            <Field label="Command-line arguments" hint="Enter a JSON list of strings.">
              <input value={args} onChange={(e) => setArgs(e.target.value)} />
            </Field>
          </div>
        </div>
        {error && (
          <div className="inline-error" role="alert">
            {error}
          </div>
        )}
      </div>
      <footer className="action-bar end">
        <button {...unless(missing, () => run(true))}>
          <Save />
          Save preset
        </button>
        <button className="primary" {...unless(missing, () => run())}>
          {busy
            ? 'Preparing…'
            : mode === 'Train'
              ? 'Start training'
              : mode === 'Evaluate'
                ? 'Start evaluation'
                : 'Start job'}
        </button>
      </footer>
    </>
  )
}
function RunStatus({ r }: { r: Run }) {
  return (
    <Tag
      tone={
        r.status === 'failed' ? 'danger' : r.status === 'running' || r.status === 'completed' ? 'good' : ''
      }
    >
      {humanize(r.status)}
    </Tag>
  )
}
function RunPicker({ runs, current, choose }: { runs: Run[]; current: Run; choose: (id: string) => void }) {
  return (
    <Menu
      className="run-picker"
      button={
        <>
          <strong className="truncate">{current.name}</strong>
          <ChevronDown />
        </>
      }
    >
      {runs.map((r) => (
        <button key={r.id} onClick={() => choose(r.id)}>
          {current.id === r.id && <Check />}
          <span className="truncate">{r.name}</span>
          <small>{date(r.started)}</small>
        </button>
      ))}
    </Menu>
  )
}
function useDetails(run?: Run) {
  const active = useStudio((s) => s.job?.id === run?.id && Boolean(run))
  const events = useStudio((s) => (active ? s.jobEvents : null))
  const [saved, setSaved] = useState<RunData>()
  useEffect(() => {
    let current = true
    setSaved(undefined)
    if (!run || active) return
    const update = () =>
      call<RunData>('events', { id: run.id })
        .then((v) => {
          if (current) setSaved(v)
        })
        .catch(fail)
    void update()
    const timer = run.status === 'running' ? setInterval(update, 3500) : undefined
    return () => {
      current = false
      clearInterval(timer)
    }
  }, [run?.id, run?.status, active])
  return { events: events ?? saved?.events ?? [], artifacts: saved?.artifacts ?? [], source: saved?.source }
}
function Series({ events, other }: { events: Entry[]; other?: Entry[] }) {
  const samples = useMemo(() => metricSeries(events), [events])
  const metrics = useMemo(() => Array.from(new Set(samples.flatMap((s) => Object.keys(s.values)))), [samples])
  const [key, select] = useState('')
  const metric = metrics.includes(key) ? key : metrics.includes('reward') ? 'reward' : metrics[0]
  const series = (e: typeof samples) =>
    e.filter((p) => Number.isFinite(p.values[metric])).map((p) => [p.step, p.values[metric]])
  const points = series(samples)
  const compare = other ? series(metricSeries(other)) : []
  if (!points.length)
    return (
      <div className="stack">
        <h3>Metrics</h3>
        <p>No metrics reported. The output and saved artifacts are available under Logs and checkpoints.</p>
      </div>
    )
  return (
    <div className="chart-column">
      <div className="metric-label">
        <Menu
          button={
            <>
              {humanize(metric)}
              <ChevronDown />
            </>
          }
        >
          {metrics.map((m) => (
            <button key={m} onClick={() => select(m)}>
              {humanize(m)}
            </button>
          ))}
        </Menu>
      </div>
      <h2 className="readout">
        {fmt(points.at(-1)![1], 5)}
        {compare.length > 0 && <small>compared with {fmt(compare.at(-1)![1], 5)}</small>}
      </h2>
      {other && !compare.length && <p>This metric isn't available for the second run.</p>}
      <Plot points={points} other={compare} axis="Step" />
    </div>
  )
}
function Comparison({
  one,
  two,
  items,
  choose,
  compare,
}: {
  one: Run
  two: Run
  items: Run[]
  choose: (id: string) => void
  compare: (id: string) => void
}) {
  const a = useDetails(one),
    b = useDetails(two)
  return (
    <div className="page scroll stack compare">
      <div className="row compare-row">
        <i />
        <RunPicker runs={items.filter((r) => r.id !== two.id)} current={one} choose={choose} />
        <i />
        <RunPicker runs={items.filter((r) => r.id !== one.id)} current={two} choose={compare} />
      </div>
      <Series events={a.events} other={b.events} />
    </div>
  )
}
function Overview({
  run,
  runs,
  choose,
  rerun,
}: {
  run: Run
  runs: Run[]
  choose: (v: string) => void
  rerun: () => void
}) {
  const info = useDetails(run)
  const data = useData()
  const [dialog, open] = useState<'logs' | 'config' | 'source' | null>(null)
  const [file, pick] = useState(run.entry)
  const [promotion, promote] = useState('')
  const latest = info.events.filter((e) => e.kind === 'metric').at(-1) ?? run.latest
  const total = latest?.total || 0
  const log = useRef<HTMLPreElement>(null)
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [info.events.length, dialog])
  const checkpoints = info.events.filter((e) => e.kind === 'checkpoint').reverse()
  const lastCheckpoint = checkpoints[0] ?? run.checkpoint
  const active = run.status === 'running'
  const local = useStudio((s) => s.job?.id === run.id)
  const canRestore = run.profile === data.project.profile && run.revision === data.project.revision
  async function apply() {
    await saveAll()
    const next = await call<Startup>('apply', {
      id: run.id,
      name: promotion,
      original: get().boot!.files['policy.json'] ?? null,
    })
    load(next)
    promote('')
    open(null)
    notify('Policy loaded. Start a new simulation to use it.')
  }
  return (
    <div className="page scroll run-view">
      <div className="row between">
        <div className="grow">
          <div className="row">
            <RunPicker runs={runs} current={run} choose={choose} />
            <RunStatus r={run} />
          </div>
          <p className="meta">
            Local computer
            <span className="dot-divider" />
            {latest
              ? fmt(latest.step, 0) + (total ? ' of ' + fmt(total, 0) : '') + ' steps'
              : date(run.started)}
          </p>
        </div>
        {active ? (
          !local ? (
            <Tag>External process</Tag>
          ) : (
            <button onClick={() => void attempt(stopJob)}>
              <Square fill="currentColor" />
              Stop {run.mode === 'train' ? 'training' : 'job'}
            </button>
          )
        ) : (
          canRestore && (
            <button onClick={rerun}>
              Use settings
              <ArrowRight />
            </button>
          )
        )}
      </div>
      {run.truncated && (
        <p className="bad">
          Only part of the event history was saved. Check available storage or reduce the reporting frequency.
        </p>
      )}
      {total > 0 && <progress aria-label="Run progress" max={total} value={latest?.step} />}
      <div className="run-content">
        <Series events={info.events} />
        <aside className="stack">
          <h3>Run details</h3>
          <InfoRows
            items={[
              ['Project', run.project],
              ['Type', humanize(run.mode)],
              ['Script', run.entry],
              ['Last checkpoint', lastCheckpoint ? 'Step ' + lastCheckpoint.step : '—'],
            ]}
          />
          <hr />
          <LinkButton onClick={() => open('config')}>View configuration</LinkButton>
          <LinkButton onClick={() => open('logs')}>Logs and checkpoints</LinkButton>
          {info.source && <LinkButton onClick={() => open('source')}>Source snapshot</LinkButton>}
        </aside>
      </div>
      {dialog && (
        <Dialog
          wide
          title={
            dialog === 'logs'
              ? 'Logs and checkpoints'
              : dialog === 'config'
                ? 'Run configuration'
                : 'Source snapshot'
          }
          close={() => open(null)}
        >
          {dialog === 'config' ? (
            <>
              <InfoRows
                items={[
                  ['Script', run.entry],
                  ['Scene', scenes[run.scene]],
                  ['Started', date(run.started)],
                  ['Ended', run.ended ? date(run.ended) : '—'],
                  ['Profile', run.profile + ' v' + run.revision],
                ]}
              />
              <pre className="code-box">
                {JSON.stringify({ params: run.params, args: run.args }, null, 2)}
              </pre>
            </>
          ) : dialog === 'logs' ? (
            <>
              <pre className="code-box log-box" ref={log}>
                {info.events
                  .filter((e) => e.kind === 'log')
                  .map((e) => e.text)
                  .join('\n') || 'No console output.'}
              </pre>
              {checkpoints.length > 0 && (
                <>
                  <h3>Checkpoints</h3>
                  {checkpoints.map((c, i) => (
                    <div key={i} className="row between">
                      <b>{c.name}</b>
                      <button
                        {...unless(
                          !canRestore && 'This run was made for a different robot or profile version.',
                          () => promote(c.name),
                        )}
                      >
                        Load policy
                      </button>
                    </div>
                  ))}
                </>
              )}
              <small className="wrap">
                {data.home}/Runs/{run.id}/artifacts
              </small>
              {info.artifacts.length > 0 && <small>{info.artifacts.join(' · ')}</small>}
            </>
          ) : (
            <>
              <select aria-label="Snapshot file" value={file} onChange={(e) => pick(e.target.value)}>
                {Object.keys(info.source ?? {}).map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
              <pre className="code-box">{info.source?.[file]}</pre>
            </>
          )}
        </Dialog>
      )}
      {promotion && (
        <Dialog title="Load this checkpoint?" close={() => promote('')} submit={apply} accept="Load policy">
          <p>
            This replaces policy.json in {data.project.name} with {promotion}. The running simulation keeps
            its current snapshot.
          </p>
        </Dialog>
      )}
    </div>
  )
}
export function Training() {
  const { project, profiles } = useData()
  const runs = useStudio((s) => s.runs)
  const id = useStudio((s) => s.runId)
  const job = useStudio((s) => s.job)
  const tabs = ['Overview', 'Compare', 'History'] as const
  const [page, select] = useState<(typeof tabs)[number]>('Overview')
  const [creating, newRun] = useState(false)
  const [draft, init] = useState<RunInput | null>(null)
  const [second, compare] = useState('')
  useEffect(() => {
    const refresh = () => void refreshRuns().catch(fail)
    refresh()
    window.addEventListener('focus', refresh)
    const timer = setInterval(refresh, 6000)
    return () => {
      clearInterval(timer)
      window.removeEventListener('focus', refresh)
    }
  }, [])
  const current =
    runs.find((r) => r.id === id) ?? runs.find((r) => r.path === get().boot?.settings.project) ?? runs[0]
  const other = runs.find((r) => r.id === second && r !== current) ?? runs.find((r) => r !== current)
  const choose = (id: string) => set({ runId: id })
  const newJob = (v: RunInput | null = null) => {
    init(v)
    newRun(true)
  }
  if (creating)
    return (
      <NewRun
        initial={draft}
        close={() => {
          newRun(false)
          select('Overview')
        }}
      />
    )
  return (
    <>
      <Head
        title="Training"
        subtitle={project.name + '   /   ' + profiles.find((p) => p.id === project.profile)?.name}
      >
        {job ? (
          <button
            onClick={() => {
              choose(job.id)
              select('Overview')
            }}
          >
            <ChartNoAxesCombined />
            Active job
          </button>
        ) : (
          <button className="primary" onClick={() => newJob()}>
            <Plus />
            New run
          </button>
        )}
      </Head>
      <Tabs label="Training" items={tabs} active={page} onChange={select} />
      {!current ? (
        <Empty
          icon={ChartNoAxesCombined}
          title="No runs yet"
          action={
            <button onClick={() => newJob()}>
              Configure a run
              <ArrowRight />
            </button>
          }
        >
          Run a training or evaluation script from {project.name}. Results stay on this computer.
        </Empty>
      ) : page === 'History' ? (
        <div className="page scroll stack">
          <h2>Run history</h2>
          <div className="list">
            {runs.map((r) => (
              <button
                key={r.id}
                onClick={() => {
                  choose(r.id)
                  select('Overview')
                }}
              >
                <History />
                <div className="grow stack-tight">
                  <b className="truncate">{r.name}</b>
                  <small>
                    {r.project} · {r.entry}
                  </small>
                </div>
                <RunStatus r={r} />
                <small>{date(r.started)}</small>
                <ArrowRight />
              </button>
            ))}
          </div>
        </div>
      ) : page === 'Compare' ? (
        other ? (
          <Comparison one={current} two={other} items={runs} choose={choose} compare={compare} />
        ) : (
          <Empty icon={FolderOpen} title="One run available">
            A second run with the same metric will let you compare their results.
          </Empty>
        )
      ) : (
        <Overview key={current.id} run={current} runs={runs} choose={choose} rerun={() => newJob(current)} />
      )}
    </>
  )
}
