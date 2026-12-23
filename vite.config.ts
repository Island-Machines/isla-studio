import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  build: { target: ['es2022', 'safari16'], chunkSizeWarningLimit: 2600 },
  server: {
    watch: {
      ignored: [
        '**/.tools/**',
        '**/.venv/**',
        '**/target/**',
        '**/test-results/**',
        '**/build/**',
        '**/artifacts/**',
      ],
    },
    fs: { deny: ['.env*', '*.pem', '**/.git/**', '**/.tools/**', '**/.venv/**'] },
  },
})
