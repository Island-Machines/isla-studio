// Projects and add-ons on disk. Everything that comes from outside is checked before it is written.
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { basename, dirname, extname, join, relative, resolve, sep } from 'node:path'
import { unzipSync, zipSync } from 'fflate/browser'
import { FORMAT, Pack, Project, parse } from '../shared/format.ts'
import type { Card, Open } from '../shared/api.ts'

const TEXT = new Set([
  '.ino',
  '.h',
  '.hpp',
  '.c',
  '.cc',
  '.cpp',
  '.s',
  '.py',
  '.txt',
  '.md',
  '.json',
  '.csv',
  '.blocks',
  '.xml',
  '.yaml',
  '.yml',
  '.toml',
])
const MB = 1024 * 1024

/** A path inside `root`, or an error. Stops "../../secrets". */
export function inside(root: string, name: string) {
  const full = resolve(root, name)
  if (!name || name.includes('\0') || !full.startsWith(resolve(root) + sep))
    throw new Error(`"${name}" is not a name for a file in this folder.`)
  return full
}
/** A name every operating system accepts */
export function safeName(name: string) {
  const s = name
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^[. ]+|[. ]+$/g, '')
    .slice(0, 60)
  return !s || /^(con|prn|aux|nul|com\d|lpt\d)$/i.test(s) ? `My ${s || 'project'}` : s
}
function free(folder: string, name: string) {
  for (let i = 1; ; i++) {
    const path = join(folder, i === 1 ? name : `${name} ${i}`)
    if (!existsSync(path)) return path
  }
}
/** Writes to a second file first, so that a power cut never leaves half a file. */
export function write(path: string, data: string | Uint8Array) {
  mkdirSync(dirname(path), { recursive: true })
  const draft = `${path}.${process.pid}.tmp`
  writeFileSync(draft, data)
  renameSync(draft, path)
}

function walk(
  folder: string,
  visit: (name: string, path: string, size: number) => void,
  depth = 0,
  root = folder,
) {
  if (depth > 6) return
  for (const e of readdirSync(folder, { withFileTypes: true })) {
    if (
      e.name.startsWith('.') ||
      ['node_modules', '__pycache__', 'build'].includes(e.name) ||
      e.isSymbolicLink()
    )
      continue
    const path = join(folder, e.name)
    if (e.isDirectory()) walk(path, visit, depth + 1, root)
    else if (e.isFile()) visit(relative(root, path).split(sep).join('/'), path, statSync(path).size)
  }
}

// ---- projects

export function readProject(folder: string): Project {
  let json: Record<string, unknown>
  try {
    json = JSON.parse(readFileSync(join(folder, 'island.json'), 'utf8'))
  } catch (e) {
    throw new Error(
      existsSync(join(folder, 'island.json'))
        ? `island.json cannot be read. ${(e as Error).message}`
        : 'This folder is not an Island Studio project: it has no island.json.',
    )
  }
  if (json.format === undefined && 'profile' in json)
    throw new Error(
      'This project was made with the first Island Studio, which worked in another way. Its files are untouched. Start a new Luma-1 project and copy over the parts you need.',
    )
  return parse(Project, json, 'island.json')
}
export function open(folder: string): Open {
  const project = readProject(folder)
  const files: Record<string, string> = {}
  let left = 10 * MB
  walk(folder, (name, path, size) => {
    if (
      name === 'island.json' ||
      !TEXT.has(extname(name).toLowerCase()) ||
      size > 2 * MB ||
      (left -= size) < 0
    )
      return
    files[name] = readFileSync(path, 'utf8')
  })
  return { path: folder, project, files }
}
export function card(folder: string): Card | undefined {
  const file = join(folder, 'island.json')
  try {
    const p = readProject(folder)
    return {
      path: folder,
      name: p.name,
      board: p.board,
      mode: p.mode,
      lesson: p.lesson,
      changed: statSync(file).mtimeMs,
    }
  } catch (e) {
    return /first Island Studio/.test(String(e))
      ? {
          path: folder,
          name: basename(folder),
          board: '',
          mode: 'code',
          old: true,
          changed: statSync(file).mtimeMs,
        }
      : undefined
  }
}
export function cards(folder: string, recent: string[]): Card[] {
  const own = existsSync(folder) ? readdirSync(folder).map((n) => join(folder, n)) : []
  return [...new Set([...own, ...recent])]
    .map(card)
    .filter((c) => c !== undefined)
    .sort((a, b) => b.changed - a.changed)
}
export function save(folder: string, project: Project, files: Record<string, string | null>) {
  for (const [name, text] of Object.entries(files)) {
    const path = inside(folder, name)
    if (name === 'island.json') throw new Error('island.json is written by Studio.')
    if (text === null) rmSync(path, { force: true })
    else write(path, text)
  }
  write(join(folder, 'island.json'), JSON.stringify(parse(Project, project, 'island.json'), null, 2) + '\n')
}
export function create(root: string, project: Omit<Project, 'format'>, files: Record<string, string>): Open {
  const folder = free(root, safeName(project.name))
  mkdirSync(folder, { recursive: true })
  save(folder, { ...project, name: basename(folder), format: FORMAT }, files)
  return open(folder)
}
export function rename(folder: string, name: string) {
  const project = readProject(folder)
  const clean = safeName(name)
  // Windows and macOS think that robot and Robot are the same folder.
  const same = basename(folder).toLowerCase() === clean.toLowerCase()
  const next = same ? join(dirname(folder), clean) : free(dirname(folder), clean)
  if (next !== folder) renameSync(folder, next)
  save(next, { ...project, name: name.trim().slice(0, 60) || clean }, {})
  return next
}
/** Copies a project, or an example from an add-on. */
export function copy(from: string, root: string, name: string, change: Partial<Project> = {}): Open {
  const project = readProject(from)
  const folder = free(root, safeName(name))
  mkdirSync(folder, { recursive: true })
  walk(from, (file, path) => file !== 'island.json' && write(join(folder, file), readFileSync(path)))
  save(folder, { ...project, name: basename(folder), ...change }, {})
  return open(folder)
}

// ---- one file for a whole folder

export function zip(folder: string): Uint8Array {
  const files: Record<string, Uint8Array> = {}
  walk(folder, (name, path) => (files[name] = new Uint8Array(readFileSync(path))))
  return zipSync(files)
}
/** Unpacks into memory. Refuses names that lead out of the folder and archives that are far larger than they look. */
export function unzip(data: Uint8Array): Record<string, Uint8Array> {
  let total = 0
  let files: Record<string, Uint8Array>
  try {
    files = unzipSync(data, {
      filter: (f) => {
        total += f.originalSize
        if (total > 300 * MB) throw new Error('This file is too large.')
        return !f.name.endsWith('/') && !f.name.startsWith('__MACOSX/')
      },
    })
  } catch (e) {
    throw new Error(
      /too large/.test(String(e))
        ? 'This file is too large to be an add-on or a project.'
        : 'This file is damaged, or it is not an Island Studio file.',
    )
  }
  const names = Object.keys(files)
  // Some people zip the folder itself instead of what is in it.
  const top = names[0]?.split('/')[0]
  const wrapped =
    top && !['pack.json', 'island.json'].some((n) => files[n]) && names.every((n) => n.startsWith(`${top}/`))
  return Object.fromEntries(names.map((n) => [wrapped ? n.slice(top.length + 1) : n, files[n]]))
}
export function unpackProject(data: Uint8Array, root: string): Open {
  const files = unzip(data)
  if (!files['island.json']) throw new Error('This file holds no Island Studio project.')
  const project = parse(Project, JSON.parse(new TextDecoder().decode(files['island.json'])), 'island.json')
  for (const name of Object.keys(files)) inside('/check', name)
  const folder = free(root, safeName(project.name))
  mkdirSync(folder, { recursive: true })
  for (const [name, bytes] of Object.entries(files))
    if (name !== 'island.json') write(inside(folder, name), bytes)
  save(folder, project, {})
  return open(folder)
}

// ---- add-ons

/** Reads an add-on from a .islandpack file, a folder or a single pack.json, without installing it. */
export function readAddon(path: string): { pack: Pack; files: Record<string, Uint8Array> } {
  let files: Record<string, Uint8Array> = {}
  if (statSync(path).isDirectory()) walk(path, (name, p) => (files[name] = new Uint8Array(readFileSync(p))))
  else if (path.toLowerCase().endsWith('.json')) files = { 'pack.json': new Uint8Array(readFileSync(path)) }
  else files = unzip(new Uint8Array(readFileSync(path)))
  if (!files['pack.json']) throw new Error('This is not an add-on: it has no pack.json.')
  let json: unknown
  try {
    json = JSON.parse(new TextDecoder().decode(files['pack.json']))
  } catch (e) {
    throw new Error(`pack.json is not valid JSON. ${(e as Error).message}`)
  }
  const pack = parse(Pack, json, 'pack.json')
  for (const name of Object.keys(files)) inside('/check', name)
  for (const b of pack.boards)
    for (const file of [b.robot?.model, b.robot?.visual])
      if (file && !files[file])
        throw new Error(`The robot "${b.name}" needs the file "${file}", which is not in this add-on.`)
  for (const e of [...pack.examples, ...pack.lessons])
    if (!files[`${e.project}/island.json`])
      throw new Error(`"${e.name}" needs the project "${e.project}", which is not in this add-on.`)
  return { pack, files }
}
/** `away` gets the version that was there before. */
export async function installAddon(
  root: string,
  pack: Pack,
  files: Record<string, Uint8Array>,
  away: (folder: string) => Promise<void>,
) {
  const folder = inside(root, pack.id)
  const fresh = `${folder}.new`
  rmSync(fresh, { recursive: true, force: true })
  for (const [name, bytes] of Object.entries(files)) write(inside(fresh, name), bytes)
  if (existsSync(folder)) await away(folder)
  renameSync(fresh, folder)
}
