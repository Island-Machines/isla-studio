// The full-bleed stage: the live robot, or a training run's practice robots.

import { effect, useSignalEffect } from '@preact/signals';
import { useEffect, useRef } from 'preact/hooks';
import { jump, send, swarmBlocked, watchFrames } from '../lib/live';
import { activeRun, clipPlaying, clipRevision, design, live, runLive, section, selection, simState, viewMode } from '../lib/store';
import type { RobotAssets } from '../lib/robot';
import { autoplay, theme, skin } from '../lib/theme';
import { decodeSwarm, type Clip } from '../lib/swarm';
import type { SwarmMessage } from '../lib/types';
import { MainView, type Pose } from '../three/viewport';
import { Icon } from './icons';
import { Action, Choice, Notice } from './ui';

export function Viewport({ assets }: { assets: RobotAssets }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewRef = useRef<MainView | null>(null);
  const meta = assets.meta;
  const keys = Object.keys(meta.robot.design);

  useEffect(() => {
    if (!canvas.current) return;
    const view = new MainView(canvas.current, assets);
    viewRef.current = view;
    const visibility = () => watchFrames(!document.hidden && viewMode.value === 'live');
    const unsubscribe = viewMode.subscribe(visibility);
    const playback = effect(() => {
      if (viewMode.value === 'swarm') clipPlaying.value = autoplay.value;
    });
    document.addEventListener('visibilitychange', visibility);
    const unfollow = effect(() => view.setTheme(theme.value, skin.value)); // Light or dark, the stage follows.
    view.onPick = (body) => {
      const link = meta.bodies[body].link;
      const joint = meta.joints.find((j) => j.body === link && (j.motor || j.passive));
      selection.value = joint ? { kind: 'joint', id: joint.id } : { kind: 'body', id: body };
    };
    if (meta.robot.feet.length)
      view.onPush = (force) => {
        if (viewMode.value === 'live') send({ type: 'sim.push', force, seconds: 0.2 });
      };
    let clip: Clip | null = null;
    let clipSource: SwarmMessage | undefined;
    const base = meta.joints.find((joint) => joint.type === 0)?.qpos;
    let elapsed = 0;
    let previous = 0;
    let revision = 0;
    let index = -1;
    let dirty = true;
    let lastFrame: typeof live.frame = null;
    view.onInvalidate = () => {
      dirty = true;
    };
    let raf = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const delta = previous ? Math.min(now - previous, 100) : 0;
      previous = now;
      let poses: Pose[];
      if (viewMode.value === 'swarm') {
        const run = activeRun.value ? runLive.value[activeRun.value] : undefined;
        if (run?.swarm !== clipSource || revision !== clipRevision.value) {
          revision = clipRevision.value;
          clipSource = run?.swarm;
          clip = clipSource ? decodeSwarm(clipSource, keys, base) : null;
          elapsed = 0;
          index = -1;
          dirty = true;
        }
        if (clip) {
          const c = clip;
          if (clipPlaying.value) elapsed += delta;
          const next = Math.floor(elapsed / 1000 / c.dt) % c.frames;
          if (!dirty && index === next) return;
          index = next;
          poses = Array.from({ length: c.robots }, (_, r) => ({
            qpos: c.data.subarray((index * c.robots + r) * c.nq, (index * c.robots + r + 1) * c.nq),
            design: c.designs[r] ?? design.value,
          }));
        } else {
          if (!dirty) return;
          poses = [{ qpos: meta.stand, design: design.value }];
        }
        view.setCom(null);
        view.setCommand(null, 0);
      } else {
        const frame = live.frame;
        if (!dirty && !clipSource && frame === lastFrame) return;
        clipSource = undefined;
        lastFrame = frame;
        poses = [{ qpos: frame?.qpos ?? meta.stand, design: design.value }];
        view.setCom(frame?.com ?? null);
        view.setCommand(frame && frame.mode === 'policy' ? frame.command : null, view.heading());
      }
      view.setPoses(poses);
      view.setFollow(viewMode.value === 'live');
      dirty = false;
      view.frame();
    };
    raf = requestAnimationFrame(loop);
    return () => {
      document.removeEventListener('visibilitychange', visibility);
      unsubscribe();
      playback();
      watchFrames(false);
      unfollow();
      cancelAnimationFrame(raf);
      view.dispose();
      viewRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assets]);

  // The selected link glows red in the main view too.
  useSignalEffect(() => {
    const sel = selection.value;
    const view = viewRef.current;
    if (!view) return;
    if (!sel) {
      view.setHighlight([]);
      return;
    }
    const link = sel.kind === 'joint' ? meta.joints[sel.id].body : meta.bodies[sel.id].link;
    const members = meta.links.find((l) => l.body === link)?.members ?? [link];
    view.setHighlight(members);
  });

  const state = simState.value;
  const recorded = viewMode.value === 'swarm';
  const playing = recorded ? clipPlaying.value : state.playing;
  const run = activeRun.value ? runLive.value[activeRun.value] : undefined;
  return (
    <div class="stage">
      <canvas
        ref={canvas}
        class="stage-canvas"
        aria-label={meta.robot.name + ' simulation. Drag to orbit, scroll to zoom and double-click to reset the view.'}
      />
      {/* One column between the side panels: the toolbar wraps when narrow, and what follows moves down. */}
      <div class="stage-top">
        <div class="stage-tools" role="toolbar" aria-label="Simulation">
          <button
            class="btn ghost small"
            type="button"
            onClick={() => {
              if (recorded) clipPlaying.value = !playing;
              else send({ type: 'sim.play', playing: !playing });
            }}
            aria-label={
              recorded ? (playing ? 'Pause recording' : 'Play recording') : playing ? 'Pause the simulation' : 'Run the simulation'
            }
          >
            <Icon name={playing ? 'pause' : 'play'} />
            {playing ? 'Pause' : recorded ? 'Play' : 'Run'}
          </button>
          <button
            class="btn ghost small"
            type="button"
            onClick={() => {
              if (recorded) clipRevision.value++;
              else send({ type: 'sim.reset' });
            }}
          >
            <Icon name="reset" />
            Reset
          </button>
          {!recorded && meta.robot.feet.length > 0 && (
            <>
              <button
                class="btn ghost small"
                type="button"
                aria-pressed={state.gantry}
                onClick={() => send({ type: 'sim.gantry', on: !state.gantry })}
                title={
                  state.gantry
                    ? 'Let the robot out of the gantry'
                    : state.standsAlone
                      ? 'Hang the robot in a gantry'
                      : 'This robot needs a policy to balance: hang it in a gantry until one runs'
                }
              >
                <Icon name="gantry" />
                Gantry
              </button>
              {state.mode === 'policy' && viewMode.value === 'live' ? (
                <Action
                  class="btn ghost small"
                  pressed={state.jumping}
                  onClick={jump}
                  blocked={
                    state.canJump
                      ? state.jumping && 'Already jumping: wait for it to land.'
                      : `${state.policy} never learned to jump: watch a jump policy to jump.`
                  }
                  title="Jump (J)"
                >
                  <Icon name="jump" />
                  {state.jumping ? 'Jumping' : 'Jump'}
                </Action>
              ) : null}
            </>
          )}
          {section.value === 'train' && meta.robot.feet.length > 0 && (
            <Choice
              label="What the stage shows"
              value={viewMode.value}
              options={[
                { value: 'live', label: 'Simulation' },
                { value: 'swarm', label: 'Practice robots', blocked: viewMode.value !== 'swarm' && swarmBlocked() },
              ]}
              onChange={(v) => (viewMode.value = v)}
            />
          )}
        </div>
        <p class="stage-readout num" aria-live="off">
          {meta.robot.name} ·{' '}
          {meta.robot.drive
            ? 'Two-wheel drive · simulation'
            : meta.robot.fixed_base
              ? 'Fixed base · simulation'
              : viewMode.value === 'swarm'
                ? run?.swarm
                  ? `${run.swarm.shape[1]} practice robots · Recording from ${activeRun.value}`
                  : 'Start or pick a training run to watch its practice robots'
                : `${modeLabel(state.mode, state.policy)}${state.gantry ? ' in the gantry' : ''} · tilt ${state.tilt.toFixed(1)}° · ${state.t.toFixed(1)} s`}
        </p>
        {!recorded && state.message ? (
          <p class="stage-message" role="status">
            {state.message}
          </p>
        ) : null}
        <Notice />
      </div>
    </div>
  );
}

function modeLabel(mode: string, policy: string): string {
  switch (mode) {
    case 'policy':
      return `Policy ${policy}`;
    case 'pose':
      return 'Holding a pose';
    case 'limp':
      return 'Motors off';
    case 'mirror':
      return 'Showing the real robot';
    default:
      return 'Standing';
  }
}
