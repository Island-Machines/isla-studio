import { useEffect, useRef, useState } from 'preact/hooks';
import { Curve } from '../components/charts';
import { autoplay } from '../lib/theme';
import { api } from '../lib/api';
import { availableVersion } from '../lib/program';
import { activeRobot, robots, section } from '../lib/store';
import { libraryRobot, openMotion, programFor, selectedProgram } from '../lib/navigation';
import type { Library, Program, Result, Verdict } from '../lib/motions';
import { Player, ExecutionTrace } from '../components/Player';
import { refreshRobots } from './Hangar';
import { Practice, PracticePicker, type PracticeSource } from './Practice';
import { Icon } from '../components/icons';

const endpoint = '/api/motions';

export function Motions({ runner }: { runner: boolean }) {
  const [data, setData] = useState<Library>();
  const [error, setError] = useState('');
  const [archive, showArchive] = useState(false);
  const [editing, setEditing] = useState(false);
  const [importing, setImporting] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  const [template, setTemplate] = useState<Program>();
  const [drive, setDrive] = useState<PracticeSource>();
  const [take, setTake] = useState(0);
  const reload = () =>
    api
      .get<Library>(endpoint)
      .then(setData)
      .catch((e) => setError(e.message));
  useEffect(() => {
    if (!robots.value) void refreshRobots();
    void reload();
  }, []);
  const target = data?.programs.find((p) => p.id === selectedProgram.value);
  const robot = target?.robot || libraryRobot.value || activeRobot.value || 'luma_1';
  const label = robots.value?.find((r) => r.id === robot)?.name ?? robot;
  const items = data?.programs.filter((p) => p.robot === robot && (!p.archived || (archive && !runner)));
  const options = new Set([...(robots.value?.map((r) => r.id) ?? []), ...(data?.programs.map((p) => p.robot) ?? [])]);
  useEffect(() => {
    if (target) libraryRobot.value = target.robot;
  }, [target?.robot]);
  useEffect(() => {
    setEditing(false);
    setDrive(undefined);
  }, [runner, robot]);
  const selected = items?.find((p) => p.id === selectedProgram.value) ?? items?.[0];
  if (runner && drive)
    return (
      <Practice
        key={robot + take}
        robot={robot}
        name={label}
        controller={drive}
        back={() => setDrive(undefined)}
        restart={() => setTake((i) => i + 1)}
      />
    );
  return (
    <main class={'motion-page' + (runner ? ' runner' : '')}>
      <aside class="motion-nav" aria-label="Saved programs">
        <div class="mode-row">
          <h1 class="t-headline">{runner ? 'Run program' : 'Motion Library'}</h1>
          {!runner && (
            <button
              class="btn small ghost"
              onClick={() => {
                if (robot !== 'luma_1') return programFor(robot);
                setTemplate(undefined);
                setEditing(!editing);
              }}
            >
              {editing ? 'Cancel' : '+ New'}
            </button>
          )}
        </div>
        {error && (
          <p class="error-line" role="alert">
            {error}
          </p>
        )}
        {!data && !error && (
          <p role="status" class="t-meta">
            Reading saved versions…
          </p>
        )}
        {!editing && (
          <label class="field">
            <span>Robot</span>
            <select class="input" aria-label="Library robot" value={robot} onChange={(e) => openMotion('', e.currentTarget.value, runner)}>
              {[...options].map((id) => (
                <option key={id} value={id}>
                  {robots.value?.find((r) => r.id === id)?.name ?? id}
                </option>
              ))}
            </select>
          </label>
        )}
        {data && editing && !runner ? (
          <Editor
            data={data}
            template={template}
            onSaved={(id) => {
              selectedProgram.value = id;
              setEditing(false);
              void reload();
            }}
          />
        ) : (
          <>
            <div class="t-meta">
              {items?.length || 0} {items?.length === 1 ? 'version' : 'versions'} · {runner ? 'Choose one to run' : 'Select to preview'}
            </div>
            <div class="run-list">
              {items?.map((p) => (
                <button
                  class="run-row"
                  key={p.id}
                  aria-current={selected?.id === p.id}
                  onClick={() => {
                    selectedProgram.value = p.id;
                    setEditing(false);
                  }}
                >
                  <span class="run-name">{p.name}</span>
                  <span class="run-meta">{p.version}</span>
                  <span class="t-meta">
                    {p.engine === 'standing'
                      ? 'Recorded balance'
                      : p.engine === 'joints'
                        ? robots.value?.find((r) => r.id === p.robot)?.drive
                          ? 'Drive sequence'
                          : 'Joint sequence'
                        : p.engine === 'forward'
                          ? 'Forward motion'
                          : p.source.startsWith('snapshot/')
                            ? 'Saved policy'
                            : p.source.replace('run/', '')}
                  </span>
                  <span class="run-meta">
                    {p.archived
                      ? 'Archived'
                      : !p.available
                        ? 'Unavailable'
                        : p.history.length
                          ? p.history[0].passed
                            ? 'Last check passed'
                            : 'Review'
                          : p.engine === 'standing'
                            ? 'Baseline'
                            : 'Untested'}
                  </span>
                </button>
              ))}
            </div>
            {!runner && selected?.available && selected.id.length === 64 && (
              <button
                class="btn ghost small"
                onClick={() => {
                  if (selected.code) programFor(selected.robot, selected);
                  else {
                    setTemplate(selected);
                    setEditing(true);
                  }
                }}
              >
                New version
              </button>
            )}
            {!runner && data?.programs.some((p) => p.archived) && (
              <label class="check">
                <input type="checkbox" checked={archive} onChange={(e) => showArchive(e.currentTarget.checked)} />
                Show archived versions
              </label>
            )}
            {runner && data && <PracticePicker key={robot + selected?.id} robot={robot} program={selected} pick={setDrive} />}
            <p class="t-meta">
              Runs on this computer. Physical tests require independent engineering validation and a qualified adult operator.
            </p>
            <div class="actions">
              <button
                class="btn ghost small"
                onClick={() => {
                  setEditing(false);
                  section.value = runner ? 'motions' : 'run';
                }}
              >
                {runner ? 'Motion Library' : 'Run program'}
              </button>
              {!runner && (
                <button class="btn ghost small" onClick={() => programFor(robot)}>
                  <Icon name="code" /> Program
                </button>
              )}
              {!runner && (
                <>
                  <button class="btn ghost small" disabled={importing} onClick={() => file.current?.click()}>
                    {importing ? 'Checking…' : 'Import package'}
                  </button>
                  <input
                    ref={file}
                    type="file"
                    accept="application/json,.json"
                    aria-label="Motion package"
                    hidden
                    onChange={async (e) => {
                      const input = e.currentTarget;
                      const picked = input.files?.[0];
                      if (!picked) return;
                      input.value = '';
                      setError('');
                      setImporting(true);
                      try {
                        if (picked.size > 4 * 1024 * 1024) throw new Error('Choose a motion package up to 4 MiB.');
                        const doc = JSON.parse(await picked.text());
                        if (!['island-motion/1', 'island-motion/2'].includes(doc?.schema))
                          throw new Error('Choose an exported motion package. Standing references are read-only.');
                        const { id } = await api.post<{ id: string }>(endpoint + '/import', doc);
                        selectedProgram.value = id;
                        setEditing(false);
                        await reload();
                      } catch (err) {
                        setError(err instanceof SyntaxError ? 'Unreadable motion package.' : (err as Error).message);
                      } finally {
                        setImporting(false);
                      }
                    }}
                  />
                </>
              )}
            </div>
          </>
        )}
      </aside>
      {selected ? (
        <Preview key={selected.id} program={selected} runner={runner} refresh={reload} />
      ) : (
        data && (
          <section class="motion-empty">
            <Icon name="code" size={40} />
            <h2 class="t-title">No saved programs for {label}</h2>
            <p class="t-body">Build a short sequence, try it in simulation and save a version to find it here.</p>
            <button class="btn" onClick={() => programFor(robot)}>
              Create a program
            </button>
          </section>
        )
      )}
    </main>
  );
}

function Editor({ data, template, onSaved }: { data: Library; template?: Program; onSaved: (id: string) => void }) {
  const snapshot = template ? 'snapshot/' + template.id : '';
  const version = availableVersion(data.programs.filter((p) => p.robot === 'luma_1' && p.name === template?.name).map((p) => p.version));
  const [source, setSource] = useState(snapshot || (data.forward ? 'forward' : data.runs.length ? 'run/' + data.runs[0] : ''));
  const forward = source === 'forward' || (source === snapshot && template?.engine === 'forward');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  if (!source) return <p class="t-meta">Train a LUMA-1 policy or connect the LUMA source checkout to create programs.</p>;
  return (
    <form
      class="composer"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError('');
        const form = new FormData(e.currentTarget);
        try {
          const saved = await api.post<{ id: string }>(endpoint, {
            name: form.get('name'),
            version: form.get('version'),
            source,
            duration_ms: Math.round(Number(form.get('duration')) * 1000),
            command: ['Forward', 'Left', 'Turn'].map((k) => Number(form.get(k))),
          });
          onSaved(saved.id);
        } catch (err) {
          setError((err as Error).message);
        } finally {
          setBusy(false);
        }
      }}
    >
      <h2 class="t-title">Timed policy</h2>
      {!template && (
        <p class="t-meta">
          Choose one policy and a duration. For a sequence,{' '}
          <button class="text-control" type="button" onClick={() => programFor('luma_1')}>
            open Program
          </button>
          .
        </p>
      )}
      <label class="field">
        <span>Program name</span>
        <input
          required
          class="input"
          name="name"
          defaultValue={template?.name}
          pattern="[a-z][a-z0-9\-]{0,39}"
          placeholder="short-walk"
          maxLength={40}
        />
      </label>
      <label class="field">
        <span>Version</span>
        <input required class="input" name="version" defaultValue={version} />
      </label>
      <label class="field">
        <span>Policy snapshot</span>
        <select class="input" value={source} onChange={(e) => setSource(e.currentTarget.value)}>
          {template && (
            <option value={snapshot}>
              {template.name} · {template.version}
            </option>
          )}
          {data.forward && <option value="forward">Forward · delayed drives</option>}
          {data.runs.map((r) => (
            <option key={r} value={'run/' + r}>
              {r}
            </option>
          ))}
        </select>
      </label>
      <label class="field">
        <span>{forward ? 'Hold' : 'Duration'} in seconds</span>
        <input
          required
          class="input"
          type="number"
          name="duration"
          min="0.1"
          step="0.02"
          max="15"
          defaultValue={(template?.duration_ms ?? 2800) / 1000}
        />
      </label>
      {!forward &&
        ['Forward', 'Left', 'Turn'].map((k, i) => (
          <label key={k} class="field">
            <span>
              {k} · {k === 'Turn' ? 'rad/s' : 'm/s'}
            </span>
            <input class="input" type="number" name={k} min="-2" max="2" step="0.01" defaultValue={template?.command?.[i] ?? 0} required />
          </label>
        ))}
      <p class="t-meta">Each version saves a copy of the policy. Use a new version to change an existing program.</p>
      {error && (
        <p class="error-line" role="alert">
          {error}
        </p>
      )}
      <button class="btn" disabled={busy}>
        Save version
      </button>
    </form>
  );
}

function Preview({ program: p, runner, refresh }: { program: Program; runner: boolean; refresh: () => void }) {
  const [result, setResult] = useState<Result>();
  const [landing, seek] = useState<{ time: number }>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const video = useRef<HTMLVideoElement>(null);
  const auto = autoplay.value;
  useEffect(() => {
    if (!auto) video.current?.pause();
  }, [auto]);
  const play = async (scenario?: string) => {
    setBusy(true);
    setError('');
    setResult(undefined);
    seek(undefined);
    try {
      const next = await api.post<Result>(endpoint + '/' + p.id + '/simulate', scenario ? { case: scenario } : {});
      setResult(next);
      refresh();
      if (video.current) {
        video.current.currentTime = 0;
        if (autoplay.value) void video.current.play().catch(() => {});
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };
  const stand = p.engine === 'standing';
  const last = busy || error ? undefined : (result ?? p.history[0]);
  return (
    <>
      <section class="motion-view">
        <div class="mode-row">
          <div>
            <h2 class="t-headline">{p.name}</h2>
            <p class="scope-label">
              <Icon name={stand ? 'shield' : 'cube'} /> {stand ? 'Recorded inputs' : 'Simulation only'} · {p.version}
            </p>
          </div>
          <button class="btn" onClick={() => play()} disabled={busy || !p.available}>
            <Icon name={busy ? 'reset' : 'play'} />
            {busy ? 'Computing…' : stand ? 'Replay balance' : runner ? 'Run simulation' : 'Preview'}
          </button>
        </div>
        {!p.available && (
          <p class="error-line">
            {p.code
              ? 'Restore the model this version was saved for to simulate it.'
              : 'This example needs the matching LUMA checkout. Check LUMA_ROOT or create a program from a Studio model.'}
          </p>
        )}
        {error && (
          <p class="error-line" role="alert">
            {error}
          </p>
        )}
        {stand && p.available ? (
          <>
            <video
              aria-label="Archived standing suspension study at six times speed"
              class="motion-video"
              ref={video}
              controls
              playsInline
              preload="metadata"
              src={endpoint + '/standing.mp4'}
            />
            <p class="t-meta">
              Archived MuJoCo suspension study · 6× speed. Replay checks the original pitch gains on recorded IMU readings separately.
            </p>
            {result?.replay && <BalanceTrace phases={result.replay} />}
          </>
        ) : p.available ? (
          <Player robot={p.robot} result={result} landing={landing} />
        ) : (
          <button class="btn" onClick={() => programFor(p.robot)}>
            Create a program
          </button>
        )}
      </section>
      <aside class="motion-report" aria-label="Program results">
        <div class="mode-row">
          <h3 class="t-title">{result ? 'This run' : last ? 'Last run' : 'Program details'}</h3>
          <span class="t-meta">Version {p.version}</span>
        </div>
        {runner && !stand && p.available && (
          <p class="t-meta">
            Run the saved version from the model’s starting pose. Use the timeline to examine a moment or replay at a slower speed.
          </p>
        )}
        {p.id === 'five' && !last && (
          <p class="t-body">Watch the feet alternate. After the fifth landing, check how far the robot moves while braking.</p>
        )}
        {stand && !last && (
          <p class="t-body">
            Replay the balance controller on recorded tilt readings. Compare the forward lean with the correction it calculates.
          </p>
        )}
        {p.code && (
          <details class="block">
            <summary class="block-title">Program code</summary>
            <pre class="code">{p.code}</pre>
          </details>
        )}
        {p.note && <p class="t-meta">{p.note}</p>}
        {p.duration_ms && (
          <p class="t-title">
            {p.duration_ms / 1000} s · {p.engine === 'forward' ? 'Forward request' : p.code ? 'Maximum duration' : 'Policy preview'}
          </p>
        )}
        {p.command && p.engine === 'studio' && <p class="t-meta">Forward, left, turn · {p.command.join(' / ')}</p>}
        {result?.trace && <ExecutionTrace trace={result.trace} onSeek={(time) => seek({ time })} />}
        {last ? (
          <Report result={last} onLanding={result?.frames ? (time) => seek({ time }) : undefined} />
        ) : (
          <p class="t-meta">
            {busy
              ? 'Calculating the motion…'
              : runner
                ? 'Start the selected version to see its results.'
                : 'Preview this version to see the results here.'}
          </p>
        )}
        {p.holdout && <TrialReview study={p.holdout} disabled={busy || !p.available} play={play} />}
        {p.study?.length ? (
          <details class="block">
            <summary class="block-title">
              Study · {p.study.filter((r) => r.passed).length}/{p.study.length} passed
            </summary>
            {p.study.map((r) => (
              <details key={r.case}>
                <summary class="t-meta">
                  {r.case} · {r.passed ? 'Passed' : r.issues.join(', ')}
                </summary>
                <Report result={r} />
                <button class="btn small ghost" disabled={busy || !p.available} onClick={() => play(r.case)}>
                  {busy ? 'Computing…' : 'Rehearse case'}
                </button>
              </details>
            ))}
          </details>
        ) : null}
        <details class="block">
          <summary class="block-title">Run history · {p.history.length}</summary>
          {p.history.map((r, i) => (
            <details key={i}>
              <summary class="t-meta">
                {r.utc} UTC · {r.passed ? 'Passed' : 'Review'}
              </summary>
              <Report result={r} />
            </details>
          ))}
        </details>
        <details class="block">
          <summary class="block-title">{stand ? 'Baseline' : p.policy_sha256 ? 'Policy' : 'Model'} SHA-256</summary>
          {p.policy_sha256 && <code>{p.policy_sha256}</code>}
          {p.model_sha256 && (
            <>
              <p class="t-meta">Robot model</p>
              <code>{p.model_sha256}</code>
            </>
          )}
          {p.onboard_sha256 && (
            <>
              <p class="t-meta">Onboard bringup.py at registration</p>
              <code>{p.onboard_sha256}</code>
            </>
          )}
        </details>
        {p.available && (
          <a class="btn small ghost" href={endpoint + '/' + p.id + '/package'} download>
            {stand ? 'Export reference' : 'Export package'}
          </a>
        )}
        <Reviews program={p} refresh={refresh} />
        {!runner && p.id !== 'five' && p.id !== 'stand' && (
          <button
            class="btn small ghost"
            onClick={async () => {
              try {
                await api.post(endpoint + '/' + p.id + '/notes', { archived: !p.archived });
                refresh();
              } catch (e) {
                setError((e as Error).message);
              }
            }}
          >
            {p.archived ? 'Restore version' : 'Archive version'}
          </button>
        )}
      </aside>
    </>
  );
}

function TrialReview({
  study,
  disabled,
  play,
}: {
  study: NonNullable<Program['holdout']>;
  disabled: boolean;
  play: (name: string) => void;
}) {
  const [filter, setFilter] = useState('failed');
  const [selected, select] = useState('');
  const { trials, passed, total } = study;
  const issues = [...new Set(trials.flatMap((row) => row.issues))].sort();
  const categories = [
    { key: 'failed', name: 'All failures', rows: trials.filter((r) => r.issues.length) },
    { key: 'regressed', name: 'Previously passed', rows: trials.filter((r) => !r.previous_issues.length && r.issues.length) },
    { key: 'improved', name: 'Newly passing', rows: trials.filter((r) => r.previous_issues.length && !r.issues.length) },
    { key: 'passed', name: 'All passes', rows: trials.filter((r) => !r.issues.length) },
    ...issues.map((issue) => ({ key: issue, name: issue, rows: trials.filter((r) => r.issues.includes(issue)) })),
  ].filter((entry) => entry.rows.length);
  const group = categories.find((entry) => entry.key === filter) ?? categories[0];
  const trial = group.rows.find((r) => r.case === selected) ?? group.rows[0];
  return (
    <details class="block">
      <summary class="block-title">
        Randomized trials · {passed}/{total} passed
      </summary>
      <p class="t-meta">
        Same mass, friction, contact and delays for each pair. The previous roll gain passed{' '}
        {trials.filter((r) => !r.previous_issues.length).length} of {total}. A trial can fail more than one check.
      </p>
      <label class="field">
        <span>Filter trials</span>
        <select
          class="input"
          value={group.key}
          onChange={(e) => {
            setFilter(e.currentTarget.value);
            select('');
          }}
        >
          {categories.map((entry) => (
            <option key={entry.key} value={entry.key}>
              {entry.name} · {entry.rows.length}
            </option>
          ))}
        </select>
      </label>
      <label class="field">
        <span>Trial seed</span>
        <select class="input" value={trial.case} onChange={(e) => select(e.currentTarget.value)}>
          {group.rows.map((row) => (
            <option key={row.case} value={row.case}>
              {row.case.replace('unseen_', '')}
            </option>
          ))}
        </select>
      </label>
      <p class="t-meta">Previous · {trial.previous_issues.join(', ') || 'Passed'}</p>
      <p class={trial.issues.length ? 'error-line' : 't-meta'}>Selected · {trial.issues.join(', ') || 'Passed'}</p>
      <button class="btn small ghost" disabled={disabled} onClick={() => play(trial.case)}>
        Rehearse trial
      </button>
    </details>
  );
}

function BalanceTrace({ phases }: { phases: NonNullable<Result['replay']> }) {
  const [index, setIndex] = useState(0);
  const { readings } = phases[index];
  const total = readings[readings.length - 1][0];
  const history = readings.map(([steps, pitch, magnitude]) => ({ steps, pitch, magnitude, total }));
  const stepLabel = (t: number) => t.toFixed(2) + ' s';
  const format = (v: number) => v.toFixed(3) + '°';
  return (
    <section class="block balance-trace">
      <div class="mode-row">
        <h3 class="block-title">Recorded IMU · {history.length} samples</h3>
        <select class="input" aria-label="Recording phase" value={index} onChange={(e) => setIndex(Number(e.currentTarget.value))}>
          {phases.map(({ phase }, i) => (
            <option key={phase} value={i}>
              {phase === 'policy_stand_v2' ? 'Standing trace' : phase === 'real_walk_3steps' ? 'Walking trace' : phase}
            </option>
          ))}
        </select>
      </div>
      <div class="trace-curves">
        <Curve history={history} phases={[]} metric={{ key: 'pitch', label: 'Measured pitch', format }} stepLabel={stepLabel} />
        <Curve history={history} phases={[]} metric={{ key: 'magnitude', label: 'PID magnitude', format }} stepLabel={stepLabel} />
      </div>
      <p class="t-meta">
        0–{stepLabel(total)} · Hover or use the arrow keys to inspect the calculated response. Each trace starts with a fresh controller.
      </p>
    </section>
  );
}

function Report({ result: r, onLanding }: { result: Verdict; onLanding?: (time: number) => void }) {
  return (
    <div class="block">
      <h3 class={'block-title' + (r.passed ? '' : ' error-line')}>{r.passed ? 'Checks passed' : 'Review required'}</h3>
      {r.case && <p class="t-meta">Scenario · {r.case}</p>}
      {r.conditions && (
        <p class="t-meta">
          {r.conditions.mass_kg.toFixed(2)} kg · friction {r.conditions.friction.toFixed(3)} · contact {r.conditions.contact_ms.toFixed(1)}{' '}
          ms
          <br />
          IMU / encoder / command · {r.conditions.delays_ms.join(' / ')} ms
        </p>
      )}
      {r.issues.length > 0 && <p class="error-line">{r.issues.join(' · ')}</p>}
      {r.supported && <p class="t-meta">A simulated gantry supported the base.</p>}
      {r.scope && <p class="t-meta">{r.scope}</p>}
      <div class="readout-grid">
        {(
          [
            ['Travel', r.distance_mm, 'mm'],
            ['Heading change', r.heading_deg, '°'],
            ['Duration', r.elapsed_s, 's'],
            ['Landings', r.steps?.length, ''],
            ['Interrupted at', r.interrupted_at_s, 's'],
            ['Quiet after release', r.settled_after_s, 's'],
            ['Brake drift', r.release_drift_mm, 'mm'],
            ['Peak roll', r.peak_roll_deg, '°'],
            ['Peak current', r.peak_current_A, 'A'],
            ['Final slip', r.final_slip_mm, 'mm'],
            ['Min. foot load', r.min_final_load == null ? undefined : Math.round(r.min_final_load * 1000) / 10, '%'],
            ['Samples', r.samples, ''],
            ['PID peak', r.peak_correction_deg, '°'],
          ] as const
        ).map(
          ([label, value, unit]) =>
            value != null && (
              <div key={label}>
                <div class="t-meta">{label}</div>
                <div class="t-data">
                  {value} {unit}
                </div>
              </div>
            ),
        )}
      </div>
      {r.steps?.length ? (
        <table>
          <thead>
            <tr>
              <th>Foot</th>
              <th>Time</th>
              <th>Advance</th>
              <th>Lift</th>
            </tr>
          </thead>
          <tbody>
            {r.steps.map((s, i) => (
              <tr key={i}>
                <td>{s.foot}</td>
                <td>
                  {onLanding ? (
                    <button class="jump-landing" aria-label={'Show landing ' + (i + 1)} onClick={() => onLanding(s.time_s)}>
                      {s.time_s}s
                    </button>
                  ) : (
                    s.time_s + 's'
                  )}
                </td>
                <td>{s.advance_mm} mm</td>
                <td>{s.clearance_mm} mm</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </div>
  );
}

function Reviews({ program: p, refresh }: { program: Program; refresh: () => void }) {
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  return (
    <details class="block">
      <summary class="block-title">Supervised test records · {p.reviews.length}</summary>
      <p class="t-meta">Record past observations from the qualified operator. Notes stay on this computer and never authorize motion.</p>
      {p.reviews.map((r, i) => (
        <div class="block" key={i}>
          <span class="t-title">
            {r.operator} · {r.outcome}
          </span>
          <p class="t-meta">{r.utc} UTC</p>
          <p class="t-body">{r.note}</p>
        </div>
      ))}
      <form
        class="composer"
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          setSaving(true);
          setError('');
          try {
            await api.post(endpoint + '/' + p.id + '/notes', Object.fromEntries(new FormData(form)));
            form.reset();
            refresh();
          } catch (err) {
            setError((err as Error).message);
          } finally {
            setSaving(false);
          }
        }}
      >
        <label class="field">
          <span>Operator reference</span>
          <input name="operator" class="input" maxLength={80} required />
        </label>
        <label class="field">
          <span>Observation</span>
          <select class="input" name="outcome">
            <option value="inconclusive">Inconclusive</option>
            <option value="observed">Observed</option>
            <option value="interrupted">Interrupted</option>
          </select>
        </label>
        <label class="field">
          <span>Test date and evidence</span>
          <textarea class="input" name="note" maxLength={1200} required />
        </label>
        {error && (
          <p class="error-line" role="alert">
            {error}
          </p>
        )}
        <button class="btn small ghost" disabled={saving}>
          Add record
        </button>
      </form>
    </details>
  );
}
