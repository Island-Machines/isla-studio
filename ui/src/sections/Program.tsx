import { useEffect, useRef, useState, useMemo } from 'preact/hooks';
import { api } from '../lib/api';
import { activeRobot, robots, say } from '../lib/store';
import { editingProgram, lesson, overlay, openMotion, programFor, programRobot, trainingSource, recording } from '../lib/navigation';
import { type Step, type Workspace, examples, toSource, availableVersion, unitLabel, stepTargets } from '../lib/program';
import type { Lesson } from '../lib/lessons';
import type { Program as Saved, Result } from '../lib/motions';
import { refreshRobots } from './Hangar';
import { Icon } from '../components/icons';
import { Steps } from '../components/Steps';
import { PythonEditor } from '../components/PythonEditor';
import { ExecutionTrace, Player } from '../components/Player';
import '../styles/program.css';

const apiRoot = '/api/motions';
type Draft = { code: string; steps: Step[] | null; name: string; version: string };
type Action = 'check' | 'steps' | 'preview' | 'save';
type Checked = { duration_ms: number; steps: Step[] | null };

function recover(key: string, start: Draft): Draft {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) || 'null');
    if (saved && [saved.name, saved.version, saved.code].every((s) => typeof s === 'string')) {
      // Valid Python can round trip through Steps with different whitespace. Keep
      // the exact source when an older draft has a noncanonical step list.
      const text = { code: saved.code, name: saved.name, version: saved.version, steps: null };
      try {
        if (Array.isArray(saved.steps) && toSource(saved.steps) === saved.code) return saved;
      } catch {
        return text;
      }
      return text;
    }
  } catch {
    /* Private sessions can disable browser storage. */
  }
  return start;
}

export default function Program() {
  const activity = lesson.value;
  const robot = activity?.robot || programRobot.value || activeRobot.value || 'luma_1';
  const template = !activity && editingProgram.value?.robot === robot ? editingProgram.value : undefined;
  const snapshot = template?.engine === 'studio' ? 'snapshot/' + template.id : '';
  const run = activity ? (activity.source.startsWith('run/') ? activity.source.slice(4) : '') : trainingSource.value;
  const [w, setW] = useState<Workspace>();
  const [error, setError] = useState('');
  const [source, setSource] = useState('joints');
  useEffect(() => {
    if (!robots.value) void refreshRobots();
    let active = true;
    setError('');
    setW(undefined);
    const url = apiRoot + '/workspace/' + encodeURIComponent(robot) + (snapshot ? '?snapshot=' + template!.id : '');
    api
      .get<Workspace>(url)
      .then((ws) => {
        if (!active) return;
        if (!Object.keys(ws.joints).length) throw new Error('This model needs at least one controllable joint.');
        if (activity && run && !Object.hasOwn(ws.runs, run))
          throw new Error(`This lesson needs the ${run} example policy. Choose another lesson in the guide or return to your program.`);
        setSource(snapshot || (run && ws.runs[run] ? 'run/' + run : 'joints'));
        setW(ws);
      })
      .catch((e) => {
        if (active) setError(e.message);
      });
    return () => {
      active = false;
    };
  }, [robot, snapshot, run, activity]);
  const resume = () => {
    lesson.value = undefined;
  };
  const picker = (
    <select aria-label="Program robot" class="input" value={robot} onChange={(e) => programFor(e.currentTarget.value)}>
      {(robots.value ?? [])
        .filter((r) => !r.problem)
        .map((r) => (
          <option key={r.id} value={r.id}>
            {r.name}
          </option>
        ))}
    </select>
  );
  if (!w || w.robot !== robot)
    return (
      <main class="studio-wait">
        {picker}
        {activity && (
          <button class="btn ghost" onClick={resume}>
            My program
          </button>
        )}
        {error ? (
          <div role="alert" class="error-line">
            {error}
          </div>
        ) : (
          <p role="status">Reading the robot’s joints and sensors…</p>
        )}
      </main>
    );

  const matchingTemplate = source === (snapshot || 'joints') ? template : undefined;
  const captured = !activity && source === (snapshot || (run ? 'run/' + run : 'joints')) ? recording.value : undefined;
  const storageKey = [
    'island.draft.2',
    w.model_sha256,
    source,
    activity ? 'lesson/' + activity.id : (captured?.id ?? matchingTemplate?.id),
  ].join('/');
  return (
    <Composer key={storageKey} {...{ w, activity, source, template: matchingTemplate, captured: captured?.steps, storageKey }}>
      {picker}
      {activity && (
        <button type="button" class="text-control lesson-back" onClick={resume}>
          My program
        </button>
      )}
      {!activity && (snapshot || Object.keys(w.runs).length > 0) && (
        <select aria-label="Motion source" class="input" value={source} onChange={(e) => setSource(e.currentTarget.value)}>
          <option value="joints">Joint positions</option>
          {snapshot && (
            <option value={snapshot}>
              Saved policy · {template!.name} {template!.version}
            </option>
          )}
          {Object.entries(w.runs).map(([k, v]) => (
            <option key={k} value={'run/' + k}>
              Policy · {k} · {v.skill}
            </option>
          ))}
        </select>
      )}
    </Composer>
  );
}

function Composer({
  w,
  activity,
  source,
  template,
  captured,
  storageKey,
  children,
}: {
  w: Workspace;
  activity?: Lesson;
  source: string;
  template?: Saved;
  captured?: Step[];
  storageKey: string;
  children: preact.ComponentChildren;
}) {
  const policy = source !== 'joints';
  const skill = source.startsWith('snapshot/') ? w.snapshot : w.runs[source.slice(4)];
  const { steps, snippets } = examples(w, policy, skill);
  const [draft, setDraft] = useState<Draft>(() => {
    const name = activity?.id ?? (captured ? 'my-drive' : (template?.name ?? 'my-program'));
    return recover(storageKey, {
      code: activity?.code ?? (captured ? toSource(captured) : (template?.code ?? toSource(steps))),
      steps: activity ? null : (captured ?? (template?.code ? null : steps)),
      name,
      version: availableVersion(w.versions[name], captured ? undefined : template?.version),
    });
  });
  const used = w.versions[draft.name];
  const duplicate = Array.isArray(used) && used.includes(draft.version);
  const [restoring, setRestoring] = useState(false);
  const [result, setResult] = useState<Result>();
  const [seek, setSeek] = useState<{ time: number }>();
  const [line, setLine] = useState<{ number: number }>();
  const [busy, setBusy] = useState<Action>();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const current = useRef(0);
  const output = useRef<HTMLElement>(null);
  const visual = !!draft.steps;
  const [inspect, setInspect] = useState(0);
  const canPose = !!draft.steps?.length && !policy && !w.drive && !result;
  const active = Math.min(inspect, (draft.steps?.length ?? 0) - 1);
  const targets = useMemo(() => (canPose ? stepTargets(w, draft.steps!, active) : null), [canPose, w, draft.steps, active]);
  const robot = w.robot;
  useEffect(
    () => () => {
      current.current++;
    },
    [],
  );

  function change(partial: Partial<Draft>) {
    const next = { ...draft, ...partial };
    setDraft(next);
    setRestoring(false);
    setMessage('');
    setError('');
    if (partial.code !== undefined && partial.code !== draft.code) {
      current.current++;
      setBusy(undefined);
      setResult(undefined);
      setSeek(undefined);
      setLine(undefined);
    }
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      setMessage('Draft storage is unavailable. Save a version to keep your changes.');
    }
  }

  async function act(action: Action) {
    if (busy) return;
    const request = ++current.current;
    const { code, name, version } = draft;
    const body = { robot, source, code };
    setBusy(action);
    setMessage('');
    setError('');
    try {
      if (action === 'save') {
        if (!/^[a-z][a-z0-9-]{0,39}$/.test(name))
          throw new Error('Start the name with a lowercase letter. Use up to 40 lowercase letters, digits or hyphens.');
        if (!/^\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(version))
          throw new Error('Use a three-part version such as 1.0.1, with up to five digits per part.');
        const saved = await api.post<{ id: string }>(apiRoot, { ...body, name, version });
        if (current.current !== request) return;
        try {
          sessionStorage.removeItem(storageKey);
        } catch {
          /* Storage disabled. */
        }
        say(`Saved ${name} ${version} in Motion Library.`);
        openMotion(saved.id, robot);
      } else if (action === 'preview') {
        setResult(undefined);
        setSeek(undefined);
        setLine(undefined);
        const data = await api.post<Result>(apiRoot + '/preview', body);
        if (current.current !== request) return;
        setResult(data);
        if (matchMedia('(max-width: 850px)').matches) requestAnimationFrame(() => output.current?.scrollIntoView({ block: 'start' }));
      } else {
        const data = await api.post<Checked>(apiRoot + '/check', body);
        if (current.current !== request) return;
        if (action === 'steps') {
          if (data.steps) change({ steps: data.steps });
          else setMessage('This program uses Python features that Steps can’t display. Your code is unchanged.');
        } else setMessage(`Code checked · up to ${data.duration_ms / 1000} s. Try it in simulation.`);
      }
    } catch (e) {
      if (current.current !== request) return;
      const text = (e as Error).message;
      const match = text.match(/^Line (\d+)/);
      if (match) setLine({ number: Number(match[1]) });
      setError(text);
    } finally {
      if (current.current === request) setBusy(undefined);
    }
  }
  const append = (snippet: string) => change({ code: (draft.code ? draft.code.trimEnd() + '\n' : '') + snippet, steps: null });
  const c = skill?.commands ?? w.drive?.commands;
  return (
    <main class="program-page">
      <header class="program-header">
        <h1 class="t-headline">Program</h1>
        <div class="program-model">{children}</div>
        <div class="actions">
          <button class="btn ghost" disabled={!!busy || duplicate} onClick={() => act('save')}>
            {busy === 'save' ? 'Saving…' : 'Save version'}
          </button>
          <button class="btn btn-primary" disabled={!!busy} onClick={() => act('preview')}>
            <Icon name="play" />
            {busy === 'preview' ? 'Simulating…' : 'Try in simulation'}
          </button>
        </div>
      </header>
      <section class="program-compose" aria-label="Edit program">
        {activity && (
          <div class="lesson-tip">
            <h2>{activity.title}</h2>
            <p>{activity.prompt}</p>
            <details>
              <summary>Try a change</summary>
              <p>{activity.change}</p>
            </details>
            {draft.code !== activity.code &&
              (restoring ? (
                <div class="restore-lesson">
                  <span>Restore the original code?</span>
                  <button class="btn small ghost" disabled={!!busy} onClick={() => change({ code: activity.code, steps: null })}>
                    Restore example
                  </button>
                  <button class="text-control" onClick={() => setRestoring(false)}>
                    Cancel
                  </button>
                </div>
              ) : (
                <button class="text-control" onClick={() => setRestoring(true)}>
                  Original example
                </button>
              ))}
          </div>
        )}
        <div class="program-names">
          <label class="field">
            <span>Program name</span>
            <input
              class="input"
              aria-label="Program name"
              value={draft.name}
              disabled={busy === 'save'}
              maxLength={40}
              onInput={(e) => change({ name: e.currentTarget.value })}
            />
          </label>
          <label class="field">
            <span>Version</span>
            <input
              class="input"
              aria-label="Version"
              value={draft.version}
              disabled={busy === 'save'}
              maxLength={17}
              onInput={(e) => change({ version: e.currentTarget.value })}
            />
          </label>
        </div>
        {duplicate && (
          <div class="mode-row version-conflict" role="status">
            <span class="t-meta">Version {draft.version} is already saved.</span>
            {availableVersion(used) && (
              <button type="button" class="text-control" onClick={() => change({ version: availableVersion(used) })}>
                Use {availableVersion(used)}
              </button>
            )}
          </div>
        )}
        <div class="mode-row">
          <div class="seg-choice" role="group" aria-label="Editor">
            <button
              aria-pressed={visual}
              disabled={!!busy}
              onClick={() => {
                if (!visual) void act('steps');
              }}
            >
              Steps
            </button>
            <button
              aria-pressed={!visual}
              disabled={!!busy}
              onClick={() => {
                if (visual) change({ steps: null });
              }}
            >
              Python
            </button>
          </div>
          <button
            class="text-control"
            onClick={() => {
              overlay.value = 'guide';
            }}
          >
            Lessons
          </button>
          <button class="text-control" disabled={!!busy} onClick={() => act('check')}>
            <Icon name="check" /> Check code
          </button>
        </div>
        {error && (
          <p role="alert" class="error-line">
            {error}
          </p>
        )}
        {message && (
          <p role="status" class="t-meta">
            {message}
          </p>
        )}
        {draft.steps ? (
          <Steps
            workspace={w}
            policy={policy}
            skill={skill}
            steps={draft.steps}
            selected={line ? line.number - 1 : canPose ? active : undefined}
            onInspect={canPose ? setInspect : undefined}
            onChange={(s, index) => {
              setInspect(Math.max(0, index));
              change({ steps: s, code: toSource(s) });
            }}
          />
        ) : (
          <>
            <PythonEditor
              model={w}
              snippets={snippets}
              value={draft.code}
              line={line}
              onCheck={() => act('check')}
              onChange={(code) => change({ code })}
            />
            <div class="program-snippets">
              <label class="field">
                <span>Add to the end</span>
                <select
                  class="input"
                  value=""
                  onChange={(e) => {
                    const text = snippets.get(e.currentTarget.value);
                    if (text) append(text);
                    e.currentTarget.value = '';
                  }}
                >
                  <option value="">Choose an example…</option>
                  {Array.from(snippets.keys()).map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </label>
              <p class="t-meta">Ctrl + Space shows suggestions. Ctrl + Enter checks your code.</p>
            </div>
          </>
        )}
        <details class="block" open={!visual}>
          <summary class="block-title">Commands and sensors</summary>
          <p class="t-meta">
            Studio reads a subset of Python. Each path can run for up to 30 s. Choose times from 0.1 s in 0.02 s increments.
          </p>
          {w.drive ? (
            <p class="t-meta">
              Use <code>drive(seconds, forward=0, turn=0)</code>. Forward {w.drive.commands.forward.join(' to ')} m/s. Turn ±
              {w.drive.commands.turning} rad/s. Positive turns go left. <code>wait</code> stops both wheels.
            </p>
          ) : policy ? (
            <p class="t-meta">
              {c
                ? `Use drive(seconds, forward=0, left=0, turn=0). Forward ${c.forward.join(' to ')} m/s, left ±${c.sideways} m/s, turn ±${c.turning} rad/s.`
                : 'The policy runs while you wait.'}
              {skill?.jump_seconds ? ` Jump needs at least ${skill.jump_seconds} s.` : ''}
            </p>
          ) : (
            <p class="t-meta">
              <code>move</code> changes one joint. <code>pose</code> moves several together. <code>home</code> returns all targets to their
              starting positions.
            </p>
          )}
          <p class="t-meta">
            Use <code>wait</code> to hold, <code>log</code> to read a sensor, <code>if</code> to choose a path and <code>for</code> to
            repeat 1–12 times. Variables hold numbers. Imports and external calls are disabled.
          </p>
          <p class="t-meta">
            Read time in seconds, positions in degrees or mm and speeds in rad/s or m/s{w.feet.length ? ', foot loads in newtons' : ''}
            {!w.fixed_base ? ', tilt and heading change in degrees and distance from the start in metres' : ''}.
          </p>
          {!visual && (
            <div class="snippet-list">
              {Array.from(snippets).map(([key, text]) => (
                <button key={key} onClick={() => append(text)} title={'Append ' + key}>
                  <Icon name="plus" />
                  <code>{text}</code>
                </button>
              ))}
            </div>
          )}
        </details>
        <details class="block">
          <summary class="block-title">Joint limits · {Object.keys(w.joints).length}</summary>
          <dl class="program-limits">
            {Object.entries(w.joints).map(([name, j]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>
                  {j.wheel ? j.low.toFixed(2) : j.low} to {j.wheel ? j.high.toFixed(2) : j.high}
                  {unitLabel(j)} · {j.wheel ? 'stop' : 'home'} {j.home}
                  {unitLabel(j)}
                </dd>
              </div>
            ))}
          </dl>
        </details>
      </section>
      <section class="program-output" ref={output} tabIndex={-1} aria-label={canPose ? 'Target pose' : 'Simulation'}>
        <div class="mode-row">
          <h2 class="t-title">{canPose ? (targets ? `Target pose · Step ${active + 1}` : 'Check joint targets') : 'Simulation'}</h2>
          <span class="scope-label">{w.fixed_base ? 'Fixed base' : result?.supported ? 'Gantry support' : w.name}</span>
        </div>
        {canPose && (
          <button
            class="text-control back-to-step"
            onClick={() => document.querySelectorAll<HTMLButtonElement>('.program-steps .show-pose')[active]?.focus()}
          >
            Back to step {active + 1}
          </button>
        )}
        <Player robot={robot} result={result} landing={seek} targets={targets} />
        {result ? (
          <div role="status" class="simulation-summary">
            <strong>
              {result.passed ? 'Finished' : 'Stopped'} · {result.elapsed_s} s
              {result.heading_deg != null && ` · ${result.distance_mm} mm from start · ${result.heading_deg}° turn`}
            </strong>
            {result.issues.length > 0 && <p class="error-line">{result.issues.join(' · ')}</p>}
            <p class="t-meta">{result.scope}</p>
          </div>
        ) : (
          <div class="simulation-summary">
            <strong>
              {activity
                ? activity.concept
                : captured
                  ? 'Your drive recording'
                  : template
                    ? `Editing a copy of ${template.name} ${template.version}`
                    : w.drive
                      ? 'Drive forward, stop and turn'
                      : policy
                        ? 'Test a trained policy'
                        : w.fixed_base
                          ? 'Try a different position'
                          : w.feet.length === 4
                            ? 'Compare the front legs'
                            : 'Try a joint sequence'}
            </strong>
            <p class="t-meta">
              {activity
                ? 'Check the code first. Try in simulation when you are ready to inspect the trace.'
                : w.drive
                  ? `Compare wheel speeds. The wheels are ${Math.round(w.drive.track_m * 1000)} mm apart. Try a negative turn to reverse direction.`
                  : policy
                    ? 'Watch how the robot responds to timed commands.'
                    : canPose
                      ? targets
                        ? 'Select a step or drag a slider to see the requested pose. Add a joint to move two or more together.'
                        : 'Enter positions within the ranges shown. The model is showing its starting pose.'
                      : 'Change a target or its duration, then compare the requested and measured positions.'}{' '}
              This preview runs only on your computer.
            </p>
          </div>
        )}
      </section>
      {result?.trace && (
        <ExecutionTrace
          trace={result.trace}
          onSeek={(time, number) => {
            setSeek({ time });
            setLine({ number });
          }}
        />
      )}
    </main>
  );
}
