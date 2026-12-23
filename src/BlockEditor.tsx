import { useEffect, useRef, useState } from 'react'
import { Blockly, setJoints, starter, toolbox, toPython } from './blocks'
import { attempt, edit, get, saveAll, useData, useStream, useStudio, useTheme } from './store'
import { Dialog, Field } from './ui'

const themes = {
  futuristic: {
    workspaceBackgroundColour: '#050505',
    toolboxBackgroundColour: '#0b0b0b',
    toolboxForegroundColour: '#f2f2f2',
    flyoutBackgroundColour: '#161616',
    flyoutForegroundColour: '#b4b4b4',
    flyoutOpacity: 0.97,
    scrollbarColour: '#535353',
    insertionMarkerColour: '#ffffff',
  },
  default: {
    workspaceBackgroundColour: '#ffffff',
    toolboxBackgroundColour: '#f6f6f6',
    toolboxForegroundColour: '#1c1c1c',
    flyoutBackgroundColour: '#ececec',
    flyoutForegroundColour: '#4c4c4c',
    flyoutOpacity: 0.97,
    scrollbarColour: '#bdbdbd',
    insertionMarkerColour: '#000000',
  },
}
type Prompt = { message: string; value: string; done: (v: string | null) => void }

export default function BlockEditor() {
  const { settings, files, project, rig, profiles } = useData()
  const host = useRef<HTMLDivElement>(null)
  const space = useRef<Blockly.WorkspaceSvg | null>(null)
  const lines = useRef<Record<number, string>>({})
  const written = useRef('')
  /** How Blockly writes the file it just opened. Opening is not an edit. */
  const opened = useRef('')
  const theme = useTheme()
  const [prompt, setPrompt] = useState<Prompt | null>(null)
  const [error, setError] = useState('')
  const source = useStudio((s) => s.drafts['blocks.json']) ?? files['blocks.json']
  const line = useStream((s) => (s.frame?.robot && !s.frame.robot.done ? s.frame.robot.line : 0))
  const driving = useStudio((s) => s.driving)
  const walks = profiles.find((p) => p.id === project.profile)?.motion === 'legs'

  useEffect(() => {
    setJoints(rig)
    Blockly.dialog.setPrompt((message, value, done) => setPrompt({ message, value, done }))
    Blockly.dialog.setAlert((message) => setError(message))
    const ws = Blockly.inject(host.current!, {
      toolbox: toolbox(walks) as Blockly.utils.toolbox.ToolboxDefinition,
      renderer: 'zelos',
      media: '/blockly/',
      sounds: false,
      trashcan: true,
      grid: { spacing: 28, length: 2, colour: theme === 'default' ? '#d8d8d8' : '#2a2a2a', snap: false },
      zoom: { controls: true, wheel: false, startScale: 0.8, minScale: 0.45, maxScale: 1.6 },
      move: { wheel: true, drag: true, scrollbars: true },
      theme: Blockly.Theme.defineTheme('island-' + theme, {
        name: 'island-' + theme,
        base: Blockly.Themes.Zelos,
        componentStyles: themes[theme],
        fontStyle: { family: 'Inter Variable, sans-serif', weight: '550', size: 11 },
        blockStyles: Object.fromEntries(
          [
            ['logic_blocks', '#3f7a35'],
            ['loop_blocks', '#8a6a00'],
            ['math_blocks', '#5f5f5f'],
            ['text_blocks', '#7a5230'],
            ['variable_blocks', '#5f5f5f'],
          ].map(([k, colourPrimary]) => [
            k,
            { colourPrimary, colourSecondary: colourPrimary, colourTertiary: '#2b2b2b' },
          ]),
        ),
      }),
    })
    space.current = ws
    ws.addChangeListener(Blockly.Events.disableOrphans)
    let timer = 0
    ws.addChangeListener((e: Blockly.Events.Abstract) => {
      if (e.isUiEvent || ws.isDragging() || e.type === Blockly.Events.FINISHED_LOADING) return
      const result = toPython(ws)
      lines.current = result.blocks
      const json = JSON.stringify(Blockly.serialization.workspaces.save(ws), null, 1) + '\n'
      if (json === written.current || json === opened.current) return
      opened.current = ''
      written.current = json
      edit('blocks.json', json)
      edit(get().boot!.project.entry, result.code)
      // Blocks save themselves. There is no half-written line that could be saved by mistake.
      clearTimeout(timer)
      timer = window.setTimeout(() => {
        if (!get().saving && Object.keys(get().drafts).length) void attempt(saveAll)
      }, 900)
    })
    let shown = false
    const ro = new ResizeObserver(([box]) => {
      Blockly.svgResize(ws)
      // The editor can be built while its screen is hidden. Place the blocks once there is room.
      if (!shown && box.contentRect.width) ws.scroll(26, 26)
      shown ||= box.contentRect.width > 0
    })
    ro.observe(host.current!)
    return () => {
      clearTimeout(timer)
      ro.disconnect()
      ws.dispose()
      space.current = null
      written.current = ''
    }
  }, [settings.project, theme, rig.sha256])
  useEffect(() => {
    const ws = space.current
    if (!ws || !source || source === written.current) return
    setError('')
    try {
      written.current = source
      Blockly.serialization.workspaces.load(JSON.parse(source), ws)
      if (!ws.getBlocksByType('robot_start').length)
        Blockly.serialization.workspaces.load(JSON.parse(starter), ws)
      lines.current = toPython(ws).blocks
      opened.current = JSON.stringify(Blockly.serialization.workspaces.save(ws), null, 1) + '\n'
      ws.scroll(26, 26)
    } catch (e) {
      setError('These blocks could not be read. Your file is unchanged. ' + e)
    }
  }, [source, theme, rig.sha256])
  useEffect(() => {
    space.current?.highlightBlock((!driving && line && lines.current[line]) || null)
  }, [line, driving])
  return (
    <>
      <div ref={host} className="block-canvas" />
      {error && (
        <div className="blocks-error inline-error" role="alert">
          {error}
        </div>
      )}
      {prompt && (
        <Dialog
          title={prompt.message.replace(/:$/, '')}
          accept="OK"
          close={() => {
            prompt.done(null)
            setPrompt(null)
          }}
          submit={() => {
            prompt.done(prompt.value)
            setPrompt(null)
          }}
        >
          <Field label="Name">
            <input
              autoFocus
              value={prompt.value}
              onChange={(e) => setPrompt({ ...prompt, value: e.target.value })}
            />
          </Field>
        </Dialog>
      )}
    </>
  )
}
