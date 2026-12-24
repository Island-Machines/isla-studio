import { contextBridge, ipcRenderer, webUtils } from 'electron'
import type { Bridge } from '../shared/api.ts'

const bridge: Bridge = {
  async call(name, ...args) {
    const answer = await ipcRenderer.invoke('call', name, args)
    if ('error' in answer) throw new Error(answer.error)
    return answer.value
  },
  on(name, hear) {
    const listen = (_: unknown, event: string, value: Parameters<typeof hear>[0]) => {
      if (event === name) hear(value)
    }
    ipcRenderer.on('event', listen)
    return () => ipcRenderer.off('event', listen)
  },
  pathOf: (file) => webUtils.getPathForFile(file),
}
contextBridge.exposeInMainWorld('island', bridge)
