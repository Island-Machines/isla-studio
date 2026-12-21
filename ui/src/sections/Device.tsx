import { useEffect, useRef, useState } from 'preact/hooks';
import { api } from '../lib/api';
import { section } from '../lib/store';
import { selectedProgram, openMotion } from '../lib/navigation';
import { Icon } from '../components/icons';
import '../styles/device.css';
import type { Library } from '../lib/motions';

const SNAPSHOT_LIMIT_MS = 3000;
interface Snapshot {
  label: string;
  interval: number;
  host: string;
  kernel: string;
  python: string;
  runtime: string;
  l4t: string;
  uptime_s: number;
  request_ms: number;
  battery: number | null;
  cpu: number | null;
  gpu: number | null;
  memory: [number, number];
  storage: [number, number];
  temperatures: Record<string, number>;
  sample?: {
    phase: string;
    age_ms: number;
    roll: number;
    pitch: number;
    rotation: number;
    current: number;
    voltage: [number, number] | null;
  } | null;
  inventory: {
    path: string;
    sha256: string;
    bytes: number;
    policy?: { name?: string; skill?: string; created?: string; schema: number };
  }[];
  programs: { id: string; name: string; version: string; policy_sha256: string; bytes: number }[];
  journal: string[];
  controllers: string[];
  markers: string[];
  events: [string, string][];
  records: { stage: string; utc: string; elapsed_s: number; confirmed: boolean; imu_errors: number; max_tilt_change_deg: number }[];
}
const device = '/api/motions/device';
const bytes = (v: number) =>
  v >= 1024 ** 3 ? (v / 1024 ** 3).toFixed(1) + ' GiB' : v >= 1024 ** 2 ? Math.round(v / 1024 ** 2) + ' MiB' : Math.ceil(v / 1024) + ' KiB';

function Meter({ name, value, detail }: { name: string; value: number | null; detail?: string }) {
  return (
    <div class="device-meter">
      <div class="mode-row">
        <span class="t-title">{name}</span>
        <span class="t-data">{value == null ? 'Unavailable' : value.toFixed(1) + '%'}</span>
      </div>
      {value != null && (
        <div>
          <i style={{ width: Math.min(100, Math.max(0, value)) + '%' }} />
        </div>
      )}
      {detail && <p class="t-meta">{detail}</p>}
    </div>
  );
}

export function Device() {
  const [data, setData] = useState<Snapshot>();
  const [filter, setFilter] = useState('');
  const [library, setLibrary] = useState<Library>();
  const [linked, setLinked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [fault, setFault] = useState('');
  const [stamp, setStamp] = useState('');
  const [id, setId] = useState(selectedProgram.value);
  const generation = useRef(0);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    api
      .get<Library>('/api/motions')
      .then(setLibrary)
      .catch((e) => setFault(e.message));
  }, []);
  useEffect(() => {
    if (!linked) return;
    const n = ++generation.current;
    let timer = 0;
    const hidden = () => {
      if (document.hidden) {
        generation.current++;
        clearTimeout(timer);
        setLinked(false);
        setData(undefined);
        setMessage('Disconnected while this window was hidden. Find the Jetson again to refresh its readings.');
      }
    };
    document.addEventListener('visibilitychange', hidden);
    const poll = async () => {
      try {
        if (document.hidden) {
          hidden();
          return;
        }
        const start = performance.now();
        const s = await api.post<Snapshot>(device, { op: 'status' });
        if (generation.current !== n) return;
        // Include the entire browser round trip in the upper bound on sample age.
        const age = (s.sample?.age_ms ?? 0) + Math.max(s.request_ms, performance.now() - start);
        if (!Number.isFinite(age) || age < 0 || age >= SNAPSHOT_LIMIT_MS) s.sample = null;
        if (s.sample) expires.current = performance.now() + SNAPSHOT_LIMIT_MS - age;
        setData(s);
        setStamp(new Date().toLocaleTimeString());
        timer = window.setTimeout(poll, s.interval * 1000);
      } catch (e) {
        if (generation.current === n) {
          setData(undefined);
          setFault((e as Error).message);
          setLinked(false);
        }
      }
    };
    if (!busy) void poll();
    return () => {
      generation.current++;
      document.removeEventListener('visibilitychange', hidden);
      clearTimeout(timer);
    };
  }, [linked, revision, busy]);
  const expires = useRef(0);
  useEffect(() => {
    if (!data?.sample) return;
    const timer = window.setTimeout(
      () => {
        setData((old) => (old === data ? { ...data, sample: null } : old));
      },
      Math.max(0, expires.current - performance.now()),
    );
    return () => clearTimeout(timer);
  }, [data]);
  const act = async (body: Record<string, unknown>) => {
    setBusy(true);
    setFault('');
    setMessage('');
    try {
      const r = await api.post<{ message: string }>(device, body);
      setMessage(r.message);
    } catch (e) {
      setFault((e as Error).message);
    } finally {
      setBusy(false);
      setRevision((v) => v + 1);
    }
  };
  const programs =
    library?.programs.filter(
      (p) => p.robot === 'luma_1' && p.engine !== 'joints' && p.engine !== 'standing' && p.available && !p.archived,
    ) ?? [];
  const current = programs.find((p) => p.id === id) ?? programs[0];
  const baseline = library?.programs.find((p) => p.id === 'stand');
  const local = library?.programs.filter((p) => p.robot === 'luma_1' && !p.archived) ?? [];
  const files =
    data?.inventory.filter((f) =>
      [f.path, f.policy?.name, f.policy?.skill, f.sha256].join(' ').toLowerCase().includes(filter.trim().toLowerCase()),
    ) ?? [];
  const copyName = current?.id === 'five' ? 'forward-five' : current?.name;
  const existing = data?.programs.find((p) => p.name === copyName && p.version === current?.version);
  const connection = (
    <button
      class="btn"
      disabled={busy}
      onClick={() => {
        generation.current++;
        setData(undefined);
        setFault('');
        setMessage('');
        setFilter('');
        setLinked(!linked);
      }}
    >
      {linked ? 'Disconnect' : 'Find Jetson'}
    </button>
  );
  function jump(area: string) {
    const el = document.getElementById('device-' + area);
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: 'start' });
  }
  return (
    <main class="device-page">
      <div class="device-inner">
        <header class="device-header">
          <div>
            <h1 class="t-headline">Device Manager</h1>
            <p class="t-meta">{data ? data.label + ' · ' + data.host : 'LUMA-1 · Paired Wi-Fi device'}</p>
          </div>
          <div class="actions">
            <span class={'status ' + (data ? 'ok' : linked ? 'busy' : 'off')} role="status">
              {data ? 'Jetson online · ' + stamp : linked ? 'Looking for luma-wifi…' : 'Offline'}
            </span>
            {linked && data && (
              <button disabled={busy} class="btn ghost small" onClick={() => setRevision((v) => v + 1)}>
                Refresh
              </button>
            )}
            {data && connection}
          </div>
        </header>
        {fault && (
          <p class="error-line" role="alert">
            {fault}
          </p>
        )}
        {message && (
          <p class="t-title" role="status">
            {message}
          </p>
        )}
        {!data ? (
          <div class="device-offline">
            <section class="pairing">
              <span class="device-icon">
                <Icon name="server" size={36} />
              </span>
              <h2 class="t-headline">LUMA-1</h2>
              <p class="t-title">Jetson Orin Nano Super</p>
              <p class="t-body">
                Find the paired Jetson to check its battery and system readings, browse onboard programs and review diagnostics.
              </p>
              <div class="pairing-row">
                <span class="t-meta">
                  Wi-Fi · <code>luma-wifi</code>
                </span>
                {connection}
              </div>
              <p class="t-meta">
                This opens a management connection over SSH. It never starts a controller. The Jetson can be online with motor power off.
              </p>
              <details>
                <summary class="block-title">Trouble connecting?</summary>
                <p class="t-meta">
                  Check the paired Wi-Fi connection. Studio uses the verified SSH profile on this computer. If the host identity changes,
                  ask the equipment lead to check the device.
                </p>
              </details>
            </section>
            <section class="offline-library">
              <h2 class="t-title">On this computer</h2>
              <p class="t-meta">
                Open local results while the Jetson is offline. The Motion Library also holds programs for your other robots.
              </p>
              {local.slice(0, 4).map((p) => (
                <button key={p.id} class="run-row" onClick={() => openMotion(p.id, p.robot)}>
                  <span class="run-name">{p.name}</span>
                  <span class="run-meta">{p.version}</span>
                  <span class="t-meta">
                    {p.engine === 'standing'
                      ? 'Recorded balance'
                      : p.history.length
                        ? p.history[0].passed
                          ? 'Last check passed'
                          : 'Review last run'
                        : p.holdout
                          ? 'Walking study'
                          : 'No local run'}
                  </span>
                  <Icon name="chevron" />
                </button>
              ))}
              <button class="btn small ghost" onClick={() => openMotion('', 'luma_1')}>
                Motion Library
              </button>
            </section>
          </div>
        ) : (
          <>
            <nav class="device-jump" aria-label="Device sections">
              {['System', 'Programs', 'Diagnostics', 'Records'].map((area) => (
                <button key={area} class="btn ghost small" onClick={() => jump(area)}>
                  {area}
                </button>
              ))}
            </nav>
            <div class="device-columns">
              <section class="block" tabIndex={-1} id="device-System">
                <h2 class="t-headline">
                  <Icon name="cpu" />
                  System
                </h2>
                <p class="t-meta">
                  {data.host} · luma-wifi · {data.request_ms} ms per request
                </p>
                <Meter name="CPU" value={data.cpu} />
                <Meter name="GPU" value={data.gpu} />
                {(['memory', 'storage'] as const).map((k) => (
                  <Meter
                    key={k}
                    name={k === 'memory' ? 'Memory' : 'Storage'}
                    value={(100 * data[k][0]) / data[k][1]}
                    detail={bytes(data[k][0]) + ' of ' + bytes(data[k][1])}
                  />
                ))}
                <Meter
                  name="Battery"
                  value={data.battery}
                  detail={data.battery == null ? 'No battery capacity reported by the Jetson.' : undefined}
                />
                <div class="block">
                  <h3 class="block-title">Temperature</h3>
                  {!Object.keys(data.temperatures).length && <p class="t-meta">No temperature readings available.</p>}
                  {Object.entries(data.temperatures).map(([name, c]) => (
                    <div key={name} class="mode-row t-meta">
                      <span>{name}</span>
                      <strong>{c.toFixed(1)} °C</strong>
                    </div>
                  ))}
                </div>
                <div class="block">
                  <h3 class="block-title">LUMA Runtime {data.runtime}</h3>
                  <p class="t-meta">
                    On-demand management · {Math.floor(data.uptime_s / 60)} min system uptime
                    <br />
                    {data.l4t}
                    <br />
                    Linux {data.kernel} · Python {data.python}
                  </p>
                </div>
                <form
                  class="block"
                  key={data.label + '/' + data.interval}
                  onSubmit={(e) => {
                    e.preventDefault();
                    const values = new FormData(e.currentTarget);
                    void act({ op: 'configure', label: values.get('label'), interval: Number(values.get('interval')) });
                  }}
                >
                  <h3 class="block-title">Device settings</h3>
                  <label class="field">
                    <span>Display name</span>
                    <input class="input" name="label" maxLength={32} required defaultValue={data.label} />
                  </label>
                  <label class="field">
                    <span>Refresh</span>
                    <select class="input" name="interval">
                      {[3, 5, 10, 30].map((i) => (
                        <option key={i} value={i} selected={i === data.interval}>
                          {i} seconds
                        </option>
                      ))}
                    </select>
                  </label>
                  <button class="btn small ghost" disabled={busy}>
                    Save settings
                  </button>
                </form>
              </section>
              <section class="block" tabIndex={-1} id="device-Programs">
                <h2 class="t-headline">
                  <Icon name="stack" />
                  Programs
                </h2>
                <h3 class="block-title">Onboard files · {data.inventory.length}</h3>
                <p class="t-meta">Existing controllers, models and policies are read-only. SHA-256 identifies the exact revision.</p>
                {data.inventory.length > 4 && (
                  <input
                    type="search"
                    class="input"
                    value={filter}
                    aria-label="Search onboard files"
                    placeholder="Search files or versions"
                    onInput={(e) => setFilter(e.currentTarget.value)}
                  />
                )}
                {!files.length && (
                  <p class="t-meta">
                    {data.inventory.length ? 'No files match your search.' : 'No recognized controller or policy files.'}
                  </p>
                )}
                {files.map((file) => (
                  <details key={file.path}>
                    <summary class="t-title">
                      {file.policy?.name || file.path} <span class="t-meta">· {file.sha256.slice(0, 8)}</span>
                    </summary>
                    {file.policy && (
                      <p class="t-meta">
                        {file.path} · policy format {file.policy.schema}
                        {file.policy.skill && ' · ' + file.policy.skill}
                        {file.policy.created && ' · ' + file.policy.created}
                      </p>
                    )}
                    <code>{file.sha256}</code>
                    {local
                      .filter((p) => p.policy_sha256 === file.sha256 && p.engine !== 'standing')
                      .map((p) => (
                        <button class="text-control" key={p.id} onClick={() => openMotion(p.id, p.robot)}>
                          Matches {p.name} {p.version}
                        </button>
                      ))}
                    <p class="t-meta">
                      {bytes(file.bytes)}
                      {file.path === 'standing/bringup.py' &&
                        library &&
                        ' · ' +
                          (file.sha256 === baseline?.onboard_sha256 ? 'Matches registered Jetson source' : 'Changed since registration')}
                    </p>
                  </details>
                ))}
                <div class="block">
                  <h3 class="block-title">Review storage · {data.programs.length}</h3>
                  {data.programs.length > 0 && (
                    <p class="t-meta">{bytes(data.programs.reduce((sum, p) => sum + p.bytes, 0))} of program data</p>
                  )}
                  <p class="t-meta">
                    Copies stay on the Jetson for offline actor checks. No package starts automatically or replaces the controller.
                  </p>
                  {current && (
                    <>
                      <select aria-label="Program to copy" class="input" value={current.id} onChange={(e) => setId(e.currentTarget.value)}>
                        {programs.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} · {p.version}
                          </option>
                        ))}
                      </select>
                      {existing && <p class="t-meta">That name and version are already stored. Check the existing copy below.</p>}
                      <button class="btn small ghost" disabled={busy || !!existing} onClick={() => act({ op: 'store', id: current.id })}>
                        Copy for review
                      </button>
                    </>
                  )}
                  {data.programs.map((p) => (
                    <div class="block" key={p.id}>
                      <h4 class="t-title">
                        {p.name} · {p.version}
                      </h4>
                      <p class="t-meta">
                        {bytes(p.bytes)} · policy {p.policy_sha256.slice(0, 12)}
                      </p>
                      <div class="actions">
                        <button class="btn small ghost" disabled={busy} onClick={() => act({ op: 'check', id: p.id })}>
                          Check actor
                        </button>
                        <button
                          class="btn small ghost"
                          disabled={busy}
                          onClick={() => {
                            if (confirm('Remove the review copy of ' + p.name + ' ' + p.version + ' from the Jetson?'))
                              void act({ op: 'remove', id: p.id });
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
              <section class="block" tabIndex={-1} id="device-Diagnostics">
                <h2 class="t-headline">
                  <Icon name="tool" />
                  Diagnostics
                </h2>
                <h3 class="block-title">Controller snapshot</h3>
                {data.sample ? (
                  <>
                    <p class="t-meta">
                      {data.sample.phase} · sampled at {stamp} · {data.sample.age_ms} ms old at source
                    </p>
                    <div class="readout-grid">
                      {(
                        [
                          ['Roll', data.sample.roll, '°'],
                          ['Pitch', data.sample.pitch, '°'],
                          ['Rotation', data.sample.rotation, 'rad/s'],
                          ['Max |Iq|', data.sample.current, 'A'],
                        ] as const
                      ).map(([label, v, unit]) => (
                        <div key={label}>
                          <p class="t-meta">{label}</p>
                          <strong>
                            {v} {unit}
                          </strong>
                        </div>
                      ))}
                    </div>
                    {data.sample.voltage && <p class="t-meta">Session bus range · {data.sample.voltage.join('–')} V</p>}
                  </>
                ) : (
                  <p class="t-meta">No fresh controller snapshot. Studio never opens the motor or IMU interfaces here.</p>
                )}
                <p class="t-meta">
                  {data.controllers.length
                    ? 'Observed processes · ' + data.controllers.join(', ')
                    : 'No known controller process observed.'}{' '}
                  Motor state is unknown.
                </p>
                <p class="t-meta">Studio’s E-stop only controls its direct motor link. It cannot stop a separate Jetson process.</p>
                {data.markers.length > 0 && <p class="error-line">Pending stop or command files · {data.markers.join(', ')}</p>}
                <details class="block">
                  <summary class="block-title">Wireless system log</summary>
                  {data.journal.length ? (
                    data.journal.map((line, i) => (
                      <p class="t-meta" key={i}>
                        {line}
                      </p>
                    ))
                  ) : (
                    <p class="t-meta">No accessible luma-link-watch entries.</p>
                  )}
                </details>
                <h3 class="block-title">Runtime log</h3>
                {!data.events.length && <p class="t-meta">No stored events.</p>}
                {data.events.map(([utc, msg], i) => (
                  <p key={i} class="t-meta">
                    {utc} UTC
                    <br />
                    {msg}
                  </p>
                ))}
                <div class="block" id="device-Records" tabIndex={-1}>
                  <h3 class="block-title">Policy validation</h3>
                  {local.map((p) => (
                    <button
                      key={p.id}
                      class="run-row"
                      onClick={() => {
                        selectedProgram.value = p.id;
                        section.value = 'motions';
                      }}
                    >
                      <span class="run-name">
                        {p.name} · {p.version}
                      </span>
                      <span class="run-meta">
                        {p.history.length ? (p.history[0].passed ? 'Last run passed' : 'Review last run') : 'No local run'}
                      </span>
                      {p.holdout && (
                        <span class="t-meta">
                          {p.holdout.passed}/{p.holdout.total} randomized trials passed
                        </span>
                      )}
                    </button>
                  ))}
                  <p class="t-meta">
                    Laptop simulations and recorded inputs only. Physical deployment requires independent engineering validation and
                    qualified adult supervision.
                  </p>
                </div>
                <div class="block">
                  <h3 class="block-title">Supervised test records</h3>
                  {library?.programs
                    .filter((p) => p.robot === 'luma_1')
                    .flatMap((p) =>
                      p.reviews.map((r, i) => (
                        <details key={p.id + i}>
                          <summary class="t-title">
                            {p.name} · {p.version} · {r.outcome}
                          </summary>
                          <p class="t-meta">
                            {r.utc} UTC · {r.operator}
                          </p>
                          <p class="t-body">{r.note}</p>
                        </details>
                      )),
                    )}
                  <p class="t-meta">Select a version in the Motion Library to add operator observations.</p>
                  <h3 class="block-title">Onboard testing records</h3>
                  <p class="t-meta">Historical observations from results.jsonl. Operator identity and supervision are unverified.</p>
                  {[...data.records].reverse().map((r, i) => (
                    <details key={i}>
                      <summary class="t-title">
                        {r.stage ?? 'Observation'} · {r.elapsed_s ?? '—'} s
                      </summary>
                      <p class="t-meta">
                        {r.utc}
                        <br />
                        IMU errors {r.imu_errors ?? '—'} · tilt change {r.max_tilt_change_deg ?? '—'}°
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
