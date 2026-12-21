import {
  autoplay,
  codeSizes,
  defaults,
  desktop,
  saving,
  preferences,
  reduced,
  remembered,
  setPreferences,
  systemReduced,
  theme,
} from '../lib/theme';
import { Icon } from './icons';
import { IconButton } from './ui';

const skins = [
  ['education', 'Education', 'Color-coded actions and larger labels'],
  ['futuristic', 'Futuristic', 'Original technical display with red accents'],
  ['contrast', 'High contrast', 'Bold outlines and stronger text contrast'],
] as const;

export function Settings({ close }: { close: () => void }) {
  const prefs = preferences.value;
  return (
    <section class="settings-panel nav-popover" aria-label="Studio settings">
      <div class="mode-row">
        <h2 class="t-headline">Settings</h2>
        <IconButton icon="close" label="Close settings" onClick={close} />
      </div>
      <fieldset class="skin-list">
        <legend>Theme</legend>
        {skins.map(([id, name, hint]) => (
          <label key={id}>
            <input
              type="radio"
              name="skin"
              value={id}
              aria-label={name}
              checked={prefs.skin === id}
              onChange={() => setPreferences({ skin: id })}
            />
            <span aria-hidden="true" class="skin-sample" data-sample={id}>
              <i />
              <i />
              <i />
            </span>
            <span>
              {name}
              <small>{hint}</small>
            </span>
            {prefs.skin === id && <Icon name="check" size={19} />}
          </label>
        ))}
      </fieldset>
      <fieldset class="mode-pick">
        <legend>Color mode</legend>
        {(['light', 'dark', 'system'] as const).map((k) => (
          <label key={k}>
            <input type="radio" name="mode" value={k} checked={prefs.mode === k} onChange={() => setPreferences({ mode: k })} />
            {k === 'system' ? null : <Icon name={k === 'light' ? 'sun' : 'moon'} size={17} />}
            {k === 'system' ? 'System' : k === 'light' ? 'Light' : 'Dark'}
          </label>
        ))}
      </fieldset>
      <div class="settings-options">
        <label>
          Code text size
          <select class="input" value={prefs.codeSize} onChange={(e) => setPreferences({ codeSize: Number(e.currentTarget.value) })}>
            {codeSizes.map((n) => (
              <option key={n} value={n}>
                {n} px
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>
            Reduce motion<small>{systemReduced.value ? 'Enabled by your system.' : 'Stop automatic rotation and animations.'}</small>
          </span>
          <input
            type="checkbox"
            aria-label="Reduce motion"
            checked={reduced.value}
            disabled={systemReduced.value}
            onChange={(e) => setPreferences({ reduced: e.currentTarget.checked })}
          />
        </label>
        <label>
          <span>
            Autoplay previews<small>{reduced.value ? 'Paused while motion is reduced.' : 'Play each result when it finishes.'}</small>
          </span>
          <input
            type="checkbox"
            aria-label="Autoplay previews"
            checked={autoplay.value}
            disabled={reduced.value}
            onChange={(e) => setPreferences({ autoplay: e.currentTarget.checked })}
          />
        </label>
        <label>
          <span>
            Single-key shortcuts<small>Page numbers and live controls. Esc stays active.</small>
          </span>
          <input
            type="checkbox"
            aria-label="Single-key shortcuts"
            checked={prefs.shortcuts}
            onChange={(e) => setPreferences({ shortcuts: e.currentTarget.checked })}
          />
        </label>
      </div>
      <div class="mode-row">
        <p class="t-meta" role="status">
          {saving.value
            ? 'Saving…'
            : !remembered.value
              ? 'Changes last until you reload.'
              : desktop
                ? 'Saved on this computer.'
                : 'Saved in this browser.'}
        </p>
        <button type="button" class="text-control" onClick={() => setPreferences(defaults)}>
          Restore defaults
        </button>
      </div>
      <span class="visually-hidden" aria-live="polite">
        {skins.find(([id]) => id === prefs.skin)?.[1]}, {theme.value} mode
      </span>
    </section>
  );
}
