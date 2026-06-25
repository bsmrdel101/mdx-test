import { useEffect, useState } from 'react';
import CodeMirror, { oneDarkTheme } from '@uiw/react-codemirror';
import { autocompletion } from '@codemirror/autocomplete';
import { markdown } from '@codemirror/lang-markdown';
import { components } from './registry';
import { parse, renderNode } from './parser';


const initalCode = `<h1>Character</h1>

<Row>
  <AbilityScore name="STR" score="16" />
  <AbilityScore name="DEX" score="14" />
</Row>
`;

const autoCompleteOptions = Object.keys(components).map((name) => {
  return { label: name, type: 'class' };
});

export default function App() {
  const [code, setCode] = useState(initalCode);
  const [source, setSource] = useState(code);
  const [output, setOutput] = useState<any[]>([]);

  useEffect(() => {
    try {
      const ast = parse(source);
      const rendered = ast.map((node: any, i: number) => {
        const openTags = (source.match(/</g) ?? []).length;
        const closeTags = (source.match(/>/g) ?? []).length;

        if (openTags !== closeTags) {
          throw new Error(`Unclosed tag`);
        }
        const output = renderNode(node, components);

        return (
          <div key={i}>
            { output }
          </div>
        );
      });
      setOutput(rendered);
    } catch (error) {
      alert(error);
    }
  }, [source]);

  const customCompletion = autocompletion({
    override: [
      (context) => {
        const before = context.matchBefore(/\w*/);
        if (!before) return null;

        const textBeforeCursor = context.state.doc.sliceString(0, context.pos);

        const tagMatch = textBeforeCursor.match(/<([A-Za-z][A-Za-z0-9]*)[^>]*$/);
        const currentTag = tagMatch?.[1];

        if (currentTag) {
          const attrs = (components as any)[currentTag]?.attributes ?? [];

          if (attrs) {
            return {
              from: before.from,
              options: attrs.map((attr: any) => ({
                label: attr,
                type: 'property'
              }))
            };
          }
        }

        return {
          from: before.from,
          options: autoCompleteOptions
        };
      }
    ]
  });

  
  return (
    <div className="app">

      <div className="editor">
        <button
          style={{ marginBottom: '0.3rem' }}
          onClick={() => setSource(code)}
        >
          Save
        </button>

        <CodeMirror
          value={code}
          onChange={setCode}
          extensions={[
            markdown(),
            oneDarkTheme,
            customCompletion
          ]}
        />
      </div>

      <div className="editor">
        { output }
      </div>
    </div>
  );
}
