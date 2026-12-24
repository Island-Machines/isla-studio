// Everything the window may ask the desktop side to do. The window has no other way out.
import type { Pack, Project } from './format.ts'
import type { Problem } from './generate.ts'

export interface Settings {
  theme: 'system' | 'light' | 'dark'
  textSize: number
  arduinoCli: string
  boardUrls: string[]
  recent: string[]
  lessons: string[]
  computers: Computer[]
  /** The add-on for everything made here. No two computers have the same, so a shared one never replaces yours. */
  mine: string
}
export interface Computer {
  id: string
  name: string
  host: string
  port: number
  user: string
  /** There is a saved password */
  saved: boolean
}
export interface Card {
  path: string
  name: string
  board: string
  mode: Project['mode']
  lesson?: string
  /** Made with the first Island Studio, which this one cannot open */
  old?: boolean
  changed: number
}
export interface Open {
  path: string
  project: Project
  files: Record<string, string>
}
export type InstalledPack = Pack & { builtin: boolean; base: string }
export interface Info {
  version: string
  platform: string
  folder: string
  settings: Settings
  packs: InstalledPack[]
  /** Add-ons that could not be read */
  broken: { folder: string; message: string }[]
}
export interface Port {
  address: string
  /** Set when this can only take a program, such as the drive of a new Pico, "UF2 Board". Others also talk. */
  loader?: string
  /** What it can be. Several boards share a USB number, and most copies tell nothing. */
  boards: { name: string; fqbn?: string }[]
}
/** What is on the USB cable, and what Studio can talk to */
export interface Plugged {
  ports: Port[]
  /** The board packages that are here. Left out: there are no Arduino tools yet, so no board can be found. */
  cores?: string[]
}
export interface Library {
  name: string
  version: string
  about: string
  author: string
  installed?: string
}
export interface FoundBoard {
  name: string
  fqbn?: string
  core: string
  coreName: string
  installed: boolean
}
export interface Build {
  ok: boolean
  problems: Problem[]
  hex?: string
  /** Percent of the program memory and of the RAM */
  flash?: number
  ram?: number
  /** Where the board is after an upload. Some come back at another address. */
  port?: string
}
export interface Sketch {
  board: { fqbn: string; url?: string }
  files: Record<string, string>
  libraries: string[]
}
export interface Preview {
  token: string
  pack: Pack
  files: string[]
  replaces?: string
}

export interface Api {
  info(): Info
  settings(change: Partial<Settings>): Settings
  link(url: string): void

  projects(): Card[]
  createProject(project: Omit<Project, 'format'>, files: Record<string, string>): Open
  chooseProject(): Open | undefined
  openProject(path: string): Open
  saveProject(path: string, project: Project, files: Record<string, string | null>): void
  renameProject(path: string, name: string): string
  copyProject(path: string, name: string): Open
  deleteProject(path: string): void
  shareProject(path: string): string | undefined
  showProject(path: string): void
  /** Copies a complete project out of an add-on */
  startFrom(pack: string, folder: string, name: string, lesson?: string): Open

  choosePack(): Preview | undefined
  readDropped(path: string): Preview
  installPack(token: string): Info
  savePack(pack: Pack): Info
  removePack(id: string): Info
  sharePack(id: string): string | undefined

  arduino(): { path: string; version: string } | undefined
  installArduino(): { path: string; version: string }
  findBoards(words: string): FoundBoard[]
  installCore(core: string, url?: string): void
  libraries(words: string): Library[]
  installLibrary(name: string): void
  removeLibrary(name: string): void
  /** Asks for a .zip file, as in the Arduino IDE */
  chooseLibrary(): string | undefined
  compile(sketch: Sketch): Build
  upload(sketch: Sketch, port: string): Build
  watchPorts(): void
  openMonitor(port: string, fqbn: string, speed: number): void
  writeMonitor(text: string): void
  closeMonitor(): void

  /** Whether this computer can lock passwords away */
  canKeepPasswords(): boolean
  saveComputer(computer: Omit<Computer, 'saved'>, password?: string): Settings
  removeComputer(id: string): Settings
  testComputer(id: string, password?: string): string
  runOnComputer(id: string, robot: string, files: Record<string, string>, password?: string): void
  typeOnComputer(text: string): void
  stopComputer(): void
  emergencyStop(id: string, password?: string): void
}
export interface Events {
  /** Words from a tool that works for a while, such as an installer */
  work: string
  /** Text from the running program */
  text: string
  plugged: Plugged
  /** The program or the connection ended, with the reason if it was not planned */
  ended: { message?: string; file?: string; line?: number }
}

export interface Bridge {
  call<K extends keyof Api>(name: K, ...args: Parameters<Api[K]>): Promise<ReturnType<Api[K]>>
  on<K extends keyof Events>(name: K, hear: (value: Events[K]) => void): () => void
  pathOf(file: File): string
}
