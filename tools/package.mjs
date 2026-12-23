import {
  cpSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  rmSync,
  existsSync,
  renameSync,
  mkdtempSync,
} from 'node:fs'
import { basename, resolve, join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { preparePython, pythonPath } from './bundle-python.mjs'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const { version } = JSON.parse(readFileSync('package.json'))
const build = resolve('build'),
  artifacts = resolve('artifacts')
const win = process.platform === 'win32'
const suffix = win ? '.exe' : ''
const arch = process.arch === 'x64' ? 'x86_64' : process.arch === 'arm64' ? 'aarch64' : process.arch
const tag = version + '-' + process.platform + '-' + arch
function run(program, args, opts = {}) {
  execFileSync(program, args, { stdio: 'inherit', ...opts })
}
function copy(src, dest) {
  cpSync(src, dest, {
    recursive: true,
    verbatimSymlinks: true,
    filter: (source) =>
      !['__pycache__', '.pytest_cache', '.ruff_cache', '.DS_Store', '.git'].includes(basename(source)) &&
      !source.endsWith('.pyc'),
  })
}
function check(name) {
  return createHash('sha256').update(readFileSync(name)).digest('hex') + '  ' + basename(name)
}
function installFolder(folder, stage) {
  // Only replace the named build output from a previous packaging run.
  const out = join(build, folder)
  if (existsSync(out)) {
    if (!existsSync(join(out, 'BUILD.txt')))
      throw new Error('Refusing to replace a non-build directory ' + out)
    rmSync(out, { recursive: true })
  }
  renameSync(stage, out)
  return out
}
mkdirSync(build, { recursive: true })
mkdirSync(artifacts, { recursive: true })
const prepareOnly = process.argv.includes('--stage-only')
if (!process.argv.includes('--skip-build')) {
  run(process.execPath, [process.env.npm_execpath, 'run', 'build'])
  run('cargo', ['build', '--release', '--workspace', '--locked'])
}
// GLFW runs a child interpreter when MuJoCo is probed. Keep intermediate
// bytecode from that child out of the portable archive as well.
process.env.PYTHONDONTWRITEBYTECODE = '1'
const base = preparePython()
const stage = mkdtempSync(join(build, '.island-'))
const dist = join(stage, 'studio')
const release = resolve(process.env.CARGO_TARGET_DIR || 'target', 'release')
const outputs = []
function archive(folder, name) {
  if (prepareOnly) return
  const path = join(artifacts, name + '.tar.gz')
  run('tar', ['-czf', path, '-C', build, folder])
  outputs.push(check(path))
}
function notices(stage) {
  run('python', ['tools/notices.py', stage])
}
try {
  copy(join(release, 'island-studio' + suffix), join(stage, 'island-studio' + suffix))
  copy(join(release, 'island' + suffix), join(stage, 'island' + suffix))
  if (win) {
    const loader = join(release, 'WebView2Loader.dll')
    if (!existsSync(loader))
      throw new Error(
        'Include WebView2Loader.dll from the matching WebView2 runtime SDK in the release folder.',
      )
    copy(loader, join(stage, 'WebView2Loader.dll'))
  }
  mkdirSync(dist, { recursive: true })
  for (const dir of ['templates', 'profiles']) copy(dir, join(dist, dir))
  for (const file of ['worker.py', 'island.py', 'robot.py', 'requirements.lock'])
    copy(join('python', file), join(dist, 'python', file))
  copy(base, join(dist, 'interpreter'))
  run(pythonPath(join(dist, 'interpreter')), ['-IBu', join(dist, 'python/worker.py'), 'probe'])
  for (const file of ['README.md', 'docs']) if (existsSync(file)) copy(file, join(stage, file))
  copy('src-tauri/icons/icon.png', join(stage, 'Island Studio.png'))
  writeFileSync(join(stage, 'BUILD.txt'), 'Island Studio ' + tag + '\n')
  notices(stage)
  const folder = 'Island Studio'
  const published = installFolder(folder, stage)
  run(pythonPath(join(published, 'studio/interpreter')), [
    '-IBu',
    join(published, 'studio/python/worker.py'),
    'probe',
  ])
  archive(folder, 'Island-Studio-' + tag)
  console.log('Ready at ' + published)
} finally {
  rmSync(stage, { recursive: true, force: true })
}

function runtime(executable, platform) {
  const dir = mkdtempSync(join(build, '.runtime-'))
  try {
    const folder = 'Island Runtime ' + platform
    copy(executable, join(dir, 'island-runtime'))
    copy('packaging/jetson', dir)
    copy('crates/link/proto/runtime.proto', join(dir, 'runtime.proto'))
    for (const file of ['docs/jetson.md', 'docs/runtime.md', 'python/island_feedback.py', 'python/luma_bridge.py'])
      if (existsSync(file)) copy(file, join(dir, basename(file)))
    copy(join(build, 'Island Studio', 'Third-party notices.txt'), join(dir, 'Third-party notices.txt'))
    writeFileSync(
      join(dir, 'BUILD.txt'),
      'Island Runtime ' + version + ' ' + platform + '\nReadings and stored programs. Movements stay off unless install.sh gets --allow-motion.\n',
    )
    installFolder(folder, dir)
    archive(folder, 'Island-Runtime-' + version + '-' + platform)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}
if (process.platform === 'linux') runtime(join(release, 'island-runtime'), 'linux-' + arch)
if (process.env.ISLAND_RUNTIME_ARM64 && arch !== 'aarch64') {
  const armFile = resolve(process.env.ISLAND_RUNTIME_ARM64)
  const header = readFileSync(armFile).subarray(0, 20)
  if (header.readUInt32BE(0) !== 0x7f454c46 || header.readUInt16LE(18) !== 183)
    throw Error('Expected a Linux ARM64 ELF binary')
  runtime(armFile, 'linux-aarch64')
}
if (outputs.length) {
  writeFileSync(join(artifacts, 'SHA256SUMS'), outputs.join('\n') + '\n')
  console.log(outputs.join('\n'))
}
