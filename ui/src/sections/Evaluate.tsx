// Evaluate a policy in isolation. Only eligible models have a separate motor link.

import { useEffect, useState } from 'preact/hooks';
import { api } from '../lib/api';
import { send } from '../lib/live';
import { compact, designValue, fixed } from '../lib/format';
import { activeRun, design, hardware, meta, robotRuns, runsLoaded, say, viewMode, status } from '../lib/store';
import { programFor, goTo } from '../lib/navigation';
import { Icon } from '../components/icons';
import { Tested } from '../components/Tested';
import { Action, Empty, Status } from '../components/ui';
import { refreshRuns, watchHint } from './Train';

interface PolicyInfo {
  design: Record<string, number>;
  skill: string;
}

export function Evaluate() {
  const m = meta.value!;
  const list = robotRuns.value.filter((r) => r.has_policy);
  const hw = hardware.value;
  const simulated = m.robot.simulation_only;
  const operator = status.value?.operator_robot === m.robot.id;
  const practice = !operator || hw?.driver === 'virtual';
  // The policy picked here, else the newest: the list may arrive after the page opens.
  const chosen = list.find((r) => r.name === activeRun.value)?.name ?? list[0]?.name ?? null;
  const [info, setInfo] = useState<PolicyInfo | null>(null);
  useEffect(() => {
    refreshRuns();
  }, []);
  useEffect(() => {
    setInfo(null);
    if (!chosen) return;
    let current = true;
    api
      .get<PolicyInfo>(`/api/runs/${encodeURIComponent(chosen)}/policy.json`)
      .then((data) => {
        if (current) setInfo(data);
      })
      .catch(() => {
        if (current) say('The selected policy could not be read.', 'error');
      });
    return () => {
      current = false;
    };
  }, [chosen]);

  const built = m.robot.design_values;
  const mismatch = info
    ? Object.entries(info.design ?? {}).filter(([k, v]) => Math.abs((built[k] ?? v) - v) > (m.robot.design[k]?.step || 1e-6))
    : [];

  async function watch(): Promise<void> {
    if (!chosen) return;
    try {
      const result = await api.post<{ design: Record<string, number> }>('/api/sim/policy', { run: chosen });
      if (result.design) design.value = { ...design.value, ...result.design };
      viewMode.value = 'live';
      say(watchHint(chosen, info?.skill ?? list.find((r) => r.name === chosen)?.skill ?? ''));
    } catch (error) {
      say((error as Error).message, 'error');
    }
  }

  async function runOnRobot(): Promise<void> {
    if (!chosen) return;
    try {
      await api.post('/api/hardware/mode', { mode: 'policy', run: chosen });
      say(`${practice ? 'Practice robot' : 'Direct link'} · ${chosen}.`);
    } catch (error) {
      say((error as Error).message, 'error');
    }
  }

  const armFirst =
    hw?.state === 'armed'
      ? null
      : hw?.state === 'fault'
        ? 'The robot is stopped: clear the stop in Connect, then arm it.'
        : hw?.state === 'connected'
          ? 'Arm the robot first, in Connect.'
          : 'Connect and arm the robot first, in Connect.';
  const running = hw?.state === 'armed' && hw.mode === 'policy' && hw.policy === chosen;

  if (!list.length) {
    return (
      <div class="section">
        <header class="section-head">
          <h1 class="t-headline">Evaluate</h1>
        </header>
        {runsLoaded.value ? (
          <Empty title="No trained policies yet">Choose a lesson in Train. Its policy appears here after the first export.</Empty>
        ) : (
          <p class="t-meta" role="status">
            Loading the trained policies.
          </p>
        )}
      </div>
    );
  }

  return (
    <div class="section">
      <header class="section-head">
        <h1 class="t-headline">Evaluate</h1>
      </header>
      <p class="t-meta">
        {simulated
          ? 'Simulation only. Watch a trained policy, build a program or review a full physics test.'
          : operator
            ? 'Direct control requires independent engineering validation and a qualified adult operator.'
            : 'Classroom session. Run a trained policy on the simulated practice robot, or use Program to build a sequence.'}
      </p>
      <ul class="run-list" aria-label="Policies">
        {list.map((r) => (
          <li key={r.name}>
            <button
              type="button"
              class="run-row"
              aria-current={chosen === r.name}
              onClick={() => {
                activeRun.value = r.name;
              }}
            >
              <span class="run-name">{r.name}</span>
              <span class="run-meta">
                <span>{r.skill}</span>
                <span class="num">{compact(r.steps)} moves</span>
                <span class="num">score {fixed(r.score, 2)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {chosen ? (
        <section class="block">
          <h2 class="block-title">{chosen}</h2>
          {info?.design && Object.keys(info.design).length ? (
            <p class="t-meta">
              Trained for:{' '}
              {Object.entries(info.design)
                .map(
                  ([k, v]) =>
                    `${m.robot.design[k]?.label ?? k} ${designValue(v, m.robot.design[k]?.unit ?? '', m.robot.design[k]?.kind ?? '')}`,
                )
                .join(', ')}
              .
            </p>
          ) : null}
          {mismatch.length ? (
            <p class="verdict warn">
              <Icon name="alert" />
              This policy learned on a different build than the robot's saved design (
              {mismatch.map(([k]) => m.robot.design[k]?.label ?? k).join(', ')}). Review the two designs before drawing conclusions from the
              simulation.
            </p>
          ) : null}
          <div class="actions">
            <button class="btn" type="button" onClick={watch}>
              <Icon name="eye" /> Watch in simulation
            </button>
            <button class="btn ghost" type="button" onClick={() => programFor(m.robot.id, undefined, chosen)}>
              <Icon name="code" /> Open in Program
            </button>
            {!simulated && (
              <Action
                onClick={runOnRobot}
                blocked={!practice && mismatch.length ? 'The saved design differs from the training design.' : armFirst}
                title="The selected driver uses this policy"
              >
                <Icon name="rocket" /> {practice ? 'Run on practice robot' : 'Run on robot'}
              </Action>
            )}
            {!simulated && info?.skill === 'jump' ? (
              <Action
                class="btn ghost"
                onClick={() => send({ type: 'hw.jump' })}
                blocked={armFirst ?? (!running && 'Press Run on robot first: the robot jumps while it runs this policy.')}
              >
                <Icon name="jump" /> Jump
              </Action>
            ) : null}
            <a class="btn ghost" href={`/api/runs/${encodeURIComponent(chosen)}/policy.json`} download>
              <Icon name="download" /> Policy file
            </a>
          </div>
          {!simulated && (
            <p class="t-meta">
              Motor link ·{' '}
              <Status tone={hw?.state === 'armed' ? 'busy' : hw?.state === 'connected' ? 'ok' : 'off'}>
                {hw?.state === 'armed' ? 'armed' : hw?.state === 'connected' ? 'connected, relaxed' : 'not connected'}
              </Status>
            </p>
          )}
        </section>
      ) : null}
      {chosen ? <Tested key={chosen} run={chosen} /> : null}
      {m.robot.id === 'luma_1' && (
        <section class="block">
          <h2 class="block-title">
            <Icon name="cpu" /> Onboard review
          </h2>
          <p class="t-meta">
            Device Manager can check compatible LUMA-1 policies on the paired Jetson. A review copy never starts a controller.
          </p>
          <button type="button" class="btn ghost" onClick={() => goTo('device')}>
            Device Manager
          </button>
        </section>
      )}
      {operator && (
        <section class="block">
          <h2 class="block-title">
            <Icon name="shield" /> Operator review
          </h2>
          <p class="t-meta">
            Software checks cannot establish hardware readiness. Keep independent safeguards in place. Studio’s E-stop cannot stop a
            separately running Jetson controller.
          </p>
        </section>
      )}
    </div>
  );
}
