import type { Completion } from '@codemirror/autocomplete';
import type { Workspace } from './program';

const units: Record<string, string> = {
  elapsed: 'seconds',
  distance: 'meters from start',
  heading: 'degrees turned',
  tilt: 'degrees from upright',
  foot_load: 'newtons',
  position: 'degrees or mm',
  velocity: 'rad/s or m/s',
};

/** Return offsets on the cursor's line. Suggestions never compile a program or contact the server. */
export function suggestions(w: Workspace, snippets: Map<string, string>, before: string, after: string, explicit: boolean) {
  if (before.includes('#')) return null;
  const end = before.length;
  const actions = new Map<string, Completion>();
  const readings = new Map<string, Completion>();
  for (const [detail, text] of snippets) {
    const sample = text.match(/^log\((\w+)\(.*\)\)$/);
    const label = text.match(/^\w+/)?.[0];
    if (!label) continue;
    if (sample && !readings.has(sample[1])) {
      readings.set(sample[1], { label: sample[1], apply: text.slice(4, -1), detail: units[sample[1]] });
    }
    if (!actions.has(label)) actions.set(label, { label, detail: label === 'log' ? 'Record a reading' : detail, apply: text });
  }

  const slot = before.match(
    /(?:\b(move|position|velocity|foot_load)\s*\(\s*|\bpose\s*\(\s*\{(?:[^{}#\n]*,\s*)?)\s*(["']?)([^"'\n(),:{}]*)$/,
  );
  if (slot) {
    const [, name = 'pose', quote, prefix] = slot;
    const motion = name === 'move' || name === 'pose';
    if (motion ? !actions.has(name) : !readings.has(name)) return null;
    const names = name === 'foot_load' ? w.feet : Object.keys(w.joints).filter((key) => !motion || !w.joints[key].wheel);
    const options: Completion[] = names.map((label) => {
      const j = w.joints[label];
      const detail =
        name === 'foot_load'
          ? 'Load in N'
          : name === 'velocity'
            ? j.unit === 'mm'
              ? 'm/s'
              : 'rad/s'
            : j.wheel
              ? 'Angle in degrees'
              : `${j.low} to ${j.high}${j.unit === 'deg' ? '°' : ' mm'}`;
      const escaped = JSON.stringify(label).slice(1, -1);
      const apply = quote ? (quote === "'" ? escaped.replaceAll("'", "\\'") : escaped) + quote : JSON.stringify(label);
      return { label, detail, apply };
    });
    // Never consume syntax up to another argument's opening quote when the
    // current closing quote is missing. Also replace a bare partial name.
    const tail = after.match(/^[^"'\n(),:{}#]*/)?.[0] ?? '';
    const closed = quote && after[tail.length] === quote;
    const rest = closed ? tail.length + 1 : tail.trimEnd().length;
    return options.length ? { from: end - prefix.length, to: end + rest, options } : null;
  }

  // Only offer a sensor inside log(...) or at the start of an if condition.
  const sensor = before.match(/(?:\blog\s*\(\s*|^\s*if\s+)(\w*)$/);
  const word = sensor?.[1] ?? before.match(/^\s*(\w*)$/)?.[1];
  if (word === undefined || (!word && !explicit && !sensor)) return null;
  const indentation = before.match(/^\s*/)?.[0] ?? '';
  const suffix = after.match(/^\w*/)?.[0] ?? '';
  const call = after.slice(suffix.length).trimStart().startsWith('(');
  const options = [...(sensor ? readings : actions).values()].map((o) => ({
    ...o,
    apply: call ? o.label : String(o.apply).replaceAll('\n', '\n' + indentation),
  }));
  return { from: end - word.length, to: end + suffix.length, options };
}
