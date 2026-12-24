// The place where programs are made: the program on the left, the robot on the right, Run on top.
import {
  IconAlertOctagonFilled,
  IconBlocks,
  IconChevronDown,
  IconCode,
  IconCopy,
  IconCpu,
  IconDeviceDesktop,
  IconDownload,
  IconFileExport,
  IconFilePlus,
  IconFolder,
  IconPencil,
  IconPlayerPlayFilled,
  IconPlayerStopFilled,
  IconPlus,
  IconReplace,
  IconTrash,
  IconUsb,
  IconX,
} from '@tabler/icons-react'
import { lazy, Suspense, useEffect, useState } from 'react'
import BlockEditor from '../BlockEditor.tsx'
import { Button, Dialog, Field, IconButton, Menu, type MenuItem, Splitter, Text } from '../kit.tsx'
import Lesson from '../Lesson.tsx'
import Panel from '../Panel.tsx'
import { changeBoard, enter } from '../projects.ts'
import { aim, coreOf, emergency, look, prepare, run, stop } from '../run.ts'
import Stage from '../Stage.tsx'
import { Picture } from './home.tsx'
import {
  attempt,
  boardOf,
  call,
  editFile,
  get,
  lessonOf,
  mainFile,
  note,
  save,
  set,
  useStore,
} from '../store.ts'

const CodeEditor = lazy(() => import('../CodeEditor.tsx'))

function Target() {
  const { target, ports, cores, info } = useStore()
  const board = useStore(boardOf)
  const computers = info!.settings.computers
  const port = ports.find((p) => `port:${p.address}` === target)
  const computer = computers.find((c) => `pc:${c.id}` === target)
  const items: (MenuItem | string)[] = [
    {
      text: 'Simulator',
      hint: 'On this computer. Nothing can break',
      icon: IconDeviceDesktop,
      on: target === 'sim',
      run: () => aim('sim'),
    },
  ]
  if (board?.arduino) {
    items.push('On the USB cable')
    for (const p of ports) {
      const { name, other } = look(p, board.arduino.fqbn)
      items.push({
        text: name ?? 'Unknown board',
        hint: other ? `${p.address}. This project is for the ${board.name}` : p.address,
        icon: IconUsb,
        on: target === `port:${p.address}`,
        run: () => aim(`port:${p.address}`),
      })
    }
    if (!cores?.includes(coreOf(board.arduino.fqbn)))
      items.push({
        text: `Get the tools for the ${board.name}`,
        hint: 'Needed once, from the internet, to use a real board',
        icon: IconDownload,
        run: () => void prepare(),
      })
    else if (!ports.length)
      items.push(`No board found. Plug it in, and it shows up here. ${board.arduino.plug ?? ''}`)
  }
  if (board?.language === 'python') {
    items.push('In your network')
    for (const c of computers)
      items.push({
        text: c.name,
        hint: `${c.user} at ${c.host}`,
        icon: IconCpu,
        on: target === `pc:${c.id}`,
        run: () => aim(`pc:${c.id}`),
      })
    items.push({
      text: 'Add a computer',
      hint: 'A Jetson, a Raspberry Pi or a robot',
      icon: IconPlus,
      run: () => set({ screen: 'settings' }),
    })
  }
  const I = port ? IconUsb : computer ? IconCpu : IconDeviceDesktop
  return (
    <Menu
      label="Where the program runs"
      className="framed target"
      align="right"
      items={items}
      button={
        <>
          <I size={17} stroke={1.7} aria-hidden />
          <span>
            {(port && look(port, board?.arduino?.fqbn).name) ??
              computer?.name ??
              (target === 'sim' ? 'Simulator' : target.slice(5))}
          </span>
          <IconChevronDown size={15} aria-hidden />
        </>
      }
    />
  )
}

function Rename({ onClose }: { onClose: () => void }) {
  const { path, project } = useStore((s) => s.open!)
  const [name, setName] = useState(project.name)
  const done = async () => {
    await save()
    const next = await attempt(() => call('renameProject', path, name))
    if (next)
      set((s) => ({ open: { ...s.open!, path: next, project: { ...s.open!.project, name: name.trim() } } }))
    onClose()
  }
  return (
    <Dialog
      title="Rename the project"
      onClose={onClose}
      foot={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button tone="signal" onClick={() => (name.trim() ? void done() : note('Type a name first.'))}>
            Rename
          </Button>
        </>
      }
    >
      <Field label="Name">
        <Text
          value={name}
          autoFocus
          maxLength={60}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && name.trim() && void done()}
        />
      </Field>
    </Dialog>
  )
}

function Boards({ onClose }: { onClose: () => void }) {
  const { all, open } = useStore()
  const { board, mode } = open!.project
  const language = all.boards[board]?.language
  const list = Object.entries(all.boards).filter(
    ([ref, b]) => ref !== board && (mode === 'blocks' || !language || b.language === language),
  )
  return (
    <Dialog title="Change the board" onClose={onClose}>
      <p>
        {mode === 'blocks'
          ? 'Your blocks stay. Parts move to pins that the new board can use.'
          : 'Your code stays as it is, so check the pin numbers in it.'}
      </p>
      <ul className="list pick">
        {list.map(([ref, b]) => (
          <li key={ref}>
            <button type="button" className="list-main" onClick={() => (changeBoard(ref), onClose())}>
              <span className="thumb">
                <Picture board={ref} fill />
              </span>
              <strong>{b.name}</strong>
            </button>
          </li>
        ))}
      </ul>
    </Dialog>
  )
}

function Toolbar() {
  const { open, phase, work, saved, target } = useStore()
  const luma = useStore((s) => boardOf(s)?.robot?.driver === 'luma')
  const [renaming, setRenaming] = useState(false)
  const [changing, setChanging] = useState(false)
  const project = open!.project
  const blocks = project.mode === 'blocks'
  const busy = phase === 'starting' || phase === 'stopping'
  const share = async () => {
    await save()
    const to = await attempt(() => call('shareProject', open!.path))
    if (to) note('Saved as one file. Send it to anybody who has Studio.')
  }
  const remove = async () => {
    await attempt(async () => {
      await call('deleteProject', open!.path)
      set({ open: undefined, screen: 'home' })
      note('The project is in the trash.')
    })
  }
  return (
    <header className="toolbar">
      <Menu
        label={`Project ${project.name}`}
        className="project-name"
        button={
          <>
            {blocks ? (
              <IconBlocks size={18} stroke={1.7} aria-hidden />
            ) : (
              <IconCode size={18} stroke={1.7} aria-hidden />
            )}
            <strong>{project.name}</strong>
            <IconChevronDown size={15} aria-hidden />
          </>
        }
        items={[
          { text: 'Rename', icon: IconPencil, run: () => setRenaming(true) },
          !project.lesson && {
            text: 'Change the board',
            icon: IconReplace,
            run: () => (['idle', 'over'].includes(phase) ? setChanging(true) : note('Press Stop first.')),
          },
          {
            text: 'Make a copy',
            icon: IconCopy,
            run: () => void enter(() => call('copyProject', open!.path, `${project.name} copy`)),
          },
          {
            text: 'Share as a file',
            hint: 'One .island file with everything in it',
            icon: IconFileExport,
            run: () => void share(),
          },
          {
            text: 'Show the folder',
            icon: IconFolder,
            run: () => void attempt(() => call('showProject', open!.path)),
          },
          { text: 'Move to the trash', icon: IconTrash, bad: true, run: () => void remove() },
        ]}
      />
      <span className="saved" aria-live="polite">
        {saved ? 'Saved' : 'Saving'}
      </span>
      <span className="grow" />
      <span className="work" aria-live="polite">
        {busy && <i className="spinner" />}
        {work}
      </span>
      <Target />
      {luma && target.startsWith('pc:') && (
        <Button
          icon={IconAlertOctagonFilled}
          className="emergency"
          title="Luma-1 folds down slowly, then its motors go off"
          onClick={() => void emergency()}
        >
          Emergency stop
        </Button>
      )}
      <Button
        icon={IconPlayerStopFilled}
        className="stop"
        data-live={phase === 'running' || undefined}
        title="Stop (Shift+F5)"
        onClick={() => void stop()}
      >
        Stop
      </Button>
      <Button
        tone="signal"
        icon={IconPlayerPlayFilled}
        className="run"
        title="Run (F5)"
        busy={busy}
        data-live={phase === 'running' || undefined}
        onClick={() => void run()}
      >
        {phase === 'running' ? 'Running' : phase === 'starting' ? 'Starting' : 'Run'}
      </Button>
      {renaming && <Rename onClose={() => setRenaming(false)} />}
      {changing && <Boards onClose={() => setChanging(false)} />}
    </header>
  )
}

function Files() {
  const { open, file } = useStore()
  const main = mainFile()
  const python = main.endsWith('.py')
  const names = Object.keys(open!.files).sort(
    (a, b) => Number(b === main) - Number(a === main) || a.localeCompare(b),
  )
  const [name, setName] = useState<string>()
  const add = () => {
    const full = /\.\w+$/.test(name!.trim()) ? name!.trim() : `${name!.trim()}${python ? '.py' : '.h'}`
    if (!/^[\w-]+\.\w+$/.test(full)) return note('Use letters, digits and _ for the name of a file.')
    if (names.includes(full)) return note('There is a file with this name already.')
    editFile(full, python ? '' : full.endsWith('.h') ? '#pragma once\n\n' : '')
    set({ file: full })
    setName(undefined)
  }
  return (
    <div className="files" role="tablist" aria-label="Files">
      {names.map((n) => (
        <span key={n} className="file" data-on={n === file || undefined}>
          <button type="button" role="tab" aria-selected={n === file} onClick={() => set({ file: n })}>
            {n}
          </button>
          {n !== main && (
            <IconButton
              icon={IconX}
              label={`Delete ${n}`}
              onClick={() => {
                const text = open!.files[n]
                editFile(n, undefined)
                if (file === n) set({ file: main })
                note(`${n} is deleted.`, { act: { label: 'Undo', run: () => editFile(n, text) } })
              }}
            />
          )}
        </span>
      ))}
      <IconButton icon={IconFilePlus} label="New file" onClick={() => setName('')} />
      {name !== undefined && (
        <Dialog
          title="New file"
          onClose={() => setName(undefined)}
          foot={
            <>
              <Button onClick={() => setName(undefined)}>Cancel</Button>
              <Button tone="signal" onClick={() => (name.trim() ? add() : note('Type a name first.'))}>
                Make the file
              </Button>
            </>
          }
        >
          <Field
            label="Name"
            hint={
              python
                ? 'Write “import name” in main.py to use it.'
                : 'Write #include "name.h" in main.ino to use it.'
            }
          >
            <Text
              autoFocus
              value={name}
              placeholder={python ? 'helpers.py' : 'helpers.h'}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && name.trim() && add()}
            />
          </Field>
        </Dialog>
      )}
    </div>
  )
}

const kept = (key: string, start: number) => Number(localStorage.getItem(key)) || start
export default function Program() {
  const open = useStore((s) => s.open)
  const { file, panel, problems } = useStore()
  const board = useStore(boardOf)
  const lesson = useStore(lessonOf)
  const [side, setSide] = useState(() => kept('side', innerWidth < 1440 ? 340 : 400))
  const [low, setLow] = useState(() => kept('low', 230))
  useEffect(() => localStorage.setItem('side', String(side)), [side])
  useEffect(() => localStorage.setItem('low', String(low)), [low])
  if (!open) return null
  const needs = Object.keys(open.project.packs).filter((id) => !get().all.packs[id])
  return (
    <div className="program">
      <Toolbar />
      <div className="workplace">
        {lesson && <Lesson lesson={lesson} />}
        <main className="editor">
          {needs.length > 0 && (
            <p className="banner">
              This project needs {needs.length > 1 ? 'these add-ons' : 'the add-on'} “{needs.join('”, “')}”.{' '}
              <button type="button" onClick={() => set({ screen: 'addons' })}>
                Open Add-ons
              </button>
            </p>
          )}
          {open.project.mode === 'blocks' ? (
            <BlockEditor />
          ) : (
            <>
              <Files />
              <Suspense fallback={<div className="code-box" />}>
                <CodeEditor
                  key={open.path}
                  id={open.path}
                  file={file}
                  text={open.files[file] ?? ''}
                  problems={problems}
                  onChange={(t) => editFile(get().file, t)}
                />
              </Suspense>
            </>
          )}
          {panel && (
            <Splitter value={low} min={120} max={560} onChange={setLow} label="Height of the area below" />
          )}
          <div style={{ height: panel ? low : undefined }} className="panel-place">
            <Panel />
          </div>
        </main>
        <Splitter upright value={side} min={300} max={760} onChange={setSide} label="Width of the board" />
        <div style={{ width: side }} className="stage-place">
          <Stage key={`${open.path}${board?.id}`} />
        </div>
      </div>
    </div>
  )
}
