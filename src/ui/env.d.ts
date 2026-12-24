/// <reference types="vite/client" />
import type { Bridge } from '../shared/api.ts'

declare global {
  interface Window {
    island: Bridge
  }
}
