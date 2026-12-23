import { lazy, Suspense, useEffect, useState } from 'react'
import {
  Archive,
  ArrowRight,
  Check,
  Columns2,
  ChevronRight,
  CircleCheck,
  CircleDashed,
  Download,
  Ellipsis,
  FileDown,
  FolderOpen,
  Import,
  Layers,
  Plus,
  Search,
  ShieldCheck,
  Save as SaveIcon,
  SlidersHorizontal,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { call, exportFile, filePick } from './api'
import {
  bytes,
  date,
  groupVersions,
  programStatus,
  type Package,
  type Version,
  type ReviewStatus,
} from './model'
import {
  ask,
  attempt,
  deviceCall,
  fail,
  goDevice,
  inventory,
  navigate,
  notify,
  openProject,
  refreshPrograms,
  saveAll,
  useData,
  useStudio,
  unless,
} from './store'
import { Dialog, Empty, Field, Head, IconButton, InfoRows, LinkButton, Menu, Tabs } from './ui'
import { Poster } from './scene/Robot'
import { useStatus } from './feedback'
import { Tag } from './ui'

const Diff = lazy(() => import('./CodeEditor').then((v) => ({ default: v.SourceDiff })))
function PackageFiles({ pkg, close }: { pkg: Package; close: () => void }) {
  const [file, pick] = useState(pkg.snapshot.entry)
  return (
    <Dialog wide title={'Version ' + pkg.snapshot.version + ' files'} close={close}>
      <select aria-label="Packaged source file" value={file} onChange={(e) => pick(e.target.value)}>
        {Object.keys(pkg.snapshot.files).map((n) => (
          <option key={n}>{n}</option>
        ))}
      </select>
      <pre className="code-box">{pkg.snapshot.files[file]}</pre>
      <small className="wrap">SHA-256 · {pkg.digest}</small>
    </Dialog>
  )
}
function CompareVersions({
  versions,
  current,
  close,
}: {
  versions: Version[]
  current: Version
  close: () => void
}) {
  const previous = versions.find((v) => v.version < current.version) || versions.find((v) => v !== current)!
  const [first, from] = useState(previous.digest)
  const [second, to] = useState(current.digest)
  const [file, pick] = useState('')
  const [packages, setPackages] = useState<Package[]>([])
  const [error, report] = useState('')
  useEffect(() => {
    let active = true
    report('')
    setPackages([])
    pick('')
    Promise.all([first, second].map((digest) => call<Package>('package', { digest })))
      .then((v) => {
        if (active) setPackages(v)
      })
      .catch((e) => {
        if (active) report(String(e))
      })
    return () => {
      active = false
    }
  }, [first, second])
  const [a, b] = packages.map((p) => p.snapshot.files)
  const files = [...new Set([...Object.keys(a ?? {}), ...Object.keys(b ?? {})])].sort()
  const changed = files.filter((k) => a[k] !== b[k])
  const key = file || changed[0] || files[0]
  const label = (name: string) =>
    !(name in a) ? 'Added' : !(name in b) ? 'Removed' : a[name] !== b[name] ? 'Changed' : 'Unchanged'
  const options = (disabled: string) =>
    versions.map((v) => (
      <option key={v.digest} value={v.digest} disabled={v.digest === disabled}>
        Version {v.version} · {date(v.stored_ms)}
      </option>
    ))
  return (
    <Dialog wide title={'Compare ' + current.name} close={close}>
      <div className="diff-pair">
        <select aria-label="Base version" value={first} onChange={(e) => from(e.target.value)}>
          {options(second)}
        </select>
        <ArrowRight />
        <select aria-label="Compared version" value={second} onChange={(e) => to(e.target.value)}>
          {options(first)}
        </select>
      </div>
      {error ? (
        <p role="alert">{error}</p>
      ) : !key ? (
        <p>Reading versions…</p>
      ) : (
        <>
          <select aria-label="File to compare" value={key} onChange={(e) => pick(e.target.value)}>
            {files.map((k) => (
              <option value={k} key={k}>
                {k} · {label(k)}
              </option>
            ))}
          </select>
          <small>
            {changed.length
              ? changed.length + ' of ' + files.length + ' files differ'
              : 'The source files are identical.'}
          </small>
          <Suspense fallback={<p>Opening comparison…</p>}>
            <Diff before={a[key] ?? ''} after={b[key] ?? ''} file={key} />
          </Suspense>
        </>
      )}
    </Dialog>
  )
}

async function download(version: Version) {
  if (await exportFile(version.name + ' v' + version.version, 'export', { digest: version.digest }))
    notify('Program package exported')
}
function NewVersion({ name, close }: { name?: string; close: (item?: Version) => void }) {
  const { files, project } = useData()
  const [label, change] = useState(name || project.name)
  const [entry, select] = useState(project.entry)
  const versions = useStudio((s) => s.programs)
  const count =
    versions.filter((r) => r.name === label.trim()).reduce((v, i) => Math.max(i.version, v), 0) + 1
  return (
    <Dialog
      title={name ? 'Save new version' : 'New program'}
      close={() => close()}
      accept={'Save version ' + count}
      disabled={!label.trim() && 'Type a name first.'}
      submit={async () => {
        await saveAll()
        const v = await call<Version>('version', { name: label.trim(), entry })
        await refreshPrograms()
        close(v)
        notify(v.name + ' v' + v.version + ' saved in My library')
      }}
    >
      <p>
        Save the current files from <b>{project.name}</b> as a reusable version. Future edits stay in the
        project.
      </p>
      <Field label="Program name">
        <input
          value={label}
          autoFocus
          disabled={Boolean(name)}
          maxLength={70}
          onChange={(e) => change(e.target.value)}
        />
      </Field>
      <Field label="Entry point">
        <select value={entry} onChange={(e) => select(e.target.value)}>
          {Object.keys(files)
            .filter((k) => k.endsWith('.py'))
            .map((k) => (
              <option key={k}>{k}</option>
            ))}
        </select>
      </Field>
      <details>
        <summary>Included source files ({Object.keys(files).length})</summary>
        <pre className="code-box">{Object.keys(files).join('\n')}</pre>
      </details>
      <small>
        Python syntax and package integrity are checked. Review included files for secrets. Hardware
        validation is separate.
      </small>
    </Dialog>
  )
}
const decisions: Record<ReviewStatus['state'], string> = {
  approved: 'Device reports approval',
  declined: 'Engineering review declined',
  withdrawn: 'Approval withdrawn',
  expired: 'Review expired',
  mismatch: 'Review does not match',
  invalid: 'Review record unreadable',
  missing: 'No engineering record',
}
function EngineeringRecord({ version }: { version: Version }) {
  const d = useStudio((s) => s.device)
  const connected = useStudio((s) => s.connected)
  const [result, change] = useState<ReviewStatus | null>()
  const [details, open] = useState(false)
  const compatible = connected && d?.profile === version.profile && d.revision === version.revision
  useEffect(() => {
    if (!compatible) return
    let active = true,
      busy = false
    change(undefined)
    const check = () => {
      if (busy || !active) return
      busy = true
      void deviceCall<ReviewStatus>('review', { digest: version.digest })
        .then((v) => {
          if (active) change(v)
        })
        .catch(() => {
          if (active) change(null)
        })
        .finally(() => (busy = false))
    }
    check()
    const timer = setInterval(check, 5000)
    return () => {
      active = false
      clearInterval(timer)
    }
  }, [version.digest, compatible, d?.id])
  const record = compatible && result?.record
  const text = !compatible
    ? 'Independent engineering review'
    : result === undefined
      ? 'Checking engineering record'
      : result
        ? decisions[result.state]
        : 'Engineering record unavailable'
  const warning = result && ['declined', 'withdrawn', 'mismatch', 'expired', 'invalid'].includes(result.state)
  return (
    <div className="engineering">
      <ShieldCheck className={compatible && warning ? 'bad' : ''} />
      <section>
        <b>{text}</b>
        <p>Physical use requires independent validation and a qualified operator at the robot.</p>
        {record && <LinkButton onClick={() => open(true)}>View review record</LinkButton>}
        {details && record && result && (
          <Dialog title="Engineering record" close={() => open(false)}>
            <p>
              {text} · {date(result.checked_ms)}
            </p>
            <InfoRows
              items={[
                ['Reference', record.reference],
                ['Reviewed by', record.reviewer],
                ['Decision', record.decision],
                ['Reviewed', new Date(record.reviewed_ms).toLocaleString()],
                ['Expires', new Date(record.expires_ms).toLocaleString()],
                ['Calibration', record.calibration],
                ['Profile', record.profile + ' v' + record.revision],
                ['Runtime', record.runtime],
              ]}
            />
            <small className="wrap">Program · {record.digest}</small>
            <small className="wrap">Device · {record.device_id}</small>
            <p>
              Provided by the device administrator. Studio checks the identifiers and dates. It cannot verify
              the assessment or grant permission to operate.
            </p>
          </Dialog>
        )}
      </section>
    </div>
  )
}
function Review({ record, close }: { record: Version; close: () => void }) {
  const [pkg, load] = useState<Package>()
  const [file, pick] = useState('')
  const [busy, working] = useState(false)
  const { profiles } = useData()
  const device = useStudio((s) => s.device)
  const connected = useStudio((s) => s.connected)
  const copy = useStudio((s) => s.onboard.find((i) => i.digest === record.digest))
  const compatible = connected && device?.profile === record.profile && device.revision === record.revision
  useEffect(() => {
    call<Package>('package', { digest: record.digest }).then(load).catch(fail)
  }, [record.digest])
  async function upload() {
    if (!compatible || !pkg) return
    working(true)
    try {
      await deviceCall('store', { digest: pkg.digest })
      await inventory()
      notify(record.name + ' v' + record.version + ' stored on ' + device?.name)
    } finally {
      working(false)
    }
  }
  return (
    <>
      <Head title="Review package" subtitle={record.name + '   /   Version ' + record.version}>
        <button onClick={close}>Back to library</button>
      </Head>
      <div className="page scroll two-column review">
        <div className="stack">
          <div className="cover">
            <Poster profile={record.profile} />
          </div>
          <div>
            <h2>{record.name}</h2>
            <p className="meta">
              {profiles.find((p) => p.id === record.profile)?.name} · v{record.version} · {bytes(record.size)}
            </p>
          </div>
          {pkg && <LinkButton onClick={() => pick(pkg.snapshot.entry)}>View package files</LinkButton>}
        </div>
        <div className="stack">
          <h3>Store on</h3>
          {connected && device ? (
            <div className="input-button">
              <Archive />
              <b className="grow">
                {device.name} · {device.profile}
              </b>
            </div>
          ) : (
            <button onClick={() => goDevice('Live twin')}>
              Connect device
              <ChevronRight />
            </button>
          )}
          <div className="checklist">
            <div>
              {pkg ? <CircleCheck className="good" /> : <CircleDashed />}
              <section>
                <b>{pkg ? 'Package verified' : 'Checking package'}</b>
                <p>Source integrity and the entry point are checked for this version.</p>
              </section>
            </div>
            <div>
              {compatible ? <CircleCheck className="good" /> : <CircleDashed />}
              <section>
                <b>
                  {compatible
                    ? 'Robot profile matches'
                    : connected
                      ? 'Incompatible profile'
                      : 'No device selected'}
                </b>
                <p>
                  Requires {record.profile} v{record.revision}.
                </p>
              </section>
            </div>
            <EngineeringRecord key={record.digest} version={record} />
          </div>
        </div>
      </div>
      <footer className="action-bar">
        <div>
          <b>Storage only</b>
          <p>Transferring files cannot start a program.</p>
        </div>
        <div className="row">
          <button onClick={() => void attempt(() => download(record))}>
            <Download />
            Export
          </button>
          {copy && connected ? (
            <button onClick={() => goDevice('Programs')}>
              <Check />
              <span className="truncate">Stored on {device?.name}</span>
            </button>
          ) : (
            <button
              className="primary"
              {...unless(
                busy
                  ? 'Still storing.'
                  : !connected
                    ? 'Connect a robot in Devices first.'
                    : !compatible
                      ? 'This program was made for a different robot or profile version.'
                      : !pkg && 'The package is still being checked.',
                upload,
              )}
            >
              <Upload />
              <span className="truncate">
                {busy ? 'Storing…' : connected ? 'Store on ' + device?.name : 'Store on device'}
              </span>
            </button>
          )}
        </div>
      </footer>
      {file && pkg && <PackageFiles pkg={pkg} close={() => pick('')} />}
    </>
  )
}

export function Onboard({ openLibrary = () => navigate('Programs') }: { openLibrary?: () => void }) {
  const list = useStudio((s) => s.onboard)
  const connected = useStudio((s) => s.connected)
  const device = useStudio((s) => s.device)
  const [selected, select] = useState('')
  const { current: frame } = useStatus()
  const groups = groupVersions(list)
  const active = frame?.program_running === true ? frame.digest : null
  const current =
    list.find((v) => v.digest === selected) ?? list.find((v) => v.digest === active) ?? groups[0]?.[0]
  const versions = groups.find((group) => group[0].name === current?.name) ?? []
  const running = !!active && active === current?.digest
  const elapsed =
    running && frame?.program_started_ms
      ? Math.floor((frame.timestamp_ms - frame.program_started_ms) / 1000)
      : null
  const [review, show] = useState<Package>()
  const stored = useStudio((s) => s.programs.some((v) => v.digest === current?.digest))
  async function recover() {
    if (
      !(await ask(
        'Add to My library?',
        current.name +
          ' v' +
          current.version +
          ' will be downloaded and checked. Its code will stay inactive.',
        'Add version',
      ))
    )
      return
    await deviceCall('recover', { digest: current.digest })
    await refreshPrograms()
    notify('Stored version added to My library')
  }
  async function remove(v: Version) {
    if (
      await ask(
        'Remove this stored copy?',
        v.name +
          ' v' +
          v.version +
          ' will be removed from ' +
          device?.name +
          '. Your local library stays unchanged.',
        'Remove copy',
      )
    ) {
      await deviceCall('remove', { digest: v.digest })
      await inventory()
      notify('Onboard copy removed')
    }
  }
  if (!device)
    return (
      <Empty
        icon={Archive}
        title="No connected device"
        action={
          <button onClick={() => navigate('Devices')}>
            Connect device
            <ChevronRight />
          </button>
        }
      >
        Connect to Island Runtime to view stored programs.
      </Empty>
    )
  if (!current)
    return (
      <Empty
        icon={Archive}
        title={connected ? 'Device storage is empty' : 'Device disconnected'}
        action={
          <button onClick={openLibrary}>
            Program library <ArrowRight />
          </button>
        }
      >
        Choose Prepare package in your library to review a program before transfer.
      </Empty>
    )
  return (
    <div className="page scroll stack">
      <div className="row between">
        <h2>
          {connected ? 'Stored on' : 'Last seen on'} {device.name}
        </h2>
        <p>
          {groupVersions(list).length} program{groupVersions(list).length === 1 ? '' : 's'} · {list.length}{' '}
          version{list.length === 1 ? '' : 's'}
        </p>
      </div>
      <div className="two-column inventory">
        <div className="list">
          {groups.map((items, i) => (
            <button
              key={items[0].name}
              className={items === versions ? 'active' : ''}
              onClick={() => select((items.find((v) => v.digest === active) ?? items[0]).digest)}
            >
              <span className={'cover cover-' + (i % 3)}>
                <Poster profile={items[0].profile} />
              </span>
              <span className="grow stack-tight">
                <b className="truncate">{items[0].name}</b>
                <small>
                  {items.length} {items.length === 1 ? 'version' : 'versions'}
                  {items.some((v) => v.digest === active) ? ' · Running' : ''}
                </small>
              </span>
              <ChevronRight />
            </button>
          ))}
        </div>
        <aside className="stack">
          <div className="row between">
            <h2 className="truncate">
              {current.name} <small>v{current.version}</small>
            </h2>
            {running && <Tag tone="good">Running locally</Tag>}
          </div>
          {versions.length > 1 && (
            <select
              aria-label="Stored version"
              value={current.digest}
              onChange={(e) => select(e.target.value)}
            >
              {versions.map((v) => (
                <option key={v.digest} value={v.digest}>
                  Version {v.version}
                  {v.digest === active ? ' · Running' : ''}
                </option>
              ))}
            </select>
          )}
          <InfoRows
            items={[
              ['Profile', current.profile + ' v' + current.revision],
              ['Stored', date(current.stored_ms)],
              ['Size', bytes(current.size)],
              [
                'Local session',
                running
                  ? 'This version'
                  : frame?.program_running
                    ? active
                      ? 'Another version'
                      : 'Version unavailable'
                    : programStatus(frame, connected),
              ],
            ]}
          />
          {elapsed !== null && (
            <InfoRows
              items={[
                [
                  'Elapsed',
                  Math.floor(elapsed / 60) + ' min ' + String(elapsed % 60).padStart(2, '0') + ' s',
                ],
              ]}
            />
          )}
          <details>
            <summary>Package identity</summary>
            <small className="wrap">SHA-256 · {current.digest}</small>
          </details>
          <hr />
          <EngineeringRecord key={current.digest} version={current} />
          <div className="row">
            <button
              {...unless(!connected && 'Connect the robot again first.', async () =>
                show(await deviceCall<Package>('fetch', { digest: current.digest })),
              )}
            >
              View files
            </button>
            {!stored && (
              <button {...unless(!connected && 'Connect the robot again first.', recover)}>
                <Download />
                Add to My library
              </button>
            )}
          </div>
          {review && <PackageFiles pkg={review} close={() => show(undefined)} />}
          <button
            className="remove"
            {...unless(
              !connected
                ? 'Connect the robot again first.'
                : frame?.program_running === true && 'Stop the program on the robot first.',
              () => remove(current),
            )}
          >
            <Trash2 />
            Remove stored copy
          </button>
        </aside>
      </div>
    </div>
  )
}

export function Programs() {
  const { profiles, project } = useData()
  const versions = useStudio((s) => s.programs)
  const device = useStudio((s) => s.device)
  const connected = useStudio((s) => s.connected)
  const onboard = useStudio((s) => s.onboard)
  const [page, tab] = useState(0)
  const [current, pick] = useState('')
  const [search, setSearch] = useState<string | null>(null)
  const [sortByName, sort] = useState(false)
  const [dialog, open] = useState<'new' | 'snapshot' | 'versions' | 'restore' | 'compare' | null>(null)
  const [review, show] = useState<Version>()
  const [newName, rename] = useState('')
  const tabs = ['My library', device ? 'On ' + device.name : 'On device']
  const groups = groupVersions(versions).filter(
    (g) => !search || g[0].name.toLowerCase().includes(search.toLowerCase()),
  )
  if (sortByName) groups.sort((a, b) => a[0].name.localeCompare(b[0].name))
  const item = groups.flat().find((r) => r.digest === current) ?? groups[0]?.[0]
  const copies = item
    ? versions.filter((v) => v.name === item.name).sort((a, b) => b.version - a.version)
    : []
  const matches = onboard.filter((v) => v.name === item?.name).sort((a, b) => b.version - a.version)
  useEffect(() => {
    const refresh = () => void attempt(refreshPrograms)
    refresh()
    window.addEventListener('focus', refresh)
    return () => window.removeEventListener('focus', refresh)
  }, [])
  useEffect(() => {
    if (connected) void attempt(inventory)
  }, [connected])
  function closeNew(v?: Version) {
    open(null)
    if (v) {
      pick(v.digest)
      setSearch(null)
      tab(0)
    }
  }
  async function add() {
    const path = await filePick('Import program', 'islandpkg')
    if (!path) return
    const record = await call<Version>('import', { path })
    await refreshPrograms()
    closeNew(record)
    notify('Program imported')
  }
  if (review) return <Review record={review} close={() => show(undefined)} />
  return (
    <>
      <Head title="Programs" subtitle="Your library and onboard copies">
        {search != null ? (
          <div className="row search">
            <input
              aria-label="Search programs"
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search programs"
            />
            <IconButton label="Close search" icon={X} onClick={() => setSearch(null)} />
          </div>
        ) : (
          <IconButton
            className="framed"
            label="Search programs"
            icon={Search}
            onClick={() => {
              setSearch('')
              tab(0)
            }}
          />
        )}
        <IconButton
          label="Import package"
          className="framed"
          icon={Import}
          onClick={() => void attempt(add)}
        />
        <button className="primary" onClick={() => open('new')}>
          <Plus />
          New program
        </button>
      </Head>
      <Tabs items={tabs} label="Program storage" active={tabs[page]} onChange={(s) => tab(tabs.indexOf(s))} />
      {page ? (
        <Onboard openLibrary={() => tab(0)} />
      ) : !item ? (
        <Empty
          icon={Layers}
          title={search ? 'No matching programs' : 'Save your first program'}
          action={
            search ? (
              <button onClick={() => setSearch(null)}>Clear search</button>
            ) : (
              <button onClick={() => open('new')}>
                <Plus />
                Save {project.name} as a program
              </button>
            )
          }
        >
          {search
            ? 'Try a different program name.'
            : 'Keep a version of your project that you can reopen, compare, or store on a compatible robot.'}
        </Empty>
      ) : (
        <>
          <div className="page scroll stack library">
            <div className="row between">
              <h2>{sortByName ? 'All programs' : 'Recently saved'}</h2>
              <button className="plain" onClick={() => sort(!sortByName)}>
                <SlidersHorizontal />
                {sortByName ? 'Sort by date' : 'Sort by name'}
              </button>
            </div>
            <div className="program-grid">
              {groups.map(([v], i) => (
                <button
                  key={v.name}
                  className={'program ' + (v.name === item.name ? 'active' : '')}
                  aria-pressed={v.name === item.name}
                  onClick={() => pick(v.digest)}
                  onDoubleClick={() => open('versions')}
                >
                  <div className={'cover cover-' + (i % 3)}>
                    <Poster profile={v.profile} />
                    {v.name === item.name && (
                      <span className="selected">
                        <Check />
                      </span>
                    )}
                  </div>
                  <div className="row between">
                    <strong className="truncate">{v.name}</strong>
                    <small>v{v.version}</small>
                  </div>
                  <small>{date(v.stored_ms)}</small>
                </button>
              ))}
            </div>
          </div>
          <footer className="action-bar program-actions">
            <div className="grow">
              <h3 className="truncate">
                {item.name} <small> v{item.version}</small>
              </h3>
              <p className="truncate">
                {profiles.find((p) => p.id === item.profile)?.name ?? item.profile} ·{' '}
                {connected && matches.length
                  ? 'v' + matches[0].version + ' is on ' + device!.name
                  : 'Local copy'}
              </p>
            </div>
            <LinkButton onClick={() => open('versions')}>Versions</LinkButton>
            <Menu className="above" side="right" button={<Ellipsis aria-label="Program actions" />}>
              <button onClick={() => open('snapshot')}>
                <SaveIcon />
                Save current project as next version
              </button>
              <button onClick={() => void attempt(() => download(item))}>
                <FileDown />
                Export package
              </button>
            </Menu>
            <button
              className="primary"
              onClick={() => {
                rename(item.name + ' v' + item.version)
                open('restore')
              }}
            >
              <FolderOpen />
              Open in workspace
            </button>
            <button onClick={() => show(item)}>Prepare package</button>
          </footer>
        </>
      )}
      {(dialog === 'new' || dialog === 'snapshot') && (
        <NewVersion name={dialog === 'snapshot' ? item?.name : undefined} close={closeNew} />
      )}
      {dialog === 'restore' && item && (
        <Dialog
          title="Open in workspace"
          close={() => open(null)}
          accept="Open copy"
          submit={async () => {
            await openProject('restore', { name: newName.trim(), digest: item.digest })
          }}
        >
          <p>
            Open {item.name} v{item.version} in a new project. The saved version stays unchanged.
          </p>
          <Field label="New project name">
            <input value={newName} onChange={(e) => rename(e.target.value)} />
          </Field>
        </Dialog>
      )}
      {dialog === 'compare' && item && copies.length > 1 && (
        <CompareVersions versions={copies} current={item} close={() => open('versions')} />
      )}
      {dialog === 'versions' && item && (
        <Dialog title={item.name + ' versions'} close={() => open(null)}>
          <div className="list">
            {copies.map((v) => (
              <button
                key={v.digest}
                onClick={() => {
                  pick(v.digest)
                  open(null)
                }}
              >
                <span className="grow">Version {v.version}</span>
                <small>{date(v.stored_ms)}</small>
                {v.digest === item.digest && <Check />}
              </button>
            ))}
          </div>
          {copies.length > 1 && (
            <button onClick={() => open('compare')}>
              <Columns2 />
              Compare versions
            </button>
          )}
          <button onClick={() => open('snapshot')}>
            <Plus />
            Save current project as next version
          </button>
        </Dialog>
      )}
    </>
  )
}
