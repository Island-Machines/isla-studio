import { IconBlocks, IconHome, IconPuzzle, IconSchool, IconSettings, IconX } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import type { Preview } from '../shared/api.ts'
import { Button, Dialog, Field, type Icon, IconButton, Text } from './kit.tsx'
import { check, listen, run, stop } from './run.ts'
import Addons, { Import } from './screens/addons.tsx'
import Home from './screens/home.tsx'
import Learn from './screens/learn.tsx'
import Program from './screens/program.tsx'
import Settings from './screens/settings.tsx'
import { attempt, call, forget, get, learnInfo, note, save, type Screen, set, useStore } from './store.ts'

const places: [Screen, string, Icon][] = [
  ['home', 'Home', IconHome],
  ['program', 'Program', IconBlocks],
  ['learn', 'Learn', IconSchool],
  ['addons', 'Add-ons', IconPuzzle],
  ['settings', 'Settings', IconSettings],
]
function Rail() {
  const { screen, open } = useStore()
  return (
    <nav className="rail" aria-label="Main">
      {places.map(([id, text, I]) => (
        <span key={id} style={{ display: 'contents' }}>
          {id === 'settings' && <span className="space" />}
          <button
            type="button"
            aria-current={screen === id ? 'page' : undefined}
            onClick={() =>
              id === 'program' && !open
                ? (set({ screen: 'home' }), note('Open a project, or start a new one.'))
                : set({ screen: id })
            }
          >
            <I size={22} stroke={1.5} aria-hidden />
            {text}
          </button>
        </span>
      ))}
    </nav>
  )
}
/** Short messages. A popover, so that they are above an open dialog too. */
function Notes() {
  const notes = useStore((s) => s.notes)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!box.current) return
    box.current.hidePopover()
    if (notes.length) box.current.showPopover()
  }, [notes])
  return (
    <div ref={box} popover="manual" className="notes" role="status">
      {notes.map((n) => (
        <div key={n.id} className={`note ${n.bad ? 'bad' : ''}`}>
          <p>{n.text}</p>
          {n.act && (
            <Button
              tone="quiet"
              onClick={() => {
                forget(n.id)
                n.act!.run()
              }}
            >
              {n.act.label}
            </Button>
          )}
          <IconButton icon={IconX} label="Close this message" onClick={() => forget(n.id)} />
        </div>
      ))}
    </div>
  )
}
/** Questions that come from somewhere deeper than a button */
function Questions() {
  const { prompt, password, install } = useStore()
  const [text, setText] = useState('')
  useEffect(() => setText(prompt?.value ?? ''), [prompt, password])
  if (prompt) {
    const answer = (v?: string) => {
      set({ prompt: undefined })
      prompt.answer(v)
    }
    const ok = () => answer(prompt.value === undefined ? '' : text.trim() || undefined)
    return (
      <Dialog
        title={prompt.title}
        onClose={() => answer()}
        foot={
          <>
            <Button onClick={() => answer()}>Cancel</Button>
            <Button tone="signal" onClick={ok}>
              OK
            </Button>
          </>
        }
      >
        {prompt.value !== undefined && (
          <Text
            autoFocus
            value={text}
            aria-label={prompt.title}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && ok()}
          />
        )}
      </Dialog>
    )
  }
  if (password)
    return (
      <Dialog
        title={`Password for ${password.name}`}
        onClose={() => password.answer()}
        foot={
          <>
            <Button onClick={() => password.answer()}>Cancel</Button>
            <Button tone="signal" onClick={() => password.answer(text)}>
              Connect
            </Button>
          </>
        }
      >
        <Field label="Password" hint="Studio remembers it until you close the window.">
          <Text
            type="password"
            autoFocus
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && password.answer(text)}
          />
        </Field>
      </Dialog>
    )
  if (install)
    return (
      <Dialog
        title="Get the Arduino tools?"
        onClose={() => install(false)}
        foot={
          <>
            <Button onClick={() => install(false)}>Not now</Button>
            <Button tone="signal" onClick={() => install(true)}>
              Download
            </Button>
          </>
        }
      >
        <p>
          To compile C++ and to upload to a board, Studio uses the official arduino-cli. It comes from
          Arduino, about 15 MB. Studio checks its fingerprint and keeps it in its own folder.
        </p>
      </Dialog>
    )
  return null
}

export default function App() {
  const { info, screen } = useStore()
  const [failed, setFailed] = useState('')
  const [drop, setDrop] = useState(false)
  const [preview, setPreview] = useState<Preview>()
  useEffect(() => {
    listen()
    call('info').then(learnInfo, (e) => setFailed((e as Error).message))
    void call('watchPorts')
    const keys = (e: KeyboardEvent) => {
      const ctrl = e.ctrlKey || e.metaKey
      const act =
        e.key === 'F5'
          ? e.shiftKey
            ? stop
            : run
          : ctrl && e.key === 'Enter'
            ? run
            : ctrl && e.key === '.'
              ? stop
              : ctrl && e.key.toLowerCase() === 'r'
                ? check
                : undefined
      if (ctrl && e.key.toLowerCase() === 's') {
        e.preventDefault()
        if (get().open) void save().then(() => note('Saved. Studio also does this by itself.'))
      } else if (act && get().open) {
        e.preventDefault()
        set({ screen: 'program' })
        void act()
      }
    }
    // Somebody may have changed the files in another program.
    const back = async () => {
      const { open, saved } = get()
      if (!open || !saved) return
      const now = await call('openProject', open.path).catch(() => undefined)
      if (now && get().open === open && JSON.stringify(now.files) !== JSON.stringify(open.files)) {
        set({ open: { ...now, path: open.path } })
        note('Another program changed the files of this project. You see the new version.')
      }
    }
    const leave = () => void save()
    addEventListener('keydown', keys)
    addEventListener('focus', back)
    addEventListener('beforeunload', leave)
    return () => {
      removeEventListener('keydown', keys)
      removeEventListener('focus', back)
      removeEventListener('beforeunload', leave)
    }
  }, [])
  if (failed) return <p className="page">Studio could not start. {failed}</p>
  if (!info) return null
  return (
    <div
      className="app"
      onDragOver={(e) => {
        if (![...e.dataTransfer.types].includes('Files')) return
        e.preventDefault()
        setDrop(true)
      }}
      onDragLeave={(e) => !e.relatedTarget && setDrop(false)}
      onDrop={(e) => {
        const file = e.dataTransfer.files[0]
        if (!file) return
        e.preventDefault()
        setDrop(false)
        void attempt(() => call('readDropped', window.island.pathOf(file))).then(setPreview)
      }}
    >
      <Rail />
      <div className="screen">
        {screen === 'home' ? (
          <Home />
        ) : screen === 'learn' ? (
          <Learn />
        ) : screen === 'addons' ? (
          <Addons />
        ) : screen === 'settings' ? (
          <Settings />
        ) : (
          <Program />
        )}
      </div>
      <Notes />
      <Questions />
      {preview && <Import preview={preview} onClose={() => setPreview(undefined)} />}
      {drop && (
        <div className="drop">
          <h2>Drop an add-on here</h2>
        </div>
      )}
    </div>
  )
}
