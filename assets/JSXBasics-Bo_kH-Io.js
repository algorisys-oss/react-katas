import{r as n,j as e}from"./react-vendor-olMRkPl8.js";import{L as o}from"./lesson-layout-C1b7roRx.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";const i=`import { useState } from 'react'
import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundConfig } from '@components/playground'
import sourceCode from './JSXBasics.tsx?raw'

export const playgroundConfig: PlaygroundConfig = {
    files: [
        {
            name: 'App.tsx',
            language: 'tsx',
            code: \`import { useState } from 'react'

function Greeting({ name }: { name: string }) {
    return <p>Hello, <strong>{name}</strong>!</p>
}

export default function App() {
    const [text, setText] = useState('')
    const currentYear = new Date().getFullYear()
    const isLearning = true

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>JSX Basics Demo</h2>

            {/* Embedding expressions */}
            <section style={{ marginBottom: 16 }}>
                <h3>Expressions in JSX</h3>
                <ul>
                    <li>Math: 2 + 2 = <strong>{2 + 2}</strong></li>
                    <li>Year: <strong>{currentYear}</strong></li>
                    <li>Ternary: <strong>{isLearning ? 'Currently learning!' : 'Not learning'}</strong></li>
                </ul>
            </section>

            {/* Conditional rendering */}
            <section style={{ marginBottom: 16 }}>
                <h3>Conditional Rendering</h3>
                <input
                    value={text}
                    onChange={e => setText(e.target.value)}
                    placeholder="Type your name..."
                    style={{ padding: 8, fontSize: 14, width: '100%', marginBottom: 8 }}
                />
                {text ? (
                    <Greeting name={text} />
                ) : (
                    <p style={{ color: '#999' }}>Enter a name above to see a greeting.</p>
                )}
            </section>

            {/* Fragments */}
            <section>
                <h3>Fragment Example</h3>
                <>
                    <p>This paragraph and the next are wrapped in a Fragment.</p>
                    <p>No extra DOM node is added around them.</p>
                </>
            </section>
        </div>
    )
}
\`,
        },
    ],
    entryFile: 'App.tsx',
    height: 400,
}

export default function JSXBasics() {
    const [showTransformed, setShowTransformed] = useState(false)

    // Example variables for JSX expressions
    const name = 'React Developer'
    const currentYear = new Date().getFullYear()
    const isLearning = true

    return (
        <LessonLayout title="JSX Basics" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>
            <div>
            <p>
                JSX (JavaScript XML) is a syntax extension for JavaScript that lets you write HTML-like
                markup inside JavaScript files. It's the foundation of React development.
            </p>

            {/* Section 1: What is JSX? */}
            <section style={{ marginBottom: 'var(--space-8)' }}>
                <h2>What is JSX?</h2>
                <p>
                    JSX looks like HTML, but it's actually JavaScript. Under the hood, React transforms JSX
                    into regular JavaScript function calls.
                </p>

                <div
                    style={{
                        background: 'var(--bg-tertiary)',
                        padding: 'var(--space-4)',
                        borderRadius: 'var(--radius-lg)',
                        marginTop: 'var(--space-4)',
                    }}
                >
                    <button
                        onClick={() => setShowTransformed(!showTransformed)}
                        style={{
                            padding: 'var(--space-2) var(--space-4)',
                            background: 'var(--color-primary-500)',
                            color: 'white',
                            border: 'none',
                            borderRadius: 'var(--radius-md)',
                            cursor: 'pointer',
                            marginBottom: 'var(--space-4)',
                        }}
                    >
                        {showTransformed ? 'Show JSX' : 'Show Transformed JavaScript'}
                    </button>

                    {!showTransformed ? (
                        <pre>
                            <code>{\`// JSX syntax
const element = (
  <h1 className="greeting">
    Hello, world!
  </h1>
);\`}</code>
                        </pre>
                    ) : (
                        <pre>
                            <code>{\`// What React actually creates
const element = React.createElement(
  'h1',
  { className: 'greeting' },
  'Hello, world!'
);\`}</code>
                        </pre>
                    )}
                </div>
            </section>

            {/* Section 2: JSX Expressions */}
            <section style={{ marginBottom: 'var(--space-8)' }}>
                <h2>Embedding Expressions in JSX</h2>
                <p>
                    You can embed any JavaScript expression in JSX by wrapping it in curly braces{' '}
                    <code>{'{}'}</code>.
                </p>

                <div
                    style={{
                        background: 'var(--bg-secondary)',
                        padding: 'var(--space-6)',
                        borderRadius: 'var(--radius-lg)',
                        marginTop: 'var(--space-4)',
                    }}
                >
                    <h3>Live Examples:</h3>
                    <ul>
                        <li>
                            Variable: <strong>{name}</strong>
                        </li>
                        <li>
                            Expression: <strong>{2 + 2}</strong>
                        </li>
                        <li>
                            Function call: <strong>{currentYear}</strong>
                        </li>
                        <li>
                            Conditional: <strong>{isLearning ? 'Currently learning!' : 'Not learning'}</strong>
                        </li>
                    </ul>

                    <pre style={{ marginTop: 'var(--space-4)' }}>
                        <code>{\`const name = 'React Developer';
const currentYear = new Date().getFullYear();
const isLearning = true;

// Using expressions in JSX
<ul>
  <li>Variable: <strong>{name}</strong></li>
  <li>Expression: <strong>{2 + 2}</strong></li>
  <li>Function call: <strong>{currentYear}</strong></li>
  <li>Conditional: <strong>{isLearning ? 'Learning!' : 'Not learning'}</strong></li>
</ul>\`}</code>
                    </pre>
                </div>
            </section>

            {/* Section 3: JSX Rules */}
            <section style={{ marginBottom: 'var(--space-8)' }}>
                <h2>Important JSX Rules</h2>

                <div
                    style={{
                        background: 'var(--color-info)',
                        color: 'white',
                        padding: 'var(--space-4)',
                        borderRadius: 'var(--radius-lg)',
                        marginBottom: 'var(--space-4)',
                    }}
                >
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Key Rules</h3>
                    <ol style={{ paddingLeft: 'var(--space-6)' }}>
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                            <strong>Return a single root element</strong> - Wrap multiple elements in a parent
                            tag or Fragment
                        </li>
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                            <strong>Close all tags</strong> - Even self-closing tags like <code>&lt;img /&gt;</code>
                        </li>
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                            <strong>Use camelCase</strong> - HTML attributes become camelCase (
                            <code>className</code>, <code>onClick</code>)
                        </li>
                        <li style={{ color: 'white' }}>
                            <strong>Reserved words</strong> - Use <code>className</code> instead of{' '}
                            <code>class</code>, <code>htmlFor</code> instead of <code>for</code>
                        </li>
                    </ol>
                </div>

                <InteractiveExample />
            </section>

            {/* Section 4: Fragments */}
            <section style={{ marginBottom: 'var(--space-8)' }}>
                <h2>React Fragments</h2>
                <p>
                    When you need to return multiple elements without adding extra nodes to the DOM, use
                    Fragments:
                </p>

                <pre>
                    <code>{\`// Long syntax
<React.Fragment>
  <h1>Title</h1>
  <p>Paragraph</p>
</React.Fragment>

// Short syntax (more common)
<>
  <h1>Title</h1>
  <p>Paragraph</p>
</>\`}</code>
                </pre>
            </section>

            {/* Key Takeaways */}
            <section>
                <h2>Key Takeaways</h2>
                <ul>
                    <li>JSX is a syntax extension that makes React code more readable and intuitive</li>
                    <li>JSX gets transformed into JavaScript function calls by React</li>
                    <li>Use curly braces to embed JavaScript expressions in JSX</li>
                    <li>Follow JSX rules: single root, close all tags, use camelCase</li>
                    <li>Fragments let you group elements without adding DOM nodes</li>
                </ul>
            </section>
            </div>
        </LessonLayout>
    )
}

// Interactive example component demonstrating JSX rules
function InteractiveExample() {
    const [inputValue, setInputValue] = useState('')

    return (
        <div
            style={{
                background: 'var(--bg-tertiary)',
                padding: 'var(--space-4)',
                borderRadius: 'var(--radius-lg)',
            }}
        >
            <h3>Try It Yourself!</h3>
            <p>Type something and see it rendered in real-time:</p>

            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type here..."
                style={{
                    width: '100%',
                    padding: 'var(--space-3)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: 'var(--font-size-base)',
                    marginTop: 'var(--space-2)',
                }}
            />

            <div
                style={{
                    marginTop: 'var(--space-4)',
                    padding: 'var(--space-4)',
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-md)',
                }}
            >
                <strong>You typed:</strong> {inputValue || <em>(nothing yet)</em>}
            </div>

            <pre style={{ marginTop: 'var(--space-4)' }}>
                <code>{\`// This is JSX!
<input
  type="text"
  value={inputValue}
  onChange={(e) => setInputValue(e.target.value)}
  placeholder="Type here..."
/>

<div>
  <strong>You typed:</strong> {inputValue || <em>(nothing yet)</em>}
</div>\`}</code>
            </pre>
        </div>
    )
}
`,l={files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

function Greeting({ name }: { name: string }) {
    return <p>Hello, <strong>{name}</strong>!</p>
}

export default function App() {
    const [text, setText] = useState('')
    const currentYear = new Date().getFullYear()
    const isLearning = true

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>JSX Basics Demo</h2>

            {/* Embedding expressions */}
            <section style={{ marginBottom: 16 }}>
                <h3>Expressions in JSX</h3>
                <ul>
                    <li>Math: 2 + 2 = <strong>{2 + 2}</strong></li>
                    <li>Year: <strong>{currentYear}</strong></li>
                    <li>Ternary: <strong>{isLearning ? 'Currently learning!' : 'Not learning'}</strong></li>
                </ul>
            </section>

            {/* Conditional rendering */}
            <section style={{ marginBottom: 16 }}>
                <h3>Conditional Rendering</h3>
                <input
                    value={text}
                    onChange={e => setText(e.target.value)}
                    placeholder="Type your name..."
                    style={{ padding: 8, fontSize: 14, width: '100%', marginBottom: 8 }}
                />
                {text ? (
                    <Greeting name={text} />
                ) : (
                    <p style={{ color: '#999' }}>Enter a name above to see a greeting.</p>
                )}
            </section>

            {/* Fragments */}
            <section>
                <h3>Fragment Example</h3>
                <>
                    <p>This paragraph and the next are wrapped in a Fragment.</p>
                    <p>No extra DOM node is added around them.</p>
                </>
            </section>
        </div>
    )
}
`}],entryFile:"App.tsx",height:400};function m(){const[r,t]=n.useState(!1),a="React Developer",s=new Date().getFullYear();return e.jsx(o,{title:"JSX Basics",playgroundConfig:l,sourceCode:i,children:e.jsxs("div",{children:[e.jsx("p",{children:"JSX (JavaScript XML) is a syntax extension for JavaScript that lets you write HTML-like markup inside JavaScript files. It's the foundation of React development."}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What is JSX?"}),e.jsx("p",{children:"JSX looks like HTML, but it's actually JavaScript. Under the hood, React transforms JSX into regular JavaScript function calls."}),e.jsxs("div",{style:{background:"var(--bg-tertiary)",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("button",{onClick:()=>t(!r),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:r?"Show JSX":"Show Transformed JavaScript"}),r?e.jsx("pre",{children:e.jsx("code",{children:`// What React actually creates
const element = React.createElement(
  'h1',
  { className: 'greeting' },
  'Hello, world!'
);`})}):e.jsx("pre",{children:e.jsx("code",{children:`// JSX syntax
const element = (
  <h1 className="greeting">
    Hello, world!
  </h1>
);`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Embedding Expressions in JSX"}),e.jsxs("p",{children:["You can embed any JavaScript expression in JSX by wrapping it in curly braces"," ",e.jsx("code",{children:"{}"}),"."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Live Examples:"}),e.jsxs("ul",{children:[e.jsxs("li",{children:["Variable: ",e.jsx("strong",{children:a})]}),e.jsxs("li",{children:["Expression: ",e.jsx("strong",{children:4})]}),e.jsxs("li",{children:["Function call: ",e.jsx("strong",{children:s})]}),e.jsxs("li",{children:["Conditional: ",e.jsx("strong",{children:"Currently learning!"})]})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`const name = 'React Developer';
const currentYear = new Date().getFullYear();
const isLearning = true;

// Using expressions in JSX
<ul>
  <li>Variable: <strong>{name}</strong></li>
  <li>Expression: <strong>{2 + 2}</strong></li>
  <li>Function call: <strong>{currentYear}</strong></li>
  <li>Conditional: <strong>{isLearning ? 'Learning!' : 'Not learning'}</strong></li>
</ul>`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Important JSX Rules"}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginBottom:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Key Rules"}),e.jsxs("ol",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Return a single root element"})," - Wrap multiple elements in a parent tag or Fragment"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Close all tags"})," - Even self-closing tags like ",e.jsx("code",{children:"<img />"})]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Use camelCase"})," - HTML attributes become camelCase (",e.jsx("code",{children:"className"}),", ",e.jsx("code",{children:"onClick"}),")"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Reserved words"})," - Use ",e.jsx("code",{children:"className"})," instead of"," ",e.jsx("code",{children:"class"}),", ",e.jsx("code",{children:"htmlFor"})," instead of ",e.jsx("code",{children:"for"})]})]})]}),e.jsx(c,{})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"React Fragments"}),e.jsx("p",{children:"When you need to return multiple elements without adding extra nodes to the DOM, use Fragments:"}),e.jsx("pre",{children:e.jsx("code",{children:`// Long syntax
<React.Fragment>
  <h1>Title</h1>
  <p>Paragraph</p>
</React.Fragment>

// Short syntax (more common)
<>
  <h1>Title</h1>
  <p>Paragraph</p>
</>`})})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"JSX is a syntax extension that makes React code more readable and intuitive"}),e.jsx("li",{children:"JSX gets transformed into JavaScript function calls by React"}),e.jsx("li",{children:"Use curly braces to embed JavaScript expressions in JSX"}),e.jsx("li",{children:"Follow JSX rules: single root, close all tags, use camelCase"}),e.jsx("li",{children:"Fragments let you group elements without adding DOM nodes"})]})]})]})})}function c(){const[r,t]=n.useState("");return e.jsxs("div",{style:{background:"var(--bg-tertiary)",padding:"var(--space-4)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{children:"Try It Yourself!"}),e.jsx("p",{children:"Type something and see it rendered in real-time:"}),e.jsx("input",{type:"text",value:r,onChange:a=>t(a.target.value),placeholder:"Type here...",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginTop:"var(--space-2)"}}),e.jsxs("div",{style:{marginTop:"var(--space-4)",padding:"var(--space-4)",background:"var(--bg-secondary)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"You typed:"})," ",r||e.jsx("em",{children:"(nothing yet)"})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`// This is JSX!
<input
  type="text"
  value={inputValue}
  onChange={(e) => setInputValue(e.target.value)}
  placeholder="Type here..."
/>

<div>
  <strong>You typed:</strong> {inputValue || <em>(nothing yet)</em>}
</div>`})})]})}export{m as default,l as playgroundConfig};
//# sourceMappingURL=JSXBasics-Bo_kH-Io.js.map
