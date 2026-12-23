import { invoke } from '@tauri-apps/api/core'
import { open, save } from '@tauri-apps/plugin-dialog'
import type { Rig } from './model'

export function call<T>(action: string, args: object = {}) {
  return invoke<T>('request', { action, args })
}
const geometry = new Map<string, Promise<ArrayBuffer>>()
export function mesh(profile: string) {
  if (!geometry.has(profile)) {
    if (geometry.size > 3) geometry.clear()
    geometry.set(
      profile,
      invoke<ArrayBuffer>('scene', { profile }).catch((err) => {
        geometry.delete(profile)
        throw err
      }),
    )
  }
  return geometry.get(profile)!
}
export const chooseDir = (title: string) => open({ title, directory: true, multiple: false })
export const filePick = (title: string, extension?: string) =>
  open({
    title,
    multiple: false,
    filters: extension ? [{ name: 'Island Studio', extensions: [extension] }] : undefined,
  })
export async function exportFile(name: string, action: 'report' | 'export', args: object) {
  const ext = action === 'report' ? 'json' : 'islandpkg'
  const path = await save({
    title: 'Export ' + name,
    defaultPath: name + '.' + ext,
    filters: [{ name: 'Island Studio', extensions: [ext] }],
  })
  if (!path) return false
  await call(action, { ...args, path: path.endsWith('.' + ext) ? path : path + '.' + ext })
  return true
}
export const loadRig = (id: string) => call<Rig>('rig', { profile: id })
