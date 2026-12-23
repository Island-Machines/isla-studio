export type Theme = 'default' | 'futuristic'
export type Section =
  'Home' | 'Learn' | 'Drive' | 'Workspace' | 'Training' | 'Programs' | 'Devices' | 'Projects' | 'Settings'
export type Scene = 'stand' | 'free' | 'ice' | 'project'
export type View = 'Blocks' | 'Scene' | 'Split' | 'Code'
export type Layer = 'Assembly' | 'Motors' | 'Wireframe'
export type Vec = [number, number, number]
export type Rotation = [number, number, number, number]
export interface Joint {
  name: string
  parent: number
  ref: number
  anchor: Vec
  axis: Vec
  limits: [number, number]
  motor: string | null
}
export interface Part {
  name: string
  material: string
  link: number
  motor: string | null
  vertices: number
  faces: number
  lines: number
  shell?: Vec[]
}
export interface Rig {
  joints: Joint[]
  parts: Part[]
  dt: number
  origin: Vec
  bytes: number
  bounds: [Vec, Vec]
  sha256: string
}
export interface Profile {
  name: string
  id: string
  version: string
  maker: string
  description: string
  assumed: string[]
  kind: string
  motion: string
  hardware: boolean
  limits: { speed?: number; turn?: number }
}
export interface Project {
  name: string
  profile: string
  revision: string
  entry: string
  schema: number
}
export type Files = Record<string, string>
export interface Settings {
  project: string
  theme: Theme
  font_size: number
  python: string
  resolution: 'economy' | 'balanced' | 'high' | 'compatibility'
  shadows: boolean
  templates: RunInput[]
  robot: string
  lessons: string[]
}
export interface Startup {
  home: string
  recovery?: string | null
  settings: Settings
  recent: { path: string; project: Project }[]
  project: Project
  files: Files
  profiles: Profile[]
  rig: Rig
  trusted: boolean
  interpreter: string
}
export interface SceneItem {
  kind: 'box' | 'sphere' | 'ellipsoid' | 'cylinder' | 'capsule'
  position: Vec
  rotation: Rotation
  size: Vec
  rgba: [number, number, number, number]
}
export interface Pose {
  scenery?: SceneItem[]
  position: Vec
  orientation: Rotation
  angles: number[]
}
export interface Frame extends Pose {
  kind: 'frame'
  time: number
  timestep: number
  position_joints: string[]
  paused: boolean
  contacts: number
  ctrl: number[]
  overrides: Record<string, number>
  velocity: number[]
  effort: number[]
  /** Only for programs and Drive. Null when the project commands the motors itself. */
  robot: null | {
    distance: number
    heading: number
    moving: boolean
    fallen: string
    line: number
    done: boolean
  }
}
export type JobMode = 'train' | 'evaluate' | 'custom' | 'file'
export interface RunInput {
  name: string
  mode: JobMode
  scene: Scene
  entry: string
  params: Record<string, unknown>
  args: string[]
}
export interface Run extends RunInput {
  id: string
  truncated?: boolean
  started: number
  ended: number | null
  status: 'running' | 'completed' | 'stopped' | 'failed' | 'interrupted'
  project: string
  path: string
  profile: string
  revision: string
  latest: Metric | null
  checkpoint: Checkpoint | null
}
export interface Log {
  kind: 'log'
  text: string
  error: boolean
}
export interface Metric {
  kind: 'metric'
  step: number
  total: number
  values: Record<string, number>
}
export interface Checkpoint {
  kind: 'checkpoint'
  name: string
  step: number
}
export type Entry = Log | Metric | Checkpoint
export interface RunData {
  events: Entry[]
  artifacts: string[]
  source: Files
}
export interface Version {
  name: string
  version: number
  digest: string
  stored_ms: number
  profile: string
  revision: string
  size: number
}
export interface ReviewStatus {
  state: 'missing' | 'invalid' | 'expired' | 'mismatch' | 'approved' | 'declined' | 'withdrawn'
  checked_ms: number
  record: null | {
    digest: string
    device_id: string
    profile: string
    revision: string
    runtime: string
    calibration: string
    reference: string
    reviewer: string
    reviewed_ms: number
    expires_ms: number
    decision: string
  }
}
export interface Package {
  digest: string
  snapshot: {
    name: string
    entry: string
    files: Files
    version: number
    profile: string
    revision: string
    created_ms: number
  }
}
export interface DeviceInfo {
  id: string
  name: string
  hardware: string
  profile: string
  revision: string
  runtime: string
  os: string
  arch: string
  uptime_s: number
  cpu_pct: number | null
  gpu_pct: number | null
  temp_c: number | null
  memory_used: number
  memory_total: number
  disk_free: number
  disk_total: number
  events: string[]
  kernel: string
  interfaces: {
    name: string
    state: string
    received: number | null
    sent: number | null
    receive_errors: number | null
    send_errors: number | null
    wireless: boolean
  }[]
  temperatures: { name: string; celsius: number }[]
  module_power_w: number | null
  module_input_v: number | null
  module_input_a: number | null
  jetson_release: string | null
  reported_ms: number
  motion: boolean
}
export interface Signal {
  name: string
  position_rad: number | null
  online: boolean | null
  fault: string | null
  temperature_c: number | null
  current_a: number | null
  velocity_rad_s: number | null
}
export interface Feedback {
  timestamp_ms: number
  joints: Signal[]
  base_wxyz: number[]
  battery_pct: number | null
  voltage_v: number | null
  program: string | null
  digest: string | null
  program_running: boolean | null
  program_started_ms?: number | null
}
export interface Reading {
  seq: number
  sent_ms: number
  frame: Feedback | null
  status: string
  source: string
}
export interface EventMessage {
  channel: 'simulation' | 'job' | 'feedback' | 'lost'
  id: string
  data: Frame | Entry | Reading | { kind: 'finished'; status: Run['status']; run: Run }
}
export const scenes = {
  stand: 'Test stand',
  free: 'Flat ground',
  ice: 'Low friction',
  project: 'Project scene',
} as const
export const degrees = (rad: number) => (rad * 180) / Math.PI
function cleanZero(value: number, digits: number) {
  return value.toFixed(digits).replace(/^-0(?=\.0+$|$)/, '0')
}
export function angle(rad?: number | null) {
  return rad == null || !Number.isFinite(rad) ? '—' : cleanZero(degrees(rad), 1) + '°'
}
export function programStatus(f: Feedback | null, connected: boolean) {
  if (!connected) return 'Unknown'
  if (f?.program_running === false) return 'Idle'
  if (f?.program_running) return f.program ? 'Running · ' + f.program : 'Running'
  return 'No program report'
}
export function humanize(str: string) {
  const words = str
    .replaceAll('_', ' ')
    .replaceAll('-', ' ')
    .replace(/\b(left|right)$/i, '')
    .trim()
  const side = str.match(/(?:_|-)(left|right)$/i)?.[1]
  const label = (side ? side + ' ' : '') + words
  return label.charAt(0).toUpperCase() + label.slice(1)
}
export const bytes = (n: number) => {
  if (n < 1024) return n + ' B'
  if (n < 2 ** 20) return (n / 1024).toFixed(1) + ' KB'
  if (n < 2 ** 30) return (n / 2 ** 20).toFixed(1) + ' MB'
  return (n / 2 ** 30).toFixed(1) + ' GB'
}
export const fmt = (n: number, digits = 3) =>
  Number(cleanZero(n, digits)).toLocaleString('en', { maximumFractionDigits: digits })
export const date = (n: number) =>
  new Date(n).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
export function euler([w, x, y, z]: number[]) {
  if ([w, x, y, z].some((v) => !Number.isFinite(v))) return []
  return [
    Math.atan2(2 * (w * x + y * z), 1 - 2 * (x * x + y * y)),
    Math.asin(Math.min(1, Math.max(-1, 2 * (w * y - z * x)))),
    Math.atan2(2 * (w * z + x * y), 1 - 2 * (y * y + z * z)),
  ]
}
export function groupVersions(records: Version[]) {
  const groups = new Map<string, Version[]>()
  for (const v of records) {
    if (!groups.has(v.name)) groups.set(v.name, [])
    groups.get(v.name)!.push(v)
  }
  return [...groups.values()].map((group) => group.sort((a, b) => b.version - a.version))
}
export function summarize(joints: Signal[], rig?: Rig) {
  const powered = rig ? new Set(rig.joints.filter((j) => j.motor).map((j) => j.name)) : null
  const sensors = joints.filter((j) => !powered || powered.has(j.name))
  const faults = sensors.filter((j) => j.fault).length
  const offline = sensors.filter((j) => j.online === false).length
  const online = sensors.filter((j) => j.online === true).length
  return { faults, offline, online, total: powered?.size || sensors.length }
}
