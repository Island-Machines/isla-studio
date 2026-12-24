// The desktop side: one window, and the few things a web page may not do by itself.
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, extname, join, resolve, sep } from 'node:path'
import { randomUUID } from 'node:crypto'
import { pathToFileURL } from 'node:url'
import {
  app,
  BrowserWindow,
  dialog,
  ipcMain,
  Menu,
  nativeTheme,
  net,
  protocol,
  safeStorage,
  session,
  shell,
} from 'electron'
import type { Api, Computer as Saved, Events, Info, Settings, Sketch } from '../shared/api.ts'
import { FORMAT, Pack, parse } from '../shared/format.ts'
import { packFolders, readPack } from '../shared/packs.ts'
import { Arduino } from './arduino.ts'
import { Computer, type Target } from './computer.ts'
import * as disk from './disk.ts'

const ORIGIN = 'app://studio'
const DEV = process.env.ELECTRON_RENDERER_URL
const root = app.isPackaged ? process.resourcesPath : join(import.meta.dirname, '../..')
const modules = (name: string, inside: string) =>
  app.isPackaged ? join(root, 'vendor', name) : join(root, 'node_modules', inside)
/** Folders the window may read, by the first part of the address */
const served: Record<string, string> = {
  python: join(root, 'python'),
  docs: join(root, 'docs'),
  'vendor/pyodide': modules('pyodide', 'pyodide'),
  'vendor/blockly': modules('blockly', 'blockly/media'),
}
const home = process.env.ISLAND_STUDIO_HOME ?? join(homedir(), 'Island Studio')
if (process.env.ISLAND_STUDIO_HOME) app.setPath('userData', join(home, '.studio'))
const projects = join(home, 'Projects')
const addons = join(home, 'Add-ons')
const data = app.getPath('userData')

let window: BrowserWindow | undefined
const send = <K extends keyof Events>(name: K, value: Events[K]) =>
  window?.webContents.send('event', name, value)

// ---- settings
const file = join(data, 'settings.json')
const settings: Settings = {
  theme: 'system',
  textSize: 14,
  arduinoCli: '',
  boardUrls: [],
  recent: [],
  lessons: [],
  computers: [],
  mine: '',
}
try {
  Object.assign(settings, JSON.parse(readFileSync(file, 'utf8')))
} catch {
  // The first start, or a damaged file: begin with the defaults.
}
const keep = () => disk.write(file, JSON.stringify(settings, null, 2))
if (!settings.mine) {
  settings.mine = `my-${randomUUID().slice(0, 8)}`
  keep()
}
const remember = (path: string) => {
  settings.recent = [path, ...settings.recent.filter((p) => p !== path)].slice(0, 20)
  keep()
}

/** Passwords and fingerprints of other computers. Only the operating system can read the passwords. */
const secretsFile = join(data, 'computers.json')
const secrets: Record<string, { key?: string; password?: string }> = existsSync(secretsFile)
  ? JSON.parse(readFileSync(secretsFile, 'utf8'))
  : {}
const keepSecrets = () => disk.write(secretsFile, JSON.stringify(secrets))
/** Without a key ring Electron only disguises a password on Linux, which is not good enough. */
const canKeepPasswords = async () =>
  (await safeStorage.isAsyncEncryptionAvailable()) &&
  (process.platform !== 'linux' || safeStorage.getSelectedStorageBackend() !== 'basic_text')
const lock = async (word: string) => (await safeStorage.encryptStringAsync(word)).toString('base64')
async function unlock(s: { password?: string }) {
  if (!s.password) return ''
  const open = await safeStorage.decryptStringAsync(Buffer.from(s.password, 'base64')).catch(() => {
    throw new Error('The saved password cannot be read any more. Type it again under Settings.')
  })
  if (open.shouldReEncrypt) {
    s.password = await lock(open.result)
    keepSecrets()
  }
  return open.result
}

// ---- add-ons
function readPacks(): Pick<Info, 'packs' | 'broken'> {
  const packs: Info['packs'] = []
  const broken: Info['broken'] = []
  for (const [from, builtin] of [
    [join(root, 'packs'), true],
    [addons, false],
  ] as const)
    for (const folder of packFolders(from))
      try {
        const pack = readPack(folder)
        if (packs.some((p) => p.id === pack.id))
          throw new Error(`Another add-on already has the name "${pack.id}".`)
        packs.push({ ...pack, builtin, base: `/packs/${pack.id}/` })
        served[`packs/${pack.id}`] = folder
      } catch (e) {
        broken.push({ folder, message: (e as Error).message })
      }
  // The core comes first, then in the order of the names, so that menus never jump around.
  const order = ['core', 'parts', 'boards', 'rover', 'luma-1', 'learn']
  const place = (id: string) => order.indexOf(id) + 1 || 99
  packs.sort((a, b) => place(a.id) - place(b.id) || a.name.localeCompare(b.name))
  return { packs, broken }
}
const info = (): Info => ({
  version: app.getVersion(),
  platform: process.platform,
  folder: projects,
  settings: {
    ...settings,
    computers: settings.computers.map((c) => ({ ...c, saved: !!secrets[c.id]?.password })),
  },
  ...readPacks(),
})
/** Add-ons that a person is looking at but has not said yes to */
const waiting = new Map<string, ReturnType<typeof disk.readAddon>>()
function preview(path: string) {
  const addon = disk.readAddon(path)
  const known = readPacks().packs.find((p) => p.id === addon.pack.id)
  if (known?.builtin)
    throw new Error(`The name "${addon.pack.id}" belongs to an add-on that comes with Studio.`)
  const token = randomUUID()
  waiting.set(token, addon)
  return { token, pack: addon.pack, files: Object.keys(addon.files).sort(), replaces: known?.version }
}
const addonFolder = (id: string) => {
  const folder = disk.inside(addons, id)
  if (!existsSync(join(folder, 'pack.json'))) throw new Error('This add-on is not installed.')
  return folder
}

// ---- projects
const opened = new Set<string>()
/** The window can only reach projects in the projects folder, and those a person opened. */
function mine(path: string) {
  const p = resolve(path)
  if (!opened.has(p) && !settings.recent.includes(p) && !p.startsWith(projects + sep))
    throw new Error('Open this project first.')
  return p
}
const open = (o: ReturnType<typeof disk.open>) => {
  opened.add(o.path)
  remember(o.path)
  return o
}
const ask = async (options: Electron.OpenDialogOptions) =>
  (await dialog.showOpenDialog(window!, options)).filePaths[0]
const askSave = async (name: string, kind: string, extension: string) =>
  (
    await dialog.showSaveDialog(window!, {
      defaultPath: join(app.getPath('downloads'), `${disk.safeName(name)}.${extension}`),
      filters: [{ name: kind, extensions: [extension] }],
    })
  ).filePath

// ---- tools
const arduino = new Arduino(
  data,
  () => ({ path: settings.arduinoCli, urls: settings.boardUrls }),
  (line) => send('work', line),
)
const computer = new Computer()
/** Runs a job that needs a board package, and installs the package first when it is missing. */
async function withCore(s: Sketch, job: () => ReturnType<Arduino['compile']>) {
  const first = await job()
  if (!first.needs) return first
  await arduino.installCore(first.needs.core, s.board.url)
  return job()
}
async function target(id: string, password = ''): Promise<[Target, (key: string) => void]> {
  const c = settings.computers.find((x) => x.id === id)
  if (!c) throw new Error('This computer is not in the list any more.')
  const s = (secrets[id] ??= {})
  return [
    { host: c.host, port: c.port, user: c.user, password: password || (await unlock(s)), key: s.key },
    (key) => {
      s.key = key
      keepSecrets()
    },
  ]
}
/** The Python library and the little program that starts yours, for the other computer */
function robotFiles() {
  const names = ['run.py', 'island/__init__.py', 'island/robots.py', 'island/_gpio.py', 'island/_luma.py']
  return Object.fromEntries(names.map((n) => [n, new Uint8Array(readFileSync(join(root, 'python', n)))]))
}

const api: {
  [K in keyof Api]: (...args: Parameters<Api[K]>) => ReturnType<Api[K]> | Promise<ReturnType<Api[K]>>
} = {
  info,
  settings(change) {
    const { theme, textSize, arduinoCli, boardUrls, lessons } = { ...settings, ...change }
    if (!['system', 'light', 'dark'].includes(theme) || !(textSize >= 10 && textSize <= 28))
      throw new Error('This setting is not possible.')
    if (arduinoCli && !/^arduino-cli/i.test(basename(arduinoCli)))
      throw new Error('Choose the program called arduino-cli.')
    for (const u of boardUrls)
      if (!/^https?:\/\/\S+$/.test(u)) throw new Error(`"${u}" is not a web address.`)
    Object.assign(settings, { theme, textSize, arduinoCli, boardUrls, lessons })
    nativeTheme.themeSource = theme
    keep()
    return info().settings
  },
  link(url) {
    if (/^https:\/\//.test(url)) void shell.openExternal(url)
  },

  projects: () => disk.cards(projects, settings.recent),
  createProject: (project, files) => open(disk.create(projects, project, files)),
  async chooseProject() {
    const path = await ask({
      title: 'Open a project',
      properties: ['openFile'],
      filters: [{ name: 'Island Studio project', extensions: ['island', 'json'] }],
    })
    if (!path) return undefined
    if (path.endsWith('.island'))
      return open(disk.unpackProject(new Uint8Array(readFileSync(path)), projects))
    if (basename(path) !== 'island.json')
      throw new Error('Choose a .island file, or the island.json in the folder of a project.')
    return open(disk.open(resolve(path, '..')))
  },
  openProject: (path) => open(disk.open(mine(path))),
  saveProject: (path, project, files) => disk.save(mine(path), project, files),
  renameProject(path, name) {
    const next = disk.rename(mine(path), name)
    opened.add(next)
    settings.recent = settings.recent.filter((p) => p !== path)
    remember(next)
    return next
  },
  copyProject: (path, name) => open(disk.copy(mine(path), projects, name)),
  async deleteProject(path) {
    await shell.trashItem(mine(path))
    settings.recent = settings.recent.filter((p) => p !== path)
    keep()
  },
  async shareProject(path) {
    const from = mine(path)
    const to = await askSave(disk.readProject(from).name, 'Island Studio project', 'island')
    if (to) disk.write(to, disk.zip(from))
    return to || undefined
  },
  showProject: (path) => shell.showItemInFolder(join(mine(path), 'island.json')),
  startFrom(pack, folder, name, lesson) {
    const from = served[`packs/${pack}`]
    if (!from) throw new Error(`The add-on "${pack}" is not installed.`)
    return open(disk.copy(disk.inside(from, folder), projects, name, lesson ? { lesson } : {}))
  },

  async choosePack() {
    const path = await ask({
      title: 'Add an add-on',
      properties: ['openFile'],
      filters: [{ name: 'Add-on', extensions: ['islandpack', 'zip', 'json'] }],
    })
    return path ? preview(path) : undefined
  },
  readDropped: (path) => preview(path),
  async installPack(token) {
    const addon = waiting.get(token)
    if (!addon) throw new Error('Choose the add-on again.')
    await disk.installAddon(addons, addon.pack, addon.files, (old) => shell.trashItem(old))
    waiting.delete(token)
    return info()
  },
  savePack(pack) {
    const known = readPacks().packs.find((p) => p.id === pack.id)
    if (known?.builtin) throw new Error(`The name "${pack.id}" belongs to an add-on that comes with Studio.`)
    disk.write(
      join(disk.inside(addons, pack.id), 'pack.json'),
      JSON.stringify(parse(Pack, { ...pack, format: FORMAT }, 'This add-on'), null, 2) + '\n',
    )
    return info()
  },
  async removePack(id) {
    await shell.trashItem(addonFolder(id))
    delete served[`packs/${id}`]
    return info()
  },
  async sharePack(id) {
    const from = addonFolder(id)
    const to = await askSave(readPack(from).name, 'Add-on', 'islandpack')
    if (to) disk.write(to, disk.zip(from))
    return to || undefined
  },

  arduino: () => arduino.status(),
  installArduino: () => arduino.install(),
  findBoards: (words) => arduino.findBoards(words),
  installCore: (core, url) => arduino.installCore(core, url),
  libraries: (words) => arduino.libraries(words),
  installLibrary: (name) => arduino.installLibrary(name),
  removeLibrary: (name) => arduino.removeLibrary(name),
  async chooseLibrary() {
    const path = await ask({
      title: 'Add an Arduino library',
      properties: ['openFile'],
      filters: [{ name: 'Arduino library', extensions: ['zip'] }],
    })
    if (path) await arduino.addLibrary(path)
    return path && basename(path, '.zip')
  },
  compile: (s) => withCore(s, () => arduino.compile(s)),
  upload: (s, port) => withCore(s, () => arduino.upload(s, port)),
  watchPorts: () => arduino.watchPorts((now) => send('plugged', now)),
  openMonitor: (port, fqbn, speed) =>
    arduino.openMonitor(
      port,
      fqbn,
      speed,
      (text) => send('text', text),
      (message) => send('ended', { message }),
    ),
  writeMonitor: (text) => arduino.writeMonitor(text),
  closeMonitor: () => arduino.closeMonitor(),

  canKeepPasswords,
  async saveComputer(c, password) {
    if (!/^[\w.:-]+$/.test(c.host) || !/^[\w.-]+$/.test(c.user))
      throw new Error('Check the address and the user name: they hold a sign that is not possible.')
    if (!(c.port > 0 && c.port < 65536)) throw new Error('The port is a number from 1 to 65535.')
    const old = settings.computers.find((x) => x.id === c.id)
    const next: Saved = {
      id: c.id,
      name: c.name || c.host,
      host: c.host,
      port: c.port,
      user: c.user,
      saved: false,
    }
    // Another address is another computer, with another fingerprint.
    if (old && (old.host !== c.host || old.port !== c.port)) delete secrets[c.id]
    if (password !== undefined) {
      if (password && !(await canKeepPasswords()))
        throw new Error(
          'This computer has no safe place for passwords. Leave it out, and Studio asks for it each time.',
        )
      secrets[c.id] = {
        ...secrets[c.id],
        password: password ? await lock(password) : undefined,
      }
      keepSecrets()
    }
    settings.computers = [...settings.computers.filter((x) => x.id !== c.id), next]
    keep()
    return info().settings
  },
  removeComputer(id) {
    settings.computers = settings.computers.filter((c) => c.id !== id)
    delete secrets[id]
    keep()
    keepSecrets()
    return info().settings
  },
  testComputer: async (id, password) => computer.test(...(await target(id, password))),
  runOnComputer: async (id, robot, files, password) =>
    computer.run(
      ...(await target(id, password)),
      robot,
      {
        ...Object.fromEntries(Object.entries(files).map(([n, t]) => [n, new TextEncoder().encode(t)])),
        ...robotFiles(),
      },
      {
        text: (text) => send('text', text),
        ended: (why) => send('ended', why),
      },
    ),
  typeOnComputer: (text) => computer.type(text),
  stopComputer: () => computer.stop(),
  emergencyStop: async (id, password) => computer.emergency(...(await target(id, password))),
}

// ---- the window's own web server
protocol.registerSchemesAsPrivileged([
  {
    scheme: 'app',
    privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, codeCache: true },
  },
])

const types: Record<string, string> = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.cur': 'image/x-icon',
  '.gif': 'image/gif',
}

async function serve(request: Request): Promise<Response> {
  const url = new URL(request.url)
  if (url.host !== 'studio') return new Response(null, { status: 404 })
  const path = decodeURIComponent(url.pathname).slice(1) || 'index.html'
  const place = Object.keys(served).find((k) => path.startsWith(`${k}/`))
  let answer: Response
  try {
    answer = place
      ? await net.fetch(pathToFileURL(disk.inside(served[place], path.slice(place.length + 1))).href)
      : DEV
        ? await net.fetch(DEV + url.pathname + url.search)
        : await net.fetch(pathToFileURL(disk.inside(join(import.meta.dirname, '../ui'), path)).href)
  } catch {
    return new Response('Not found', { status: 404 })
  }
  const headers = new Headers(answer.headers)
  const type = types[extname(path)]
  if (type && (place || !DEV)) headers.set('Content-Type', type)
  // These three let the simulator share memory with the window.
  headers.set('Cross-Origin-Opener-Policy', 'same-origin')
  headers.set('Cross-Origin-Embedder-Policy', 'require-corp')
  headers.set('Cross-Origin-Resource-Policy', 'same-origin')
  // Python and the physics engine write code while they run. Only the simulator's thread may do that.
  const worker = /worker/i.test(basename(path))
  const script = `'self'${worker ? " 'unsafe-eval'" : " 'wasm-unsafe-eval'"}${DEV ? " 'unsafe-inline'" : ''}`
  headers.set(
    'Content-Security-Policy',
    `default-src 'self'; script-src ${script}; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' data: blob:${DEV ? ' ws:' : ''}; worker-src 'self' blob:; object-src 'none'; base-uri 'none'; form-action 'none'`,
  )
  headers.set('Cache-Control', 'no-cache')
  return new Response(answer.body, { status: answer.status, headers })
}

function createWindow() {
  window = new BrowserWindow({
    width: 1360,
    height: 860,
    minWidth: 940,
    minHeight: 600,
    title: 'Island Studio',
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#050505' : '#F4F4F2',
    icon: process.platform === 'linux' ? join(root, 'assets/icon.png') : undefined,
    webPreferences: {
      preload: join(import.meta.dirname, '../preload/index.cjs'),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      spellcheck: false,
    },
  })
  const page = window.webContents
  page.setWindowOpenHandler(({ url }) => {
    api.link(url)
    return { action: 'deny' }
  })
  page.on('will-navigate', (e) => e.preventDefault())
  page.on('before-input-event', (_, key) => {
    if (key.type === 'keyDown' && key.key === 'F12') page.toggleDevTools()
  })
  window.on('closed', () => {
    window = undefined
    arduino.closeMonitor()
    computer.stop()
  })
  void window.loadURL(`${ORIGIN}/`)
}

if (!app.requestSingleInstanceLock()) app.quit()
else {
  app.on('second-instance', () => {
    if (window?.isMinimized()) window.restore()
    window?.focus()
  })
  app.on('window-all-closed', () => app.quit())
  app.on('will-quit', () => arduino.close())
  ipcMain.handle('call', async (event, name: keyof Api, args: unknown[]) => {
    if (!event.senderFrame?.url.startsWith(`${ORIGIN}/`) || !Object.hasOwn(api, name))
      return { error: 'This is not possible.' }
    try {
      return { value: await (api[name] as (...a: unknown[]) => unknown)(...args) }
    } catch (e) {
      return { error: e instanceof Error ? e.message : String(e) }
    }
  })
  void app.whenReady().then(() => {
    mkdirSync(projects, { recursive: true })
    rmSync(join(data, 'build'), { recursive: true, force: true })
    nativeTheme.themeSource = settings.theme
    // macOS finds copy, paste and quit through the menu. Everywhere else the window has all it needs.
    Menu.setApplicationMenu(
      process.platform === 'darwin'
        ? Menu.buildFromTemplate([{ role: 'appMenu' }, { role: 'editMenu' }, { role: 'windowMenu' }])
        : null,
    )
    session.defaultSession.setPermissionRequestHandler((_, __, answer) => answer(false))
    protocol.handle('app', serve)
    createWindow()
    app.on('activate', () => BrowserWindow.getAllWindows().length || createWindow())
  })
}
