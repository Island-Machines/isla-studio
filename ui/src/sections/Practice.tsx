import { useEffect, useRef, useState } from 'preact/hooks';
import type { Program } from '../lib/motions';
import type { Workspace } from '../lib/program';
import { api } from '../lib/api';
import { programFor } from '../lib/navigation';
import { type Direction, usePractice } from '../lib/practice';
import { preferences } from '../lib/theme';
import { Icon } from '../components/icons';
import { Player } from '../components/Player';
import '../styles/practice.css';

export type PracticeSource = { source: string; label: string; snapshot?: Program };

// Only offer controllers with a real velocity interface, including saved snapshots
// whose original training runs are no longer installed.
export function PracticePicker({ robot, program, pick }: { robot: string; program?: Program; pick: (s: PracticeSource) => void }) {
  const [choices, setChoices] = useState<PracticeSource[]>([]);
  const [selected, select] = useState('');
  const snapshot = program?.engine === 'studio' && program.available ? program : undefined;
  const [message, setMessage] = useState('');
  useEffect(() => {
    let current = true;
    setMessage('');
    const url = '/api/motions/workspace/' + encodeURIComponent(robot) + (snapshot ? '?snapshot=' + snapshot.id : '');
    api
      .get<Workspace>(url)
      .then((w) => {
        if (!current) return;
        const items: PracticeSource[] = [];
        if (w.drive) items.push({ source: 'joints', label: 'Differential drive' });
        if (w.snapshot?.commands && snapshot)
          items.push({ source: 'snapshot/' + snapshot.id, label: snapshot.name + ' ' + snapshot.version, snapshot });
        for (const [key, run] of Object.entries(w.runs)) if (run.commands) items.push({ source: 'run/' + key, label: key });
        setChoices(items);
      })
      .catch((e) => {
        if (current) setMessage(e.message);
      });
    return () => {
      current = false;
    };
  }, [robot, snapshot?.id]);
  if (message) return <p class="t-meta">{message}</p>;
  const choice = choices.find((c) => c.source === selected) ?? choices[0];
  if (!choice) return null;
  return (
    <div class="practice-picker">
      <h2 class="t-title">Manual control</h2>
      <p class="t-meta">Start from rest. Record a drive in simulation and turn it into a program.</p>
      {choices.length > 1 ? (
        <label class="field">
          <span>Practice controller</span>
          <select class="input" value={choice.source} onChange={(e) => select(e.currentTarget.value)}>
            {choices.map((c) => (
              <option key={c.source} value={c.source}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <p class="scope-label">{choice.label}</p>
      )}
      <button class="btn" onClick={() => pick(choice)}>
        <Icon name="steering" /> Drive practice
      </button>
    </div>
  );
}

export function Practice({
  robot,
  name,
  controller,
  back,
  restart,
}: {
  robot: string;
  name: string;
  controller: PracticeSource;
  back: () => void;
  restart: () => void;
}) {
  const [power, setPower] = useState(50);
  const { limits, sample, error, busy, press, release, active, stop } = usePractice(robot, controller.source, power);
  const recording = sample?.recording ?? [];
  const ended = !!sample?.complete || !!error;
  const ready = !!limits && !ended;
  const shortcuts = preferences.value.shortcuts;
  const strafe = !!limits?.sideways;
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [recording.length]);

  function pad(dir: Direction, label: string, key: string, enabled = true) {
    return (
      <button
        class={'drive-button ' + dir + (active.includes(dir) ? ' pressed' : '')}
        type="button"
        aria-label={label}
        aria-keyshortcuts={shortcuts ? key : undefined}
        disabled={!ready || !enabled}
        onContextMenu={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          press(e.pointerId, dir);
        }}
        onPointerUp={(e) => release(e.pointerId)}
        onPointerCancel={(e) => release(e.pointerId)}
        onLostPointerCapture={(e) => release(e.pointerId)}
        onClick={(e) => {
          // Keyboard and assistive-technology activation produce one short input.
          if (e.detail === 0) {
            press('tap', dir);
            release('tap');
          }
        }}
      >
        <Icon name="up" size={21} />
        <span>{label}</span>
        {shortcuts && <kbd>{key}</kbd>}
      </button>
    );
  }

  return (
    <main class="practice-page">
      <header>
        <button class="btn ghost small" onClick={back}>
          Back to Run
        </button>
        <h1 class="t-headline">Drive practice</h1>
        <span class="scope-label">
          {name} · {controller.label} · Simulation only
        </span>
      </header>
      <section class="drive-scene" aria-label="Simulated drive">
        <div class="mode-row">
          <h2 class="t-title" aria-live="polite">
            {ended
              ? error
                ? 'Disconnected'
                : 'Recording ended'
              : busy
                ? 'Recording'
                : !limits
                  ? 'Preparing simulator…'
                  : recording.length
                    ? 'Paused'
                    : 'Ready to drive'}
          </h2>
          <span class="drive-time">{(sample?.elapsed_s ?? 0).toFixed(1)} / 30 s</span>
        </div>
        <Player robot={robot} result={sample} live />
        <div class="drive-gauges">
          <span>{sample?.distance_mm ?? 0} mm from start</span>
          <span>{sample?.heading_deg ?? 0}° heading change</span>
        </div>
        {sample?.supported && <p class="t-meta">A simulated gantry supports this model.</p>}
      </section>
      <section class="drive-controls" aria-label="Drive controls">
        <h2 class="t-title">Drive and record</h2>
        <p class="t-meta">
          Hold a direction to move. Release to request a stop and pause. {shortcuts ? 'Combine keys to drive a curve.' : ''}
        </p>
        {error && (
          <p class="error-line" role="alert">
            {error}
          </p>
        )}
        {!!sample?.issues.length && <p class="error-line">{sample.issues.join(' · ')}</p>}
        <div class="drive-pad">
          {pad('forward', 'Forward', 'W', (limits?.forward[1] ?? 0) > 0)}
          {pad('left', 'Turn left', strafe ? 'Q' : 'A', !!limits?.turning)}
          <button type="button" class="drive-button brake" disabled={!ready} onClick={stop}>
            <Icon name="stop" size={22} />
            Stop
          </button>
          {pad('right', 'Turn right', strafe ? 'E' : 'D', !!limits?.turning)}
          {pad('reverse', 'Reverse', 'S', (limits?.forward[0] ?? 0) < 0)}
          {strafe && pad('shiftLeft', 'Slide left', 'A')}
          {strafe && pad('shiftRight', 'Slide right', 'D')}
        </div>
        <label class="power-control">
          <span>Speed limit</span>
          <input
            type="range"
            min={10}
            step={10}
            max={100}
            value={power}
            disabled={!ready || busy}
            aria-label="Speed limit"
            aria-valuetext={power + ' percent'}
            onInput={(e) => setPower(Number(e.currentTarget.value))}
            style={{ '--fill': (power - 10) / 0.9 + '%' }}
          />
          <span>{power}%</span>
        </label>
        <div class="actions">
          <button
            class="btn btn-primary"
            disabled={busy || !recording.length}
            onClick={() =>
              programFor(robot, controller.snapshot, controller.source.startsWith('run/') ? controller.source.slice(4) : '', recording)
            }
          >
            <Icon name="code" /> Edit recording
          </button>
          <button class="btn ghost" disabled={busy || (!recording.length && !ended)} onClick={restart}>
            Start over
          </button>
        </div>
        <p class="t-meta">Each press records at least 0.1 s. Stops add 0.4 s. Open your recording in Program to save it before leaving.</p>
        <h2 class="t-title">Recorded steps · {recording.length}</h2>
        <ol class="drive-log" ref={list}>
          {recording.map((row, i) => (
            <li key={i}>
              <span>
                {row.action === 'wait'
                  ? 'Wait · stop'
                  : [
                      row.forward ? row.forward + ' m/s forward' : '',
                      row.left ? row.left + ' m/s left' : '',
                      row.turn ? row.turn + ' rad/s turn' : '',
                    ]
                      .filter(Boolean)
                      .join(' · ')}
              </span>
              <span>{row.seconds} s</span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
