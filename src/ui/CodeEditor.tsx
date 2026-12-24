import * as monaco from 'monaco-editor'
import EditorWorker from 'monaco-editor/editor/editor.worker?worker'
import JsonWorker from 'monaco-editor/language/json/json.worker?worker'
import { useEffect, useRef } from 'react'
import type { Problem } from '../shared/generate.ts'
import { useStore } from './store.ts'
import { useDark } from './theme.ts'
import { arduino, arduinoKinds, kindOf, offers, python, type Word } from './words.ts'

globalThis.MonacoEnvironment = {
  getWorker: (_, label) => (label === 'json' ? new JsonWorker() : new EditorWorker()),
}

// Words have the colours of the blocks: orange decides, green is true or false, yellow counts, brown is text.
const colours = (dark: boolean) => {
  const c = dark
    ? {
        keyword: 'FF8A3D',
        type: 'FF6B6B',
        number: 'F2B705',
        text: 'D9A066',
        comment: '8A8A8A',
        name: 'F2F2F2',
      }
    : {
        keyword: 'A34100',
        type: 'B01218',
        number: '7A5B00',
        text: '7B4B2A',
        comment: '5F5F5F',
        name: '121212',
      }
  return [
    { token: '', foreground: c.name },
    ...['keyword', 'keyword.directive', 'tag'].map((token) => ({ token, foreground: c.keyword })),
    ...[
      'type',
      'keyword.int',
      'keyword.float',
      'keyword.void',
      'keyword.bool',
      'keyword.long',
      'keyword.const',
    ].map((token) => ({ token, foreground: c.type })),
    ...['number', 'number.hex', 'number.float', 'constant'].map((token) => ({ token, foreground: c.number })),
    ...['string', 'string.escape', 'string.key.json', 'string.value.json', 'string.include.identifier'].map(
      (token) => ({ token, foreground: c.text }),
    ),
    ...['comment', 'comment.doc'].map((token) => ({ token, foreground: c.comment })),
    { token: 'delimiter', foreground: dark ? 'B4B4B4' : '3B3B3B' },
  ]
}
const quiet = (colour: string) =>
  Object.fromEntries(
    ['method', 'function', 'keyword', 'text', 'variable', 'property', 'value', 'snippet', 'module'].map(
      (kind) => [`symbolIcon.${kind}Foreground`, colour],
    ),
  )
for (const dark of [true, false])
  monaco.editor.defineTheme(dark ? 'island-dark' : 'island-light', {
    base: dark ? 'vs-dark' : 'vs',
    inherit: true,
    rules: colours(dark),
    colors: dark
      ? {
          ...quiet('#B4B4B4'),
          'editor.background': '#0A0A0A',
          'editor.foreground': '#F2F2F2',
          'editorLineNumber.foreground': '#6E6E6E',
          'editorLineNumber.activeForeground': '#F2F2F2',
          'editor.lineHighlightBackground': '#141414',
          'editor.lineHighlightBorder': '#00000000',
          'editorCursor.foreground': '#FF2B2B',
          'editor.selectionBackground': '#5A1414',
          'editor.inactiveSelectionBackground': '#2A1212',
          'editorWidget.background': '#141414',
          'editorWidget.border': '#3A3A3A',
          'editorSuggestWidget.selectedBackground': '#2A2A2A',
          'editorSuggestWidget.highlightForeground': '#FF6B6B',
          'editorSuggestWidget.focusHighlightForeground': '#FF6B6B',
          'editorBracketMatch.border': '#8A8A8A',
          'editorBracketMatch.background': '#2A2A2A',
          'editorIndentGuide.background1': '#1F1F1F',
          'editorIndentGuide.activeBackground1': '#3A3A3A',
          focusBorder: '#FF2B2B',
          'editorLink.activeForeground': '#F2F2F2',
          'inputOption.activeBorder': '#FF2B2B',
          'progressBar.background': '#FF2B2B',
          'list.highlightForeground': '#FF6B6B',
          'editor.findMatchBackground': '#7A4A00',
          'editor.findMatchHighlightBackground': '#4A3000',
        }
      : {
          ...quiet('#3B3B3B'),
          'editor.background': '#FAFAF8',
          'editor.foreground': '#121212',
          'editorLineNumber.foreground': '#767676',
          'editorLineNumber.activeForeground': '#121212',
          'editor.lineHighlightBackground': '#F0F0ED',
          'editor.lineHighlightBorder': '#00000000',
          'editorCursor.foreground': '#C8161B',
          'editor.selectionBackground': '#F5C9C9',
          'editor.inactiveSelectionBackground': '#F9E2E2',
          'editorWidget.background': '#FFFFFF',
          'editorWidget.border': '#C2C2BE',
          'editorSuggestWidget.selectedBackground': '#EAEAE7',
          'editorSuggestWidget.selectedForeground': '#121212',
          'editorSuggestWidget.highlightForeground': '#C8161B',
          'editorSuggestWidget.focusHighlightForeground': '#C8161B',
          focusBorder: '#C8161B',
          'editorLink.activeForeground': '#121212',
          'inputOption.activeBorder': '#C8161B',
          'list.highlightForeground': '#C8161B',
        },
  })
const languages: Record<string, string> = {
  ino: 'cpp',
  h: 'cpp',
  hpp: 'cpp',
  c: 'cpp',
  cpp: 'cpp',
  cc: 'cpp',
  py: 'python',
  json: 'json',
  md: 'markdown',
}
const languageOf = (file: string) => languages[file.split('.').pop() ?? ''] ?? 'plaintext'
interface Offer {
  words: Word[]
  kinds: Record<string, Word[]>
}
/** What the island library offers. Its two files are the ones the simulator runs. */
let island: Promise<Offer> | undefined
const library = () =>
  (island ??= Promise.all(
    ['__init__', 'robots'].map((n) => fetch(`/python/island/${n}.py`).then((r) => r.text())),
  ).then(([all, robots]) => {
    const { words, kinds } = offers(all)
    return {
      words: [...words, ...python, ['robot', 'robot', 'The robot of this project, such as Luma-1'] as Word],
      kinds: { ...kinds, robot: offers(robots).kinds.Luma },
    }
  }))
const sources: [string, () => Promise<Offer>][] = [
  ['cpp', async () => ({ words: arduino, kinds: arduinoKinds })],
  ['python', library],
]
for (const [language, source] of sources)
  monaco.languages.registerCompletionItemProvider(language, {
    triggerCharacters: ['.'],
    async provideCompletionItems(model, at) {
      const word = model.getWordUntilPosition(at)
      const before = /([\w.]*)$/.exec(model.getLineContent(at.lineNumber).slice(0, word.startColumn - 1))![1]
      const { words, kinds } = await source()
      const owner = /^(\w+)\.$/.exec(before)?.[1]
      const own = owner && (kinds[owner] ?? kinds[kindOf(owner, model.getValue())])
      return {
        suggestions: (own || words).map(([label, insertText, documentation]) => ({
          label,
          insertText,
          documentation,
          detail: documentation,
          range: {
            startLineNumber: at.lineNumber,
            endLineNumber: at.lineNumber,
            startColumn: word.startColumn - (own ? 0 : before.length),
            endColumn: word.endColumn,
          },
          kind: monaco.languages.CompletionItemKind[own ? 'Method' : 'Function'],
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
        })),
      }
    },
  })

interface Props {
  /** Files with the same key keep their place and their undo steps */
  id: string
  file: string
  text: string
  onChange?: (text: string) => void
  problems?: Problem[]
  /** Lines to light up, counted from 1 */
  marked?: number[]
  schema?: object
}
let editor: monaco.editor.IStandaloneCodeEditor | undefined
/** Puts the cursor on a line of the open file. */
export function goToLine(line: number, column = 1) {
  editor?.revealLineInCenter(line)
  editor?.setPosition({ lineNumber: line, column })
  editor?.focus()
}
const places = new Map<string, monaco.editor.ICodeEditorViewState | null>()
// The files of a project keep their undo steps until another project opens.
useStore.subscribe((s, before) => {
  if (s.open?.path !== before.open?.path) monaco.editor.getModels().forEach((m) => m.dispose())
})

export default function CodeEditor({ id, file, text, onChange, problems, marked, schema }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const mine = useRef<monaco.editor.IStandaloneCodeEditor>(null)
  const change = useRef(onChange)
  change.current = onChange
  const size = useStore((s) => s.info?.settings.textSize ?? 14)
  const dark = useDark()
  const uri = monaco.Uri.parse(`island://${encodeURIComponent(id)}/${encodeURI(file)}`)
  const key = uri.toString()

  useEffect(() => {
    const e = monaco.editor.create(box.current!, {
      model: null,
      automaticLayout: true,
      readOnly: !change.current,
      domReadOnly: !change.current,
      minimap: { enabled: false },
      fontFamily: '"JetBrains Mono Variable", monospace',
      fontLigatures: false,
      lineNumbersMinChars: 3,
      padding: { top: 14, bottom: 14 },
      scrollBeyondLastLine: false,
      renderLineHighlight: change.current ? 'line' : 'none',
      overviewRulerLanes: 0,
      stickyScroll: { enabled: false },
      tabSize: file.endsWith('.py') ? 4 : 2,
      fixedOverflowWidgets: true,
      wordBasedSuggestions: 'currentDocument',
      bracketPairColorization: { enabled: false },
      occurrencesHighlight: 'off',
      unicodeHighlight: { ambiguousCharacters: false },
      scrollbar: { verticalScrollbarSize: 10, horizontalScrollbarSize: 10 },
    })
    mine.current = e
    if (change.current) editor = e
    const listen = e.onDidChangeModelContent((ev) => !ev.isFlush && change.current?.(e.getValue()))
    return () => {
      listen.dispose()
      if (editor === e) editor = undefined
      e.dispose()
    }
  }, [])
  useEffect(() => {
    const e = mine.current!
    const model = monaco.editor.getModel(uri) ?? monaco.editor.createModel(text, languageOf(file), uri)
    model.updateOptions({
      bracketColorizationOptions: { enabled: false, independentColorPoolPerBracketType: false },
    })
    if (schema)
      monaco.json.jsonDefaults.setDiagnosticsOptions({
        validate: true,
        schemas: [{ uri: 'pack', fileMatch: [key], schema }],
      })
    e.setModel(model)
    e.restoreViewState(places.get(key) ?? null)
    return () => void places.set(key, e.saveViewState())
  }, [key])
  useEffect(() => {
    // Only when the text changed somewhere else: typing must never jump.
    const model = monaco.editor.getModel(uri)
    if (model && model.getValue() !== text)
      model.pushEditOperations([], [{ range: model.getFullModelRange(), text }], () => null)
  }, [key, text])
  useEffect(() => mine.current?.updateOptions({ fontSize: size, lineHeight: Math.round(size * 1.6) }), [size])
  useEffect(() => monaco.editor.setTheme(dark ? 'island-dark' : 'island-light'), [dark])
  useEffect(() => {
    const model = monaco.editor.getModel(uri)
    if (!model) return
    const list = (problems ?? []).filter((p) => p.line && (!p.file || p.file === file))
    monaco.editor.setModelMarkers(
      model,
      'studio',
      list.map((p) => {
        const line = Math.min(p.line!, model.getLineCount())
        const word = p.column ? model.getWordAtPosition({ lineNumber: line, column: p.column }) : null
        return {
          severity: p.warning ? monaco.MarkerSeverity.Warning : monaco.MarkerSeverity.Error,
          message: p.message,
          startLineNumber: line,
          endLineNumber: line,
          startColumn: word?.startColumn ?? (model.getLineFirstNonWhitespaceColumn(line) || 1),
          endColumn: word?.endColumn ?? model.getLineMaxColumn(line),
        }
      }),
    )
  }, [key, problems])
  useEffect(() => {
    const e = mine.current
    if (!e || !marked?.length) return
    const paint = e.createDecorationsCollection(
      marked.map((line) => ({
        range: new monaco.Range(line, 1, line, 1),
        options: { isWholeLine: true, className: 'line-marked' },
      })),
    )
    e.revealLineInCenterIfOutsideViewport(marked[0])
    return () => paint.clear()
  }, [key, marked?.join()])
  return <div ref={box} className="code-box" />
}
