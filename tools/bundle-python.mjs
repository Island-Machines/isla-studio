// Stage a private, relocatable Python. Never update a system interpreter.
import { execFileSync } from 'node:child_process'
import { realpathSync, readdirSync, existsSync } from 'node:fs'
import { resolve, join } from 'node:path'

const root = resolve('.tools', 'portable'),
  version = '3.12.16'
const win = process.platform === 'win32'
export function pythonPath(prefix) {
  return win ? join(prefix, 'python.exe') : join(prefix, 'bin/python3')
}
export function bundlePrefix() {
  if (process.env.STUDIO_PYTHON_DIR) return realpathSync(process.env.STUDIO_PYTHON_DIR)
  if (!existsSync(root)) return null
  const platform = win ? 'windows' : process.platform === 'darwin' ? 'macos' : process.platform
  const arch = process.arch === 'x64' ? 'x86_64' : process.arch === 'arm64' ? 'aarch64' : process.arch
  const match = readdirSync(root).find((s) =>
    s.startsWith('cpython-' + version + '-' + platform + '-' + arch + '-'),
  )
  return match ? realpathSync(join(root, match)) : null
}
export function preparePython() {
  const run = (args) => execFileSync('uv', args, { stdio: 'inherit' })
  if (!bundlePrefix()) run(['python', 'install', '--no-bin', '--no-registry', '--install-dir', root, version])
  const prefix = bundlePrefix()
  if (!prefix) throw new Error('Set STUDIO_PYTHON_DIR to the root of a relocatable CPython 3.12 interpreter.')
  if (!process.env.STUDIO_PYTHON_DIR) {
    const site = join(prefix, win ? 'Lib/site-packages' : 'lib/python3.12/site-packages')
    run([
      'pip',
      'install',
      '--python',
      pythonPath(prefix),
      '--target',
      site,
      '-r',
      'python/requirements.lock',
    ])
  }
  return prefix
}
