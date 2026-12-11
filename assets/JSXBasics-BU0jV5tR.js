import{r as n,j as r}from"./react-vendor-olMRkPl8.js";import{L as o}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const i=`import { useState } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundConfig } from '@components/playground'\r
import sourceCode from './JSXBasics.tsx?raw'\r
\r
export const playgroundConfig: PlaygroundConfig = {\r
    files: [\r
        {\r
            name: 'App.tsx',\r
            language: 'tsx',\r
            code: \`import { useState } from 'react'\r
\r
function Greeting({ name }: { name: string }) {\r
    return <p>Hello, <strong>{name}</strong>!</p>\r
}\r
\r
export default function App() {\r
    const [text, setText] = useState('')\r
    const currentYear = new Date().getFullYear()\r
    const isLearning = true\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>JSX Basics Demo</h2>\r
\r
            {/* Embedding expressions */}\r
            <section style={{ marginBottom: 16 }}>\r
                <h3>Expressions in JSX</h3>\r
                <ul>\r
                    <li>Math: 2 + 2 = <strong>{2 + 2}</strong></li>\r
                    <li>Year: <strong>{currentYear}</strong></li>\r
                    <li>Ternary: <strong>{isLearning ? 'Currently learning!' : 'Not learning'}</strong></li>\r
                </ul>\r
            </section>\r
\r
            {/* Conditional rendering */}\r
            <section style={{ marginBottom: 16 }}>\r
                <h3>Conditional Rendering</h3>\r
                <input\r
                    value={text}\r
                    onChange={e => setText(e.target.value)}\r
                    placeholder="Type your name..."\r
                    style={{ padding: 8, fontSize: 14, width: '100%', marginBottom: 8 }}\r
                />\r
                {text ? (\r
                    <Greeting name={text} />\r
                ) : (\r
                    <p style={{ color: '#999' }}>Enter a name above to see a greeting.</p>\r
                )}\r
            </section>\r
\r
            {/* Fragments */}\r
            <section>\r
                <h3>Fragment Example</h3>\r
                <>\r
                    <p>This paragraph and the next are wrapped in a Fragment.</p>\r
                    <p>No extra DOM node is added around them.</p>\r
                </>\r
            </section>\r
        </div>\r
    )\r
}\r
\`,\r
        },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 400,\r
}\r
\r
export default function JSXBasics() {\r
    const [showTransformed, setShowTransformed] = useState(false)\r
\r
    // Example variables for JSX expressions\r
    const name = 'React Developer'\r
    const currentYear = new Date().getFullYear()\r
    const isLearning = true\r
\r
    return (\r
        <LessonLayout title="JSX Basics" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>\r
            <div>\r
            <p>\r
                JSX (JavaScript XML) is a syntax extension for JavaScript that lets you write HTML-like\r
                markup inside JavaScript files. It's the foundation of React development.\r
            </p>\r
\r
            {/* Section 1: What is JSX? */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>What is JSX?</h2>\r
                <p>\r
                    JSX looks like HTML, but it's actually JavaScript. Under the hood, React transforms JSX\r
                    into regular JavaScript function calls.\r
                </p>\r
\r
                <div\r
                    style={{\r
                        background: 'var(--bg-tertiary)',\r
                        padding: 'var(--space-4)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                    }}\r
                >\r
                    <button\r
                        onClick={() => setShowTransformed(!showTransformed)}\r
                        style={{\r
                            padding: 'var(--space-2) var(--space-4)',\r
                            background: 'var(--color-primary-500)',\r
                            color: 'white',\r
                            border: 'none',\r
                            borderRadius: 'var(--radius-md)',\r
                            cursor: 'pointer',\r
                            marginBottom: 'var(--space-4)',\r
                        }}\r
                    >\r
                        {showTransformed ? 'Show JSX' : 'Show Transformed JavaScript'}\r
                    </button>\r
\r
                    {!showTransformed ? (\r
                        <pre>\r
                            <code>{\`// JSX syntax\r
const element = (\r
  <h1 className="greeting">\r
    Hello, world!\r
  </h1>\r
);\`}</code>\r
                        </pre>\r
                    ) : (\r
                        <pre>\r
                            <code>{\`// What React actually creates\r
const element = React.createElement(\r
  'h1',\r
  { className: 'greeting' },\r
  'Hello, world!'\r
);\`}</code>\r
                        </pre>\r
                    )}\r
                </div>\r
            </section>\r
\r
            {/* Section 2: JSX Expressions */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Embedding Expressions in JSX</h2>\r
                <p>\r
                    You can embed any JavaScript expression in JSX by wrapping it in curly braces{' '}\r
                    <code>{'{}'}</code>.\r
                </p>\r
\r
                <div\r
                    style={{\r
                        background: 'var(--bg-secondary)',\r
                        padding: 'var(--space-6)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                    }}\r
                >\r
                    <h3>Live Examples:</h3>\r
                    <ul>\r
                        <li>\r
                            Variable: <strong>{name}</strong>\r
                        </li>\r
                        <li>\r
                            Expression: <strong>{2 + 2}</strong>\r
                        </li>\r
                        <li>\r
                            Function call: <strong>{currentYear}</strong>\r
                        </li>\r
                        <li>\r
                            Conditional: <strong>{isLearning ? 'Currently learning!' : 'Not learning'}</strong>\r
                        </li>\r
                    </ul>\r
\r
                    <pre style={{ marginTop: 'var(--space-4)' }}>\r
                        <code>{\`const name = 'React Developer';\r
const currentYear = new Date().getFullYear();\r
const isLearning = true;\r
\r
// Using expressions in JSX\r
<ul>\r
  <li>Variable: <strong>{name}</strong></li>\r
  <li>Expression: <strong>{2 + 2}</strong></li>\r
  <li>Function call: <strong>{currentYear}</strong></li>\r
  <li>Conditional: <strong>{isLearning ? 'Learning!' : 'Not learning'}</strong></li>\r
</ul>\`}</code>\r
                    </pre>\r
                </div>\r
            </section>\r
\r
            {/* Section 3: JSX Rules */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Important JSX Rules</h2>\r
\r
                <div\r
                    style={{\r
                        background: 'var(--color-info)',\r
                        color: 'white',\r
                        padding: 'var(--space-4)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginBottom: 'var(--space-4)',\r
                    }}\r
                >\r
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Key Rules</h3>\r
                    <ol style={{ paddingLeft: 'var(--space-6)' }}>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>Return a single root element</strong> - Wrap multiple elements in a parent\r
                            tag or Fragment\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>Close all tags</strong> - Even self-closing tags like <code>&lt;img /&gt;</code>\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>Use camelCase</strong> - HTML attributes become camelCase (\r
                            <code>className</code>, <code>onClick</code>)\r
                        </li>\r
                        <li style={{ color: 'white' }}>\r
                            <strong>Reserved words</strong> - Use <code>className</code> instead of{' '}\r
                            <code>class</code>, <code>htmlFor</code> instead of <code>for</code>\r
                        </li>\r
                    </ol>\r
                </div>\r
\r
                <InteractiveExample />\r
            </section>\r
\r
            {/* Section 4: Fragments */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>React Fragments</h2>\r
                <p>\r
                    When you need to return multiple elements without adding extra nodes to the DOM, use\r
                    Fragments:\r
                </p>\r
\r
                <pre>\r
                    <code>{\`// Long syntax\r
<React.Fragment>\r
  <h1>Title</h1>\r
  <p>Paragraph</p>\r
</React.Fragment>\r
\r
// Short syntax (more common)\r
<>\r
  <h1>Title</h1>\r
  <p>Paragraph</p>\r
</>\`}</code>\r
                </pre>\r
            </section>\r
\r
            {/* Key Takeaways */}\r
            <section>\r
                <h2>Key Takeaways</h2>\r
                <ul>\r
                    <li>JSX is a syntax extension that makes React code more readable and intuitive</li>\r
                    <li>JSX gets transformed into JavaScript function calls by React</li>\r
                    <li>Use curly braces to embed JavaScript expressions in JSX</li>\r
                    <li>Follow JSX rules: single root, close all tags, use camelCase</li>\r
                    <li>Fragments let you group elements without adding DOM nodes</li>\r
                </ul>\r
            </section>\r
            </div>\r
        </LessonLayout>\r
    )\r
}\r
\r
// Interactive example component demonstrating JSX rules\r
function InteractiveExample() {\r
    const [inputValue, setInputValue] = useState('')\r
\r
    return (\r
        <div\r
            style={{\r
                background: 'var(--bg-tertiary)',\r
                padding: 'var(--space-4)',\r
                borderRadius: 'var(--radius-lg)',\r
            }}\r
        >\r
            <h3>Try It Yourself!</h3>\r
            <p>Type something and see it rendered in real-time:</p>\r
\r
            <input\r
                type="text"\r
                value={inputValue}\r
                onChange={(e) => setInputValue(e.target.value)}\r
                placeholder="Type here..."\r
                style={{\r
                    width: '100%',\r
                    padding: 'var(--space-3)',\r
                    border: '1px solid var(--border-color)',\r
                    borderRadius: 'var(--radius-md)',\r
                    fontSize: 'var(--font-size-base)',\r
                    marginTop: 'var(--space-2)',\r
                }}\r
            />\r
\r
            <div\r
                style={{\r
                    marginTop: 'var(--space-4)',\r
                    padding: 'var(--space-4)',\r
                    background: 'var(--bg-secondary)',\r
                    borderRadius: 'var(--radius-md)',\r
                }}\r
            >\r
                <strong>You typed:</strong> {inputValue || <em>(nothing yet)</em>}\r
            </div>\r
\r
            <pre style={{ marginTop: 'var(--space-4)' }}>\r
                <code>{\`// This is JSX!\r
<input\r
  type="text"\r
  value={inputValue}\r
  onChange={(e) => setInputValue(e.target.value)}\r
  placeholder="Type here..."\r
/>\r
\r
<div>\r
  <strong>You typed:</strong> {inputValue || <em>(nothing yet)</em>}\r
</div>\`}</code>\r
            </pre>\r
        </div>\r
    )\r
}\r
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
`}],entryFile:"App.tsx",height:400};function m(){const[e,t]=n.useState(!1),a="React Developer",s=new Date().getFullYear();return r.jsx(o,{title:"JSX Basics",playgroundConfig:l,sourceCode:i,children:r.jsxs("div",{children:[r.jsx("p",{children:"JSX (JavaScript XML) is a syntax extension for JavaScript that lets you write HTML-like markup inside JavaScript files. It's the foundation of React development."}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"What is JSX?"}),r.jsx("p",{children:"JSX looks like HTML, but it's actually JavaScript. Under the hood, React transforms JSX into regular JavaScript function calls."}),r.jsxs("div",{style:{background:"var(--bg-tertiary)",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("button",{onClick:()=>t(!e),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:e?"Show JSX":"Show Transformed JavaScript"}),e?r.jsx("pre",{children:r.jsx("code",{children:`// What React actually creates
const element = React.createElement(
  'h1',
  { className: 'greeting' },
  'Hello, world!'
);`})}):r.jsx("pre",{children:r.jsx("code",{children:`// JSX syntax
const element = (
  <h1 className="greeting">
    Hello, world!
  </h1>
);`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Embedding Expressions in JSX"}),r.jsxs("p",{children:["You can embed any JavaScript expression in JSX by wrapping it in curly braces"," ",r.jsx("code",{children:"{}"}),"."]}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Live Examples:"}),r.jsxs("ul",{children:[r.jsxs("li",{children:["Variable: ",r.jsx("strong",{children:a})]}),r.jsxs("li",{children:["Expression: ",r.jsx("strong",{children:4})]}),r.jsxs("li",{children:["Function call: ",r.jsx("strong",{children:s})]}),r.jsxs("li",{children:["Conditional: ",r.jsx("strong",{children:"Currently learning!"})]})]}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`const name = 'React Developer';
const currentYear = new Date().getFullYear();
const isLearning = true;

// Using expressions in JSX
<ul>
  <li>Variable: <strong>{name}</strong></li>
  <li>Expression: <strong>{2 + 2}</strong></li>
  <li>Function call: <strong>{currentYear}</strong></li>
  <li>Conditional: <strong>{isLearning ? 'Learning!' : 'Not learning'}</strong></li>
</ul>`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Important JSX Rules"}),r.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginBottom:"var(--space-4)"},children:[r.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Key Rules"}),r.jsxs("ol",{style:{paddingLeft:"var(--space-6)"},children:[r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Return a single root element"})," - Wrap multiple elements in a parent tag or Fragment"]}),r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Close all tags"})," - Even self-closing tags like ",r.jsx("code",{children:"<img />"})]}),r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Use camelCase"})," - HTML attributes become camelCase (",r.jsx("code",{children:"className"}),", ",r.jsx("code",{children:"onClick"}),")"]}),r.jsxs("li",{style:{color:"white"},children:[r.jsx("strong",{children:"Reserved words"})," - Use ",r.jsx("code",{children:"className"})," instead of"," ",r.jsx("code",{children:"class"}),", ",r.jsx("code",{children:"htmlFor"})," instead of ",r.jsx("code",{children:"for"})]})]})]}),r.jsx(c,{})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"React Fragments"}),r.jsx("p",{children:"When you need to return multiple elements without adding extra nodes to the DOM, use Fragments:"}),r.jsx("pre",{children:r.jsx("code",{children:`// Long syntax
<React.Fragment>
  <h1>Title</h1>
  <p>Paragraph</p>
</React.Fragment>

// Short syntax (more common)
<>
  <h1>Title</h1>
  <p>Paragraph</p>
</>`})})]}),r.jsxs("section",{children:[r.jsx("h2",{children:"Key Takeaways"}),r.jsxs("ul",{children:[r.jsx("li",{children:"JSX is a syntax extension that makes React code more readable and intuitive"}),r.jsx("li",{children:"JSX gets transformed into JavaScript function calls by React"}),r.jsx("li",{children:"Use curly braces to embed JavaScript expressions in JSX"}),r.jsx("li",{children:"Follow JSX rules: single root, close all tags, use camelCase"}),r.jsx("li",{children:"Fragments let you group elements without adding DOM nodes"})]})]})]})})}function c(){const[e,t]=n.useState("");return r.jsxs("div",{style:{background:"var(--bg-tertiary)",padding:"var(--space-4)",borderRadius:"var(--radius-lg)"},children:[r.jsx("h3",{children:"Try It Yourself!"}),r.jsx("p",{children:"Type something and see it rendered in real-time:"}),r.jsx("input",{type:"text",value:e,onChange:a=>t(a.target.value),placeholder:"Type here...",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginTop:"var(--space-2)"}}),r.jsxs("div",{style:{marginTop:"var(--space-4)",padding:"var(--space-4)",background:"var(--bg-secondary)",borderRadius:"var(--radius-md)"},children:[r.jsx("strong",{children:"You typed:"})," ",e||r.jsx("em",{children:"(nothing yet)"})]}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`// This is JSX!
<input
  type="text"
  value={inputValue}
  onChange={(e) => setInputValue(e.target.value)}
  placeholder="Type here..."
/>

<div>
  <strong>You typed:</strong> {inputValue || <em>(nothing yet)</em>}
</div>`})})]})}export{m as default,l as playgroundConfig};
//# sourceMappingURL=JSXBasics-BU0jV5tR.js.map
