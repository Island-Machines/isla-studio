import { useEffect, useRef, useState } from 'preact/hooks';
import type { Result } from './motions';
import { RELEASE_CONTROLS } from './live';
import { overlay } from './navigation';
import type { Drive, Step } from './program';
import { preferences } from './theme';

type Limits = Drive['commands'];
export type Direction = 'forward' | 'reverse' | 'left' | 'right' | 'shiftLeft' | 'shiftRight';
type Controls = Map<number | string, Direction>;
interface Sample extends Result {
  recording?: Step[];
  commands?: Limits;
  complete?: boolean;
  error?: string;
}
const none = () => {};

function speeds(held: Controls, limits: Limits, power: number) {
  const keys = new Set(held.values());
  const axis = (a: Direction, b: Direction) => Number(keys.has(a)) - Number(keys.has(b));
  const f = axis('forward', 'reverse');
  return [
    f * (f > 0 ? limits.forward[1] : -limits.forward[0]),
    axis('shiftLeft', 'shiftRight') * limits.sideways,
    axis('left', 'right') * limits.turning,
  ].map((v) => Math.trunc(v * power * 10) / 1000);
}

function keymap(strafe: boolean): Record<string, Direction> {
  return {
    arrowup: 'forward',
    arrowdown: 'reverse',
    arrowleft: 'left',
    arrowright: 'right',
    w: 'forward',
    s: 'reverse',
    a: strafe ? 'shiftLeft' : 'left',
    d: strafe ? 'shiftRight' : 'right',
    q: 'left',
    e: 'right',
  };
}

/** A private connection with at most one 100 ms input outstanding. It advances only
 * when given an input. There is no connection to lib/live or the selected device. */
export function usePractice(robot: string, source: string, power: number) {
  const [sample, setSample] = useState<Sample>();
  const [limits, setLimits] = useState<Limits>();
  const [active, setActive] = useState<Direction[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const held = useRef<Controls>(new Map());
  const percent = useRef(power);
  percent.current = power;
  const update = useRef<() => void>(none);

  function press(id: string | number, direction: Direction) {
    held.current.set(id, direction);
    update.current();
  }
  function release(id: string | number) {
    if (held.current.delete(id)) update.current();
  }
  function stop() {
    held.current.clear();
    update.current();
  }

  useEffect(() => {
    const scheme = location.protocol === 'https:' ? 'wss' : 'ws';
    const ws = new WebSocket(`${scheme}://${location.host}/api/motions/practice`);
    let caps: Limits | undefined,
      pending = false,
      moving = false,
      ended = false;
    let timer = 0,
      next = 0;
    let frames: NonNullable<Result['frames']> = [];
    function finish(reason = '') {
      ended = true;
      clearTimeout(timer);
      held.current.clear();
      setActive([]);
      setBusy(false);
      if (reason) setError(reason);
    }
    function send() {
      clearTimeout(timer);
      if (ended || pending || !caps || ws.readyState !== WebSocket.OPEN) return;
      const command = speeds(held.current, caps, percent.current);
      const run = command.some((n) => n !== 0);
      if (!moving && !run) {
        setBusy(false);
        return;
      }
      const delay = next - performance.now();
      if (run && moving && delay > 1) {
        timer = window.setTimeout(send, delay);
        return;
      }
      next = performance.now() + 100;
      moving = run;
      pending = true;
      setBusy(true);
      ws.send(JSON.stringify(command));
    }
    update.current = () => {
      if (!caps || ended) return;
      setActive([...held.current.values()]);
      send();
    };
    ws.onopen = () => ws.send(JSON.stringify({ robot, source }));
    ws.onmessage = (event) => {
      const data: Sample = JSON.parse(event.data);
      if (data.error) {
        finish(data.error);
        return;
      }
      if (data.commands) {
        caps = data.commands;
        setLimits(data.commands);
      }
      frames = frames.concat(data.frames ?? []);
      setSample({ ...data, frames });
      if (data.complete) {
        finish();
        return;
      }
      pending = false;
      send();
    };
    ws.onclose = () => {
      if (!ended) finish('Practice disconnected. You can still edit the steps already recorded.');
    };

    function down(event: KeyboardEvent) {
      if (
        !caps ||
        ended ||
        event.defaultPrevented ||
        overlay.value ||
        !preferences.value.shortcuts ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        (event.target as HTMLElement)?.closest('input,textarea,select,[contenteditable]')
      )
        return;
      const key = event.key.toLowerCase();
      const dir = keymap(!!caps.sideways)[key];
      if (!dir) return;
      event.preventDefault();
      if (!event.repeat) press(key, dir);
    }
    const up = (event: KeyboardEvent) => release(event.key.toLowerCase());
    const visibility = () => {
      if (document.hidden) stop();
    };
    const closeForMenus = overlay.subscribe((popup) => {
      if (popup) stop();
    });
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', stop);
    window.addEventListener(RELEASE_CONTROLS, stop);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      ended = true;
      clearTimeout(timer);
      update.current = none;
      held.current.clear();
      closeForMenus();
      ws.onmessage = ws.onclose = ws.onopen = null;
      ws.close();
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', stop);
      window.removeEventListener(RELEASE_CONTROLS, stop);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, [robot, source]);
  return { sample, limits, active, busy, error, press, release, stop };
}
