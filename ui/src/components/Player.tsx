import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import type { Result, Trace, Frame } from '../lib/motions';
import { theme, skin, autoplay } from '../lib/theme';
import { loadRobot, type RobotAssets } from '../lib/robot';
import { posePositions } from '../lib/program';
import { MainView } from '../three/viewport';

export function Player({
  robot,
  result,
  landing,
  live = false,
  targets,
}: {
  targets?: ReadonlyMap<string, number> | null;
  live?: boolean;
  robot: string;
  result?: Result;
  landing?: { time: number };
}) {
  const baseline = useRef<RobotAssets | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const view = useRef<MainView | null>(null);
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [route, showRoute] = useState(false);
  const frames = result?.frames;
  const mapOpen = route && !!frames?.[0]?.[5];
  const showingMap = useRef(false);
  showingMap.current = mapOpen;
  const f = live ? frames?.at(-1) : frames?.[index];
  const mode = theme.value,
    look = skin.value,
    auto = autoplay.value;
  useEffect(() => {
    let active = true,
      raf = 0;
    setReady(false);
    setError('');
    loadRobot(robot)
      .then((assets) => {
        if (!active || !canvas.current) return;
        const v = new MainView(canvas.current, assets);
        baseline.current = assets;
        view.current = v;
        v.setPoses([{ qpos: assets.meta.stand, design: assets.meta.design_values }]);
        setReady(true);
        v.onInvalidate = () => {
          if (active && !raf)
            raf = requestAnimationFrame(() => {
              raf = 0;
              if (!showingMap.current) v.frame();
            });
        };
        v.onInvalidate();
      })
      .catch((e) => {
        if (active) setError(e.message);
      });
    return () => {
      active = false;
      cancelAnimationFrame(raf);
      view.current?.dispose();
      view.current = null;
      baseline.current = null;
    };
  }, [robot]);
  useEffect(() => {
    if (!mapOpen) view.current?.onInvalidate?.();
  }, [mapOpen]);
  useEffect(() => {
    view.current?.setTheme(mode, look);
  }, [mode, look, ready]);
  useEffect(() => {
    if (!auto) setPlaying(false);
  }, [auto]);
  useLayoutEffect(() => {
    if (live) return;
    setIndex(0);
    setPlaying(!live && !!frames && frames.length > 1 && !document.hidden && auto);
    const pause = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener('visibilitychange', pause);
    return () => document.removeEventListener('visibilitychange', pause);
  }, [frames]);
  useLayoutEffect(() => {
    if (!frames || !landing) return;
    const found = frames.findIndex((frame) => frame[0] === landing.time);
    if (found >= 0) {
      setPlaying(false);
      setIndex(found);
      canvas.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [frames, landing]);
  useEffect(() => {
    if (ready && !live) view.current?.setPreview(frames?.map((row) => row[4]) ?? [], result?.design);
  }, [ready, frames, result?.design]);
  useEffect(() => {
    if (f && result?.design) view.current?.setPoses([{ qpos: f[4], design: result.design }]);
    else if (ready && !frames && baseline.current) {
      const { meta } = baseline.current;
      view.current?.setPoses([{ qpos: targets ? posePositions(meta, targets) : meta.stand, design: meta.design_values }]);
    }
  }, [ready, f, result, robot, targets]);
  useLayoutEffect(() => {
    if (!playing || !ready || !frames?.length) return;
    let i = Math.min(index, frames.length - 1);
    const start = performance.now() - (frames[i][0] * 1000) / speed;
    let raf = 0;
    const tick = (now: number) => {
      while (i < frames.length - 1 && frames[i + 1][0] <= ((now - start) * speed) / 1000) i++;
      setIndex(i);
      if (i === frames.length - 1) setPlaying(false);
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, ready, frames, speed, landing]);
  return (
    <>
      <div class="motion-canvas">
        <canvas aria-hidden={mapOpen} ref={canvas} class="stage-canvas" aria-label={robot + (targets ? ' target pose' : ' simulation')} />
        {mapOpen && frames && <Route frames={frames} index={live ? frames.length - 1 : index} />}
        <div class="actions">
          {(['three', 'front', 'side'] as const).map((a) => (
            <button
              key={a}
              class="btn small ghost"
              onClick={() => {
                showRoute(false);
                view.current?.frameRobot(a);
              }}
            >
              {a === 'three' ? '3D' : a}
            </button>
          ))}
          {frames?.[0]?.[5] && (
            <button class="btn small ghost" aria-pressed={mapOpen} onClick={() => showRoute(!route)}>
              Route
            </button>
          )}
        </div>
      </div>
      {error && <p class="error-line">{error}</p>}
      {live ? null : frames && f ? (
        <>
          <div class="mode-row t-title">
            <span>
              {f[1]} · {f[0].toFixed(3)} s
            </span>
            <span>
              {f[2] != null ? f[2] + ' steps · ' : ''}
              {f[3] == null ? 'Fixed base' : f[3] + ' mm'}
            </span>
          </div>
          <div class="motion-track">
            <button
              class="btn small ghost"
              onClick={() => {
                if (index === frames.length - 1) setIndex(0);
                setPlaying(!playing);
              }}
            >
              {playing ? 'Pause' : index === frames.length - 1 ? 'Replay' : 'Play'}
            </button>
            <input
              type="range"
              aria-label="Playback position"
              aria-valuetext={f[0] + ' seconds'}
              min={0}
              max={frames.length - 1}
              value={index}
              style={{ '--fill': (100 * index) / Math.max(1, frames.length - 1) + '%' }}
              onInput={(e) => {
                setPlaying(false);
                setIndex(Number(e.currentTarget.value));
              }}
            />
            <select class="input" aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.currentTarget.value))}>
              {[0.25, 0.5, 1, 2].map((n) => (
                <option key={n} value={n}>
                  {n}×
                </option>
              ))}
            </select>
          </div>
        </>
      ) : (
        <p class="t-meta">
          Drag to orbit. Scroll to zoom.{' '}
          {targets ? 'This pose shows targets only. Try in simulation to check the motion.' : 'Run a simulation to inspect each frame.'}
        </p>
      )}
    </>
  );
}

function Route({ frames, index }: { frames: Frame[]; index: number }) {
  const here = frames[index]?.[5];
  if (!here) return null;
  // Project each point into the same box. Screen up is the starting heading.
  const path = frames.map((f) => [-f[5]![1], -f[5]![0]]);
  let minX = 0,
    maxX = 0,
    minY = 0,
    maxY = 0;
  for (const [x, y] of path) {
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
  }
  const scale = Math.min(342 / Math.max(300, maxX - minX), 226 / Math.max(200, maxY - minY));
  const xy = path.map(([x, y]) => [200 + scale * (x - (minX + maxX) / 2), 130 + scale * (y - (minY + maxY) / 2)]);
  const points = xy.map(([x, y]) => x.toFixed(1) + ',' + y.toFixed(1));
  const unit = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000].find((n) => n * scale >= 32) ?? 10000;
  const [x, y] = xy[index];
  const [x0, y0] = xy[0];
  const description = `${here[0]} mm forward · ${here[1]} mm left · ${here[2]}°`;
  return (
    <div class="ground-track">
      <svg viewBox="0 0 400 275" role="img" aria-label={'Route from start. ' + description}>
        <path d={`M 0 ${y0} H 400 M ${x0} 0 V 258`} stroke="var(--rule)" strokeDasharray="3 5" fill="none" />
        <polyline points={points.join(' ')} stroke="var(--rule)" strokeWidth="3" fill="none" />
        <polyline points={points.slice(0, index + 1).join(' ')} stroke="var(--accent)" strokeWidth="3" fill="none" />
        <circle cx={x0} cy={y0} r="5" fill="var(--black)" stroke="var(--white)" strokeWidth="2" />
        <path
          transform={`translate(${x} ${y}) rotate(${-here[2]})`}
          d="M0 -12 L9 10 L0 6 L-9 10 Z"
          stroke="var(--black)"
          strokeWidth="1.5"
          fill="var(--accent)"
        />
        <path d={`M10 261 v6 h${unit * scale} v-6`} stroke="var(--white)" strokeWidth="1.5" fill="none" />
        <text x={18 + unit * scale} y={271} fill="var(--white)" fontSize={13}>
          {unit} mm
        </text>
      </svg>
      <p>{description}</p>
    </div>
  );
}

export function ExecutionTrace({ trace, onSeek }: { trace: Trace[]; onSeek: (time: number, line: number) => void }) {
  return (
    <section class="program-trace">
      <h3 class="block-title">Execution trace</h3>
      <p class="t-meta">Select a line to pause at that point.</p>
      <ol>
        {trace.map((t, i) => (
          <li key={i}>
            <button type="button" onClick={() => onSeek(t.at_s, t.line)}>
              <span class="trace-line">L{t.line}</span>
              <span>
                {t.action}
                {t.sensor && (
                  <small>
                    {t.sensor} {t.joint} · {t.value} {t.unit}
                    {t.taken === undefined ? '' : t.taken ? ' · true' : ' · false'}
                  </small>
                )}
                {t.targets &&
                  Object.entries(t.targets).map(([k, v]) => (
                    <small key={k}>
                      {k} · target {v} · reached {t.measured?.[k]} {t.units?.[k]}
                    </small>
                  ))}
              </span>
              <time>{t.at_s.toFixed(2)} s</time>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
