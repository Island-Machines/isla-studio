// The command bar: say what you want to do, in plain words. Ctrl+K anywhere.

import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { goTo, offline, overlay, trainingPreset } from '../lib/navigation';
import { estop, jump, jumpBlocked, send, steerBlocked, swarmBlocked } from '../lib/live';
import { hangarPick, meta, say, section, simState, viewMode, type Section } from '../lib/store';
import { setTheme, theme } from '../lib/theme';
import { Icon } from './icons';

interface Command {
  id: string;
  title: string;
  hint: string;
  icon: string;
  words: string;
  run: () => void | Promise<void>;
  /** For one of a pair of opposite commands: only the one that would change something is listed. */
  shown?: () => boolean;
  /** What has to happen first; the command is listed greyed and says this when chosen. */
  blocked?: () => string | false | null;
}

const go = (s: Section) => () => goTo(s);
const compose = (preset: string) => () => {
  trainingPreset.value = preset;
  goTo('train');
};

const COMMANDS: Command[] = [
  { id: 'move', title: 'Teach it to walk and run', hint: 'Open a new walk-and-run training run', icon: 'route', words: 'train walk run jog preset learn move', run: compose('move') },
  { id: 'teach-jump', title: 'Teach it to jump', hint: 'Open a new jumping training run', icon: 'jump', words: 'train jump hop leap preset learn', run: compose('jump') },
  { id: 'design', title: 'Find the best leg design', hint: 'Walking with the rod and shock absorber search', icon: 'ruler', words: 'codesign co-design rods shock absorbers optimise optimize height', run: compose('codesign') },
  { id: 'stand', title: 'Stand and recover', hint: 'Open a new balancing run', icon: 'shield', words: 'train balance stand push', run: compose('stand') },
  { id: 'jump', title: 'Jump', hint: 'J', icon: 'jump', words: 'jump hop leap', run: jump, blocked: jumpBlocked },
  { id: 'steer-help', title: 'How to steer in simulation', hint: 'Hold W to walk', icon: 'route', words: 'walk run forward sprint fast tutorial press steer',
    run: () => say('Hold W to walk or Shift + W to run. Release the keys to stop. For touch controls, open Run and choose Drive practice.'), blocked: steerBlocked },
  { id: 'halt', title: 'Stop walking', hint: 'Let go of the keys', icon: 'pause', words: 'stop halt still walking running', run: () => send({ type: 'sim.command', command: [0, 0, 0] }), blocked: steerBlocked },
  { id: 'push-f', title: 'Push the robot forward', hint: '60 N for 0.2 s at the torso', icon: 'push', words: 'shove push forward', run: () => send({ type: 'sim.push', force: [0, -60, 0], seconds: 0.2 }) },
  { id: 'push-b', title: 'Push the robot back', hint: '60 N for 0.2 s', icon: 'push', words: 'shove push backward back', run: () => send({ type: 'sim.push', force: [0, 60, 0], seconds: 0.2 }) },
  { id: 'push-s', title: 'Push the robot sideways', hint: '50 N for 0.2 s', icon: 'push', words: 'shove push side left right', run: () => send({ type: 'sim.push', force: [50, 0, 0], seconds: 0.2 }) },
  { id: 'reset', title: 'Reset the simulation', hint: 'R', icon: 'reset', words: 'restart stand up again', run: () => send({ type: 'sim.reset' }) },
  { id: 'play', title: 'Run or pause the simulation', hint: 'Space', icon: 'play', words: 'pause play stop time', run: () => send({ type: 'sim.play', playing: !simState.value.playing }) },
  { id: 'limp', title: 'Turn the simulated motors off', hint: 'Watch the robot fall as a real one would', icon: 'unplug', words: 'limp relax motors off fall', run: () => send({ type: 'sim.mode', mode: 'limp' }) },
  { id: 'standpose', title: 'Hold the standing pose', hint: 'Back to the servos holding the stand', icon: 'humanoid', words: 'stand pose hold servo', run: () => send({ type: 'sim.mode', mode: 'stand' }) },
  { id: 'gantry', title: 'Hang the robot in the gantry', hint: 'A harness holds it upright', icon: 'gantry', words: 'gantry harness hang hold support', run: () => send({ type: 'sim.gantry', on: true }), shown: () => !simState.value.gantry },
  { id: 'ungantry', title: 'Let the robot out of the gantry', hint: 'It stands, or falls, on its own', icon: 'gantry', words: 'gantry release free harness drop', run: () => send({ type: 'sim.gantry', on: false }), shown: () => simState.value.gantry },
  { id: 'swarm', title: 'Show the practice robots', hint: 'Play a recording from the selected run', icon: 'grid', words: 'swarm training robots watch many', run: () => { viewMode.value = 'swarm'; }, blocked: swarmBlocked },
  { id: 'live', title: 'Show the live robot', hint: 'The real-time simulation', icon: 'eye', words: 'live single robot', run: () => { viewMode.value = 'live'; } },
  { id: 'motor-link', title: 'Review motor controls', hint: 'Open Connect', icon: 'plug', words: 'arm disarm motors practice connect hardware', run: go('connect') },
  { id: 'estop', title: 'Emergency stop', hint: 'Esc', icon: 'stop', words: 'stop estop emergency halt', run: estop },
  { id: 'go-program', title: 'Open Program', hint: '0', icon: 'code', words: 'python program steps code create sequence', run: go('program') },
  { id: 'go-hangar', title: 'Go to Home', hint: '1', icon: 'hangar', words: 'home section hangar robots choose switch load import bay', run: go('hangar') },
  { id: 'import', title: 'Import a robot', hint: 'MJCF or URDF, in the hangar', icon: 'upload', words: 'import add new robot urdf mjcf model', run: () => { section.value = 'hangar'; hangarPick.value = 'import'; } },
  { id: 'go-train', title: 'Go to Train', hint: '2', icon: 'flask', words: 'section train runs', run: go('train') },
  { id: 'go-design', title: 'Go to Design', hint: '3', icon: 'ruler', words: 'section design rods shocks', run: go('design') },
  { id: 'go-connect', title: 'Go to Connect', hint: '4', icon: 'plug', words: 'section connect hardware can motors', run: go('connect') },
  { id: 'go-deploy', title: 'Evaluate a policy', hint: '5', icon: 'target', words: 'section deploy evaluate test report policy robot', run: go('deploy') },
  { id: 'go-robot', title: 'Go to Robot', hint: '6', icon: 'humanoid', words: 'section robot profile motor map', run: go('robot') },
  { id: 'go-motions', title: 'Open Motion Library', hint: '7', icon: 'grid', words: 'section motions versions validation standing walking', run: go('motions') },
  { id: 'go-run', title: 'Open Run program', hint: '8', icon: 'play', words: 'section simulate saved programs rehearse', run: go('run') },
  { id: 'go-device', title: 'Open Device Manager', hint: '9', icon: 'cpu', words: 'section Jetson diagnostics storage telemetry wifi', run: go('device') },
  { id: 'go-lessons', title: 'Open lessons and guide', hint: 'Four Python examples', icon: 'help', words: 'examples learn teach guide glossary tutorial Python classroom lessons', run: () => { overlay.value = 'guide'; } },
  { id: 'go-settings', title: 'Open Settings', hint: 'Appearance and accessibility', icon: 'settings', words: 'themes appearance system futuristic education contrast shortcuts reduce motion text font size preferences', run: () => { overlay.value = 'settings'; } },
  { id: 'light', title: 'Switch to light mode', hint: 'For a bright room', icon: 'sun', words: 'light mode theme day bright white appearance', run: () => setTheme('light'), shown: () => theme.value === 'dark' },
  { id: 'dark', title: 'Switch to dark mode', hint: 'For a dark room', icon: 'moon', words: 'dark mode theme night black appearance', run: () => setTheme('dark'), shown: () => theme.value === 'light' },
];

export function CommandBar() {

  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    input.current?.focus();
  }, []);
  useEffect(() => {
    document.querySelector('.command-list .on')?.scrollIntoView({ block: 'nearest' });
  }, [index]);

  const workspace = section.value;
  const recording = viewMode.value === 'swarm';
  const live = !offline(workspace) && workspace !== 'hangar' && !recording;
  const legged = !!meta.value?.robot.feet.length;
  // Commands that can run now come first; the rest follow greyed, each able to say what it needs.
  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const listed = COMMANDS.filter((c) => !c.shown || c.shown())
      .filter(c => c.id !== 'swarm' || workspace === 'train')
      .filter(c => live || (recording && c.id === 'live') || c.id.startsWith('go-') || ['import','estop','light','dark','motor-link','move','stand','teach-jump','design'].includes(c.id))
      .filter(c => legged || !['move','stand','teach-jump','design','gantry','ungantry','swarm','steer-help','halt','jump','push-f','push-b','push-s'].includes(c.id))
      .sort((a,b) => Number(b.id.startsWith('go-')) - Number(a.id.startsWith('go-')))
      .filter((c) => !q || `${c.title} ${c.words} ${c.hint}`.toLowerCase().split(/\s+/).some((w) => w.startsWith(q)) || c.title.toLowerCase().includes(q))
      .map((c) => ({ command: c, blocked: c.blocked?.() || null }));
    return [...listed.filter((m) => !m.blocked), ...listed.filter((m) => m.blocked)].slice(0, 9);
  }, [query, live, legged, workspace, recording]);

  function run(match: { command: Command; blocked: string | null } | undefined): void {
    if (!match) return;
    overlay.value = null;
    setQuery('');
    setIndex(0);
    if (match.blocked) say(match.blocked);
    else Promise.resolve(match.command.run()).catch(() => undefined);
  }

  function key(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setIndex((i) => Math.max(0, Math.min(matches.length - 1, i + 1)));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setIndex((i) => Math.max(0, i - 1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      run(matches[index]);
    }
  }

  return (
    <div class="nav-popover command open">
        <ul class="command-list" id="command-list" role="listbox" aria-label="Commands">
          {matches.length ? (
            matches.map((m, i) => (
              <li
                key={m.command.id}
                id={`cmd-${m.command.id}`}
                role="option"
                aria-selected={i === index}
                aria-disabled={m.blocked ? 'true' : undefined}
                title={m.blocked ?? undefined}
                class={`${i === index ? 'on' : ''}${m.blocked ? ' blocked' : ''}`}
                onPointerEnter={() => setIndex(i)}
                onPointerDown={(e) => {
                  e.preventDefault();
                  run(m);
                }}
              >
                <Icon name={m.command.icon} />
                <span class="command-title">{m.command.title}</span>
                <span class="command-hint">{m.command.hint}</span>
              </li>
            ))
          ) : (
            <li class="command-empty">No matches. Try “program”, “train” or “device”.</li>
          )}
        </ul>
      <div class="command-field">
        <kbd class="num">Ctrl K</kbd>
        <input
          ref={input}
          role="combobox"
          aria-expanded="true"
          aria-controls="command-list"
          aria-activedescendant={matches[index] ? `cmd-${matches[index].command.id}` : undefined}
          aria-label="Command"
          placeholder="Search tools and actions"
          value={query}
          onInput={(e) => {
            setQuery((e.currentTarget as HTMLInputElement).value);
            setIndex(0);
          }}
          onKeyDown={key}
        />
      </div>
    </div>
  );
}
