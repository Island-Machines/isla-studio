// The 3D views' colours in each theme. Dark: void black, lines that glow. Light: a pale
// stage, dark ink, no glow, a deeper red so it holds its contrast on a light ground.

export type Theme = 'dark' | 'light';

export interface Palette {
  background: number;
  /** Grid line greys (0 to 1), minor and major. */
  gridMinor: number;
  gridMajor: number;
  shadow: number;
  hemiGround: number;
  hemi: number;
  exposure: number;
  accent: number;
  /**
   * Anatomy: wireframe ink; the shell's glass (its tint, how much it dims the actuators
   * behind it, and the sheen where it turns away); the floor rings; the glow.
   */
  ink: number;
  fill: number;
  fillOpacity: number;
  sheen: number;
  ring: number;
  tick: number;
  bloom: number;
  /** How much stronger the wireframe's lines are than in the dark, where bloom builds them up. */
  lineGain: number;
}

export const PALETTES: Record<Theme, Palette> = {
  dark: {
    background: 0x050505,
    gridMinor: 0.17,
    gridMajor: 0.32,
    shadow: 0.45,
    hemiGround: 0x080808,
    hemi: 0.35,
    exposure: 1.0,
    accent: 0xff2b2b,
    ink: 0xf2f2f2,
    fill: 0x070707,
    fillOpacity: 0.32,
    sheen: 0.35,
    ring: 0x3a3a3a,
    tick: 0x5c5c5c,
    bloom: 0.4,
    lineGain: 1.8,
  },
  light: {
    background: 0xe6e7e9,
    gridMinor: 0.74,
    gridMajor: 0.56,
    shadow: 0.24,
    hemiGround: 0x8f9092,
    hemi: 0.6,
    exposure: 0.92,
    accent: 0xc8161b,
    ink: 0x161616,
    fill: 0xf4f4f2,
    fillOpacity: 0.5,
    sheen: 0.12,
    ring: 0xbdbdb9,
    tick: 0x8e8e8a,
    bloom: 0,
    lineGain: 2.4,
  },
};

export type Skin = 'education' | 'futuristic' | 'contrast';

/** Keep the model's own materials while matching its floor, markers and outlines to the UI. */
export function palette(mode: Theme, skin: Skin): Palette {
  const base = PALETTES[mode];
  if (skin === 'futuristic') return base;
  const light = mode === 'light';
  if (skin === 'contrast') return {
    ...base, background: light ? 0xffffff : 0x000000, accent: light ? 0x002ab2 : 0xffe441,
    ink: light ? 0x000000 : 0xffffff, lineGain: 2.65, bloom: 0,
  };
  return {
    ...base, background: light ? 0xe9f1fb : 0x112137, accent: light ? 0x205dcb : 0x79c0ff,
    ink: light ? 0x152e51 : 0xdbeeff, ring: light ? 0x7f98bc : 0x536e94,
    tick: light ? 0x355989 : 0x7291bc, gridMinor: light ? .83 : .2, gridMajor: light ? .68 : .32,
    bloom: 0,
  };
}
