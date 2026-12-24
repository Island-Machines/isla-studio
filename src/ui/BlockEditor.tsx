import {
  IconArrowBackUp,
  IconArrowForwardUp,
  IconFocusCentered,
  IconSearch,
  IconZoomIn,
  IconZoomOut,
} from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import {
  Blockly,
  define,
  defineMissing,
  find,
  Flyout,
  myBlocksMenu,
  PartField,
  serialize,
  themes,
  toolbox,
  variablesMenu,
} from './blocks.ts'
import { IconButton } from './kit.tsx'
import { light } from './run.ts'
import { renamed } from './Stage.tsx'
import { BLOCKS, blocksOf, boardOf, editFile, get, note, set, useStore } from './store.ts'
import { useDark } from './theme.ts'

let workspace: Blockly.WorkspaceSvg | undefined
const partFields = (ws: Blockly.WorkspaceSvg) =>
  ws.getAllBlocks(false).flatMap((b) => [...b.getFields()].filter((f) => f instanceof PartField))
/** Shows a block in the middle of the editor and marks it. */
export function goTo(block: string) {
  const b = workspace?.getBlockById(block)
  if (!b) return
  workspace!.centerOnBlock(block)
  Blockly.common.setSelected(b as Blockly.BlockSvg)
}

const SCALE = 0.8
function undo(redo: boolean) {
  const stack = redo ? workspace?.getRedoStack() : workspace?.getUndoStack()
  if (stack?.length) workspace!.undo(redo)
  else note(redo ? 'There is nothing to do again.' : 'There is nothing to undo.')
}
/** The corner where programs begin stays where it is. */
const zoom = (way: 1 | -1) =>
  workspace?.zoom((workspace.getMetricsManager().getToolboxMetrics().width ?? 0) + 40, 40, way)
/** Shows the whole program, but never larger than normal. */
function showAll() {
  workspace?.zoomToFit()
  if (workspace && workspace.getScale() > SCALE) {
    workspace.setScale(SCALE)
    workspace.scrollCenter()
  }
}

export default function BlockEditor() {
  const box = useRef<HTMLDivElement>(null)
  const path = useStore((s) => s.open!.path)
  const ref = useStore((s) => s.open!.project.board)
  const parts = useStore((s) => s.open!.project.parts)
  const all = useStore((s) => s.all)
  const dark = useDark()
  const [words, setWords] = useState('')

  useEffect(() => {
    define(all, boardOf())
    const saved = blocksOf()
    defineMissing(saved, all)
    const ws = Blockly.inject(box.current!, {
      toolbox: toolbox(all, ref),
      renderer: 'island',
      theme: themes[dark ? 'dark' : 'light'],
      media: '/vendor/blockly/',
      plugins: { flyoutsVerticalToolbox: Flyout },
      sounds: false,
      trashcan: true,
      zoom: { controls: false, wheel: false, startScale: SCALE, minScale: 0.35, maxScale: 1.6 },
      move: { wheel: true, drag: true, scrollbars: true },
      grid: { spacing: 28, length: 2, colour: dark ? '#262626' : '#D0D0CC', snap: false },
    })
    workspace = ws
    ws.registerToolboxCategoryCallback('VARIABLES', variablesMenu)
    ws.registerToolboxCategoryCallback('PROCEDURE', myBlocksMenu)
    ws.registerButtonCallback('makeVariable', () => Blockly.Variables.createVariableButtonHandler(ws))
    Blockly.serialization.workspaces.load(saved, ws, { recordUndo: false })
    // Every program has exactly one start, and nobody can lose it.
    let start = ws.getTopBlocks(false).find((b) => b.type === 'core/start')
    if (!start && Blockly.Blocks['core/start']) {
      start = Blockly.serialization.blocks.append(
        { type: 'core/start', x: 48, y: 40 },
        ws,
      ) as Blockly.BlockSvg
    }
    start?.setDeletable(false)
    // Programs written by hand have no ids yet. Without them no block could light up or be found.
    let last = serialize(ws)
    if (JSON.stringify(blocksOf()) !== JSON.stringify(JSON.parse(last))) editFile(BLOCKS, last)

    ws.addChangeListener(Blockly.Events.disableOrphans)
    ws.addChangeListener((e) => {
      if (e.type === Blockly.Events.SELECTED)
        set({ block: (e as Blockly.Events.Selected).newElementId ?? undefined })
      if (e.type === Blockly.Events.BLOCK_CREATE)
        for (const id of (e as Blockly.Events.BlockCreate).ids ?? [])
          for (const f of ws.getBlockById(id)?.getFields() ?? []) if (f instanceof PartField) f.connect()
      if (e.isUiEvent || ws.isDragging()) return
      const now = serialize(ws)
      if (now === last) return
      last = now
      editFile(BLOCKS, now)
    })
    light.block = (id) => ws.highlightBlock(id ?? null)
    renamed.hear = (from, to) => {
      for (const f of partFields(ws)) if (f.getValue() === from) f.setValue(to)
    }
    const watch = new ResizeObserver(() => Blockly.svgResize(ws))
    watch.observe(box.current!)
    return () => {
      watch.disconnect()
      light.block = () => {}
      renamed.hear = () => {}
      workspace = undefined
      ws.dispose()
    }
    // The theme changes below, without building everything again.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, ref, all])
  useEffect(() => workspace?.setTheme(themes[dark ? 'dark' : 'light']), [dark])
  useEffect(() => {
    if (workspace) for (const f of partFields(workspace)) f.refresh()
  }, [parts])

  const search = (text: string) => {
    setWords(text)
    const bar = workspace?.getToolbox() as Blockly.Toolbox | undefined
    bar?.clearSelection()
    const flyout = bar?.getFlyout()
    if (!text.trim()) return flyout?.hide()
    const found = find(get().all, ref, text)
    flyout?.show(
      found.length
        ? (found as Blockly.utils.toolbox.FlyoutDefinition)
        : [{ kind: 'label', text: 'No block has these words.' }],
    )
  }
  return (
    <div className="blocks">
      <label className="finder">
        <IconSearch size={16} stroke={1.8} aria-hidden />
        <input
          type="search"
          value={words}
          placeholder="Find a block"
          aria-label="Find a block"
          onChange={(e) => search(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && search('')}
        />
      </label>
      <div ref={box} className="blocks-box" />
      <div className="blocks-tools" role="toolbar" aria-label="Editor">
        <IconButton icon={IconArrowBackUp} label="Undo (Ctrl+Z)" onClick={() => undo(false)} />
        <IconButton icon={IconArrowForwardUp} label="Redo (Ctrl+Shift+Z)" onClick={() => undo(true)} />
        <IconButton icon={IconZoomOut} label="Smaller" onClick={() => zoom(-1)} />
        <IconButton icon={IconZoomIn} label="Larger" onClick={() => zoom(1)} />
        <IconButton icon={IconFocusCentered} label="Show the whole program" onClick={showAll} />
      </div>
    </div>
  )
}
