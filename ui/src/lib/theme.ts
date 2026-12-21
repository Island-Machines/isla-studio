// Presentation preferences belong to this browser or the desktop profile. No robot or program state lives here.
import { computed, effect, signal } from '@preact/signals';
import type { Skin, Theme } from '../three/theme';

export type { Skin, Theme };
type Preferences = {
  skin: Skin;
  mode: Theme | 'system';
  codeSize: number;
  reduced: boolean;
  shortcuts: boolean;
  autoplay: boolean;
};

const KEY = 'island.preferences.1';
export const codeSizes = [14, 16, 18, 20];
export const defaults: Preferences = { skin: 'education', mode: 'system', codeSize: 16, reduced: false, shortcuts: true, autoplay: true };

function watch(query: string) {
  const media = matchMedia(query);
  const state = signal(media.matches);
  media.addEventListener('change', (event) => {
    state.value = event.matches;
  });
  return state;
}
const light = watch('(prefers-color-scheme: light)');
export const systemReduced = watch('(prefers-reduced-motion: reduce)');
const desktopPrefs = document.documentElement.dataset.desktopPrefs;
export const desktop = desktopPrefs !== undefined;
export const remembered = signal(true);
export const saving = signal(false);

function read(): Preferences {
  try {
    const raw = desktopPrefs ?? localStorage.getItem(KEY);
    if (raw === null) {
      // Keep the exact appearance of existing installations. The old key stays intact.
      const old = localStorage.getItem('isla-theme');
      if (old === 'light' || old === 'dark') return { ...defaults, skin: 'futuristic', mode: old, codeSize: 14 };
    } else {
      const obj = JSON.parse(raw);
      return {
        skin: ['education', 'futuristic', 'contrast'].includes(obj?.skin) ? obj.skin : defaults.skin,
        mode: ['dark', 'light', 'system'].includes(obj?.mode) ? obj.mode : defaults.mode,
        codeSize: codeSizes.includes(obj?.codeSize) ? obj.codeSize : defaults.codeSize,
        reduced: obj?.reduced === true,
        shortcuts: obj?.shortcuts !== false,
        autoplay: obj?.autoplay !== false,
      };
    }
  } catch {
    remembered.value = false;
  }
  return defaults;
}

export const preferences = signal<Preferences>(read());
export const theme = computed<Theme>(() => {
  const { mode } = preferences.value;
  return mode === 'system' ? (light.value ? 'light' : 'dark') : mode;
});
export const skin = computed(() => preferences.value.skin);
export const reduced = computed(() => systemReduced.value || preferences.value.reduced);
export const autoplay = computed(() => preferences.value.autoplay && !reduced.value);
effect(() => {
  const root = document.documentElement;
  root.dataset.theme = theme.value;
  root.dataset.skin = skin.value;
  root.dataset.motion = reduced.value ? 'reduced' : 'standard';
  root.style.setProperty('--code-size', preferences.value.codeSize + 'px');
  const color = getComputedStyle(root).getPropertyValue('--black').trim();
  if (color) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
});
if (!desktop)
  window.addEventListener('storage', (event) => {
    if (event.key === KEY || event.key === null) preferences.value = read();
  });

// A single writer keeps fast changes in order. Changes made while the last
// request is pending are folded into the next full set of preferences.
async function saveDesktop() {
  if (saving.peek()) return;
  saving.value = true;
  let snapshot: Preferences;
  do {
    snapshot = preferences.peek();
    try {
      const response = await fetch('/api/appearance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(snapshot),
        keepalive: true,
      });
      remembered.value = response.ok;
    } catch {
      remembered.value = false;
    }
  } while (preferences.peek() !== snapshot);
  saving.value = false;
}

export function setPreferences(update: Partial<Preferences>) {
  preferences.value = { ...preferences.value, ...update };
  if (desktop) {
    void saveDesktop();
    return;
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(preferences.value));
    remembered.value = true;
  } catch {
    remembered.value = false;
  }
}
export const setTheme = (mode: Theme) => setPreferences({ mode });
