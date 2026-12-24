import { join } from 'node:path'
import { catalog, type Input } from '../src/shared/format.ts'
import type { Blocks, Node } from '../src/shared/generate.ts'
import { packFolders, readPack } from '../src/shared/packs.ts'

export const root = join(import.meta.dirname, '..')
export const folders = packFolders(join(root, 'packs'))
export const all = catalog(folders.map((f) => ({ ...readPack(f), builtin: true })))

type Arg = string | number | boolean | Node | Node[] | { var: string }
/** Writes blocks the way Blockly saves them: b('core/wait', { seconds: 1 }) */
export function b(type: string, args: Record<string, Arg> = {}): Node {
  const def = all.blocks[type]
  const n: Node = {
    type,
    id: `${type}#${Object.values(args)
      .filter((v) => typeof v !== 'object')
      .join()}`,
    fields: {},
    inputs: {},
  }
  for (const [key, v] of Object.entries(args)) {
    const kind = def?.inputs[key]?.type
    if (kind && ['choice', 'part', 'pin'].includes(kind)) n.fields![key] = v
    else if (kind === 'variable') n.fields![key] = { id: (v as { var: string }).var }
    else if (Array.isArray(v)) n.inputs![key] = { block: chain(v) }
    else n.inputs![key] = { block: node(v) }
  }
  return n
}
const node = (v: Arg): Node =>
  typeof v === 'number'
    ? { type: 'math_number', fields: { NUM: v } }
    : typeof v === 'string'
      ? { type: 'text', fields: { TEXT: v } }
      : typeof v === 'boolean'
        ? { type: 'core/true', fields: { value: String(v) } }
        : 'var' in v
          ? { type: 'variables_get', fields: { VAR: { id: (v as { var: string }).var } } }
          : (v as Node)
export const chain = (list: Node[]): Node | undefined =>
  list.reduceRight<Node | undefined>((next, n) => ({ ...n, next: next && { block: next } }), undefined)
export const program = (list: Node[], variables: string[] = [], definitions: Node[] = []): Blocks => ({
  blocks: { blocks: [{ type: 'core/start', id: 'start', next: { block: chain(list) } }, ...definitions] },
  variables: variables.map((name) => ({ id: name, name })),
})

/** Fills every slot of a block with something sensible, to try blocks one by one. */
export function sample(type: string, parts: Record<string, string>): Node {
  const args: Record<string, Arg> = {}
  for (const [key, i] of Object.entries(all.blocks[type].inputs as Record<string, Input>)) {
    if (i.type === 'number') args[key] = i.default ?? 1
    else if (i.type === 'text' || i.type === 'any') args[key] = i.default ?? 'a'
    else if (i.type === 'boolean') args[key] = true
    else if (i.type === 'choice') args[key] = i.options[0].value
    else if (i.type === 'part') args[key] = parts[i.part]
    else if (i.type === 'pin') args[key] = i.needs === 'analog' ? 'A0' : '3'
    else if (i.type === 'variable') args[key] = { var: 'n' }
    else args[key] = [b('core/wait', { seconds: 0.1 })]
  }
  return b(type, args)
}
