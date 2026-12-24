// Reads packs from a folder. Only for Node: the main process, the tests and the tools.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { Pack, parse } from './format.ts'

export function readPack(folder: string): Pack {
  const file = join(folder, 'pack.json')
  let json: unknown
  try {
    json = JSON.parse(readFileSync(file, 'utf8'))
  } catch (e) {
    throw new Error(
      `pack.json cannot be read. ${e instanceof SyntaxError ? `It is not valid JSON: ${e.message}` : (e as Error).message}`,
    )
  }
  return parse(Pack, json, 'pack.json')
}
export const packFolders = (root: string) =>
  existsSync(root)
    ? readdirSync(root, { withFileTypes: true })
        .filter((d) => d.isDirectory() && existsSync(join(root, d.name, 'pack.json')))
        .map((d) => join(root, d.name))
    : []
