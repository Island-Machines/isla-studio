import { useLayoutEffect, useRef } from 'preact/hooks';
import { estop } from '../lib/live';
import { lessons } from '../lib/lessons';
import { goTo, openLesson, overlay, pages, primary, sections, tools } from '../lib/navigation';
import { connected, hardware, meta, section, status, type Section } from '../lib/store';
import { Settings } from './Settings';
import { CommandBar } from './CommandBar';
import { Icon } from './icons';
import { IconButton } from './ui';

function Guide() {
  const current = section.value;
  const name = meta.value?.robot.name;
  return (
    <section class="guide-panel nav-popover" aria-label="Studio guide">
      <div class="mode-row">
        <h2 class="t-headline">Studio guide</h2>
        <IconButton icon="close" label="Close guide" onClick={() => (overlay.value = null)} />
      </div>
      <p class="t-body">
        {pages[current].hint}.{' '}
        {current === 'device'
          ? 'The Jetson link only manages files and system information.'
          : 'You can complete a first exercise without switching on a robot.'}
      </p>
      <ol class="guide-path">
        <li>
          <button onClick={() => goTo('hangar')}>Choose a model</button> on Home. Try Studio Arm to learn joint control.
        </li>
        <li>
          <button onClick={() => goTo('program')}>Create a program</button>. Change one target and try it in simulation.
        </li>
        <li>
          Choose Save version. Find it in <button onClick={() => goTo('motions')}>Motions</button> and use{' '}
          <button onClick={() => goTo('run')}>Run</button> to replay it.
        </li>
      </ol>
      <div class="guide-lessons">
        <h3>Python lessons</h3>
        <p class="t-meta">Open an example in its own draft. Check the code or choose when to simulate.</p>
        {lessons.map((item) => (
          <button key={item.id} type="button" onClick={() => openLesson(item)} aria-describedby={'about-' + item.id}>
            <span>
              <strong>{item.title}</strong>
              <small id={`about-${item.id}`} aria-hidden="true">
                {item.model} · {item.concept}
              </small>
            </span>
            <Icon name="chevron" />
          </button>
        ))}
      </div>
      <details class="block">
        <summary class="block-title">Robot terms</summary>
        <dl class="terms">
          <dt>Joint</dt>
          <dd>Where two parts rotate or slide. A motor can move a joint toward a target.</dd>
          <dt>Policy</dt>
          <dd>A learned controller. It turns sensor readings into motor targets.</dd>
          <dt>Gantry</dt>
          <dd>A support that holds the simulated robot upright while you explore a pose.</dd>
          <dt>IMU</dt>
          <dd>A sensor used to estimate tilt and rotation. Pitch is a forward or backward tilt. Roll is sideways.</dd>
          <dt>Version</dt>
          <dd>A saved copy. Changes go into a new version so you can compare results.</dd>
        </dl>
      </details>
      <details class="block">
        <summary class="block-title">Keyboard shortcuts</summary>
        <div class="key-list">
          {sections.map((s) => (
            <button key={s} onClick={() => goTo(s)}>
              <kbd>{pages[s].key}</kbd>
              {pages[s].label}
            </button>
          ))}
        </div>
        <p class="t-meta">
          Ctrl or ⌘ + K finds commands. Ctrl or ⌘ + , opens Settings. In the live workspace, Space pauses physics and R resets. W A S D
          steer a walking policy. Q and E turn it.
        </p>
      </details>
      <details class="block">
        <summary class="block-title">This computer</summary>
        <p class="t-meta">
          Island Studio {status.value?.version} · {status.value?.os}
          <br />
          Python {status.value?.python} · MuJoCo {status.value?.mujoco}
          <br />
          {status.value?.gpu.ready ? status.value.gpu.name : 'CPU'} · {name} loaded for live tools
        </p>
      </details>
      <p class="t-meta">
        E-stop and Esc release steering and request a stop on Studio’s direct motor link. They cannot stop a separate Jetson process.
        Physical tests require independent engineering validation and a qualified adult operator.
      </p>
    </section>
  );
}

function Tools() {
  const robot = meta.value?.robot;
  const item = (s: Section) => (
    <button key={s} type="button" aria-current={section.value === s ? 'page' : undefined} onClick={() => goTo(s)}>
      <Icon name={pages[s].icon} size={21} />
      <span>
        <strong>{pages[s].label}</strong>
        <small>{pages[s].hint}</small>
      </span>
      <kbd>{pages[s].key}</kbd>
    </button>
  );
  return (
    <div class="tool-list nav-popover">
      <div class="t-label quiet">Live tools · {robot?.name}</div>
      <div class="compact-train">{item('train')}</div>
      {tools.slice(0, 2).map(item)}
      {item('deploy')}
      <div class="t-label quiet">Motor link</div>
      {item('connect')}
      <p class="t-meta">
        The motor link is separate from Device Manager. Physical tests require independent validation and a qualified adult operator.
      </p>
    </div>
  );
}

export function Navigation() {
  const current = section.value;
  const popup = overlay.value;
  const root = useRef<HTMLElement>(null);
  const more = tools.includes(current);
  const hw = hardware.value;
  const link = hw?.state ?? 'disconnected';

  useLayoutEffect(() => {
    if (!popup) return;
    const trigger = document.activeElement as HTMLElement | null;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        overlay.value = null;
        trigger?.focus({ preventScroll: true });
      }
    };
    const outside = (e: Event) => {
      if (!(e.target as HTMLElement)?.closest('.nav-popover, [data-popup]')) overlay.value = null;
    };
    window.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    root.current?.querySelector<HTMLElement>('.nav-popover input, .nav-popover button')?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [popup]);

  const toggle = (name: NonNullable<typeof popup>) => {
    overlay.value = popup === name ? null : name;
  };
  return (
    <header ref={root} class="topbar">
      <button type="button" class="brand" title="Home" onClick={() => goTo('hangar')}>
        <span class="app-name">Island Studio</span>
        <span class="wordmark">ISLAND MACHINES</span>
      </button>
      <nav class="tabs" aria-label="Workspace">
        {primary.map((s) => (
          <button
            key={s}
            type="button"
            aria-current={s === current ? 'page' : undefined}
            class={s + (s === current ? ' on' : '')}
            onClick={() => goTo(s)}
            title={pages[s].hint + ' (' + pages[s].key + ')'}
          >
            <Icon name={pages[s].icon} size={19} />
            {pages[s].label}
          </button>
        ))}
        <div class="nav-tools">
          <button
            type="button"
            class={'tools-toggle' + (more ? ' on' : '')}
            aria-label={more ? pages[current].label + ' tools' : 'Tools'}
            data-popup="tools"
            aria-expanded={popup === 'tools'}
            onClick={() => toggle('tools')}
            title="Design, robot details and direct controls"
          >
            <Icon name={more ? pages[current].icon : 'tool'} size={19} />
            <span>{more ? pages[current].label : 'Tools'}</span>
            <Icon name="down" size={14} />
          </button>
          {popup === 'tools' && <Tools />}
        </div>
      </nav>
      <div class="nav-end">
        <div class="link-status" title="This status is for Studio’s direct link. The Jetson has a separate connection.">
          <span
            class={
              'status ' +
              (!connected.value ? 'fault' : link === 'armed' ? 'busy' : link === 'connected' ? 'ok' : link === 'fault' ? 'fault' : 'off')
            }
          >
            {!connected.value
              ? 'Reconnecting'
              : link === 'disconnected'
                ? 'Motor link off'
                : (hw?.driver === 'virtual' ? 'Practice' : 'Motors') +
                  ' ' +
                  (link === 'connected' ? 'relaxed' : link === 'armed' ? 'armed' : 'stopped')}
          </span>
        </div>
        <button
          type="button"
          class="nav-icon"
          data-popup="search"
          aria-label="Search commands"
          title="Search commands (Ctrl K)"
          aria-expanded={popup === 'search'}
          onClick={() => toggle('search')}
        >
          <Icon name="search" size={19} />
        </button>
        <button
          type="button"
          class="nav-icon"
          data-popup="guide"
          aria-label="Open guide"
          title="Studio guide and keyboard shortcuts"
          aria-expanded={popup === 'guide'}
          onClick={() => toggle('guide')}
        >
          <Icon name="help" size={20} />
        </button>
        <button
          type="button"
          class="nav-icon"
          data-popup="settings"
          aria-label="Settings"
          title="Settings (Ctrl ,)"
          aria-expanded={popup === 'settings'}
          onClick={() => toggle('settings')}
        >
          <Icon name="settings" size={21} />
        </button>
        <button
          class="estop"
          type="button"
          onClick={estop}
          title="Emergency stop for the direct motor link (Esc). Does not control standalone Jetson processes."
        >
          <Icon name="stop" size={18} /> E-stop
        </button>
      </div>
      {popup === 'guide' && <Guide />}
      {popup === 'settings' && (
        <Settings
          close={() => {
            overlay.value = null;
            root.current?.querySelector<HTMLElement>('[data-popup=settings]')?.focus({ preventScroll: true });
          }}
        />
      )}
      {popup === 'search' && <CommandBar />}
    </header>
  );
}
