// A Jetson that is not there: an SSH server on this computer, with stand-ins for the pins and for Luma-1.
import { spawn } from 'node:child_process'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import ssh from 'ssh2'

export const standIns = fileURLToPath(new URL('.', import.meta.url))
export const robotEnv = (home: string) => ({
  ...process.env,
  HOME: home,
  PYTHONPATH: standIns,
  PYTHONDONTWRITEBYTECODE: '1',
  ISLAND_MOVEMENT: join(standIns, 'movement'),
  ISLAND_LUMA_STATE: join(home, 'state.json'),
})
/** The user is "ada", the password is "secret". */
export const robotServer = (env: NodeJS.ProcessEnv) =>
  new ssh.Server({ hostKeys: [ssh.utils.generateKeyPairSync('ed25519').private] }, (client: ssh.Connection) =>
    client
      .on('error', () => {})
      .on('authentication', (c) =>
        c.method === 'password' && c.username === 'ada' && c.password === 'secret'
          ? c.accept()
          : c.reject(['password']),
      )
      .on('session', (accept) =>
        accept().on('exec', (accept, _, { command }) => {
          const ch = accept()
          const p = spawn('/bin/sh', ['-c', command], { env })
          ch.pipe(p.stdin).on('error', () => {})
          p.stdout.pipe(ch, { end: false })
          p.stderr.pipe(ch.stderr, { end: false })
          p.on('close', (code) => {
            ch.exit(code ?? 1)
            ch.end()
          })
        }),
      ),
  )
