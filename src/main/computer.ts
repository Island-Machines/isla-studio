// Runs programs on a Jetson, a Raspberry Pi or a robot over SSH.
import { createHash } from 'node:crypto'
import { Client, type ClientChannel } from 'ssh2'

export interface Target {
  host: string
  port: number
  user: string
  password: string
  /** Fingerprint of the computer, remembered from the first visit */
  key?: string
}
export interface Ending {
  message?: string
  file?: string
  line?: number
}
interface Hear {
  text(text: string): void
  ended(why: Ending): void
}

const FOLDER = '.island-studio/program'
// Unpacks the files on the other side. Needs nothing there but Python itself.
const RECEIVE = `import base64,json,os,shutil,sys
base=os.path.expanduser("~/${FOLDER}")
shutil.rmtree(base,ignore_errors=True)
for name,data in json.load(sys.stdin).items():
    path=os.path.join(base,name)
    os.makedirs(os.path.dirname(path),exist_ok=True)
    open(path,"wb").write(base64.b64decode(data))
print("ready",sys.version.split()[0])`

// Finds the movement program where island/_luma.py finds it. A second stop would release the motors at once, and the
// robot would drop. So none is sent while it folds, and this order takes until the robot has told that it does.
const FOLD = `python3 -c '
import json,os,sys,time
s=json.load(open(os.environ.get("ISLAND_LUMA_STATE","/dev/shm/luma_walk.json")))
sys.exit(not(s["running"] and s["phase"] in ("freeze","fold","rest") and time.time()-s["time"]<5))' 2>/dev/null && exit 0
for d in "$ISLAND_MOVEMENT" ~/*/movement; do
  [ -f "$d/__main__.py" ] || continue
  cd "$d/.." && python3 -m movement stop; code=$?
  sleep 0.5; exit $code
done
echo "Its movement program is not on this computer." >&2; exit 3`

/** JetPack 6 left many pins without any output, until NVIDIA mended it in Jetson Linux 36.5. */
export const pinTrouble = (release = '') =>
  /^# R36 .*REVISION: [0-4]\./.test(release)
    ? '. Its pins may stay off until you update it to JetPack 6.2.2 or newer'
    : ''

export class Computer {
  private client?: Client
  private channel?: ClientChannel
  private beat?: NodeJS.Timeout
  private asked = false
  private folding = new Map<string, Promise<void>>()

  /** Opens the connection. `meet` gets the fingerprint, to remember or to refuse. */
  private connect(t: Target, meet: (key: string) => void): Promise<Client> {
    return new Promise((done, fail) => {
      const c = new Client()
      let stranger = false
      c.on('ready', () => done(c))
      c.on('error', (e: Error & { level?: string; code?: string }) => {
        if (stranger)
          fail(
            new Error(
              `This is not the computer you saved: ${t.host} shows another fingerprint. If you set it up again, remove it in Studio and add it once more.`,
            ),
          )
        else if (e.level === 'client-authentication')
          fail(new Error('The user name or the password is wrong.'))
        else if (e.code === 'ECONNREFUSED')
          fail(new Error(`${t.host} answers, but does not allow remote control. Switch SSH on there.`))
        else
          fail(
            new Error(
              `There is no answer from ${t.host}. Is it on, and in the same network? A Jetson on a USB cable is at 192.168.55.1.`,
            ),
          )
      })
      c.connect({
        host: t.host,
        port: t.port,
        username: t.user,
        password: t.password,
        readyTimeout: 10_000,
        keepaliveInterval: 5000,
        hostVerifier: (key: Buffer) => {
          const print = createHash('sha256').update(key).digest('base64')
          stranger = !!t.key && t.key !== print
          if (!stranger) meet(print)
          return !stranger
        },
      })
    })
  }
  private command(
    c: Client,
    line: string,
    input?: string,
  ): Promise<{ code: number; out: string; err: string }> {
    return new Promise((done, fail) =>
      c.exec(line, (e, ch) => {
        if (e) return fail(e)
        let [out, err] = ['', '']
        ch.on('data', (d: Buffer) => (out += d))
        ch.stderr.on('data', (d: Buffer) => (err += d))
        ch.on('close', (code: number | null) => done({ code: code ?? 1, out, err }))
        ch.end(input)
      }),
    )
  }

  /** Says what kind of computer this is. */
  async test(t: Target, meet: (key: string) => void) {
    const c = await this.connect(t, meet)
    try {
      const r = await this.command(
        c,
        `cat /proc/device-tree/model 2>/dev/null | tr -d '\\0'; echo; python3 --version; head -1 /etc/nv_tegra_release 2>/dev/null`,
      )
      const [model, python, release] = r.out.split('\n').map((l) => l.trim())
      if (!/^Python 3\.(9|\d\d)/.test(python ?? ''))
        throw new Error('This computer has no Python 3.9 or newer, which programs need.')
      return `${model || 'Computer'}, ${python}${pinTrouble(release)}`
    } finally {
      c.end()
    }
  }

  async run(
    t: Target,
    meet: (key: string) => void,
    robot: string,
    files: Record<string, Uint8Array>,
    hear: Hear,
  ) {
    this.close()
    this.asked = false
    const c = (this.client = await this.connect(t, meet))
    const packed = JSON.stringify(
      Object.fromEntries(Object.entries(files).map(([n, b]) => [n, Buffer.from(b).toString('base64')])),
    )
    const sent = await this.command(c, `python3 -c '${RECEIVE}'`, packed)
    if (!sent.out.startsWith('ready')) {
      this.close()
      throw new Error(`The program could not be copied. ${sent.err.trim().split('\n').at(-1) ?? ''}`.trim())
    }
    const kind = /^[a-z0-9-]*$/.test(robot) ? robot : ''
    await new Promise<void>((done, fail) =>
      c.exec(`ISLAND_ROBOT=${kind} python3 -u ~/${FOLDER}/run.py`, (e, ch) => {
        if (e) return fail(e)
        this.channel = ch
        let why: Ending = {}
        let rest = ''
        let trouble = ''
        const decoder = new TextDecoder()
        ch.on('data', (d: Buffer) => {
          // Lines that begin with \x01 are for Studio. All others are for the person.
          const lines = (rest + decoder.decode(d, { stream: true })).split(/(?<=\n)/)
          rest = lines.at(-1)?.startsWith('\x01') && !lines.at(-1)!.endsWith('\n') ? lines.pop()! : ''
          let text = ''
          for (const l of lines)
            if (l.startsWith('\x01mistake ')) why = JSON.parse(l.slice(9))
            else text += l
          if (text) hear.text(text)
        })
        ch.stderr.on('data', (d: Buffer) => ((trouble += d), hear.text(String(d))))
        ch.on('close', (code: number | null) => {
          if (!this.asked && code !== 0 && !why.message)
            why = {
              message:
                code === null
                  ? 'The connection to the computer was lost. The program there ends by itself.'
                  : trouble.trim().split('\n').at(-1) || 'The program ended with an error.',
            }
          this.close()
          hear.ended(this.asked ? {} : why)
        })
        this.beat = setInterval(() => ch.write('\x01here\n'), 1000)
        done()
      }),
    )
  }
  type(text: string) {
    this.channel?.write(text.replaceAll('\x01', ''))
  }
  /**
   * Luma-1 folds down slowly, then its motors go off. Has its own connection, so a program that hangs is no matter.
   * People press such a button many times. While one order is on its way, all of them wait for its answer.
   */
  emergency(t: Target, meet: (key: string) => void): Promise<void> {
    const robot = `${t.host}:${t.port}`
    const order = this.folding.get(robot) ?? this.fold(t, meet).finally(() => this.folding.delete(robot))
    this.folding.set(robot, order)
    return order
  }
  private async fold(t: Target, meet: (key: string) => void) {
    const c = await this.connect(t, meet)
    try {
      const r = await this.command(c, FOLD)
      if (r.code)
        throw new Error(
          `The emergency stop did not reach Luma-1. Use the switch at the robot. ${r.err.trim().split('\n').at(-1)}`,
        )
    } finally {
      c.end()
    }
  }
  /** Asks the program to end. It gets a few seconds to plant its feet and switch things off. */
  stop() {
    if (!this.channel) return
    this.asked = true
    this.channel.write('\x01stop\n')
    const c = this.client
    setTimeout(() => this.client === c && this.close(), 20_000)
  }
  private close() {
    clearInterval(this.beat)
    this.client?.end()
    this.client = this.channel = undefined
  }
}
