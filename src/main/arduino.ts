// Talks to arduino-cli, the official command line tool of Arduino. It compiles, uploads, and knows every board and library.
import { type ChildProcess, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { chmodSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { delimiter, join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import type { Build, FoundBoard, Library, Plugged, Port, Sketch } from '../shared/api.ts'
import type { Problem } from '../shared/generate.ts'
import { inside } from './disk.ts'

const VERSION = '1.6.1'
// From the checksum file of this release
const DOWNLOADS: Record<string, [file: string, sha256: string]> = {
  'linux-x64': ['Linux_64bit.tar.gz', 'dfc19ec8da960ac5ab8b527a8964ce1ba9252b29bf025971c496efc3294f24c4'],
  'linux-arm64': ['Linux_ARM64.tar.gz', '99d1399218d0ff6979356c922a90758829537ca69835dc0cd85244cf6bb985c6'],
  'win32-x64': ['Windows_64bit.zip', 'af2575009a30a0e7963985322857c8ec2439f8ed026c06f293219ee314f99d87'],
  'win32-arm64': ['Windows_ARM64.zip', 'f2d8984f87bc29b19fd6d0db12d43ddc67babb644a2571024a8a9c8adb894034'],
  'darwin-x64': ['macOS_64bit.tar.gz', 'b8573ef13a7bac853028d70dcb286df98ca925f5f747c03f3f3adebf012c8271'],
  'darwin-arm64': ['macOS_ARM64.tar.gz', 'cd697d98d9ae4453e20d3858cb10526180a6cf1d56bf410894ffaee74a8e1c72'],
}
const EXE = process.platform === 'win32' ? 'arduino-cli.exe' : 'arduino-cli'
/** The tool speaks the language of the computer. Studio has to understand what it says. */
const english = { ...process.env, ARDUINO_LOCALE: 'en' }

export class Arduino {
  private folder: string
  private chosen: () => { path: string; urls: string[] }
  private work: (line: string) => void
  private monitor?: ChildProcess
  private watcher?: ChildProcess
  private hear?: (now: Plugged) => void
  private plugged = new Map<string, Port>()
  private cores?: Set<string>
  /** Ports with a Nano that has the old bootloader, as most copies do. It listens at another speed. */
  private oldNanos = new Set<string>()

  /** `folder` is for the downloaded tool and for builds. */
  constructor(folder: string, chosen: () => { path: string; urls: string[] }, work: (line: string) => void) {
    this.folder = folder
    this.chosen = chosen
    this.work = work
  }

  private find() {
    const own = join(this.folder, 'tools', EXE)
    const places = [
      this.chosen().path,
      ...(process.env.PATH ?? '').split(delimiter).map((d) => join(d, EXE)),
      own,
    ]
    return places.find((p) => p && existsSync(p))
  }
  private run(
    args: string[],
    options: { loud?: boolean; trust?: boolean; again?: boolean } = {},
  ): Promise<{ code: number; out: string; err: string }> {
    const cli = this.find()
    if (!cli) throw new Error('The Arduino tools are not installed yet.')
    const urls = this.chosen().urls
    return new Promise((done, fail) => {
      const p = spawn(cli, [...args, ...(urls.length ? ['--additional-urls', urls.join(',')] : [])], {
        windowsHide: true,
        env: { ...english, ...(options.trust ? { ARDUINO_LIBRARY_ENABLE_UNSAFE_INSTALL: 'true' } : {}) },
      })
      let [out, err] = ['', '']
      p.stdout.on('data', (d) => ((out += d), options.loud && this.tell(String(d))))
      p.stderr.on('data', (d) => ((err += d), options.loud && this.tell(String(d))))
      p.on('error', fail)
      p.on('close', (code) => {
        // It brings a package up to date that an older tool installed, and then it wants to be started again.
        if (code && !options.again && /needs to be reinitialized/.test(out + err))
          return done(this.run(args, { ...options, again: true }))
        done({ code: code ?? 1, out, err })
      })
    })
  }
  private tell(text: string) {
    // Progress bars redraw one line. Keep the last state of each.
    for (const line of text.split('\n')) {
      const last = line
        .split('\r')
        .filter((l) => l.trim())
        .pop()
      if (last && !last.startsWith('New upload port')) this.work(last.trim())
    }
  }
  private async json<T>(...args: string[]): Promise<T> {
    const r = await this.run([...args, '--json'])
    let answer: T & { error?: string }
    try {
      answer = JSON.parse(r.out || '{}')
    } catch {
      throw new Error(explain(r.err || r.out))
    }
    if (r.code && !('success' in (answer as object))) throw new Error(explain(answer.error || r.err || r.out))
    return answer
  }

  async status() {
    const path = this.find()
    if (!path) return undefined
    const v = await this.json<{ VersionString?: string }>('version').catch(() => undefined)
    return v?.VersionString ? { path, version: v.VersionString } : undefined
  }
  /** Downloads the tool from Arduino and checks it against the published fingerprint. */
  async install() {
    const found = DOWNLOADS[`${process.platform}-${process.arch}`]
    if (!found) throw new Error('Arduino has no tools for this kind of computer.')
    const [file, sha] = found
    this.work('Downloading the Arduino tools')
    const url = `https://github.com/arduino/arduino-cli/releases/download/v${VERSION}/arduino-cli_${VERSION}_${file}`
    const answer = await fetch(url).catch(() => undefined)
    if (!answer?.ok) throw new Error('The download failed. Check your internet connection and try again.')
    const data = Buffer.from(await answer.arrayBuffer())
    if (createHash('sha256').update(data).digest('hex') !== sha)
      throw new Error('The download is damaged. Try again.')
    const folder = join(this.folder, 'tools')
    mkdirSync(folder, { recursive: true })
    const archive = join(folder, file)
    writeFileSync(archive, data)
    // tar is part of Linux, macOS and Windows 10. The one of Windows also opens zip files, others on the way there do not.
    const tar =
      process.platform === 'win32'
        ? join(process.env.SystemRoot ?? 'C:\\Windows', 'System32', 'tar.exe')
        : 'tar'
    const code = await new Promise((done) =>
      spawn(tar, ['-xf', file], { cwd: folder, windowsHide: true })
        .on('close', done)
        .on('error', () => done(1)),
    )
    rmSync(archive, { force: true })
    const exe = join(folder, EXE)
    if (code || !existsSync(exe)) throw new Error('The Arduino tools could not be unpacked.')
    chmodSync(exe, 0o755)
    const s = await this.status()
    if (!s) throw new Error('The Arduino tools do not start on this computer.')
    this.watchPorts()
    return s
  }

  // ---- boards and libraries
  private async installedCores() {
    if (!this.cores) {
      const r = await this.json<{ platforms?: { id: string; installed_version?: string }[] }>('core', 'list')
      this.cores = new Set((r.platforms ?? []).filter((p) => p.installed_version !== '').map((p) => p.id))
    }
    return this.cores
  }
  async installCore(core: string, url?: string) {
    const extra = url ? ['--additional-urls', url] : []
    this.work('Reading the list of boards')
    const update = await this.run(['core', 'update-index', ...extra], { loud: true })
    if (update.code) throw new Error(explain(update.err || update.out))
    const r = await this.run(['core', 'install', core, ...extra], { loud: true })
    this.cores = undefined
    if (r.code) throw new Error(explain(r.err || r.out))
    this.watchPorts() // Some packages bring their own way to find a board, such as a new Pico.
  }
  async findBoards(words: string): Promise<FoundBoard[]> {
    type Found = {
      boards?: {
        name: string
        fqbn?: string
        platform?: { metadata: { id: string }; release?: { name: string; installed?: boolean } }
      }[]
    }
    const r = await this.json<Found>('board', 'search', ...words.split(/\s+/).filter(Boolean))
    return (r.boards ?? []).map((b) => ({
      name: b.name,
      fqbn: b.fqbn,
      core: b.platform?.metadata.id ?? '',
      coreName: b.platform?.release?.name ?? '',
      installed: !!b.platform?.release?.installed,
    }))
  }
  async libraries(words: string): Promise<Library[]> {
    type Installed = {
      installed_libraries?: {
        library: { name: string; version: string; sentence?: string; author?: string }
      }[]
    }
    const have = (await this.json<Installed>('lib', 'list')).installed_libraries ?? []
    const own = new Map(have.map(({ library: l }) => [l.name, l.version]))
    if (!words.trim())
      return have.map(({ library: l }) => ({
        name: l.name,
        version: l.version,
        about: l.sentence ?? '',
        author: person(l.author),
        installed: l.version,
      }))
    type Found = {
      libraries?: { name: string; latest: { version: string; sentence?: string; author?: string } }[]
    }
    const found = await this.json<Found>('lib', 'search', words, '--omit-releases-details')
    return (found.libraries ?? []).slice(0, 60).map((l) => ({
      name: l.name,
      version: l.latest.version,
      about: l.latest.sentence ?? '',
      author: person(l.latest.author),
      installed: own.get(l.name),
    }))
  }
  async installLibrary(name: string) {
    const r = await this.run(['lib', 'install', name], { loud: true })
    if (r.code) throw new Error(explain(r.err || r.out))
  }
  /** Adds a library from a file. arduino-cli allows this only when it is told that somebody chose the file. */
  async addLibrary(zip: string) {
    const r = await this.run(['lib', 'install', '--zip-path', zip], { loud: true, trust: true })
    if (r.code) throw new Error(explain(r.err || r.out))
  }
  async removeLibrary(name: string) {
    const r = await this.run(['lib', 'uninstall', name])
    if (r.code) throw new Error(explain(r.err || r.out))
  }

  // ---- compile and upload
  private place(s: Sketch) {
    return join(this.folder, 'build', createHash('sha256').update(s.board.fqbn).digest('hex').slice(0, 12))
  }
  /** The library that Arduino itself makes for a file such as Servo.h. The Arduino IDE brings these along. */
  private async official(header: string, architecture: string) {
    type Found = { libraries?: { name: string; latest: { types?: string[]; architectures?: string[] } }[] }
    const name = header.replace(/\.h$/, '')
    const r = await this.json<Found>('lib', 'search', `name="${name}"`, '--omit-releases-details').catch(
      () => undefined,
    )
    const l = r?.libraries?.find((x) => x.name === name)?.latest
    const fits = l?.architectures?.some((a) => a === '*' || a === architecture)
    return fits && l?.types?.includes('Arduino') && !l.types.includes('Retired') ? name : undefined
  }
  async compile(s: Sketch, fetched = ''): Promise<Build & { needs?: { core: string } }> {
    const core = s.board.fqbn.split(':').slice(0, 2).join(':')
    if (!(await this.installedCores()).has(core)) return { ok: false, problems: [], needs: { core } }
    if (s.libraries.length) {
      const have = new Set((await this.libraries('')).map((l) => l.name))
      for (const l of s.libraries) if (!have.has(l)) await this.installLibrary(l)
    }
    const place = this.place(s)
    const sketch = join(place, 'main')
    rmSync(sketch, { recursive: true, force: true })
    rmSync(join(place, 'out'), { recursive: true, force: true })
    mkdirSync(sketch, { recursive: true })
    for (const [name, text] of Object.entries(s.files)) {
      const path = inside(sketch, name)
      mkdirSync(join(path, '..'), { recursive: true })
      writeFileSync(path, text)
    }
    if (!existsSync(join(sketch, 'main.ino')))
      throw new Error('An Arduino project needs a file called main.ino.')
    type Result = {
      success?: boolean
      error?: string
      compiler_err?: string
      builder_result?: {
        diagnostics?: {
          severity: string
          message: string
          file: string
          line: number
          column: number
          notes?: { message: string }[]
        }[]
        executable_sections_size?: { name: string; size: number; max_size: number }[]
      }
    }
    const url = s.board.url ? ['--additional-urls', s.board.url] : []
    const r = await this.json<Result>(
      'compile',
      '-b',
      s.board.fqbn,
      '--output-dir',
      join(place, 'out'),
      '--build-path',
      join(place, 'work'),
      ...url,
      sketch,
    )
    const lost = /fatal error: (\S+?): No such file/.exec(r.compiler_err ?? '')?.[1]
    const library = lost && lost !== fetched && (await this.official(lost, s.board.fqbn.split(':')[1]))
    if (library) {
      this.work(`Getting the library ${library}`)
      await this.installLibrary(library)
      return this.compile(s, lost)
    }
    const problems: Problem[] = []
    for (const d of r.builder_result?.diagnostics ?? []) {
      const warning = !/ERROR|FATAL/i.test(d.severity)
      const file = d.file.startsWith(sketch) ? d.file.slice(sketch.length + 1).replace(/\\/g, '/') : undefined
      if (warning && !file) continue // warnings in other people's libraries help nobody
      problems.push({ ...hint(d.message, d.notes), file, line: d.line, column: d.column, warning })
    }
    if (!r.success && !problems.some((p) => !p.warning)) {
      const m = /fatal error: (.+)/.exec(r.compiler_err ?? '')?.[1]
      problems.push(
        m ? hint(m) : { message: explain(r.compiler_err || r.error || 'The program could not be compiled.') },
      )
    }
    const part = (name: string) => {
      const x = r.builder_result?.executable_sections_size?.find((e) => e.name === name)
      return x?.max_size ? Math.round((x.size / x.max_size) * 100) : undefined
    }
    const hex = join(place, 'out', 'main.ino.hex')
    return {
      ok: !!r.success,
      problems,
      hex: r.success && existsSync(hex) ? readFileSync(hex, 'utf8') : undefined,
      flash: part('text'),
      ram: part('data'),
    }
  }
  async upload(s: Sketch, port: string): Promise<Build & { needs?: { core: string } }> {
    this.closeMonitor()
    const built = await this.compile(s)
    if (!built.ok) return built
    this.work(`Uploading to ${port}`)
    const before = new Set(this.plugged.keys())
    const send = (fqbn: string) =>
      this.run(['upload', '-b', fqbn, '-p', port, '--input-dir', join(this.place(s), 'out')], { loud: true })
    const nano = s.board.fqbn === 'arduino:avr:nano'
    const old = 'arduino:avr:nano:cpu=atmega328old'
    let r = await send(nano && this.oldNanos.has(port) ? old : s.board.fqbn)
    if (r.code && nano && silent.test(r.err + r.out)) {
      this.work('Trying again for a Nano with the old bootloader')
      const other = this.oldNanos.has(port) ? s.board.fqbn : old
      r = await send(other)
      if (!r.code) this.oldNanos[other === old ? 'add' : 'delete'](port)
    }
    if (r.code) return { ...built, ok: false, problems: [{ message: explain(r.err + r.out) }] }
    // Boards with USB in their chip leave during an upload, and some come back at another address. The tool misses a few.
    const back = /^New upload port: (.+) \(serial\)/m.exec(r.out)?.[1] ?? port
    for (let tries = 0; this.watcher && tries < 50; tries++) {
      const here = [...this.plugged.values()].filter((p) => !p.loader)
      const now = here.find((p) => p.address === back) ?? here.find((p) => !before.has(p.address))
      if (now) return { ...built, port: now.address }
      await sleep(100)
    }
    return { ...built, port: back }
  }

  // ---- the cable
  /** Tells which boards are plugged in, now and after every change. */
  watchPorts(hear = this.hear) {
    this.hear = hear
    this.watcher?.kill()
    this.watcher = undefined
    this.plugged.clear()
    const cli = this.find()
    const tell = async () => {
      const cores = cli && [...(await this.installedCores().catch(() => []))]
      hear?.({ ports: [...this.plugged.values()], cores: cores || undefined })
    }
    void tell()
    if (!cli) return
    const p = (this.watcher = spawn(cli, ['board', 'list', '--watch', '--json'], {
      windowsHide: true,
      env: english,
      stdio: ['ignore', 'pipe', 'ignore'],
    }))
    let text = ''
    p.stdout.setEncoding('utf8')
    p.stdout.on('data', (d) => {
      if (this.watcher !== p) return
      // One object after the other, each over several lines
      const events = (text + d).split(/^}\r?\n/m)
      text = events.pop()!
      for (const e of events) this.changed(JSON.parse(`${e}}`))
      if (events.length) void tell()
    })
    p.on('error', () => {})
  }
  private changed(e: {
    eventType: string
    matching_boards?: { name: string; fqbn?: string }[]
    port?: {
      address: string
      label?: string
      protocol: string
      properties?: Record<string, string>
      hardware_id?: string
    }
  }) {
    if (!e.port) return
    const { address, label, protocol, properties, hardware_id } = e.port
    if (e.eventType === 'remove') this.plugged.delete(address)
    if (e.eventType !== 'add' || protocol === 'network') return
    // "ESP32 Family Device" can be any ESP32.
    const boards = (e.matching_boards ?? []).map(({ name, fqbn }) =>
      fqbn?.endsWith('_family') ? { name } : { name, fqbn },
    )
    // A serial port that knows nothing about itself is a part of the computer, not a board.
    if (protocol === 'serial' && !boards.length && !properties?.vid && !hardware_id) return
    this.plugged.set(address, {
      address,
      loader: protocol === 'serial' ? undefined : (label ?? address),
      boards,
    })
  }
  close() {
    this.closeMonitor()
    this.watcher?.kill()
  }
  openMonitor(
    port: string,
    fqbn: string,
    speed: number,
    hear: (text: string) => void,
    ended: (why?: string) => void,
  ) {
    this.closeMonitor()
    const cli = this.find()
    if (!cli) return
    // It knows the kind of port and board, so it need not search. The first words of a program come early.
    const about = ['-p', port, '-l', 'serial', '-b', fqbn, '--config', `baudrate=${speed}`]
    const p = spawn(cli, ['monitor', ...about, '--quiet'], { windowsHide: true, env: english })
    this.monitor = p
    const decoder = new TextDecoder()
    let trouble = ''
    p.stdout.on('data', (d: Buffer) => hear(decoder.decode(d, { stream: true })))
    p.stderr.on('data', (d) => (trouble += d))
    p.on('error', (e) => (trouble += e.message))
    p.on('close', () => {
      if (this.monitor !== p) return
      this.monitor = undefined
      ended(trouble ? explain(trouble) : `The board on ${port} was unplugged.`)
    })
  }
  writeMonitor(text: string) {
    this.monitor?.stdin?.write(text)
  }
  closeMonitor() {
    const m = this.monitor
    this.monitor = undefined
    m?.kill()
  }
}

/** A name without the e-mail address behind it */
const person = (author = '') => author.replace(/<[^>]*>/g, '').trim()
/** What the compiler says, and what it means. Whoever wants to look the original up finds it behind. */
const PLAIN: [RegExp, string][] = [
  [
    /^expected '[,;' or]*;' before/,
    'A semicolon ; is missing before this place, often at the end of the line above.',
  ],
  [/^expected '\}' at end of input/, 'A closing brace } is missing.'],
  [/^expected declaration before '\}'/, 'There is one closing brace } too many.'],
  [/^expected '([\])])' before/, 'A closing bracket $1 is missing before this place.'],
  [
    /^'(\w+)' (?:was not declared|does not name a type)/,
    '$1 is not known here. Look at the spelling and at the capital letters.',
  ],
  [/^too few arguments to function '.*?(\w+)\(/, '$1 needs more values between its brackets.'],
  [/^too many arguments to function '.*?(\w+)\(/, '$1 has too many values between its brackets.'],
  [/^redefinition of '.*?(\w+)(?:\(.*\))?'/, 'There are two things called $1. Keep one of them.'],
]
export function hint(message: string, notes: { message: string }[] = []): Problem {
  // The compiler repeats the line of the program below its message. The editor shows it better.
  const [original] = message.split('\n')
  const header = /^(\S+): No such file/.exec(original)?.[1]
  if (header)
    return {
      message: `${header} is missing. It belongs to a library that is not installed yet, or to a file of yours that has another name.`,
      library: header.replace(/^.*\/|\.\w+$/g, '').replace(/_/g, ' '),
    }
  for (const [sign, plain] of PLAIN) {
    const [found, name] = sign.exec(original) ?? []
    if (!found) continue
    const other = /(?:alternative: |did you mean )'([^']+)'/.exec(
      [message, ...notes.map((n) => n.message)].join(),
    )?.[1]
    // Its other guesses, such as perror for servo, only confuse.
    const good = other && other[0].toLowerCase() === name?.[0].toLowerCase()
    return { message: `${plain.replace('$1', name)}${good ? ` Did you mean ${other}?` : ''} (${original})` }
  }
  return { message: original }
}
const silent = /not in sync|not responding|timed out|unable to open programmer/i
/** The one line that matters out of a long story */
export function explain(text: string) {
  const lost = /undefined reference to [`'"](\w+)/.exec(text)?.[1]
  if (lost)
    return ['setup', 'loop'].includes(lost)
      ? `Every Arduino program needs void ${lost}() { }, even when nothing is in it.`
      : `The program uses ${lost}, but nothing says what it does.`
  if (/no drive to deploy/i.test(text))
    return 'The Pico does not answer. Unplug it, hold its button BOOTSEL while you plug it in again, and choose "UF2 Board" next to Run.'
  if (/failed to connect to esp/i.test(text))
    return 'The ESP32 does not answer. Press Run again, and hold its button BOOT until the upload begins.'
  if (/permission denied/i.test(text))
    return process.platform === 'linux'
      ? 'Your account may not use USB ports yet. Run this in a terminal, then log out and in again: sudo usermod -aG dialout $USER'
      : 'Another program is using this port. Close it and try again.'
  if (/(busy|access is denied|resource temporarily unavailable)/i.test(text))
    return 'Another program is using this port, perhaps the Arduino IDE. Close it and try again.'
  if (silent.test(text) || /(no upload port|not found on port|can't open device)/i.test(text))
    return 'The board does not answer. Check the cable, the port, and whether this project is made for this kind of board.'
  if (/(no such host|dial tcp|network is unreachable|i\/o timeout)/i.test(text))
    return 'There is no internet connection.'
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
  return (
    lines.findLast((l) => /error/i.test(l)) ??
    lines.at(-1) ??
    'The Arduino tools stopped without a reason.'
  ).replace(/^Error( during \w+)?: /, '')
}
