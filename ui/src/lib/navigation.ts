import { batch, signal } from '@preact/signals';
import { activeRobot, hangarPick, section, type Section } from './store';
import type { Program } from './motions';
import { lessons, type Lesson } from './lessons';
import type { Step } from './program';

export const pages: Record<Section, { label: string; icon: string; key: string; hint: string }> = {
  hangar: { label: 'Home', icon: 'home', key: '1', hint: 'Choose or import a robot in the hangar' },
  program: { label: 'Program', icon: 'code', key: '0', hint: 'Build a sequence with steps or Python' },
  motions: { label: 'Motions', icon: 'stack', key: '7', hint: 'Browse the Motion Library and compare versions' },
  run: { label: 'Run', icon: 'play', key: '8', hint: 'Run a saved program in simulation' },
  train: { label: 'Train', icon: 'flask', key: '2', hint: 'Teach a skill and review learning curves' },
  device: { label: 'Device', icon: 'server', key: '9', hint: 'Inspect the paired Jetson in Device Manager' },
  design: { label: 'Design', icon: 'ruler', key: '3', hint: 'Adjust geometry and compare balance' },
  robot: { label: 'Robot', icon: 'humanoid', key: '6', hint: 'Inspect joints, hardware and motor maps' },
  connect: { label: 'Connect', icon: 'plug', key: '4', hint: 'Manage the separate, direct motor link' },
  deploy: { label: 'Evaluate', icon: 'target', key: '5', hint: 'Test trained policies and inspect results' },
};
export const sections = Object.keys(pages) as Section[];
export const primary = sections.slice(0, 6);
export const tools = sections.slice(6);
export const selectedProgram = signal('');
export const programRobot = signal('');
export const libraryRobot = signal('');
export const lesson = signal<Lesson | undefined>(undefined);
export const editingProgram = signal<Program | undefined>(undefined);
export const recording = signal<{ steps: Step[]; id: string } | undefined>(undefined);
export const trainingSource = signal('');
export const trainingPreset = signal('');
export const overlay = signal<'tools' | 'guide' | 'search' | 'settings' | null>(null);
export const offline = (s: Section) => ['motions', 'program', 'run', 'device'].includes(s);

export function programFor(robot: string, template?: Program, run = '', steps?: Step[]) {
  batch(() => {
    lesson.value = undefined;
    programRobot.value = robot;
    editingProgram.value = template;
    trainingSource.value = run;
    recording.value = steps ? { steps, id: String(Date.now()) } : undefined;
    section.value = 'program';
    overlay.value = null;
  });
}

export function openLesson(activity: Lesson) {
  batch(() => {
    // Preserve the underlying editor's robot, source and any recording while
    // the lesson is open. The student's draft and the example use distinct keys.
    if (!programRobot.value) programRobot.value = activity.robot;
    lesson.value = activity;
    section.value = 'program';
    overlay.value = null;
  });
}

export function openMotion(id: string, robot: string, runner = false) {
  batch(() => {
    libraryRobot.value = robot;
    selectedProgram.value = id;
    section.value = runner ? 'run' : 'motions';
    overlay.value = null;
  });
}

export function goTo(s: Section) {
  batch(() => {
    overlay.value = null;
    const pick = hangarPick.value;
    const robot = (section.value === 'hangar' && pick && pick !== 'import' ? pick : activeRobot.value) || '';
    if (s === 'program' && section.value !== 'program') {
      programFor((['motions', 'run'].includes(section.value) && libraryRobot.value) || robot);
    } else if ((s === 'motions' || s === 'run') && (section.value === 'hangar' || section.value === 'program')) {
      const target = section.value === 'program' ? (lesson.value?.robot ?? programRobot.value) : robot;
      if (target !== libraryRobot.value) selectedProgram.value = '';
      libraryRobot.value = target;
    }
    section.value = s;
  });
}

/** Links select a workspace, never a controller action, simulation or connection. */
export function readAddress() {
  const [key, raw, exercise] = location.hash.slice(1).split('/');
  if (!sections.includes(key as Section)) return;
  let id = '';
  try {
    id = decodeURIComponent(raw || '');
  } catch {
    /* A broken bookmark still opens the page. */
  }
  if (!/^[a-zA-Z0-9_-]{1,100}$/.test(id)) id = '';
  batch(() => {
    section.value = key as Section;
    overlay.value = null;
    if (key === 'hangar') hangarPick.value = id || null;
    if (key === 'program') {
      const activity = lessons.find((sample) => sample.robot === id && sample.id === exercise);
      if (activity) {
        openLesson(activity);
        return;
      }
      lesson.value = undefined;
      if (programRobot.value !== id) {
        editingProgram.value = undefined;
        trainingSource.value = '';
        recording.value = undefined;
      }
      programRobot.value = id;
    }
    if (key === 'motions' || key === 'run') selectedProgram.value = id;
  });
}

export function address() {
  const current = section.value;
  if (current === 'program' && lesson.value) return `#program/${lesson.value.robot}/${lesson.value.id}`;
  const id =
    current === 'hangar'
      ? hangarPick.value
      : current === 'program'
        ? programRobot.value
        : current === 'motions' || current === 'run'
          ? selectedProgram.value
          : '';
  return '#' + current + (id ? '/' + encodeURIComponent(id) : '');
}
