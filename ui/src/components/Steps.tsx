import { Icon } from './icons';
import { actionTitle, initialMove, unitLabel, positions, type Skill, type Step, type Workspace } from '../lib/program';

interface Props {
  workspace: Workspace;
  policy: boolean;
  skill?: Skill;
  steps: Step[];
  selected?: number;
  onInspect?: (index: number) => void;
  onChange: (steps: Step[], index: number) => void;
}

function Numeric({
  field,
  label,
  unit,
  value,
  low,
  high,
  update,
}: {
  field: string;
  label: string;
  unit: string;
  value: number | '';
  low?: number;
  high?: number;
  update: (s: number | '') => void;
}) {
  return (
    <label class="step-number">
      <span>{field}</span>
      <span class="step-value">
        <input
          aria-label={label}
          class="input"
          type="number"
          min={low}
          max={high}
          step={field === 'Time' ? 0.02 : 'any'}
          required
          value={value}
          onInput={(e) => update(e.currentTarget.value === '' ? '' : e.currentTarget.valueAsNumber)}
        />
        <span>{unit}</span>
      </span>
    </label>
  );
}

/** A single move and a simultaneous pose share the same joint rows. The
 * duration belongs to the whole step. Removing a target never removes time. */
function Targets({
  workspace: w,
  names,
  step,
  index,
  replace,
}: {
  workspace: Workspace;
  names: string[];
  step: Step;
  index: number;
  replace: (next: Step) => void;
}) {
  const entries = positions(step);
  const unused = names.filter((key) => !entries.some(([name]) => name === key));
  const set = (next: typeof entries) => {
    if (next.length === 1) {
      const [[joint, target]] = next;
      replace({ action: 'move', joint, target, seconds: step.seconds });
    } else replace({ action: 'pose', targets: Object.fromEntries(next), seconds: step.seconds });
  };
  const extra = unused.includes('gripper') ? 'gripper' : unused[0];
  return (
    <div class="joint-targets">
      {entries.map(([name, value], k) => {
        const j = w.joints[name];
        const unit = unitLabel(j);
        const field = (joint: string, target: typeof value) => {
          const next = entries.slice();
          next[k] = [joint, target];
          set(next);
        };
        const current = value === '' ? j.home : Math.max(j.low, Math.min(value, j.high));
        const valid = value !== '' && current === value;
        const fill = j.high === j.low ? 0 : ((current - j.low) * 100) / (j.high - j.low);
        return (
          <div class="target-edit" key={k}>
            <div class="step-fields">
              <label class="select-joint">
                <span>Joint</span>
                <select
                  class="input"
                  aria-label="Joint"
                  value={name}
                  onChange={(e) => {
                    const key = e.currentTarget.value;
                    field(key, w.joints[key].home);
                  }}
                >
                  {names
                    .filter((key) => key === name || unused.includes(key))
                    .map((key) => (
                      <option key={key} value={key}>
                        {key}
                      </option>
                    ))}
                </select>
              </label>
              <Numeric
                field="Position"
                label={j.unit === 'mm' ? 'Position in mm' : 'Position in degrees'}
                unit={unit}
                value={value}
                low={j.low}
                high={j.high}
                update={(target) => field(name, target)}
              />
              {entries.length > 1 && (
                <button
                  class="btn icon ghost"
                  title="Remove joint"
                  aria-label={`Remove ${name} from step ${index + 1}`}
                  onClick={() => set(entries.filter((_, at) => at !== k))}
                >
                  <Icon name="close" />
                </button>
              )}
            </div>
            <input
              type="range"
              min={j.low}
              max={j.high}
              step="any"
              value={current}
              disabled={j.high === j.low}
              aria-label={`Set ${name} target`}
              aria-valuetext={current + unit}
              style={{ '--fill': fill + '%' }}
              onInput={(e) => {
                const raw = e.currentTarget.valueAsNumber;
                const digits = j.high - j.low < 5 ? 4 : 1;
                field(name, Math.min(j.high, Math.max(j.low, +raw.toFixed(digits))));
              }}
            />
            <small class={valid ? '' : 'target-invalid'}>
              {valid ? 'Range' : 'Enter a value from'} {j.low}
              {unit} to {j.high}
              {unit} · home {j.home}
              {unit}
            </small>
          </div>
        );
      })}
      {extra && (
        <button class="text-control add-joint" onClick={() => set([...entries, [extra, w.joints[extra].home]])}>
          <Icon name="plus" /> Add joint
        </button>
      )}
    </div>
  );
}

export function Steps({ workspace: w, policy, skill, steps, selected, onInspect, onChange }: Props) {
  const order = (i: number, direction: number) => {
    const next = [...steps];
    next.splice(i + direction, 0, ...next.splice(i, 1));
    onChange(next, i + direction);
  };
  const limits = skill?.commands ?? w.drive?.commands;
  const moveable = Object.keys(w.joints).filter((k) => !w.joints[k].wheel);
  const add = (step: Step) => {
    onChange([...steps, step], steps.length);
    requestAnimationFrame(() => document.querySelector('.program-steps li:last-child')?.scrollIntoView({ block: 'nearest' }));
  };
  return (
    <>
      <h2 class="visually-hidden">Steps in order</h2>
      <ol class="program-steps">
        {steps.map((s, i) => {
          const joint = s.action === 'pose' || s.action === 'move';
          const replace = (next: Step) =>
            onChange(
              steps.map((row, k) => (k === i ? next : row)),
              i,
            );
          const update = (diff: Partial<Step>) => replace({ ...s, ...diff });
          return (
            <li
              data-action={s.action}
              key={i}
              aria-current={i === selected ? 'step' : undefined}
              onFocusIn={() => onInspect?.(i)}
              onPointerDown={() => onInspect?.(i)}
            >
              <header>
                <span class="step-index">{String(i + 1).padStart(2, '0')}</span>
                <h3>
                  {onInspect ? (
                    <button
                      class="show-pose"
                      aria-label={`${actionTitle[s.action]} · Show target for step ${i + 1}`}
                      title="Show target pose"
                      onClick={() => {
                        onInspect(i);
                        if (matchMedia('(max-width: 850px)').matches) document.querySelector<HTMLElement>('.program-output')?.focus();
                      }}
                    >
                      {actionTitle[s.action]}
                    </button>
                  ) : (
                    actionTitle[s.action]
                  )}
                </h3>
                <button
                  class="btn icon ghost"
                  aria-label={`Move step ${i + 1} up`}
                  title="Move up"
                  disabled={!i}
                  onClick={() => order(i, -1)}
                >
                  <Icon name="up" />
                </button>
                <button
                  class="btn icon ghost"
                  aria-label={`Move step ${i + 1} down`}
                  title="Move down"
                  disabled={i === steps.length - 1}
                  onClick={() => order(i, 1)}
                >
                  <Icon name="next" />
                </button>
                <button
                  class="btn icon ghost"
                  aria-label={`Duplicate step ${i + 1}`}
                  title="Duplicate"
                  onClick={() => onChange([...steps.slice(0, i), { ...s }, ...steps.slice(i)], i + 1)}
                >
                  <Icon name="copy" />
                </button>
                <button
                  class="btn icon ghost"
                  aria-label={`Remove step ${i + 1}`}
                  title="Remove"
                  onClick={() =>
                    onChange(
                      steps.filter((_, k) => k !== i),
                      Math.min(steps.length - 2, i),
                    )
                  }
                >
                  <Icon name="close" />
                </button>
              </header>
              {joint && <Targets workspace={w} names={moveable} step={s} index={i} replace={replace} />}
              <div class={'step-fields' + (joint ? ' step-time' : '')}>
                {s.action === 'drive' &&
                  (['forward', 'left', 'turn'] as const).map((k) => {
                    const range =
                      limits &&
                      (k === 'forward'
                        ? limits.forward
                        : k === 'turn'
                          ? [-limits.turning, limits.turning]
                          : [-limits.sideways, limits.sideways]);
                    if (range && !range[0] && !range[1]) return null;
                    return (
                      <Numeric
                        key={k}
                        field={k}
                        label={k}
                        unit={k === 'turn' ? 'rad/s' : 'm/s'}
                        value={s[k] ?? 0}
                        low={range?.[0]}
                        high={range?.[1]}
                        update={(v) => update({ [k]: v })}
                      />
                    );
                  })}
                {!joint && s.action !== 'drive' && (
                  <p class="t-meta">
                    {s.action === 'home'
                      ? 'Reset all joint targets.'
                      : s.action === 'jump'
                        ? 'Request a policy jump.'
                        : policy
                          ? 'Keep the policy active at zero speed.'
                          : w.drive
                            ? 'Stop the wheels.'
                            : 'Hold the current targets.'}
                  </p>
                )}
                <Numeric
                  field="Time"
                  label="Duration in seconds"
                  unit="s"
                  low={0.1}
                  high={30}
                  value={s.seconds}
                  update={(seconds) => update({ seconds })}
                />
              </div>
            </li>
          );
        })}
      </ol>
      {!steps.length && <p class="t-meta">Add an action to start your sequence.</p>}
      <div class="actions add-actions">
        {!policy && moveable.length > 0 && (
          <button class="btn small ghost" onClick={() => add(initialMove(w))}>
            <Icon name="plus" />
            Add move
          </button>
        )}
        {limits && (
          <button class="btn small ghost" onClick={() => add({ action: 'drive', seconds: 1, forward: 0, left: 0, turn: 0 })}>
            <Icon name="plus" />
            Drive
          </button>
        )}
        {!!skill?.jump_seconds && (
          <button class="btn small ghost" onClick={() => add({ action: 'jump', seconds: Math.ceil(skill.jump_seconds! * 50) / 50 })}>
            <Icon name="plus" />
            Jump
          </button>
        )}
        <button class="btn small ghost" onClick={() => add({ action: 'wait', seconds: 0.4 })}>
          <Icon name="plus" />
          Wait
        </button>
        {!policy && moveable.length > 0 && (
          <button class="btn small ghost" onClick={() => add({ action: 'home', seconds: 0.8 })}>
            <Icon name="plus" />
            Return home
          </button>
        )}
      </div>
    </>
  );
}
