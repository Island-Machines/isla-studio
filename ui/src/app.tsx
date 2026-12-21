// Island Studio: the robot fills the screen, every tool floats over it.

import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { api, ApiError } from './lib/api';
import { connectLive, jump, RELEASE_CONTROLS, send, STEER, steerBlocked } from './lib/live';
import { loadRobot, type RobotAssets } from './lib/robot';
import {
  activeRobot,
  activeRun,
  clipPlaying,
  clipRevision,
  design,
  hardware,
  loading,
  meta,
  robots,
  say,
  section,
  selection,
  simState,
  status,
  viewMode,
  type PlatformStatus,
} from './lib/store';
import { Anatomy } from './components/Anatomy';
import { ChartsPanel } from './components/ChartsPanel';
import { preferences } from './lib/theme';
import { Navigation } from './components/Navigation';
import { address, goTo, offline, overlay, pages, programFor, readAddress, sections } from './lib/navigation';
import { lazy, Suspense } from 'preact/compat';
import { Icon } from './components/icons';
import { Notice, Segments } from './components/ui';
import './styles/navigation.css';
import { Viewport } from './components/Viewport';
import { Connect } from './sections/Connect';
import { Evaluate } from './sections/Evaluate';
import { Design } from './sections/Design';
import { HangarSheet, HangarStage, Lineup } from './sections/Hangar';
import { Robot } from './sections/Robot';
import { Motions } from './sections/Motions';
import { Device } from './sections/Device';
import './styles/motions.css';
import { Train } from './sections/Train';

const ProgramEditor = lazy(() => import('./sections/Program'));
readAddress();

export function App() {
  const [assets, setAssets] = useState<RobotAssets | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [panel, setPanel] = useState(true);
  const [switching, setSwitching] = useState<string | null>(null);

  useEffect(() => {
    connectLive();
    (async () => {
      try {
        status.value = await api.get<PlatformStatus>('/api/status');
        activeRobot.value = status.value.robot;
        const loaded = await loadRobot(status.value.robot, (step) => (loading.value = step));
        meta.value = loaded.meta;
        design.value = { ...loaded.meta.design_values };
        setAssets(loaded);
      } catch (error) {
        setFailure(error instanceof ApiError ? error.message : String(error));
      }
    })();
  }, []);

  // Keep shareable pages in history. Loading a link never starts a program.
  const firstAddress = useRef(true);
  useEffect(() => {
    window.addEventListener('hashchange', readAddress);
    return () => window.removeEventListener('hashchange', readAddress);
  }, []);
  // Record the page before it is painted. Deferring this can make Back skip
  // an editor when WebGL is still preparing the next viewport.
  const hash = address();
  useLayoutEffect(() => {
    if (location.hash !== hash) {
      if (firstAddress.current) history.replaceState(null, '', hash);
      else history.pushState(null, '', hash);
    }
    firstAddress.current = false;
  },[hash]);
  useEffect(() => {
    setPanel(true);
    document.querySelector('.side')?.scrollTo(0, 0);
  }, [section.value]);

  // Follow the server's robot: when the hangar loads another, the workspace is rebuilt around it.
  const wanted = activeRobot.value;
  useEffect(() => {
    if (!wanted || !assets || assets.meta.robot.id === wanted) return;
    let current = true;
    setSwitching(wanted);
    loadRobot(wanted)
      .then((loaded) => {
        if (!current) return;
        selection.value = null;
        activeRun.value = null;
        viewMode.value = 'live';
        meta.value = loaded.meta;
        design.value = { ...loaded.meta.design_values };
        if (status.value) status.value = { ...status.value, robot: wanted };
        setAssets(loaded);
        setSwitching(null);
      })
      .catch((error: Error) => {
        if (!current) return;
        setSwitching(null);
        say(`The robot could not be loaded: ${error.message}`, 'error');
      });
    return () => {
      current = false;
    };
  }, [wanted, assets]);

  // Keys work anywhere except while typing in a field. Esc is the emergency stop.
  useEffect(() => {
    const held = new Set<string>();
    // W walks, Shift with W runs: the policy keeps to the speeds it learned.
    const steer = () => {
      const f = (held.has('w') ? (held.has('shift') ? STEER.run : STEER.forward) : 0) + (held.has('s') ? STEER.back : 0);
      const l = (held.has('a') ? STEER.side : 0) - (held.has('d') ? STEER.side : 0);
      const t = (held.has('q') ? STEER.turn : 0) - (held.has('e') ? STEER.turn : 0);
      send({ type: 'sim.command', command: [f, l, t] });
    };
    const typing = (event: KeyboardEvent) => {
      const el = event.target as HTMLElement | null;
      return !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable);
    };
    const down = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const hw = hardware.value;
        if (hw && (hw.state === 'armed' || hw.state === 'connected')) send({ type: 'hw.estop' });
        window.dispatchEvent(new Event(RELEASE_CONTROLS));
        return;
      }
      const key = event.key.toLowerCase();
      if ((event.ctrlKey || event.metaKey) && key === 'k' && !(event.target as HTMLElement)?.isContentEditable) {
        event.preventDefault();
        overlay.value = 'search';
        return;
      }
      if ((event.ctrlKey || event.metaKey) && key === ',') {
        event.preventDefault();
        overlay.value = 'settings';
        return;
      }
      if (!preferences.value.shortcuts || typing(event) || overlay.value || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
      const page = sections.find(s => pages[s].key === key);
      if (page) {
        goTo(page);
        return;
      }
      if (offline(section.value) || section.value==='hangar' || (key === ' ' && (event.target as HTMLElement)?.closest('button,summary,a,video'))) return;
      if (viewMode.value === 'swarm') {
        if (key === ' ' || key === 'r') {
          event.preventDefault();
          if (!event.repeat) {
            if (key === ' ') clipPlaying.value = !clipPlaying.value;
            else clipRevision.value++;
          }
        }
        return;
      }
      if (key === 'shift') {
        if (!held.has('shift')) {
          held.add('shift');
          if (held.has('w')) steer();
        }
      } else if (key === ' ') {
        event.preventDefault();
        send({ type: 'sim.play', playing: !simState.value.playing });
      } else if (key === 'r') {
        send({ type: 'sim.reset' });
      } else if ('wasdqe'.includes(key) && key.length === 1) {
        if (held.has(key) || event.repeat) return;
        const why = steerBlocked();
        if (why) {
          say(why);
          return;
        }
        held.add(key);
        steer();
      } else if (key === 'j' && !event.repeat) {
        jump();
      }
    };
    const up = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (held.delete(key) && (key !== 'shift' || held.has('w'))) steer();
    };
    // Keys let go in another window would leave the robot walking.
    const blur = () => {
      const walking = [...held].some((k) => k !== 'shift');
      held.clear();
      if (walking) steer();
    };
    // Release steering when the live viewport gives way to an offline page.

    const unsubscribe = section.subscribe((current) => {
      if (current !== 'train') viewMode.value = 'live';
      if (offline(current) || current==='hangar') blur();
    });
    const stopForClip = viewMode.subscribe(mode => { if (mode === 'swarm') blur(); });
    const closeSteering = overlay.subscribe(open => { if (open) blur(); });
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', blur);
    window.addEventListener(RELEASE_CONTROLS, blur);
    return () => {
      unsubscribe();
      closeSteering();
      stopForClip();
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', blur);
      window.removeEventListener(RELEASE_CONTROLS, blur);
    };
  }, []);

  if (failure) {
    return (
      <div class="boot">
        <div class="wordmark">ISLAND MACHINES</div>
        <p class="t-title">Island Studio could not start</p>
        <p class="t-meta">{failure}</p>
        <button class="btn" type="button" onClick={() => location.reload()}>Try again</button>
      </div>
    );
  }
  if (!assets) {
    return (
      <div class="boot" aria-busy="true">
        <div class="wordmark">ISLAND MACHINES</div>
        <p class="boot-app">ISLAND STUDIO</p>
        <div class="boot-bar"><Segments label="Loading robot" count={12} done={loading.value === 'Preparing meshes' ? 8 : 3} current /></div>
        <p class="t-meta" role="status">{loading.value}</p>
      </div>
    );
  }

  const current = section.value;
  const robot=assets.meta.robot;
  const unavailable= (!robot.feet.length && (current==='train' || current==='design' || current==='deploy')) ||
    (robot.simulation_only && current==='connect');
  const hangar = current === 'hangar';
  if (offline(current)) {
    return (
      <div class="app">
        <Navigation />
        {current === 'device' ? <Device /> : current === 'program' ? (
          <Suspense fallback={<main class="studio-wait"><p role="status">Opening the program editor…</p></main>}>
            <ProgramEditor />
          </Suspense>
        ) : <Motions runner={current === 'run'} />}
        <Notice />
      </div>
    );
  }
  return (
    <div class="app">
      <Navigation />
      <main class={`workspace${panel ? ' with-panel' : ''}${hangar ? ' in-hangar' : ''}`} key={assets.meta.robot.id}>
        {hangar ? <HangarStage panel={panel} /> : <Viewport assets={assets} />}
        {panel ? (
          <aside class="side hud-panel" aria-label={`${current} panel`}>
            <button class="side-fold btn ghost icon" type="button" onClick={() => setPanel(false)} aria-label="Fold the panel away" title="Fold the panel away">
              <Icon name="fold" />
            </button>
            {hangar ? <HangarSheet /> : null}
            {unavailable ? <div class="section">
              <header class="section-head"><h1 class="t-headline">{pages[current].label}</h1></header>
              <h2 class="t-title">{robot.name}</h2>
              <p class="t-body">{current!=='connect'?'This tool evaluates balance and locomotion on mobile robots. Use Program to move this robot, read its sensors and inspect a simulated run.':'This model is set up for simulation only. Use Robot to inspect the joints or try a program on this computer.'}</p>
              <button class="btn" onClick={()=>programFor(robot.id)}>Create a program</button>
              <button class="btn ghost" onClick={()=>goTo('robot')}>Inspect joints</button>
              <button class="text-control" onClick={()=>goTo('hangar')}>Choose another robot</button>
            </div> : <>
            {current === 'train' ? <Train /> : null}
            {current === 'design' ? <Design /> : null}
            {current === 'connect' ? <Connect /> : null}
            {current === 'deploy' ? <Evaluate /> : null}
            {current === 'robot' ? <Robot /> : null}
            </>}
          </aside>
        ) : (
          <button class="side-unfold btn ghost" type="button" onClick={() => setPanel(true)}>
            <Icon name="chevron" />
            {pages[current].label}
          </button>
        )}
        {hangar ? (
          <Lineup />
        ) : (
          <div class="right-col">
            {viewMode.value === 'live' && <Anatomy assets={assets} />}
            {current === 'train' && !unavailable ? <ChartsPanel /> : null}
          </div>
        )}
        {switching ? (
          <div class="switching" role="status">
            <Segments label="Loading robot" count={12} done={4} current />
            <span>Loading {robots.value?.find((c) => c.id === switching)?.name ?? switching}</span>
          </div>
        ) : null}
        {/* Elsewhere the notice sits under the live view's toolbar, which may wrap. */}
        {hangar ? <Notice /> : null}
      </main>
    </div>
  );
}
