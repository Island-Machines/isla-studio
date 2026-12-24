import { useSyncExternalStore } from 'react'

const light = matchMedia('(prefers-color-scheme: light)')
const watch = (hear: () => void) => {
  light.addEventListener('change', hear)
  return () => light.removeEventListener('change', hear)
}
export const isDark = () => !light.matches
export const useDark = () => useSyncExternalStore(watch, isDark)
