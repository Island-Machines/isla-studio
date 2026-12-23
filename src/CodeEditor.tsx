import { useEffect, useRef } from 'react'
import * as monaco from 'monaco-editor/editor'
import 'monaco-editor/features/codicon/register'
import 'monaco-editor/features/clipboard/register'
import 'monaco-editor/features/contextmenu/register'
import 'monaco-editor/features/find/register'
import 'monaco-editor/features/hover/register'
import 'monaco-editor/features/suggest/register'
import 'monaco-editor/features/quickCommand/register'
import 'monaco-editor/features/wordOperations/register'
import 'monaco-editor/features/bracketMatching/register'
import 'monaco-editor/features/folding/register'
import 'monaco-editor/features/comment/register'
import 'monaco-editor/features/linesOperations/register'
import 'monaco-editor/features/multicursor/register'
import 'monaco-editor/languages/definitions/python/register'
import 'monaco-editor/languages/definitions/markdown/register'
import 'monaco-editor/languages/definitions/xml/register'
import 'monaco-editor/languages/definitions/yaml/register'
import 'monaco-editor/languages/definitions/rust/register'
import 'monaco-editor/languages/definitions/cpp/register'
import 'monaco-editor/languages/definitions/javascript/register'
import 'monaco-editor/languages/definitions/typescript/register'
import 'monaco-editor/languages/definitions/ini/register'
import Worker from 'monaco-editor/editor/editor.worker?worker'
import { edit, notify, useData, useStream, useStudio, useTheme } from './store'

Object.assign(self, { MonacoEnvironment: { getWorker: () => new Worker() } })
monaco.editor.defineTheme('studio-light', {
  base: 'vs',
  inherit: true,
  rules: [
    { token: 'keyword', foreground: 'b01616' },
    { token: 'number', foreground: '2f6b28' },
    { token: 'comment', foreground: '5c5c5c' },
    { token: 'string', foreground: '7a4a00' },
    { token: 'identifier', foreground: '1c1c1c' },
  ],
  colors: {
    'editor.background': '#ffffff',
    'editor.foreground': '#1c1c1c',
    'editorLineNumber.foreground': '#6a6a6a',
    'editorLineNumber.activeForeground': '#333333',
    'editorLineNumber.dimmedForeground': '#6a6a6a',
    'editorBracketHighlight.foreground1': '#8a1414',
    'editorBracketHighlight.foreground2': '#2f6b28',
    'editorBracketHighlight.foreground3': '#7a4a00',
    'editor.lineHighlightBackground': '#f3f3f3',
    'editorCursor.foreground': '#d81818',
  },
})
monaco.editor.defineTheme('studio-dark', {
  base: 'vs-dark',
  inherit: true,
  rules: [
    { token: 'keyword', foreground: 'ff4545' },
    { token: 'number', foreground: 'fafafa' },
    { token: 'string', foreground: 'c7c7c7' },
    { token: 'comment', foreground: '949494' },
    { token: 'identifier', foreground: 'efefef' },
  ],
  colors: {
    'editor.background': '#050505',
    'editor.foreground': '#f2f2f2',
    'editor.lineHighlightBackground': '#1c1c1c',
    'editorCursor.foreground': '#ff2b2b',
    'editor.selectionBackground': '#733232',
    'editorLineNumber.foreground': '#8a8a8a',
    'editorLineNumber.dimmedForeground': '#909090',
  },
})
const language: Record<string, string> = {
  py: 'python',
  rs: 'rust',
  md: 'markdown',
  cpp: 'cpp',
  hpp: 'cpp',
  h: 'cpp',
  c: 'cpp',
  xml: 'xml',
  urdf: 'xml',
  yaml: 'yaml',
  yml: 'yaml',
  json: 'javascript',
  js: 'javascript',
  ts: 'typescript',
  ini: 'ini',
  toml: 'ini',
}
function syntax(file: string) {
  return language[file.split('.').at(-1)!] ?? 'plaintext'
}
export default function CodeEditor() {
  const host = useRef<HTMLDivElement>(null)
  const editor = useRef<monaco.editor.IStandaloneCodeEditor | null>(null)
  const { settings, files, project } = useData()
  const states = useRef(new Map<string, monaco.editor.ICodeEditorViewState>())
  const models = useRef(new Map<string, monaco.editor.ITextModel>())
  const name = useStudio((s) => s.activeFile)
  const code = useStudio((s) => s.drafts[name]) ?? files[name] ?? ''
  const theme = useTheme() === 'default' ? 'studio-light' : 'studio-dark'
  const locked = name === project.entry && 'blocks.json' in files
  const line = useStream((s) => (s.frame?.robot && !s.frame.robot.done ? s.frame.robot.line : 0))
  const running = useStudio((s) => !s.driving && name === project.entry)
  useEffect(() => {
    const key = settings.project + '/' + name
    const model =
      models.current.get(name) ?? monaco.editor.createModel(code, syntax(name), monaco.Uri.file(key))
    models.current.set(name, model)
    const view = monaco.editor.create(host.current!, {
      model,
      theme,
      automaticLayout: true,
      fontSize: settings.font_size,
      fontFamily: '"JetBrains Mono Variable",monospace',
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      lineNumbersMinChars: 3,
      padding: { top: 18, bottom: 18 },
      lineDecorationsWidth: 14,
      lineHeight: 1.6,
      renderLineHighlight: 'line',
      tabSize: 4,
      wordWrap: 'on',
      smoothScrolling: true,
      stickyScroll: { enabled: false },
      bracketPairColorization: { enabled: false },
      guides: { indentation: false },
      overviewRulerLanes: 0,
      scrollbar: { verticalScrollbarSize: 10, horizontalScrollbarSize: 10 },
    })
    view.onDidAttemptReadOnlyEdit(() =>
      notify('Your blocks write this file. Change the blocks, or press Edit as Python.'),
    )
    const previous = states.current.get(key)
    if (previous) view.restoreViewState(previous)
    const listener = model.onDidChangeContent(() => edit(name, model.getValue()))
    editor.current = view
    return () => {
      const state = view.saveViewState()
      if (state) states.current.set(key, state)
      listener.dispose()
      view.dispose()
      editor.current = null
    }
  }, [settings.project, name])
  // Keep the model's undo history on file switches. Removed files and closed
  // projects release all models, including their history, immediately.
  useEffect(() => {
    for (const [key, m] of models.current) {
      if (!(key in files)) {
        m.dispose()
        models.current.delete(key)
        states.current.delete(settings.project + '/' + key)
      }
    }
  }, [files, settings.project])
  useEffect(
    () => () => {
      for (const m of models.current.values()) m.dispose()
      models.current.clear()
      states.current.clear()
    },
    [settings.project],
  )
  useEffect(() => {
    editor.current?.updateOptions({ fontSize: settings.font_size, theme, readOnly: locked })
  }, [settings.font_size, theme, locked, name])
  useEffect(() => {
    if (!running || !line || !editor.current) return
    const marks = editor.current.createDecorationsCollection([
      { range: new monaco.Range(line, 1, line, 1), options: { isWholeLine: true, className: 'active-line' } },
    ])
    editor.current.revealLineInCenterIfOutsideViewport(line)
    return () => marks.clear()
  }, [line, running])
  useEffect(() => {
    const view = editor.current
    if (view && view.getValue() !== code) view.setValue(code)
  }, [code])
  return <div ref={host} className="code-surface" />
}
export function SourceDiff({ before, after, file }: { before: string; after: string; file: string }) {
  const host = useRef<HTMLDivElement>(null)
  const theme = useTheme() === 'default' ? 'studio-light' : 'studio-dark'
  useEffect(() => {
    const language = syntax(file)
    const a = monaco.editor.createModel(before, language)
    const b = monaco.editor.createModel(after, language)
    const view = monaco.editor.createDiffEditor(host.current!, {
      theme,
      automaticLayout: true,
      readOnly: true,
      originalEditable: false,
      fontSize: 14,
      fontFamily: '"JetBrains Mono Variable",monospace',
      minimap: { enabled: false },
      renderSideBySide: true,
      renderSideBySideInlineBreakpoint: 760,
      scrollBeyondLastLine: false,
      lineNumbersMinChars: 3,
      wordWrap: 'on',
      diffWordWrap: 'on',
      ignoreTrimWhitespace: false,
      renderMarginRevertIcon: false,
      renderGutterMenu: false,
    })
    view.setModel({ original: a, modified: b })
    return () => {
      view.dispose()
      a.dispose()
      b.dispose()
    }
  }, [file, before, after, theme])
  return <div className="code-surface source-diff" ref={host} />
}
