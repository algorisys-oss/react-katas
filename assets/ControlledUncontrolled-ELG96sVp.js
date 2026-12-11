import{j as e,r as n}from"./react-vendor-olMRkPl8.js";import{L as l}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const s=`import { useState, useRef } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
\r
import sourceCode from './ControlledUncontrolled.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
  {\r
    id: 'broken',\r
    label: 'Before — value without onChange',\r
    description:\r
      'Try typing in the input. Nothing happens. The most common React form bug: setting \`value\` makes it controlled, but with no \`onChange\` the value can never change. React even warns about this in the console.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [name, setName] = useState('Ada')\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h3>Read-only by accident</h3>\r
            <input\r
                type="text"\r
                value={name}\r
                placeholder="Try typing here..."\r
                style={{ width: '100%', padding: 8, fontSize: 14, marginBottom: 8, border: '1px solid var(--pg-card-border)', borderRadius: 6 }}\r
            />\r
            <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>\r
                React owns the value via the prop, but with no onChange we never tell React to update it.\r
                Result: the input refuses keystrokes.\r
            </p>\r
            <button onClick={() => setName('')}>\r
                External reset works (it changes state, which re-renders the input)\r
            </button>\r
        </div>\r
    )\r
}\r
\`,\r
      },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 280,\r
  },\r
  {\r
    id: 'controlled',\r
    label: 'After — fully controlled',\r
    description:\r
      'value + onChange = controlled. React owns the source of truth, and any external state change (like the reset button) propagates to the input.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [name, setName] = useState('Ada')\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h3>Controlled Input</h3>\r
            <input\r
                type="text"\r
                value={name}\r
                onChange={(e) => setName(e.target.value)}\r
                placeholder="Try typing here..."\r
                style={{ width: '100%', padding: 8, fontSize: 14, marginBottom: 8, border: '1px solid var(--pg-card-border)', borderRadius: 6 }}\r
            />\r
            <p>Current value: <strong>{name || '(empty)'}</strong></p>\r
            <button onClick={() => setName('')}>Reset</button>\r
        </div>\r
    )\r
}\r
\`,\r
      },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 280,\r
  },\r
  {\r
    id: 'uncontrolled',\r
    label: 'Alternative — uncontrolled',\r
    description:\r
      "Sometimes you don't need React to track every keystroke — let the DOM own the value, then read it on demand via a ref. Useful for one-shot reads on submit.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useRef, useState } from 'react'\r
\r
export default function App() {\r
    const inputRef = useRef<HTMLInputElement>(null)\r
    const [submitted, setSubmitted] = useState('')\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h3>Uncontrolled Input</h3>\r
            <input\r
                ref={inputRef}\r
                type="text"\r
                defaultValue="Ada"\r
                placeholder="Type freely..."\r
                style={{ width: '100%', padding: 8, fontSize: 14, marginBottom: 8, border: '1px solid var(--pg-card-border)', borderRadius: 6 }}\r
            />\r
            <button onClick={() => setSubmitted(inputRef.current?.value ?? '')}>\r
                Read value\r
            </button>\r
            <p>Submitted: <strong>{submitted || '(none)'}</strong></p>\r
            <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>\r
                The DOM owns the value. React only reads it when we ask.\r
            </p>\r
        </div>\r
    )\r
}\r
\`,\r
      },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 280,\r
  },\r
]\r
\r
export default function ControlledUncontrolled() {\r
  return (\r
    <LessonLayout title="Controlled vs Uncontrolled Components" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <div>\r
        <p>\r
          Learn the difference between controlled and uncontrolled components, and when to use each\r
          pattern for form inputs and other stateful elements.\r
        </p>\r
\r
        {/* Section 1: Controlled Components */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Controlled Components</h2>\r
          <p>\r
            Controlled components have their state managed by React. The component's value is\r
            controlled by React state.\r
          </p>\r
\r
          <pre>\r
            <code>{\`function ControlledInput() {\r
      const [value, setValue] = useState('');\r
\r
      return (\r
          <input\r
          value={value}\r
          onChange={(e) => setValue(e.target.value)}\r
          />\r
      );\r
      }\`}</code>\r
          </pre>\r
\r
          <div\r
            style={{\r
              background: 'var(--bg-secondary)',\r
              padding: 'var(--space-6)',\r
              borderRadius: 'var(--radius-lg)',\r
              marginTop: 'var(--space-4)',\r
            }}\r
          >\r
            <h3>Controlled Input Example:</h3>\r
            <ControlledInput />\r
          </div>\r
        </section>\r
\r
        {/* Section 2: Uncontrolled Components */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Uncontrolled Components</h2>\r
          <p>\r
            Uncontrolled components store their own state internally. You access the value using a\r
            ref.\r
          </p>\r
\r
          <pre>\r
            <code>{\`function UncontrolledInput() {\r
      const inputRef = useRef(null);\r
\r
      const handleSubmit = () => {\r
          console.log(inputRef.current.value);\r
      };\r
\r
      return (\r
          <>\r
          <input ref={inputRef} defaultValue="Initial" />\r
          <button onClick={handleSubmit}>Submit</button>\r
          </>\r
      );\r
      }\`}</code>\r
          </pre>\r
\r
          <div\r
            style={{\r
              background: 'var(--bg-secondary)',\r
              padding: 'var(--space-6)',\r
              borderRadius: 'var(--radius-lg)',\r
              marginTop: 'var(--space-4)',\r
            }}\r
          >\r
            <h3>Uncontrolled Input Example:</h3>\r
            <UncontrolledInput />\r
          </div>\r
        </section>\r
\r
        {/* Section 3: Comparison */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Controlled vs Uncontrolled</h2>\r
\r
          <div\r
            style={{\r
              display: 'grid',\r
              gridTemplateColumns: '1fr 1fr',\r
              gap: 'var(--space-4)',\r
              marginTop: 'var(--space-4)',\r
            }}\r
          >\r
            <div\r
              style={{\r
                padding: 'var(--space-4)',\r
                background: 'var(--surface-primary)',\r
                borderRadius: 'var(--radius-lg)',\r
              }}\r
            >\r
              <h3>Controlled</h3>\r
              <p style={{ fontWeight: 'bold', marginBottom: 'var(--space-2)' }}>Pros:</p>\r
              <ul>\r
                <li>Full control over value</li>\r
                <li>Easy validation</li>\r
                <li>Instant feedback</li>\r
                <li>Conditional rendering</li>\r
              </ul>\r
              <p style={{ fontWeight: 'bold', marginTop: 'var(--space-3)', marginBottom: 'var(--space-2)' }}>\r
                Cons:\r
              </p>\r
              <ul>\r
                <li>More code</li>\r
                <li>Re-renders on every keystroke</li>\r
              </ul>\r
            </div>\r
\r
            <div\r
              style={{\r
                padding: 'var(--space-4)',\r
                background: 'var(--surface-accent)',\r
                borderRadius: 'var(--radius-lg)',\r
              }}\r
            >\r
              <h3>Uncontrolled</h3>\r
              <p style={{ fontWeight: 'bold', marginBottom: 'var(--space-2)' }}>Pros:</p>\r
              <ul>\r
                <li>Less code</li>\r
                <li>Better performance</li>\r
                <li>Simpler for simple forms</li>\r
              </ul>\r
              <p style={{ fontWeight: 'bold', marginTop: 'var(--space-3)', marginBottom: 'var(--space-2)' }}>\r
                Cons:\r
              </p>\r
              <ul>\r
                <li>Less control</li>\r
                <li>Harder validation</li>\r
                <li>No instant feedback</li>\r
              </ul>\r
            </div>\r
          </div>\r
        </section>\r
\r
        {/* Section 4: When to Use Each */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>When to Use Each Pattern</h2>\r
\r
          <div\r
            style={{\r
              background: 'var(--color-success)',\r
              color: 'white',\r
              padding: 'var(--space-4)',\r
              borderRadius: 'var(--radius-lg)',\r
              marginTop: 'var(--space-4)',\r
            }}\r
          >\r
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>\r
              Use Controlled When:\r
            </h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                You need instant validation\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Conditional form fields\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Format input as user types\r
              </li>\r
              <li style={{ color: 'white' }}>Multiple inputs depend on each other</li>\r
            </ul>\r
          </div>\r
\r
          <div\r
            style={{\r
              background: 'var(--color-info)',\r
              color: 'white',\r
              padding: 'var(--space-4)',\r
              borderRadius: 'var(--radius-lg)',\r
              marginTop: 'var(--space-4)',\r
            }}\r
          >\r
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>\r
              Use Uncontrolled When:\r
            </h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Simple form submission\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                File inputs (always uncontrolled)\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Integrating with non-React code\r
              </li>\r
              <li style={{ color: 'white' }}>Performance is critical</li>\r
            </ul>\r
          </div>\r
        </section>\r
\r
        {/* Hybrid / progressive control */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>The Hybrid Pattern (Progressive Control)</h2>\r
          <p>\r
            Library components rarely have the luxury of picking one mode. The same{' '}\r
            <code>&lt;Combobox&gt;</code>, <code>&lt;Tabs&gt;</code>, or <code>&lt;Dialog&gt;</code> needs to:\r
          </p>\r
          <ul>\r
            <li><strong>Just work</strong> when a consumer drops it in with no props (uncontrolled).</li>\r
            <li><strong>Be drivable</strong> when a consumer wires up <code>value</code> + <code>onChange</code> (controlled).</li>\r
            <li><strong>Switch cleanly</strong> between the two — typically by reading whether <code>value</code> was passed.</li>\r
          </ul>\r
          <p>\r
            This is the <em>progressive-control</em> pattern. Internally the component holds a fallback{' '}\r
            <code>useState</code>; externally it reports either the controlled prop (when present) or\r
            the internal state (when absent).\r
          </p>\r
\r
          <pre style={{ background: 'var(--bg-secondary)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)' }}>\r
            <code>{\`function useControllableState<T>({\r
    value,             // controlled prop, or undefined\r
    defaultValue,      // initial value when uncontrolled\r
    onChange,          // optional change reporter\r
}: {\r
    value?: T\r
    defaultValue: T\r
    onChange?: (next: T) => void\r
}) {\r
    const isControlled = value !== undefined\r
    const [internal, setInternal] = useState<T>(defaultValue)\r
\r
    const current = isControlled ? value : internal\r
    const setCurrent = (next: T) => {\r
        if (!isControlled) setInternal(next)\r
        onChange?.(next)\r
    }\r
    return [current, setCurrent] as const\r
}\r
\r
// Inside <Combobox>\r
const [open, setOpen] = useControllableState({\r
    value: props.open,\r
    defaultValue: false,\r
    onChange: props.onOpenChange,\r
})\`}</code>\r
          </pre>\r
\r
          <h3>Rules</h3>\r
          <ul>\r
            <li>\r
              <strong>Lock the mode at first render.</strong> Switching from uncontrolled to controlled\r
              (or back) mid-life is a footgun — React warns about it for native inputs. In your own\r
              components, either tolerate the switch explicitly or warn in development.\r
            </li>\r
            <li>\r
              <strong>Always call <code>onChange</code>.</strong> Whether the component is controlled\r
              or not, the consumer wants to react to value changes. The hook above reports both\r
              modes uniformly.\r
            </li>\r
            <li>\r
              <strong>Document the contract.</strong> "If you pass <code>value</code> you must pass{' '}\r
              <code>onChange</code>" — otherwise the consumer gets a permanently-frozen prop, which\r
              is the same bug as the "value without onChange" Before variant above.\r
            </li>\r
            <li>\r
              <strong>Don't expose the internal state setter.</strong> Consumers who want fine-grained\r
              control should use the controlled mode. Mixing internal-and-external setters leads to\r
              torn state.\r
            </li>\r
          </ul>\r
\r
          <p>\r
            Most well-known component libraries (Radix, Headless UI, MUI, react-aria) implement\r
            this pattern under various names: <code>useControllableState</code>,{' '}\r
            <code>useControlled</code>, <code>useUncontrolledProp</code>. They look the same.\r
          </p>\r
        </section>\r
\r
        {/* Key Takeaways */}\r
        <section>\r
          <h2>Key Takeaways</h2>\r
          <ul>\r
            <li>Controlled components: React manages the state</li>\r
            <li>Uncontrolled components: DOM manages the state</li>\r
            <li>Controlled gives more control, uncontrolled is simpler</li>\r
            <li>Use controlled for complex forms with validation</li>\r
            <li>Use uncontrolled for simple forms or file inputs</li>\r
            <li>For library components, the hybrid pattern lets the same component be either — driven by whether <code>value</code> was passed.</li>\r
          </ul>\r
        </section>\r
      </div>\r
    </LessonLayout>\r
  )\r
}\r
\r
// Example components\r
\r
function ControlledInput() {\r
  const [value, setValue] = useState('')\r
\r
  return (\r
    <div>\r
      <input\r
        type="text"\r
        value={value}\r
        onChange={(e) => setValue(e.target.value)}\r
        placeholder="Type here..."\r
        style={{\r
          width: '100%',\r
          padding: 'var(--space-3)',\r
          border: '1px solid var(--border-color)',\r
          borderRadius: 'var(--radius-md)',\r
          fontSize: 'var(--font-size-base)',\r
          marginBottom: 'var(--space-3)',\r
        }}\r
      />\r
      <div\r
        style={{\r
          padding: 'var(--space-3)',\r
          background: 'var(--bg-tertiary)',\r
          borderRadius: 'var(--radius-md)',\r
        }}\r
      >\r
        <p>\r
          <strong>Current Value:</strong> {value || '(empty)'}\r
        </p>\r
        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>\r
          Value is controlled by React state\r
        </p>\r
      </div>\r
    </div>\r
  )\r
}\r
\r
function UncontrolledInput() {\r
  const inputRef = useRef<HTMLInputElement>(null)\r
  const [submittedValue, setSubmittedValue] = useState('')\r
\r
  const handleSubmit = () => {\r
    if (inputRef.current) {\r
      setSubmittedValue(inputRef.current.value)\r
    }\r
  }\r
\r
  return (\r
    <div>\r
      <input\r
        ref={inputRef}\r
        type="text"\r
        defaultValue="Initial value"\r
        placeholder="Type here..."\r
        style={{\r
          width: '100%',\r
          padding: 'var(--space-3)',\r
          border: '1px solid var(--border-color)',\r
          borderRadius: 'var(--radius-md)',\r
          fontSize: 'var(--font-size-base)',\r
          marginBottom: 'var(--space-3)',\r
        }}\r
      />\r
      <button\r
        onClick={handleSubmit}\r
        style={{\r
          padding: 'var(--space-2) var(--space-4)',\r
          background: 'var(--color-primary-500)',\r
          color: 'white',\r
          border: 'none',\r
          borderRadius: 'var(--radius-md)',\r
          cursor: 'pointer',\r
          marginBottom: 'var(--space-3)',\r
        }}\r
      >\r
        Get Value\r
      </button>\r
      <div\r
        style={{\r
          padding: 'var(--space-3)',\r
          background: 'var(--bg-tertiary)',\r
          borderRadius: 'var(--radius-md)',\r
        }}\r
      >\r
        <p>\r
          <strong>Submitted Value:</strong> {submittedValue || '(click button to get value)'}\r
        </p>\r
        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>\r
          Value is managed by the DOM, accessed via ref\r
        </p>\r
      </div>\r
    </div>\r
  )\r
}\r
`,i=[{id:"broken",label:"Before — value without onChange",description:"Try typing in the input. Nothing happens. The most common React form bug: setting `value` makes it controlled, but with no `onChange` the value can never change. React even warns about this in the console.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [name, setName] = useState('Ada')

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h3>Read-only by accident</h3>
            <input
                type="text"
                value={name}
                placeholder="Try typing here..."
                style={{ width: '100%', padding: 8, fontSize: 14, marginBottom: 8, border: '1px solid var(--pg-card-border)', borderRadius: 6 }}
            />
            <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>
                React owns the value via the prop, but with no onChange we never tell React to update it.
                Result: the input refuses keystrokes.
            </p>
            <button onClick={() => setName('')}>
                External reset works (it changes state, which re-renders the input)
            </button>
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"controlled",label:"After — fully controlled",description:"value + onChange = controlled. React owns the source of truth, and any external state change (like the reset button) propagates to the input.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [name, setName] = useState('Ada')

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h3>Controlled Input</h3>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Try typing here..."
                style={{ width: '100%', padding: 8, fontSize: 14, marginBottom: 8, border: '1px solid var(--pg-card-border)', borderRadius: 6 }}
            />
            <p>Current value: <strong>{name || '(empty)'}</strong></p>
            <button onClick={() => setName('')}>Reset</button>
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"uncontrolled",label:"Alternative — uncontrolled",description:"Sometimes you don't need React to track every keystroke — let the DOM own the value, then read it on demand via a ref. Useful for one-shot reads on submit.",files:[{name:"App.tsx",language:"tsx",code:`import { useRef, useState } from 'react'

export default function App() {
    const inputRef = useRef<HTMLInputElement>(null)
    const [submitted, setSubmitted] = useState('')

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h3>Uncontrolled Input</h3>
            <input
                ref={inputRef}
                type="text"
                defaultValue="Ada"
                placeholder="Type freely..."
                style={{ width: '100%', padding: 8, fontSize: 14, marginBottom: 8, border: '1px solid var(--pg-card-border)', borderRadius: 6 }}
            />
            <button onClick={() => setSubmitted(inputRef.current?.value ?? '')}>
                Read value
            </button>
            <p>Submitted: <strong>{submitted || '(none)'}</strong></p>
            <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>
                The DOM owns the value. React only reads it when we ask.
            </p>
        </div>
    )
}
`}],entryFile:"App.tsx",height:280}];function v(){return e.jsx(l,{title:"Controlled vs Uncontrolled Components",playgroundVariants:i,sourceCode:s,children:e.jsxs("div",{children:[e.jsx("p",{children:"Learn the difference between controlled and uncontrolled components, and when to use each pattern for form inputs and other stateful elements."}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Controlled Components"}),e.jsx("p",{children:"Controlled components have their state managed by React. The component's value is controlled by React state."}),e.jsx("pre",{children:e.jsx("code",{children:`function ControlledInput() {
      const [value, setValue] = useState('');

      return (
          <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          />
      );
      }`})}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Controlled Input Example:"}),e.jsx(d,{})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Uncontrolled Components"}),e.jsx("p",{children:"Uncontrolled components store their own state internally. You access the value using a ref."}),e.jsx("pre",{children:e.jsx("code",{children:`function UncontrolledInput() {
      const inputRef = useRef(null);

      const handleSubmit = () => {
          console.log(inputRef.current.value);
      };

      return (
          <>
          <input ref={inputRef} defaultValue="Initial" />
          <button onClick={handleSubmit}>Submit</button>
          </>
      );
      }`})}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Uncontrolled Input Example:"}),e.jsx(c,{})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Controlled vs Uncontrolled"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{children:"Controlled"}),e.jsx("p",{style:{fontWeight:"bold",marginBottom:"var(--space-2)"},children:"Pros:"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Full control over value"}),e.jsx("li",{children:"Easy validation"}),e.jsx("li",{children:"Instant feedback"}),e.jsx("li",{children:"Conditional rendering"})]}),e.jsx("p",{style:{fontWeight:"bold",marginTop:"var(--space-3)",marginBottom:"var(--space-2)"},children:"Cons:"}),e.jsxs("ul",{children:[e.jsx("li",{children:"More code"}),e.jsx("li",{children:"Re-renders on every keystroke"})]})]}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{children:"Uncontrolled"}),e.jsx("p",{style:{fontWeight:"bold",marginBottom:"var(--space-2)"},children:"Pros:"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Less code"}),e.jsx("li",{children:"Better performance"}),e.jsx("li",{children:"Simpler for simple forms"})]}),e.jsx("p",{style:{fontWeight:"bold",marginTop:"var(--space-3)",marginBottom:"var(--space-2)"},children:"Cons:"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Less control"}),e.jsx("li",{children:"Harder validation"}),e.jsx("li",{children:"No instant feedback"})]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"When to Use Each Pattern"}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Use Controlled When:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"You need instant validation"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Conditional form fields"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Format input as user types"}),e.jsx("li",{style:{color:"white"},children:"Multiple inputs depend on each other"})]})]}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Use Uncontrolled When:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Simple form submission"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"File inputs (always uncontrolled)"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Integrating with non-React code"}),e.jsx("li",{style:{color:"white"},children:"Performance is critical"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"The Hybrid Pattern (Progressive Control)"}),e.jsxs("p",{children:["Library components rarely have the luxury of picking one mode. The same"," ",e.jsx("code",{children:"<Combobox>"}),", ",e.jsx("code",{children:"<Tabs>"}),", or ",e.jsx("code",{children:"<Dialog>"})," needs to:"]}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Just work"})," when a consumer drops it in with no props (uncontrolled)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Be drivable"})," when a consumer wires up ",e.jsx("code",{children:"value"})," + ",e.jsx("code",{children:"onChange"})," (controlled)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Switch cleanly"})," between the two — typically by reading whether ",e.jsx("code",{children:"value"})," was passed."]})]}),e.jsxs("p",{children:["This is the ",e.jsx("em",{children:"progressive-control"})," pattern. Internally the component holds a fallback"," ",e.jsx("code",{children:"useState"}),"; externally it reports either the controlled prop (when present) or the internal state (when absent)."]}),e.jsx("pre",{style:{background:"var(--bg-secondary)",padding:"var(--space-4)",borderRadius:"var(--radius-md)"},children:e.jsx("code",{children:`function useControllableState<T>({
    value,             // controlled prop, or undefined
    defaultValue,      // initial value when uncontrolled
    onChange,          // optional change reporter
}: {
    value?: T
    defaultValue: T
    onChange?: (next: T) => void
}) {
    const isControlled = value !== undefined
    const [internal, setInternal] = useState<T>(defaultValue)

    const current = isControlled ? value : internal
    const setCurrent = (next: T) => {
        if (!isControlled) setInternal(next)
        onChange?.(next)
    }
    return [current, setCurrent] as const
}

// Inside <Combobox>
const [open, setOpen] = useControllableState({
    value: props.open,
    defaultValue: false,
    onChange: props.onOpenChange,
})`})}),e.jsx("h3",{children:"Rules"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Lock the mode at first render."})," Switching from uncontrolled to controlled (or back) mid-life is a footgun — React warns about it for native inputs. In your own components, either tolerate the switch explicitly or warn in development."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Always call ",e.jsx("code",{children:"onChange"}),"."]})," Whether the component is controlled or not, the consumer wants to react to value changes. The hook above reports both modes uniformly."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Document the contract."}),' "If you pass ',e.jsx("code",{children:"value"})," you must pass"," ",e.jsx("code",{children:"onChange"}),'" — otherwise the consumer gets a permanently-frozen prop, which is the same bug as the "value without onChange" Before variant above.']}),e.jsxs("li",{children:[e.jsx("strong",{children:"Don't expose the internal state setter."})," Consumers who want fine-grained control should use the controlled mode. Mixing internal-and-external setters leads to torn state."]})]}),e.jsxs("p",{children:["Most well-known component libraries (Radix, Headless UI, MUI, react-aria) implement this pattern under various names: ",e.jsx("code",{children:"useControllableState"}),","," ",e.jsx("code",{children:"useControlled"}),", ",e.jsx("code",{children:"useUncontrolledProp"}),". They look the same."]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Controlled components: React manages the state"}),e.jsx("li",{children:"Uncontrolled components: DOM manages the state"}),e.jsx("li",{children:"Controlled gives more control, uncontrolled is simpler"}),e.jsx("li",{children:"Use controlled for complex forms with validation"}),e.jsx("li",{children:"Use uncontrolled for simple forms or file inputs"}),e.jsxs("li",{children:["For library components, the hybrid pattern lets the same component be either — driven by whether ",e.jsx("code",{children:"value"})," was passed."]})]})]})]})})}function d(){const[r,t]=n.useState("");return e.jsxs("div",{children:[e.jsx("input",{type:"text",value:r,onChange:o=>t(o.target.value),placeholder:"Type here...",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginBottom:"var(--space-3)"}}),e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Current Value:"})," ",r||"(empty)"]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"Value is controlled by React state"})]})]})}function c(){const r=n.useRef(null),[t,o]=n.useState(""),a=()=>{r.current&&o(r.current.value)};return e.jsxs("div",{children:[e.jsx("input",{ref:r,type:"text",defaultValue:"Initial value",placeholder:"Type here...",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginBottom:"var(--space-3)"}}),e.jsx("button",{onClick:a,style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-3)"},children:"Get Value"}),e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Submitted Value:"})," ",t||"(click button to get value)"]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"Value is managed by the DOM, accessed via ref"})]})]})}export{v as default,i as playgroundVariants};
//# sourceMappingURL=ControlledUncontrolled-ELG96sVp.js.map
