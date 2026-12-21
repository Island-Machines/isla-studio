// The server turns this subset into timed simulator commands. No JS or Python is evaluated here.
import { useEffect, useLayoutEffect, useRef } from 'preact/hooks';
import { Annotation, EditorState } from '@codemirror/state';
import { EditorView, drawSelection, highlightActiveLine, keymap, lineNumbers } from '@codemirror/view';
import { autocompletion, closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { python } from '@codemirror/lang-python';
import { indentUnit, bracketMatching, HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands';
import { tags as t } from '@lezer/highlight';

import type { Workspace } from '../lib/program';
import { suggestions } from '../lib/completions';

// A replacement from a snippet or saved draft has already been stored by Program.
// Echoing it back as a keystroke can replay stale drafts over faster input.
const fromProgram = Annotation.define<boolean>();

const colors = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.operator], color: 'var(--code-keyword, var(--accent))' },
  { tag: [t.number, t.bool], color: 'var(--code-number, var(--white))', fontWeight: '600' },
  { tag: t.string, color: 'var(--code-string, var(--steel))' },
  { tag: t.variableName, color: 'var(--steel)' },
  { tag: t.comment, color: 'var(--dim)', fontStyle: 'italic' },
  { tag: t.function(t.variableName), color: 'var(--code-fn, var(--white))', fontWeight: '600' },
]);

export function PythonEditor(props: {
  model: Workspace;
  snippets: Map<string, string>;
  value: string;
  onChange: (s: string) => void;
  onCheck: () => void;
  line?: { number: number };
}) {
  const container = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const current = useRef(props);
  current.current = props;
  useEffect(() => {
    if (!container.current) return;
    const editor = new EditorView({
      parent: container.current,
      state: EditorState.create({
        doc: current.current.value,
        extensions: [
          EditorView.contentAttributes.of({
            'aria-label': 'Python program',
            role: 'textbox',
            tabindex: '0',
            'aria-multiline': 'true',
            spellcheck: 'false',
          }),
          lineNumbers(),
          drawSelection(),
          EditorView.lineWrapping,
          highlightActiveLine(),
          python(),
          bracketMatching(),
          history(),
          indentUnit.of('    '),
          closeBrackets(),
          autocompletion({
            icons: false,
            override: [
              (context) => {
                const line = context.state.doc.lineAt(context.pos);
                const offset = context.pos - line.from;
                const { model, snippets } = current.current;
                const result = suggestions(model, snippets, line.text.slice(0, offset), line.text.slice(offset), context.explicit);
                return result && { ...result, from: line.from + result.from, to: line.from + result.to };
              },
            ],
          }),
          syntaxHighlighting(colors),
          keymap.of([
            {
              key: 'Mod-Enter',
              run: () => {
                current.current.onCheck();
                return true;
              },
            },
            ...closeBracketsKeymap,
            ...historyKeymap,
            ...defaultKeymap,
          ]),
          EditorView.updateListener.of((update) => {
            if (update.docChanged && !update.transactions.some((t) => t.annotation(fromProgram))) {
              current.current.onChange(update.state.doc.toString());
            }
          }),
        ],
      }),
    });
    view.current = editor;
    return () => {
      view.current = null;
      editor.destroy();
    };
  }, []);
  useLayoutEffect(() => {
    const editor = view.current;
    if (editor && props.value !== editor.state.doc.toString()) {
      editor.dispatch({
        annotations: fromProgram.of(true),
        changes: { from: 0, to: editor.state.doc.length, insert: props.value },
        selection: { anchor: props.value.length },
        scrollIntoView: true,
      });
    }
  }, [props.value]);
  useEffect(() => {
    const editor = view.current;
    if (!editor || !props.line || props.line.number > editor.state.doc.lines || props.line.number < 1) return;
    const line = editor.state.doc.line(props.line.number);
    editor.dispatch({ selection: { anchor: line.from, head: line.to }, scrollIntoView: true });
  }, [props.line]);
  return <div class="python-editor" ref={container} />;
}
