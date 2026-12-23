import { create } from 'zustand'
import { listen } from '@tauri-apps/api/event'
import { call, exportFile } from './api'
import { lessonOf, lessons, projectName, type Progress } from './lessons'
import type {
  Startup,
  Frame,
  View,
  Section,
  Files,
  Settings,
  Run,
  Scene,
  Feedback,
  Reading,
  DeviceInfo,
  Version,
  Entry,
  RunInput,
  EventMessage,
  Log,
} from './model'

type DevicePage = 'Live twin' | 'Jetson' | 'Programs' | 'Diagnostics' | 'Settings'
interface Confirmation {
  title: string
  message: string
  accept: string
  resolve: (ok: boolean) => void
}
interface UI {
  boot: Startup | null
  bootError: string
  section: Section
  view: View
  expanded: boolean
  terminalOpen: boolean
  settingsPage: 'Appearance' | 'Editor and Python' | 'Robot profiles' | 'Shortcuts'
  activeFile: string
  drafts: Files
  saving: boolean
  dialog: Confirmation | null
  notice: { message: string; error: boolean } | null
  scene: Scene
  speed: number
  sim: null | Run
  launching: boolean
  /** The simulation belongs to the Drive screen, not to the open project. */
  driving: boolean
  output: Log[]
  consoleOpen: boolean
  runs: Run[]
  job: Run | null
  jobEvents: Entry[]
  startingJob: boolean
  runId: string
  programs: Version[]
  device: DeviceInfo | null
  connected: boolean
  devicePage: DevicePage
  onboard: Version[]
  connecting: boolean
}
interface Streams {
  frame: Frame | null
  reading: Reading | null
  last: Feedback | null
  history: Feedback[]
  receivedAt: number
  lastAt: number
}
const blankDevice = { reading: null, last: null, history: [], receivedAt: 0, lastAt: 0 }
export const useStream = create<Streams>(() => ({ frame: null, ...blankDevice }))
export const useStudio = create<UI>(() => ({
  boot: null,
  bootError: '',
  section: 'Home',
  view: 'Blocks',
  expanded: false,
  terminalOpen: false,
  settingsPage: 'Appearance',
  activeFile: '',
  drafts: {},
  saving: false,
  dialog: null,
  notice: null,
  scene: 'stand',
  speed: 1,
  sim: null,
  launching: false,
  driving: false,
  output: [],
  consoleOpen: false,
  runs: [],
  job: null,
  jobEvents: [],
  startingJob: false,
  runId: '',
  programs: [],
  device: null,
  connected: false,
  devicePage: 'Live twin',
  onboard: [],
  connecting: false,
}))
export const get = useStudio.getState
export const set = useStudio.setState
export function data() {
  return get().boot!
}
export const useData = () => useStudio((s) => s.boot!)
export const useTheme = () => useStudio((s) => s.boot?.settings.theme ?? 'futuristic')
let timeout: number
export function notify(message: string, error = false) {
  clearTimeout(timeout)
  set({ notice: { message, error } })
  timeout = window.setTimeout(() => set({ notice: null }), error ? 11500 : 3700)
}
export const fail = (e: unknown) => notify(String(e), true)
export async function attempt<T>(fn: () => Promise<T>) {
  try {
    return await fn()
  } catch (e) {
    fail(e)
    return undefined
  }
}
/** Button properties. A button that cannot work yet stays clickable and says what is missing. */
export const unless = (missing: string | false | null | undefined, action: () => unknown) => ({
  'aria-disabled': Boolean(missing),
  onClick: () => (missing ? notify(missing) : void attempt(async () => action())),
})
export function ask(title: string, message: string, accept = 'Continue') {
  return new Promise<boolean>((resolve) => set({ dialog: { title, message, accept, resolve } }))
}
export function navigate(section: Section) {
  set({ section })
}
export function goDevice(devicePage: DevicePage) {
  set({ section: 'Devices', devicePage, expanded: false })
}
/** Programs for the robot object start on the ground. Projects that command motors themselves start on the stand. */
export const homeScene = (boot: Startup): Scene =>
  /^def program\(/m.test(boot.files[boot.project.entry] ?? '') ? 'free' : 'stand'
export const usesBlocks = (boot: Startup) => 'blocks.json' in boot.files
export function load(boot: Startup, change = false) {
  const current = get()
  const file = current.activeFile
  // Reloading another buffer must never change the conflict baseline for a draft.
  if (!change && current.boot) {
    const files = { ...boot.files }
    for (const path of Object.keys(current.drafts)) files[path] = current.boot.files[path]
    boot = { ...boot, files }
  }
  if (!change && current.scene === 'project' && !('environment.py' in boot.files) && !current.sim)
    set({ scene: 'stand' })
  set({
    boot,
    bootError: '',
    ...(change
      ? {
          activeFile: boot.project.entry,
          drafts: {},
          consoleOpen: false,
          output: [],
          scene: homeScene(boot),
          view: usesBlocks(boot) ? ('Blocks' as const) : ('Split' as const),
          runId: '',
          expanded: false,
        }
      : { activeFile: boot.files[file] !== undefined ? file : boot.project.entry }),
  })
  document.documentElement.dataset.theme = boot.settings.theme
}
export async function preferences(changes: Partial<Settings>) {
  const next = await call<Startup>('preferences', changes)
  // Changing the theme never replaces source buffers or their conflict-detection baseline.
  load({ ...data(), trusted: next.trusted, settings: next.settings, interpreter: next.interpreter })
}
export async function openProject(action: 'create' | 'open' | 'restore', args: object) {
  if (get().sim || get().launching) throw new Error('Reset the simulation before changing projects.')
  if (
    get().terminalOpen &&
    !(await ask(
      'Switch projects?',
      'The local terminal and its running commands will close.',
      'Close terminal and switch',
    ))
  )
    return
  const drafts = Object.keys(get().drafts)
  if (drafts.length) {
    // Blocks save themselves, so there is nothing to ask about.
    const own = usesBlocks(data()) && drafts.every((n) => n === 'blocks.json' || n === data().project.entry)
    if (
      !own &&
      !(await ask(
        'Save current edits?',
        'The project will switch after all modified files have been saved.',
        'Save and switch',
      ))
    )
      return
    await saveAll()
  }
  const next = await call<Startup>(action, args)
  load(next, true)
  set({ section: 'Workspace', terminalOpen: false })
}
export function edit(name: string, content: string) {
  const drafts = { ...get().drafts }
  if (content === data().files[name]) delete drafts[name]
  else drafts[name] = content
  set({ drafts })
}
export async function refreshFiles(discard?: string) {
  const current = get()
  if (discard && discard in current.drafts) {
    if (
      !(await ask(
        'Reload ' + discard + '?',
        'The unsaved changes to this file will be discarded.',
        'Reload file',
      ))
    )
      return
  }
  const next = await call<Startup>('data')
  if (discard) {
    const drafts = { ...get().drafts }
    delete drafts[discard]
    set({ drafts })
  }
  load(next)
  notify(discard ? 'File reloaded' : 'Files refreshed')
}
export async function saveAll() {
  if (get().saving) throw new Error('A save is still in progress.')
  set({ saving: true })
  try {
    for (const [name, content] of Object.entries(get().drafts)) {
      await call('save', { name, content, original: data().files[name] ?? null })
      const drafts = { ...get().drafts }
      if (drafts[name] === content) delete drafts[name]
      set({ drafts, boot: { ...data(), files: { ...data().files, [name]: content } } })
    }
  } finally {
    set({ saving: false })
  }
}
export async function trusted() {
  if (data().trusted) return true
  const path = data().settings.project
  if (
    !(await ask(
      'Run code from this project?',
      path +
        '\n\nPython scripts and external profiles run locally with your account permissions. Review unfamiliar code and dependencies before continuing. Access is granted for this session.',
      'Allow local code',
    ))
  )
    return false
  const updated = await call<Startup>('trust', { path })
  set({ boot: { ...data(), trusted: updated.trusted } })
  return true
}
let runRequest = 0
export async function refreshRuns() {
  const requestId = ++runRequest
  const history = await call<Run[]>('history')
  if (requestId !== runRequest) return
  const job = get().job
  set({ runs: job ? [job, ...history.filter((r) => r.id !== job.id)] : history })
}
export const refreshPrograms = async () => set({ programs: await call<Version[]>('versions') })
export async function startJob(input: RunInput) {
  if (get().job || get().startingJob) throw new Error('Another local job is running.')
  if (!(await trusted())) return false
  await saveAll()
  set({ startingJob: true, jobEvents: [] })
  if (input.mode === 'file') set({ consoleOpen: true, output: [] })
  try {
    const r = await call<Run>('start', input)
    set({ job: r, runId: r.id, runs: [r, ...get().runs] })
    flushPending()
    return true
  } finally {
    set({ startingJob: false })
  }
}
export async function stopJob() {
  const r = get().job
  if (r) await call('control', { id: r.id, op: 'close' })
}
export async function startSimulation(paused = false) {
  if (get().sim || get().launching) return
  if (!(await trusted())) return
  await saveAll()
  const { scene, speed } = get()
  progress = { distance: 0, heading: 0, moved: {}, said: 0 }
  first = null
  set({ launching: true, driving: false, output: [], consoleOpen: false })
  useStream.setState({ frame: null })
  try {
    const r = await call<Run>('start', { sim: true, scene, speed, paused })
    set({ sim: r })
    flushPending()
  } finally {
    set({ launching: false })
  }
}
export async function startDriving() {
  if (get().sim || get().launching) return
  set({ launching: true, driving: true, output: [] })
  useStream.setState({ frame: null })
  try {
    const { robot } = data().settings
    const r = await call<Run>('start', { sim: true, drive: true, profile: robot, scene: 'free' })
    set({ sim: r })
    flushPending()
  } finally {
    set({ launching: false })
  }
}
/** What the running program has achieved so far, for the lesson goals. */
let progress: Progress = { distance: 0, heading: 0, moved: {}, said: 0 }
let first: number[] | null = null
function follow(frame: Frame) {
  if (!frame.robot || get().driving) return
  first ??= frame.angles
  progress.distance = frame.robot.distance
  progress.heading = frame.robot.heading
  data().rig.joints.forEach((j, i) => {
    const swing = Math.abs(frame.angles[i] - first![i]) * (180 / Math.PI)
    if (swing > (progress.moved[j.name] ?? 0)) progress.moved[j.name] = swing
  })
  const lesson = lessonOf(data().project.name)
  if (!lesson || !frame.robot.done || frame.robot.fallen || useStream.getState().frame?.robot?.done) return
  if (!lesson.reached(progress)) {
    notify('Not there yet. Goal: ' + lesson.goal)
  } else if (!data().settings.lessons.includes(lesson.id)) {
    void attempt(() => preferences({ lessons: [...data().settings.lessons, lesson.id] }))
    notify('Goal reached. Well done!')
  } else notify('Goal reached again.')
}
export async function openLesson(index: number) {
  const name = projectName(index)
  const known = data().recent.find((r) => r.project.name === name)
  if (known) {
    if (known.path !== data().settings.project) await openProject('open', { path: known.path })
    navigate('Workspace')
    return
  }
  const { python } = lessons[index]
  await openProject('create', { name, profile: 'luma-1', template: python ? 'python' : 'empty-blocks' })
  if (python && data().project.name === name) {
    await call('save', { name: 'main.py', content: python, original: data().files['main.py'] })
    load(await call<Startup>('data'))
  }
}
export async function simControl(op: string, args: object = {}) {
  const r = get().sim
  if (!r) return
  await call('control', { op, ...args, id: r.id, sim: true })
}
export async function resetSim() {
  if (!get().sim) return
  await simControl('close')
}
export function chooseFile(name: string) {
  if (get().view === 'Scene') set({ view: 'Split' })
  set({ section: 'Workspace', activeFile: name })
}
let lastCode = ''
export const hasPairing = () => Boolean(lastCode)
export async function connect(code = lastCode) {
  if (!code.trim()) throw new Error('Enter the private code from the device.')
  set({ connecting: true })
  try {
    const device = await call<DeviceInfo>('connect', { code: code.trim() })
    lastCode = code.trim()
    useStream.setState(blankDevice)
    set({ device, connected: true, onboard: [], devicePage: 'Live twin' })
    await inventory()
  } finally {
    set({ connecting: false })
  }
}
export async function deviceCall<T>(action: string, args: object = {}) {
  if (!get().connected) throw new Error('Reconnect to continue.')
  return call<T>(action, { device: get().device?.id, ...args })
}
export async function inventory() {
  const onboard = await deviceCall<Version[]>('inventory')
  if (get().connected) set({ onboard })
}
export async function inspect() {
  const id = get().device?.id
  const device = await deviceCall<DeviceInfo>('inspect')
  if (get().connected && device.id === id) set({ device })
}
export async function disconnect() {
  await call('disconnect')
  lastCode = ''
  set({ device: null, connected: false, onboard: [], devicePage: 'Live twin', expanded: false })
  useStream.setState(blankDevice)
}
export async function report() {
  const { device, connected, onboard } = get()
  const { reading, last, history } = useStream.getState()
  if (
    await exportFile('Island diagnostics', 'report', {
      report: { device, connected, onboard, reading, last, history, exported: new Date().toISOString() },
    })
  )
    notify('Diagnostics exported')
}
const pending: EventMessage[] = []
function flushPending() {
  for (const m of pending.splice(0)) onMessage(m)
}
function onMessage({ channel, id, data: event }: EventMessage) {
  const state = get()
  if (channel === 'lost' || channel === 'feedback') {
    if (state.device?.id !== id || !state.connected) return
    if (channel === 'lost') {
      set({ connected: false })
      notify('Connection lost. Device readings are frozen.', true)
      return
    }
    const reading = event as Reading
    const frame = reading.frame
    const now = performance.now()
    const { history, last } = useStream.getState()
    const fresh = frame && frame.timestamp_ms !== last?.timestamp_ms
    useStream.setState({
      reading,
      receivedAt: now,
      ...(fresh
        ? {
            last: frame,
            lastAt: now - Math.max(0, reading.sent_ms - frame.timestamp_ms),
            history: [...history.slice(-99), frame],
          }
        : {}),
    })
    return
  }
  if (!('kind' in event)) return
  const sim = channel === 'simulation'
  if (id !== (sim ? state.sim : state.job)?.id) {
    if ((sim ? state.launching : state.startingJob) && pending.length < 512)
      pending.push({ channel, id, data: event })
    return
  }
  if (event.kind === 'frame') {
    if (sim) {
      follow(event)
      useStream.setState({ frame: event })
    }
    return
  }
  if (event.kind === 'log' && (sim || state.job?.mode === 'file')) {
    if (sim && !event.error) progress.said++
    set({ output: [...get().output.slice(-499), event] })
    if (sim && !get().driving && get().view !== 'Scene') set({ consoleOpen: true })
  }
  if (event.kind === 'finished') {
    if (sim) {
      set({
        sim: null,
        driving: false,
        ...(state.scene === 'project' && !('environment.py' in data().files)
          ? { scene: 'stand' as const }
          : {}),
      })
      useStream.setState({ frame: null })
      if (event.status === 'failed') {
        set({ consoleOpen: true })
        notify(get().output.at(-1)?.text || 'Simulation ended. See Output for details.', true)
      }
    } else {
      runRequest++
      set({ job: null, runs: state.runs.map((r) => (r.id === id ? event.run : r)) })
      notify(event.run.name + ' · ' + event.status, event.status === 'failed')
    }
    return
  }
  if (!sim && state.job) {
    const job = {
      ...state.job,
      ...(event.kind === 'metric'
        ? { latest: event }
        : event.kind === 'checkpoint'
          ? { checkpoint: event }
          : {}),
    }
    set({ job, jobEvents: [...state.jobEvents.slice(-1999), event] })
  }
}
export async function initialize() {
  const off = await listen<EventMessage>('studio-event', (e) => onMessage(e.payload))
  try {
    const boot = await call<Startup>('data')
    load(boot, true)
    if (boot.recovery) notify(boot.recovery, true)
    await Promise.all([refreshRuns(), refreshPrograms()])
  } catch (e) {
    if (get().boot) fail(e)
    else set({ bootError: String(e) })
  }
  return off
}
