import { IconCpu, IconDownload, IconExternalLink, IconPlus, IconTrash } from '@tabler/icons-react'
import { useEffect, useState } from 'react'
import type { Computer } from '../../shared/api.ts'
import { Button, Dialog, Empty, Field, IconButton, Segments, Select, Text } from '../kit.tsx'
import { password } from '../run.ts'
import { attempt, call, change, note, set, useStore } from '../store.ts'

function ComputerDialog({ computer, onClose }: { computer?: Computer; onClose: () => void }) {
  const [can, setCan] = useState<boolean>()
  useEffect(() => void call('canKeepPasswords').then(setCan), [])
  const [c, setC] = useState(
    computer ?? { id: crypto.randomUUID(), name: '', host: '192.168.55.1', port: 22, user: '', saved: false },
  )
  const [word, setWord] = useState('')
  const [keep, setKeep] = useState(computer?.saved ?? false)
  const done = async () => {
    if (!c.host.trim() || !c.user.trim()) return note('Type the address and the user name.')
    const settings = await attempt(() =>
      call(
        'saveComputer',
        { id: c.id, name: c.name.trim(), host: c.host.trim(), port: c.port, user: c.user.trim() },
        keep ? word || undefined : '',
      ),
    )
    if (!settings) return
    set((s) => ({ info: { ...s.info!, settings } }))
    onClose()
  }
  return (
    <Dialog
      title={computer ? computer.name : 'Add a computer'}
      onClose={onClose}
      foot={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button tone="signal" onClick={() => void done()}>
            Save
          </Button>
        </>
      }
    >
      <p>
        A Jetson, a Raspberry Pi or a robot that runs Linux, with SSH switched on and Python 3.9 or newer.
      </p>
      <Field label="Name">
        <Text
          autoFocus
          value={c.name}
          placeholder="Jetson on my desk"
          maxLength={60}
          onChange={(e) => setC({ ...c, name: e.target.value })}
        />
      </Field>
      <div className="row even">
        <Field label="Address" hint="A Jetson on a USB cable is always at 192.168.55.1.">
          <Text value={c.host} onChange={(e) => setC({ ...c, host: e.target.value })} />
        </Field>
        <Field label="Port">
          <Text type="number" value={c.port} onChange={(e) => setC({ ...c, port: e.target.valueAsNumber })} />
        </Field>
      </div>
      <Field label="User name">
        <Text value={c.user} onChange={(e) => setC({ ...c, user: e.target.value })} />
      </Field>
      {can ? (
        <>
          <label className="check">
            <input type="checkbox" checked={keep} onChange={(e) => setKeep(e.target.checked)} />
            Remember the password, locked with this computer's key ring
          </label>
          {keep && (
            <Field
              label="Password"
              hint={computer?.saved ? 'Leave it empty to keep the one that is saved.' : undefined}
            >
              <Text type="password" value={word} onChange={(e) => setWord(e.target.value)} />
            </Field>
          )}
        </>
      ) : can === undefined ? null : (
        <p className="dim">
          Studio asks for the password when you press Run, because this computer has no key ring to lock it
          in.
        </p>
      )}
    </Dialog>
  )
}

function Computers() {
  const list = useStore((s) => s.info!.settings.computers)
  const [open, setOpen] = useState<Computer | 'new'>()
  const [busy, setBusy] = useState('')
  const test = async (c: Computer) => {
    const word = await password(c.id)
    if (word === undefined) return
    setBusy(c.id)
    const found = await attempt(() => call('testComputer', c.id, word))
    setBusy('')
    if (found) note(`Connected. ${found}.`)
  }
  return (
    <section>
      <h2>Computers and robots</h2>
      <p>Programs in Python run on these over your network or a USB cable.</p>
      {list.length > 0 ? (
        <ul className="list">
          {list.map((c) => (
            <li key={c.id}>
              <button type="button" className="list-main" onClick={() => setOpen(c)}>
                <IconCpu size={19} stroke={1.6} aria-hidden />
                <strong>{c.name}</strong>
                <span>
                  {c.user} at {c.host}
                </span>
              </button>
              <Button busy={busy === c.id} onClick={() => void test(c)}>
                Test
              </Button>
              <IconButton
                icon={IconTrash}
                label={`Remove ${c.name}`}
                onClick={() =>
                  void attempt(() => call('removeComputer', c.id)).then(
                    (settings) => settings && set((s) => ({ info: { ...s.info!, settings } })),
                  )
                }
              />
            </li>
          ))}
        </ul>
      ) : (
        <Empty title="None yet">
          Everything for a Jetson, a Raspberry Pi and Luma-1 works in the simulator too. Add the real one when
          you have it.
        </Empty>
      )}
      <Button icon={IconPlus} onClick={() => setOpen('new')}>
        Add a computer
      </Button>
      {open && (
        <ComputerDialog computer={open === 'new' ? undefined : open} onClose={() => setOpen(undefined)} />
      )}
    </section>
  )
}

export default function Settings() {
  const { info } = useStore()
  const { settings: s } = info!
  const [tools, setTools] = useState<{ path: string; version: string } | null>()
  const [busy, setBusy] = useState(false)
  const [urls, setUrls] = useState(s.boardUrls.join('\n'))
  useEffect(() => void call('arduino').then((t) => setTools(t ?? null)), [])
  const install = async () => {
    setBusy(true)
    const t = await attempt(() => call('installArduino'))
    if (t) {
      setTools(t)
      void call('watchPorts')
    }
    setBusy(false)
  }
  return (
    <div className="page settings">
      <header>
        <h1>Settings</h1>
      </header>
      <section>
        <h2>Look</h2>
        <div className="row">
          <Segments
            label="Colours"
            value={s.theme}
            onChange={(theme) => void change({ theme })}
            options={[
              { value: 'system', text: 'Like this computer' },
              { value: 'light', text: 'Light' },
              { value: 'dark', text: 'Dark' },
            ]}
          />
          <Select
            aria-label="Size of the code"
            value={String(s.textSize)}
            onChange={(v) => void change({ textSize: Number(v) })}
            options={[12, 13, 14, 15, 16, 18, 20, 24].map((n) => ({
              value: String(n),
              text: `Code size ${n}`,
            }))}
          />
        </div>
      </section>
      <Computers />
      <section>
        <h2>Arduino tools</h2>
        {tools ? (
          <p>
            arduino-cli {tools.version} is ready. <code>{tools.path}</code>
          </p>
        ) : tools === null ? (
          <>
            <p>
              Studio needs the official arduino-cli to compile C++ and to upload to a board. Blocks run in the
              simulator without it. The download comes from Arduino, about 15 MB, and Studio checks its
              fingerprint.
            </p>
            <Button icon={IconDownload} busy={busy} onClick={() => void install()}>
              Get the Arduino tools
            </Button>
          </>
        ) : (
          <p className="dim">Looking for the Arduino tools</p>
        )}
        <Field
          label="Addresses for boards of other makers"
          hint="One in each line. The maker of a board tells you its “Boards Manager URL”."
        >
          <textarea
            className="input"
            rows={3}
            spellCheck={false}
            value={urls}
            onChange={(e) => setUrls(e.target.value)}
            onBlur={() =>
              urls !== s.boardUrls.join('\n') &&
              void change({
                boardUrls: urls
                  .split('\n')
                  .map((u) => u.trim())
                  .filter(Boolean),
              })
            }
          />
        </Field>
      </section>
      <section>
        <h2>About</h2>
        <p>
          Island Studio {info!.version}, made by Island Machines. Free and open source under the MIT license.
          Your projects are in <code>{info!.folder}</code>.
        </p>
        <div className="row">
          <Button
            icon={IconExternalLink}
            onClick={() =>
              void call('link', 'https://github.com/Island-Machines/island-studio/blob/main/docs/tutorial.md')
            }
          >
            Tutorial
          </Button>
          <Button
            icon={IconExternalLink}
            onClick={() => void call('link', 'https://github.com/Island-Machines/island-studio')}
          >
            Source code
          </Button>
        </div>
      </section>
    </div>
  )
}
