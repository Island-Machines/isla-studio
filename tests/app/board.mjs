// A stand-in for arduino-cli with an Arduino Uno that can be plugged in and out. It needs no hardware and no internet.
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { delimiter, join } from 'node:path'

const folder = mkdtempSync(join(tmpdir(), 'studio-board-'))
/** Holds the address of the board while it is plugged in */
const cable = join(folder, 'cable')
const tool = `#!${process.execPath}
const { existsSync, readFileSync, writeFileSync } = require('node:fs')
const [cable, core] = ${JSON.stringify([cable, join(folder, 'core')])}
const [job, what] = process.argv.slice(2)
const say = (o) => console.log(JSON.stringify(o, null, 2))
const board = () => (existsSync(cable) ? readFileSync(cable, 'utf8') : '')
const every = (ms, work) => {
  const parent = process.ppid
  setInterval(() => (process.ppid === parent ? work() : process.exit()), ms)
}
if (job === 'version') say({ VersionString: '1.0.0' })
if (job === 'core' && what === 'install') writeFileSync(core, '')
if (job === 'core' && what === 'list')
  say({ platforms: existsSync(core) ? [{ id: 'arduino:avr', installed_version: '1.0.0' }] : [] })
if (job === 'compile') say({ success: true })
// After every upload the board is at another address, as some boards with USB in their chip are.
if (job === 'upload') {
  const next = 'COM' + (Number(board().slice(3)) + 1)
  writeFileSync(cable, next)
  console.log('New upload port: ' + next + ' (serial)')
}
if (job === 'board') {
  let old = ''
  every(50, () => {
    const now = board()
    const port = (address) => ({ address, protocol: 'serial', properties: { vid: '0x2341' } })
    const matching_boards = [{ name: 'Arduino Uno', fqbn: 'arduino:avr:uno' }]
    if (old && now !== old) say({ eventType: 'remove', port: port(old) })
    if (now && now !== old) say({ eventType: 'add', port: port(now), matching_boards })
    old = now
  })
}
if (job === 'monitor') {
  const port = process.argv[process.argv.indexOf('-p') + 1]
  every(100, () => (board() === port ? console.log('Hello from ' + port) : process.exit()))
}
`
writeFileSync(join(folder, 'arduino-cli'), tool)
chmodSync(join(folder, 'arduino-cli'), 0o755)
process.env.PATH = folder + delimiter + process.env.PATH
process.on('exit', () => rmSync(folder, { recursive: true, force: true }))

export const plug = (address) => writeFileSync(cable, address)
export const pull = () => rmSync(cable)
