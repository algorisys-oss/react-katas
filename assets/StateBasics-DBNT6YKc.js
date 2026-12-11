import{r as s,j as e}from"./react-vendor-olMRkPl8.js";import{L as c}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const l=`import { useState } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import sourceCode from './StateBasics.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
    {\r
        id: 'broken',\r
        label: 'Before — plain variable',\r
        description:\r
            "Click the buttons. The variable changes, but the screen doesn't update — React only re-renders when state changes, and a plain let isn't state.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`export default function App() {\r
    let count = 0\r
\r
    function increment() {\r
        count = count + 1\r
        console.log('count is now', count)\r
    }\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Counter: {count}</h2>\r
            <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>\r
                Open the console — the variable updates, but the UI doesn't.\r
            </p>\r
            <div style={{ display: 'flex', gap: 8 }}>\r
                <button onClick={increment}>+</button>\r
                <button onClick={() => { count = 0 }}>Reset</button>\r
            </div>\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 320,\r
    },\r
    {\r
        id: 'fixed',\r
        label: 'After — useState',\r
        description:\r
            'useState returns a value plus a setter. Calling the setter tells React the value changed, which schedules a re-render.',\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [count, setCount] = useState(0)\r
    const [name, setName] = useState('')\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Counter: {count}</h2>\r
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>\r
                <button onClick={() => setCount(c => c + 1)}>+</button>\r
                <button onClick={() => setCount(c => c - 1)}>-</button>\r
                <button onClick={() => setCount(0)}>Reset</button>\r
            </div>\r
\r
            <h2>Greeting</h2>\r
            <input\r
                value={name}\r
                onChange={e => setName(e.target.value)}\r
                placeholder="Type your name..."\r
                style={{ padding: 8, fontSize: 14, width: '100%', marginBottom: 8 }}\r
            />\r
            {name && <p>Hello, <strong>{name}</strong>!</p>}\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 350,\r
    },\r
]\r
\r
export default function StateBasics() {\r
    const [count, setCount] = useState(0)\r
    const [name, setName] = useState('')\r
    const [isVisible, setIsVisible] = useState(true)\r
\r
    return (\r
        <LessonLayout title="State Basics" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
            <div>\r
            <p>\r
                State lets components "remember" information and respond to user interactions. The{' '}\r
                <code>useState</code> hook is how we add state to function components.\r
            </p>\r
\r
            {/* Section 1: What is State? */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>What is State?</h2>\r
                <p>\r
                    State is data that changes over time. When state changes, React automatically re-renders\r
                    the component to reflect the new data.\r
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
                    <h3>Counter Example:</h3>\r
                    <div style={{ fontSize: 'var(--font-size-3xl)', marginBottom: 'var(--space-4)' }}>\r
                        Count: <strong style={{ color: 'var(--color-primary-600)' }}>{count}</strong>\r
                    </div>\r
                    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>\r
                        <button\r
                            onClick={() => setCount(c => c + 1)}\r
                            style={{\r
                                padding: 'var(--space-3) var(--space-6)',\r
                                background: 'var(--color-primary-500)',\r
                                color: 'white',\r
                                border: 'none',\r
                                borderRadius: 'var(--radius-md)',\r
                                cursor: 'pointer',\r
                                fontSize: 'var(--font-size-base)',\r
                            }}\r
                        >\r
                            Increment\r
                        </button>\r
                        <button\r
                            onClick={() => setCount(c => c - 1)}\r
                            style={{\r
                                padding: 'var(--space-3) var(--space-6)',\r
                                background: 'var(--color-accent-500)',\r
                                color: 'white',\r
                                border: 'none',\r
                                borderRadius: 'var(--radius-md)',\r
                                cursor: 'pointer',\r
                                fontSize: 'var(--font-size-base)',\r
                            }}\r
                        >\r
                            Decrement\r
                        </button>\r
                        <button\r
                            onClick={() => setCount(0)}\r
                            style={{\r
                                padding: 'var(--space-3) var(--space-6)',\r
                                background: 'var(--color-gray-500)',\r
                                color: 'white',\r
                                border: 'none',\r
                                borderRadius: 'var(--radius-md)',\r
                                cursor: 'pointer',\r
                                fontSize: 'var(--font-size-base)',\r
                            }}\r
                        >\r
                            Reset\r
                        </button>\r
                    </div>\r
\r
                    <pre style={{ marginTop: 'var(--space-4)' }}>\r
                        <code>{\`// useState returns [currentValue, setterFunction]\r
const [count, setCount] = useState(0);\r
\r
// Update state by calling the setter\r
<button onClick={() => setCount(c => c + 1)}>\r
  Increment\r
</button>\`}</code>\r
                    </pre>\r
                </div>\r
            </section>\r
\r
            {/* Section 2: Multiple State Variables */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Multiple State Variables</h2>\r
                <p>You can use multiple useState hooks in a single component for different pieces of state.</p>\r
\r
                <div\r
                    style={{\r
                        background: 'var(--bg-secondary)',\r
                        padding: 'var(--space-6)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                    }}\r
                >\r
                    <h3>Form Example:</h3>\r
                    <input\r
                        type="text"\r
                        value={name}\r
                        onChange={(e) => setName(e.target.value)}\r
                        placeholder="Enter your name..."\r
                        style={{\r
                            width: '100%',\r
                            padding: 'var(--space-3)',\r
                            border: '1px solid var(--border-color)',\r
                            borderRadius: 'var(--radius-md)',\r
                            fontSize: 'var(--font-size-base)',\r
                            marginBottom: 'var(--space-4)',\r
                        }}\r
                    />\r
                    <div\r
                        style={{\r
                            padding: 'var(--space-4)',\r
                            background: 'var(--bg-tertiary)',\r
                            borderRadius: 'var(--radius-md)',\r
                        }}\r
                    >\r
                        {name ? (\r
                            <p>\r
                                Hello, <strong>{name}</strong>!\r
                            </p>\r
                        ) : (\r
                            <p style={{ color: 'var(--text-tertiary)' }}>Type your name above...</p>\r
                        )}\r
                    </div>\r
                </div>\r
            </section>\r
\r
            {/* Section 3: State vs Props */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>State vs Props</h2>\r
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
                        <h3 style={{ color: 'var(--on-surface-primary)' }}>State</h3>\r
                        <ul>\r
                            <li>Owned by the component</li>\r
                            <li>Can be changed by the component</li>\r
                            <li>Triggers re-renders when updated</li>\r
                            <li>Private and local</li>\r
                        </ul>\r
                    </div>\r
                    <div\r
                        style={{\r
                            padding: 'var(--space-4)',\r
                            background: 'var(--surface-accent)',\r
                            borderRadius: 'var(--radius-lg)',\r
                        }}\r
                    >\r
                        <h3 style={{ color: 'var(--on-surface-accent)' }}>Props</h3>\r
                        <ul>\r
                            <li>Passed from parent</li>\r
                            <li>Read-only (immutable)</li>\r
                            <li>Can be passed down</li>\r
                            <li>Configuration for component</li>\r
                        </ul>\r
                    </div>\r
                </div>\r
            </section>\r
\r
            {/* Section 4: Conditional Rendering with State */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Conditional Rendering with State</h2>\r
                <p>State is perfect for controlling what gets rendered:</p>\r
\r
                <div\r
                    style={{\r
                        background: 'var(--bg-secondary)',\r
                        padding: 'var(--space-6)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                    }}\r
                >\r
                    <button\r
                        onClick={() => setIsVisible(!isVisible)}\r
                        style={{\r
                            padding: 'var(--space-3) var(--space-6)',\r
                            background: 'var(--color-primary-500)',\r
                            color: 'white',\r
                            border: 'none',\r
                            borderRadius: 'var(--radius-md)',\r
                            cursor: 'pointer',\r
                            marginBottom: 'var(--space-4)',\r
                        }}\r
                    >\r
                        {isVisible ? 'Hide' : 'Show'} Message\r
                    </button>\r
\r
                    {isVisible && (\r
                        <div\r
                            style={{\r
                                padding: 'var(--space-4)',\r
                                background: 'var(--color-success)',\r
                                color: 'white',\r
                                borderRadius: 'var(--radius-md)',\r
                            }}\r
                        >\r
                            <p>This message is conditionally rendered based on state!</p>\r
                        </div>\r
                    )}\r
                </div>\r
            </section>\r
\r
            {/* Section 5: Under the Hood - State Batching */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Under the Hood: State Batching</h2>\r
                <p>\r
                    React doesn't update state immediately. Instead, it "batches" updates together for\r
                    performance. This means multiple state updates in the same event handler might result\r
                    in only ONE re-render!\r
                </p>\r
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
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>How Batching Works</h3>\r
                    <pre style={{ background: 'transparent' }}>\r
                        <code style={{ color: 'white' }}>{\`// Render Count: 0\r
\r
const handleClick = () => {\r
  setCount(c => c + 1); // Update queued\r
  setName('Alice');     // Update queued\r
  setIsVisible(false);  // Update queued\r
\r
  // React reconciles ALL changes in one go!\r
  // Component re-renders ONCE with all new values.\r
}\r
\`}</code>\r
                    </pre>\r
                </div>\r
            </section>\r
\r
            {/* Key Takeaways */}\r
            <section>\r
                <h2>Key Takeaways</h2>\r
                <ul>\r
                    <li>\r
                        Use <code>useState</code> to add state to function components\r
                    </li>\r
                    <li>State changes trigger component re-renders</li>\r
                    <li>You can have multiple state variables in one component</li>\r
                    <li>State is local and private to the component</li>\r
                    <li>Props are read-only, state is mutable</li>\r
                    <li>Always use the setter function to update state, never mutate directly</li>\r
                </ul>\r
            </section>\r
            </div>\r
        </LessonLayout>\r
    )\r
}\r
`,u=[{id:"broken",label:"Before — plain variable",description:"Click the buttons. The variable changes, but the screen doesn't update — React only re-renders when state changes, and a plain let isn't state.",files:[{name:"App.tsx",language:"tsx",code:`export default function App() {
    let count = 0

    function increment() {
        count = count + 1
        console.log('count is now', count)
    }

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Counter: {count}</h2>
            <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>
                Open the console — the variable updates, but the UI doesn't.
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={increment}>+</button>
                <button onClick={() => { count = 0 }}>Reset</button>
            </div>
        </div>
    )
}
`}],entryFile:"App.tsx",height:320},{id:"fixed",label:"After — useState",description:"useState returns a value plus a setter. Calling the setter tells React the value changed, which schedules a re-render.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [count, setCount] = useState(0)
    const [name, setName] = useState('')

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Counter: {count}</h2>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                <button onClick={() => setCount(c => c + 1)}>+</button>
                <button onClick={() => setCount(c => c - 1)}>-</button>
                <button onClick={() => setCount(0)}>Reset</button>
            </div>

            <h2>Greeting</h2>
            <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Type your name..."
                style={{ padding: 8, fontSize: 14, width: '100%', marginBottom: 8 }}
            />
            {name && <p>Hello, <strong>{name}</strong>!</p>}
        </div>
    )
}
`}],entryFile:"App.tsx",height:350}];function m(){const[o,t]=s.useState(0),[a,i]=s.useState(""),[n,d]=s.useState(!0);return e.jsx(c,{title:"State Basics",playgroundVariants:u,sourceCode:l,children:e.jsxs("div",{children:[e.jsxs("p",{children:['State lets components "remember" information and respond to user interactions. The'," ",e.jsx("code",{children:"useState"})," hook is how we add state to function components."]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What is State?"}),e.jsx("p",{children:"State is data that changes over time. When state changes, React automatically re-renders the component to reflect the new data."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Counter Example:"}),e.jsxs("div",{style:{fontSize:"var(--font-size-3xl)",marginBottom:"var(--space-4)"},children:["Count: ",e.jsx("strong",{style:{color:"var(--color-primary-600)"},children:o})]}),e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)"},children:[e.jsx("button",{onClick:()=>t(r=>r+1),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",fontSize:"var(--font-size-base)"},children:"Increment"}),e.jsx("button",{onClick:()=>t(r=>r-1),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",fontSize:"var(--font-size-base)"},children:"Decrement"}),e.jsx("button",{onClick:()=>t(0),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-gray-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",fontSize:"var(--font-size-base)"},children:"Reset"})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`// useState returns [currentValue, setterFunction]
const [count, setCount] = useState(0);

// Update state by calling the setter
<button onClick={() => setCount(c => c + 1)}>
  Increment
</button>`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Multiple State Variables"}),e.jsx("p",{children:"You can use multiple useState hooks in a single component for different pieces of state."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Form Example:"}),e.jsx("input",{type:"text",value:a,onChange:r=>i(r.target.value),placeholder:"Enter your name...",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginBottom:"var(--space-4)"}}),e.jsx("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:a?e.jsxs("p",{children:["Hello, ",e.jsx("strong",{children:a}),"!"]}):e.jsx("p",{style:{color:"var(--text-tertiary)"},children:"Type your name above..."})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"State vs Props"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{style:{color:"var(--on-surface-primary)"},children:"State"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Owned by the component"}),e.jsx("li",{children:"Can be changed by the component"}),e.jsx("li",{children:"Triggers re-renders when updated"}),e.jsx("li",{children:"Private and local"})]})]}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{style:{color:"var(--on-surface-accent)"},children:"Props"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Passed from parent"}),e.jsx("li",{children:"Read-only (immutable)"}),e.jsx("li",{children:"Can be passed down"}),e.jsx("li",{children:"Configuration for component"})]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Conditional Rendering with State"}),e.jsx("p",{children:"State is perfect for controlling what gets rendered:"}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsxs("button",{onClick:()=>d(!n),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:[n?"Hide":"Show"," Message"]}),n&&e.jsx("div",{style:{padding:"var(--space-4)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:e.jsx("p",{children:"This message is conditionally rendered based on state!"})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Under the Hood: State Batching"}),e.jsx("p",{children:`React doesn't update state immediately. Instead, it "batches" updates together for performance. This means multiple state updates in the same event handler might result in only ONE re-render!`}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"How Batching Works"}),e.jsx("pre",{style:{background:"transparent"},children:e.jsx("code",{style:{color:"white"},children:`// Render Count: 0

const handleClick = () => {
  setCount(c => c + 1); // Update queued
  setName('Alice');     // Update queued
  setIsVisible(false);  // Update queued

  // React reconciles ALL changes in one go!
  // Component re-renders ONCE with all new values.
}
`})})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsxs("li",{children:["Use ",e.jsx("code",{children:"useState"})," to add state to function components"]}),e.jsx("li",{children:"State changes trigger component re-renders"}),e.jsx("li",{children:"You can have multiple state variables in one component"}),e.jsx("li",{children:"State is local and private to the component"}),e.jsx("li",{children:"Props are read-only, state is mutable"}),e.jsx("li",{children:"Always use the setter function to update state, never mutate directly"})]})]})]})})}export{m as default,u as playgroundVariants};
//# sourceMappingURL=StateBasics-DBNT6YKc.js.map
