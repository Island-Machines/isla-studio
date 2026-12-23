import { useStatus } from './feedback'
import { useEffect, useState } from 'react'
import {
  Activity,
  Battery,
  Bot,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CircleAlert,
  CircleDot,
  Cpu,
  Download,
  HardDrive,
  LockKeyhole,
  Radio,
  RefreshCw,
  Rotate3D,
  Thermometer,
  ShieldCheck,
  TriangleAlert,
  Wifi,
  WifiOff,
} from 'lucide-react'
import { loadRig } from './api'
import {
  attempt,
  connect,
  deviceCall,
  disconnect,
  fail,
  get,
  goDevice,
  hasPairing,
  inspect,
  inventory,
  notify,
  report,
  set,
  useData,
  useStream,
  useStudio,
  unless,
} from './store'
import {
  angle,
  bytes,
  date,
  degrees,
  euler,
  fmt,
  humanize,
  programStatus,
  summarize,
  type DeviceInfo,
  type Feedback,
  type Rig,
  type Signal,
} from './model'
import { Dialog, Field, Head, InfoRows, LinkButton, Plot, Tabs, Tag } from './ui'
import { Robot } from './scene/Robot'
import { Onboard } from './Programs'

const pages = ['Live twin', 'Jetson', 'Programs', 'Diagnostics', 'Settings'] as const
const battery = (f: Feedback | null) => (f?.battery_pct == null ? '—' : fmt(f.battery_pct, 0) + '%')
/** Luma-1's x axis points sideways, so its turns are named by what a person sees. */
function orientation(frame: Feedback | null, legs: boolean): [string, string][] {
  const a = euler(frame?.base_wxyz ?? [])
  const names = legs ? ['Forward lean', 'Sideways lean', 'Turned'] : ['Roll', 'Pitch', 'Yaw']
  return names.map((key, i) => [key, angle(a[i])])
}
function status(j?: Signal) {
  return j?.fault
    ? 'Fault'
    : j?.online === false
      ? 'Offline'
      : j?.online === true
        ? 'Online'
        : j?.position_rad != null
          ? 'Reporting'
          : 'Unknown'
}
function Summary({ frame, rig }: { frame: Feedback | null; rig?: Rig }) {
  if (!frame)
    return (
      <span className="muted row">
        <CircleDot />
        No sensor data
      </span>
    )
  const s = summarize(frame.joints, rig)
  if (s.faults)
    return (
      <span className="bad row">
        <TriangleAlert />
        {s.faults} actuator {s.faults === 1 ? 'fault' : 'faults'}
      </span>
    )
  if (s.offline)
    return (
      <span className="row">
        <CircleAlert />
        {s.offline} offline
      </span>
    )
  return (
    <span className="row">
      <CircleDot />
      {s.total ? s.online + ' / ' + s.total + ' online' : 'No joints reported'}
    </span>
  )
}

export function Hardware() {
  const legs = useStudio((s) => s.boot!.profiles.find((p) => p.id === s.device?.profile)?.motion === 'legs')
  const { project, rig } = useData()
  const device = useStudio((s) => s.device)
  const connected = useStudio((s) => s.connected)
  const expanded = useStudio((s) => s.expanded)
  const { live, current, status: s, last } = useStatus()
  const [offset, choose] = useState(0)
  const positions = current?.joints || []
  const index = positions.length ? offset % positions.length : 0
  const list = positions.slice(index, index + 3)
  return (
    <>
      {expanded && (
        <aside className="hardware-drawer">
          <header className="row between">
            <div className="row">
              <h2>{device?.name || 'Hardware'}</h2>
              <Tag tone={live ? 'good' : ''}>
                <Activity />
                {s}
              </Tag>
            </div>
            <LinkButton onClick={() => goDevice('Live twin')}>
              {device ? 'Open live twin' : 'Open devices'}
            </LinkButton>
          </header>
          {!current ? (
            <div className="waiting row">
              <Radio />
              <p>
                {device
                  ? last
                    ? 'The last readings are frozen in Devices. Current state is unknown.'
                    : 'The runtime has no current sensor readings. Open Diagnostics to check the connection.'
                  : 'Connect a device to view measured positions, orientation and battery status.'}
              </p>
            </div>
          ) : (
            <div className="sensor-columns">
              <section>
                <div className="row between">
                  <h3>
                    <CircleDot />
                    Joint positions
                  </h3>
                  {positions.length > 3 && (
                    <button
                      className="plain"
                      title="Next three joints"
                      onClick={() => choose(index + 3 >= positions.length ? 0 : index + 3)}
                    >
                      Next
                      <ChevronRight />
                    </button>
                  )}
                </div>
                {list.length ? (
                  <InfoRows
                    items={list.map((v) => [
                      humanize(v.name),
                      v.online === false ? 'Offline' : angle(v.position_rad),
                    ])}
                  />
                ) : (
                  <p>Unavailable</p>
                )}
              </section>
              <section>
                <h3>
                  <Rotate3D />
                  Orientation
                </h3>
                <InfoRows items={orientation(current, legs)} />
              </section>
              <section>
                <h3>
                  <Battery />
                  Battery
                </h3>
                <strong className="readout">{battery(current)}</strong>
                {current.battery_pct != null && (
                  <progress max={100} value={current.battery_pct} aria-label="Battery" />
                )}
                <small>
                  {current.voltage_v != null ? fmt(current.voltage_v, 2) + ' V' : 'Voltage unavailable'}
                </small>
              </section>
            </div>
          )}
        </aside>
      )}
      <footer className="hardware">
        <button
          className="hardware-heading plain"
          aria-expanded={expanded}
          onClick={() => set({ expanded: !expanded })}
        >
          <Bot />
          <span>Hardware</span>
        </button>
        <div className="hardware-content">
          {device ? (
            <>
              <button className="plain identifier" onClick={() => goDevice('Live twin')}>
                {connected ? <Wifi className="good" /> : <WifiOff className="bad" />}
                <b className="truncate">{device.name}</b>
                <small className={connected ? 'good' : 'bad'}>
                  {connected ? 'Connected' : 'Disconnected'}
                </small>
              </button>
              <span className={'program-state truncate' + (current?.program_running ? ' running' : '')}>
                <i />
                {programStatus(current, connected)}
              </span>
              <span className="grow" />
              {connected && (
                <>
                  <button className="plain hardware-summary" onClick={() => goDevice('Diagnostics')}>
                    <Summary frame={current} rig={project.profile === device.profile ? rig : undefined} />
                  </button>
                  <span className="row power">
                    <Battery />
                    {battery(current)}
                  </span>
                </>
              )}
            </>
          ) : (
            <>
              <span className="muted">No device connected</span>
              <div className="grow" />
              <button onClick={() => goDevice('Live twin')} className="connect">
                <Wifi />
                Connect device
              </button>
            </>
          )}
          {(device || expanded) && (
            <button
              className={'hardware-detail ' + (expanded ? 'selected' : '')}
              aria-expanded={expanded}
              onClick={() => set({ expanded: !expanded })}
            >
              {expanded ? 'Collapse' : 'Details'}
              {expanded ? <ChevronDown /> : <ChevronUp />}
            </button>
          )}
        </div>
      </footer>
    </>
  )
}

function Pairing() {
  const [code, enter] = useState('')
  const [error, reset] = useState('')
  const connecting = useStudio((s) => s.connecting)
  return (
    <>
      <Head title="Devices" subtitle="Connect a real robot" />
      <div className="page scroll two-column pairing">
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault()
            reset('')
            if (connecting) return
            if (!code.trim().startsWith('island1.'))
              return reset(
                code.trim()
                  ? 'This is not a pairing code. It starts with island1. and is one long line.'
                  : 'Paste the pairing code first. The steps on this page show where to find it.',
              )
            void connect(code).catch((e) => reset(String(e)))
          }}
        >
          <ol className="pair-steps">
            <li>
              <b>Switch the robot on</b>
              <p>The robot and this computer must be on the same Wi-Fi.</p>
            </li>
            <li>
              <b>Get its pairing code</b>
              <p>
                On the robot’s computer, run <code>island-pair</code>. It prints one long line that starts
                with <code>island1.</code>
              </p>
            </li>
            <li>
              <b>Paste it here</b>
              <Field
                label="Pairing code"
                hint="Keep it private, like a password. Studio forgets it when you close it."
              >
                <input
                  aria-label="Pairing code"
                  type="password"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="island1.…"
                  value={code}
                  onChange={(e) => enter(e.target.value)}
                />
              </Field>
            </li>
          </ol>
          {error && (
            <div role="alert" className="inline-error">
              {error}
            </div>
          )}
          <div className="row">
            <button className="primary">
              <Wifi />
              {connecting ? 'Connecting…' : 'Connect'}
            </button>
          </div>
        </form>
        <div className="device-card stack">
          <h2>What you get</h2>
          <InfoRows
            items={[
              ['Live twin', 'The robot on screen moves like the real one'],
              ['Motors', 'Angle, current and faults of each joint'],
              ['Computer', 'Temperature, memory and network'],
              ['Drive', 'Named movements, once the owner allows motion'],
            ]}
          />
          <p>
            First time with this robot? Its computer needs Island Runtime once. The steps are in
            docs/jetson.md.
          </p>
          <LinkButton onClick={() => set({ section: 'Home' })}>No robot here? Use the simulator</LinkButton>
        </div>
      </div>
    </>
  )
}
function choicesForSelection(name: string, rig: Rig | null, signals: Signal[]) {
  return name && (rig?.joints.some((j) => j.name === name) || signals.some((s) => s.name === name))
    ? name
    : ''
}
function Twin({ device }: { device: DeviceInfo }) {
  const legs = useStudio((s) => s.boot!.profiles.find((p) => p.id === s.device?.profile)?.motion === 'legs')
  const { project, rig: local, profiles } = useData()
  const { last, live, age, status: summary } = useStatus()
  const history = useStream((s) => s.history)
  const [name, select] = useState('')
  const [external, setRig] = useState<Rig | null>(null)
  const [details, open] = useState(false)
  const compatible = profiles.some((p) => p.id === device.profile && p.version === device.revision)
  const rig = compatible ? (device.profile === project.profile ? local : external) : null
  useEffect(() => {
    if (!compatible || project.profile === device.profile) return
    let current = true
    loadRig(device.profile)
      .then((v) => {
        if (current) setRig(v)
      })
      .catch(fail)
    return () => {
      current = false
    }
  }, [compatible, device.profile, project.profile])
  const matches = last?.joints || []
  const first =
    matches.find((s) => s.fault)?.name ||
    matches.find((s) => s.position_rad != null)?.name ||
    rig?.joints[0]?.name
  const selected = choicesForSelection(name, rig, matches) || first
  const signal = matches.find((s) => s.name === selected)
  const lastTime = last?.timestamp_ms ?? 0
  const points = history.flatMap((f) => {
    const s = f.joints.find((j) => j.name === selected)
    if (!s || s.online === false || s.position_rad == null) return []
    return [[(f.timestamp_ms - lastTime) / 1000, degrees(s.position_rad)]]
  })
  const fault = matches.find((s) => s.fault && rig?.joints.some((j) => j.name === s.name))?.name
  const choices = Array.from(
    new Set([...(rig?.joints.map((j) => j.name) ?? []), ...matches.map((j) => j.name)]),
  )
  const unmeasured =
    rig?.joints.filter(
      (j) => !matches.some((s) => s.name === j.name && s.position_rad != null && s.online !== false),
    ).length ?? 0
  return (
    <div className="twin">
      <div className={'scene twin-stage' + (!live ? ' stale' : '')}>
        {rig ? (
          <Robot
            rig={rig}
            profile={device.profile}
            live
            selected={rig.joints.some((j) => j.name === selected) ? (selected ?? null) : null}
            select={select}
            fault={fault}
          />
        ) : (
          <div className="loading">
            {compatible
              ? 'Loading profile…'
              : 'Install ' + device.profile + ' v' + device.revision + ' to display this device.'}
          </div>
        )}
        <span className="live-badge">
          <Tag tone={live ? 'good' : 'warning'}>
            <Activity />
            {summary}
          </Tag>
        </span>
        <small className="readonly">
          <LockKeyhole size={15} /> Read-only
        </small>
        <div className="twin-caption">
          {!live ? (
            <strong>
              {last ? 'Frozen · last reading ' + age + ' s ago' : 'Reference pose · no sensor feedback'}
            </strong>
          ) : (
            <>
              <div className="row legend">
                <span>
                  <CircleDot />
                  Online
                </span>
                <span>
                  <CircleAlert />
                  Offline
                </span>
                <span>
                  <TriangleAlert className="bad" />
                  Fault
                </span>
              </div>
              {(unmeasured > 0 || !last?.base_wxyz.length) && (
                <small>
                  {[
                    unmeasured ? unmeasured + ' joints at reference pose' : '',
                    !last?.base_wxyz.length ? 'Orientation unavailable' : '',
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </small>
              )}
            </>
          )}
        </div>
      </div>
      <aside className="twin-details scroll stack">
        <div className="row between">
          <select
            className="heading-select"
            aria-label="Choose joint"
            value={selected || ''}
            onChange={(e) => select(e.target.value)}
          >
            {choices.map((j) => (
              <option key={j} value={j}>
                {humanize(j)}
              </option>
            ))}
          </select>
          <Tag tone={live && signal?.fault ? 'danger' : live && signal?.online ? 'good' : ''}>
            {live ? status(signal) : last ? 'Stale' : 'Unknown'}
          </Tag>
        </div>
        {signal?.fault && (
          <p className="bad">
            <TriangleAlert size={17} /> {signal.fault}
          </p>
        )}
        <div className="stack-tight">
          <p>{live ? 'Encoder angle' : last ? 'Last encoder angle' : 'Encoder angle'}</p>
          <div className="row between">
            <strong className="readout">
              {signal?.online === false ? '—' : angle(signal?.position_rad)}
            </strong>
            <small>
              {signal?.position_rad != null && signal.online !== false ? date(lastTime) : 'No measurement'}
            </small>
          </div>
        </div>
        {points.length > 0 && <Plot points={points} small unit="°" />}
        <InfoRows
          items={[
            ['Speed', signal?.velocity_rad_s != null ? fmt(degrees(signal.velocity_rad_s), 1) + ' °/s' : '—'],
            ['Temperature', signal?.temperature_c != null ? fmt(signal.temperature_c, 1) + ' °C' : '—'],
            ['Current', signal?.current_a != null ? fmt(signal.current_a, 2) + ' A' : '—'],
          ]}
        />
        <hr />
        <h3>
          <Rotate3D />
          Body orientation<small>IMU</small>
        </h3>
        <InfoRows items={orientation(last, legs)} />
        <LinkButton onClick={() => open(true)}>All joints and signals</LinkButton>
      </aside>
      {details && (
        <Dialog title="All joints and signals" close={() => open(false)} wide>
          <p>{summary} · Select a joint to inspect its readings.</p>
          <div className="list">
            {choices.map((j) => {
              const v = matches.find((x) => x.name === j)
              return (
                <button
                  key={j}
                  onClick={() => {
                    select(j)
                    open(false)
                  }}
                >
                  <b className="grow">{humanize(j)}</b>
                  <small>{live ? status(v) : last ? 'Last · ' + status(v) : 'Unknown'}</small>
                  <span>{v?.online === false ? '—' : angle(v?.position_rad)}</span>
                  <ChevronRight />
                </button>
              )
            })}
          </div>
        </Dialog>
      )}
    </div>
  )
}
function HostDetails({
  device: d,
  page,
  close,
}: {
  device: DeviceInfo
  page: 'Network' | 'Power and temperatures'
  close: () => void
}) {
  const number = (v: number | null, units: string) => (v == null ? 'Unavailable' : fmt(v, 2) + ' ' + units)
  return (
    <Dialog title={page} close={close}>
      <small>Last host report · {date(d.reported_ms)}</small>
      {page === 'Network' ? (
        d.interfaces.length ? (
          d.interfaces.map((link) => (
            <section className="stack" key={link.name}>
              <div className="row">
                <b>{link.name}</b>
                {link.wireless && <Wifi />}
                <Tag tone={link.state === 'up' ? 'good' : ''}>{humanize(link.state)}</Tag>
              </div>
              <InfoRows
                items={[
                  ['Received', link.received == null ? '—' : bytes(link.received)],
                  ['Sent', link.sent == null ? '—' : bytes(link.sent)],
                  ['Receive errors', link.receive_errors ?? '—'],
                  ['Send errors', link.send_errors ?? '—'],
                ]}
              />
            </section>
          ))
        ) : (
          <p>No network counters reported.</p>
        )
      ) : (
        <>
          <h3>Module input</h3>
          <InfoRows
            items={[
              ['Input power', number(d.module_power_w, 'W')],
              ['Voltage', number(d.module_input_v, 'V')],
              ['Current', number(d.module_input_a, 'A')],
            ]}
          />
          <hr />
          <h3>Thermal zones</h3>
          {d.temperatures.length ? (
            d.temperatures.map((t, i) => (
              <div className="row between" key={i}>
                <span>{humanize(t.name)}</span>
                <b>{number(t.celsius, '°C')}</b>
              </div>
            ))
          ) : (
            <p>No temperature sensors reported.</p>
          )}
        </>
      )}
    </Dialog>
  )
}
function SystemInfo({ device: d }: { device: DeviceInfo }) {
  const [open, show] = useState(false)
  const [details, select] = useState<'Network' | 'Power and temperatures' | null>(null)
  const connected = useStudio((s) => s.connected)
  const rows: [string, number | null, string][] = [
    ['Processor', d.cpu_pct, d.cpu_pct == null ? 'Unavailable' : fmt(d.cpu_pct, 1) + '%'],
    ['Graphics', d.gpu_pct, d.gpu_pct == null ? 'Unavailable' : fmt(d.gpu_pct, 1) + '%'],
    [
      'Memory',
      d.memory_total ? (d.memory_used / d.memory_total) * 100 : null,
      d.memory_total ? bytes(d.memory_used) + ' of ' + bytes(d.memory_total) : 'Unavailable',
    ],
    [
      'Storage',
      d.disk_total ? ((d.disk_total - d.disk_free) / d.disk_total) * 100 : null,
      d.disk_total ? bytes(d.disk_total - d.disk_free) + ' of ' + bytes(d.disk_total) : 'Unavailable',
    ],
  ]
  return (
    <div className="page scroll two-column">
      <div className="stack">
        <div className="row">
          <h2>{d.hardware}</h2>
          <Tag tone={connected ? 'good' : ''}>{connected ? 'Online' : 'Last report'}</Tag>
        </div>
        <p>
          {d.os} · Runtime v{d.runtime}
        </p>
        {rows.map(([name, n, text]) => (
          <div className="resource" key={name}>
            <div className="row between">
              <span>{name}</span>
              <b>{text}</b>
            </div>
            {n != null && <progress max={100} value={n} aria-label={name} />}
          </div>
        ))}
        <InfoRows
          items={[['CPU temperature', d.temp_c == null ? 'Unavailable' : fmt(d.temp_c, 1) + ' °C']]}
        />
        <div className="row host-actions">
          <button onClick={() => select('Network')}>
            <Wifi />
            Network
          </button>
          <button onClick={() => select('Power and temperatures')}>
            <Thermometer />
            Power and temperatures
          </button>
        </div>
        {details && <HostDetails device={d} page={details} close={() => select(null)} />}
      </div>
      <aside className="stack">
        <h2>Manage</h2>
        <div className="list management">
          <button onClick={() => show(true)}>
            <Cpu />
            <div className="grow stack-tight">
              <b>System information</b>
              <small>Operating system and service identity</small>
            </div>
            <ChevronRight />
          </button>
          <button onClick={() => goDevice('Settings')}>
            <Wifi />
            <div className="grow stack-tight">
              <b>Device and pairing</b>
              <small>Display name and connection</small>
            </div>
            <ChevronRight />
          </button>
          <button onClick={() => goDevice('Programs')}>
            <HardDrive />
            <div className="grow stack-tight">
              <b>Program storage</b>
              <small>Inspect versions and remove copies</small>
            </div>
            <ChevronRight />
          </button>
          <button onClick={() => goDevice('Diagnostics')}>
            <Activity />
            <div className="grow stack-tight">
              <b>Diagnostics</b>
              <small>Sensor health, service events and export</small>
            </div>
            <ChevronRight />
          </button>
        </div>
      </aside>
      {open && (
        <Dialog title="System information" close={() => show(false)}>
          <InfoRows
            items={[
              ['Machine', d.hardware],
              ['OS', d.os],
              ['Kernel', d.kernel || '—'],
              ['Architecture', d.arch],
              ['Uptime', d.uptime_s ? fmt(d.uptime_s / 3600, 1) + ' h' : '—'],
              ['Profile', d.profile + ' v' + d.revision],
              ['Runtime', d.runtime],
              ['Available storage', d.disk_total ? bytes(d.disk_free) : '—'],
            ]}
          />
          {d.jetson_release && <small className="wrap">Jetson Linux · {d.jetson_release}</small>}
          <small className="wrap">Device identity · {d.id}</small>
        </Dialog>
      )}
    </div>
  )
}
function Diagnostics({ device }: { device: DeviceInfo }) {
  const { live, last, status: state, age } = useStatus()
  const reading = useStream((s) => s.reading)
  const connected = useStudio((s) => s.connected)
  const { project, rig } = useData()
  const faults = last?.joints.filter((j) => j.fault) || []
  return (
    <div className="page scroll stack">
      <div className={'callout row ' + (live ? '' : 'caution')}>
        {live ? <Activity /> : <CircleAlert />}
        <div className="grow">
          <h3>
            {connected
              ? live
                ? 'Receiving sensor readings'
                : humanize(reading?.status || 'No feedback')
              : 'Connection lost'}
          </h3>
          <p>
            {!connected
              ? 'Current device and program states are unknown.'
              : live
                ? 'Values come from the local feedback bridge.'
                : 'The twin needs current measurements from the device.'}{' '}
            {last && !live ? 'Last reading ' + age + ' s ago.' : ''}
          </p>
        </div>
        {connected ? (
          <button onClick={() => void attempt(inspect)}>
            <RefreshCw />
            Refresh
          </button>
        ) : (
          <button onClick={() => void attempt(() => connect())}>Reconnect</button>
        )}
      </div>
      <div className="two-column">
        <div className="stack">
          <h2>{live ? 'Current readings' : 'Last known state'}</h2>
          <InfoRows
            items={[
              ['Runtime', device.runtime],
              ['Measurements', state],
              ['Program', last ? programStatus(last, true) : 'Unknown'],
              ['IMU', last?.base_wxyz.length === 4 ? 'Reported' : 'Unavailable'],
              [
                'Actuators',
                <Summary frame={last} rig={project.profile === device.profile ? rig : undefined} />,
              ],
              ['Battery', battery(last)],
            ]}
          />
          {faults.map((f) => (
            <div key={f.name} className="bad row">
              <TriangleAlert />
              {humanize(f.name)} · {f.fault}
            </div>
          ))}
          <LinkButton onClick={() => goDevice('Live twin')}>All signals</LinkButton>
        </div>
        <section className="stack">
          <h2>Runtime events</h2>
          {device.events.map((v, i) => (
            <div className="event" key={i}>
              <small>{date(Number(v.split(' ')[0]))}</small>
              <p>{v.slice(v.indexOf(' ') + 1)}</p>
            </div>
          ))}
          <button onClick={() => void attempt(report)}>
            <Download />
            Export diagnostics
          </button>
        </section>
      </div>
    </div>
  )
}
function DevicePreferences({ device }: { device: DeviceInfo }) {
  const [name, change] = useState(device.name)
  const connected = useStudio((s) => s.connected)
  return (
    <div className="page scroll two-column">
      <div className="stack">
        <h2>Device name</h2>
        <Field label="Display name">
          <input value={name} maxLength={64} onChange={(e) => change(e.target.value)} />
        </Field>
        <div>
          <button
            className="primary"
            {...unless(
              !connected
                ? 'Connect the robot again first.'
                : !name.trim()
                  ? 'Type a name first.'
                  : name === device.name && 'This name is already saved.',
              async () => {
                set({ device: await deviceCall<DeviceInfo>('rename', { name: name.trim() }) })
                notify('Device name saved')
              },
            )}
          >
            Save changes
          </button>
        </div>
      </div>
      <aside className="stack">
        <h2>Connection</h2>
        <p className="row">
          <ShieldCheck />
          Paired device identity
        </p>
        <small className="wrap">{device.id}</small>
        <p>Pairing credentials stay in memory for this session. Disconnect to forget them.</p>
        <div>
          <button onClick={() => void attempt(disconnect)}>Disconnect and forget</button>
        </div>
      </aside>
    </div>
  )
}
export function Devices() {
  const d = useStudio((s) => s.device)
  const { profiles } = useData()
  const connected = useStudio((s) => s.connected)
  const page = useStudio((s) => s.devicePage)
  useEffect(() => {
    if (!connected) return
    let updating = false
    const refresh = () => {
      if (updating || !get().connected) return
      updating = true
      void inspect()
        .then(() => (page === 'Programs' ? inventory() : undefined))
        .catch(() => {})
        .finally(() => (updating = false))
    }
    const timer = setInterval(refresh, page === 'Jetson' ? 2200 : 5500)
    refresh()
    return () => clearInterval(timer)
  }, [page, connected])
  if (!d) return <Pairing />
  return (
    <>
      <Head
        title={d.name}
        subtitle={
          (profiles.find((p) => p.id === d.profile)?.name || d.profile) +
          '  /  ' +
          (connected ? 'Connected' : 'Disconnected')
        }
      >
        {!connected && hasPairing() && (
          <button className="primary" onClick={() => void attempt(() => connect())}>
            Reconnect
          </button>
        )}
        <button onClick={() => void attempt(disconnect)}>{connected ? 'Disconnect' : 'Forget'}</button>
      </Head>
      <Tabs label="Device Manager" items={pages} active={page} onChange={(p) => set({ devicePage: p })} />
      {page === 'Live twin' ? (
        <Twin device={d} />
      ) : page === 'Jetson' ? (
        <SystemInfo device={d} />
      ) : page === 'Programs' ? (
        <Onboard />
      ) : page === 'Diagnostics' ? (
        <Diagnostics device={d} />
      ) : (
        <DevicePreferences device={d} />
      )}
    </>
  )
}
