// Projects and add-ons on disk. Files from other people must never reach anything outside their folder.
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { strToU8, zipSync } from 'fflate'
import { beforeEach, expect, test } from 'vitest'
import * as disk from '../src/main/disk.ts'
import { emptyPack } from '../src/shared/make.ts'

let root: string
beforeEach(() => void (root = mkdtempSync(join(tmpdir(), 'studio-disk-'))))
const project = { name: 'Robot', board: 'boards/uno', mode: 'code' as const, parts: [], packs: {} }
const code = { 'main.ino': 'void setup() {}\nvoid loop() {}\n', 'lib/arm.h': '#pragma once\n' }

test('names stay inside their folder', () => {
  expect(disk.inside(root, 'lib/arm.h')).toBe(join(root, 'lib', 'arm.h'))
  for (const bad of ['../x', 'a/../../x', '/etc/passwd', '', '.', 'a\0b'])
    expect(() => disk.inside(root, bad), bad).toThrow(/not a name/)
})
test('project names work on every system', () => {
  expect(disk.safeName('My: robot/2?')).toBe('My robot 2')
  expect(disk.safeName('CON')).toBe('My CON')
  expect(disk.safeName('...')).toBe('My project')
  expect(disk.safeName('Café 机器人')).toBe('Café 机器人')
})
test('a project is made, saved, renamed, copied and read again', () => {
  const a = disk.create(root, project, code)
  expect(a.files).toEqual(code)
  const b = disk.create(root, project, code)
  expect([a.project.name, b.project.name]).toEqual(['Robot', 'Robot 2'])

  disk.save(a.path, a.project, { 'main.ino': 'new', 'lib/arm.h': null })
  expect(disk.open(a.path).files).toEqual({ 'main.ino': 'new' })
  expect(() => disk.save(a.path, a.project, { '../out.txt': 'x' })).toThrow(/not a name/)
  expect(() => disk.save(a.path, a.project, { 'island.json': '{}' })).toThrow(/written by Studio/)

  const path = disk.rename(b.path, 'robot 2')
  expect(readdirSync(root).sort()).toEqual(['Robot', 'robot 2'])
  const c = disk.copy(path, root, 'Copy')
  expect(c.project.name).toBe('Copy')
  expect(c.files).toEqual(code)
  expect(
    disk
      .cards(root, [])
      .map((x) => x.name)
      .sort(),
  ).toEqual(['Copy', 'Robot', 'robot 2'])
})
test('projects of the first Studio are recognised, not opened', () => {
  mkdirSync(join(root, 'Old'))
  writeFileSync(join(root, 'Old', 'island.json'), '{"profile":"luma-1"}')
  expect(disk.cards(root, [])).toMatchObject([{ name: 'Old', old: true }])
  expect(() => disk.open(join(root, 'Old'))).toThrow(/first Island Studio/)
})
test('a project travels as one file', () => {
  const a = disk.create(root, project, code)
  const b = disk.unpackProject(disk.zip(a.path), root)
  expect(b.project.name).toBe('Robot')
  expect(b.path).toBe(join(root, 'Robot 2'))
  expect(b.files).toEqual(code)
})
test('files that try to leave their folder are refused, and nothing is written', () => {
  const evil = zipSync({
    'island.json': strToU8(JSON.stringify({ ...project, format: 1 })),
    'main.ino': strToU8(''),
    '../../evil.txt': strToU8('x'),
  })
  expect(() => disk.unpackProject(evil, root)).toThrow(/not a name/)
  expect(readdirSync(root)).toEqual([])
  expect(() => disk.unpackProject(strToU8('not a zip'), root)).toThrow(/damaged/)
  expect(() => disk.unpackProject(zipSync({ 'a.txt': strToU8('x') }), root)).toThrow(/no Island Studio/)
})
test('an archive cannot say that it is small and then fill the memory', () => {
  const big = zipSync({ 'pack.json': new Uint8Array(301 * 1024 * 1024) }, { level: 1 })
  expect(() => disk.unzip(big)).toThrow(/too large/)
})

const addon = (files: Record<string, string>) => {
  const path = join(root, 'x.islandpack')
  writeFileSync(path, zipSync(Object.fromEntries(Object.entries(files).map(([n, t]) => [n, strToU8(t)]))))
  return path
}
const kit = { ...emptyPack('robot-kit', 'Robot kit') }
test('an add-on is read from a file, also when the folder itself was zipped', () => {
  expect(disk.readAddon(addon({ 'pack.json': JSON.stringify(kit) })).pack.name).toBe('Robot kit')
  const wrapped = disk.readAddon(addon({ 'kit/pack.json': JSON.stringify(kit), 'kit/arm.xml': '' }))
  expect(Object.keys(wrapped.files).sort()).toEqual(['arm.xml', 'pack.json'])
})
test('an add-on that is broken says why', () => {
  expect(() => disk.readAddon(addon({ 'a.txt': '' }))).toThrow(/no pack\.json/)
  expect(() => disk.readAddon(addon({ 'pack.json': '{' }))).toThrow(/not valid JSON/)
  expect(() => disk.readAddon(addon({ 'pack.json': '{"format":1}' }))).toThrow(/id/)
  expect(() => disk.readAddon(addon({ 'pack.json': JSON.stringify(kit), '../a.txt': '' }))).toThrow(
    /not a name/,
  )
  const lost = { ...kit, examples: [{ id: 'a', name: 'A', about: 'A', project: 'a' }] }
  expect(() => disk.readAddon(addon({ 'pack.json': JSON.stringify(lost) }))).toThrow(/needs the project "a"/)
})
test('a new version replaces the old one, which is handed over and not lost', async () => {
  const file = (version: string) => ({ 'pack.json': strToU8(JSON.stringify({ ...kit, version })) })
  const trash: string[] = []
  const away = async (folder: string) => {
    trash.push(JSON.parse(readFileSync(join(folder, 'pack.json'), 'utf8')).version)
    rmSync(folder, { recursive: true })
  }
  await disk.installAddon(root, kit, file('1.0.0'), away)
  await disk.installAddon(root, kit, file('2.0.0'), away)
  expect(trash).toEqual(['1.0.0'])
  expect(readFileSync(join(root, 'robot-kit', 'pack.json'), 'utf8')).toMatch(/2\.0\.0/)
  // When it cannot go to the trash, the old one stays.
  const stuck = async () => Promise.reject(new Error('no trash'))
  await expect(disk.installAddon(root, kit, file('3.0.0'), stuck)).rejects.toThrow('no trash')
  expect(readFileSync(join(root, 'robot-kit', 'pack.json'), 'utf8')).toMatch(/2\.0\.0/)
  expect(existsSync(join(root, 'robot-kit'))).toBe(true)
})
