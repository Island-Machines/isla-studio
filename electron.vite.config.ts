import react from '@vitejs/plugin-react'
import { defineConfig } from 'electron-vite'

export default defineConfig({
  // The app has to bring along the licenses of everything it is made of.
  main: { build: { license: { fileName: 'licenses.md' }, rollupOptions: { input: 'src/main/index.ts' } } },
  // A preload script in the sandbox has to be CommonJS.
  preload: {
    build: {
      rollupOptions: {
        input: 'src/preload/index.ts',
        output: { format: 'cjs', entryFileNames: 'index.cjs' },
      },
    },
  },
  renderer: {
    root: 'src/ui',
    build: {
      outDir: 'out/ui',
      license: { fileName: 'licenses.md' },
      rollupOptions: { input: 'src/ui/index.html' },
      chunkSizeWarningLimit: 6000,
    },
    worker: { format: 'es' },
    plugins: [react()],
  },
})
