import { defineConfig } from 'vitest/config'

// Slow computers need their time: some tests start Python three times.
export default defineConfig({ test: { testTimeout: 60_000 } })
