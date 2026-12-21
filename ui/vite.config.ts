import { readFileSync } from 'node:fs';
import prefresh from '@prefresh/vite';
import { defineConfig } from 'vite';

// The Python server (python -m isla_rl.server) serves the built app and its API on
// one port. In development, Vite serves the app and forwards the API to it.
const server = process.env.ISLA_SERVER ?? 'http://127.0.0.1:8848';

// The lessons and the printed manual share code. Ship only tagged snippets,
// as literal strings for Studio's restricted checker. Never evaluate the text.
const guide = readFileSync(new URL('../docs/programming.md', import.meta.url), 'utf8').replaceAll('\r\n', '\n');
const samples = Object.fromEntries(
  [...guide.matchAll(/<!-- program (\S+) (\S+) -->\n```python\n(.*?)\n```/gs)].map(([, robot, source, code]) => [robot, { source, code }]),
);
for (const robot of ['studio_arm', 'studio_rover', 'studio_quadruped', 'luma_1']) {
  if (!samples[robot]) throw new Error(`Missing the ${robot} exercise in docs/programming.md`);
}

export default defineConfig({
  define: { __GUIDE_SAMPLES__: JSON.stringify(samples) },
  // TypeScript defines the automatic Preact JSX runtime. Only development needs hot refresh.
  plugins: [prefresh()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
    chunkSizeWarningLimit: 1200,
  },
  server: {
    port: 5173,
    proxy: {
      '/api': { target: server, ws: true },
      '/ws': { target: server.replace('http', 'ws'), ws: true },
    },
  },
});
