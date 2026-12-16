import{r as s,j as e}from"./react-vendor-olMRkPl8.js";import{L as c}from"./lesson-layout-C1b7roRx.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";const l=`import { useState } from 'react'
import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundVariant } from '@components/playground'
import sourceCode from './StateBasics.tsx?raw'

export const playgroundVariants: PlaygroundVariant[] = [
    {
        id: 'broken',
        label: 'Before — plain variable',
        description:
            "Click the buttons. The variable changes, but the screen doesn't update — React only re-renders when state changes, and a plain let isn't state.",
        files: [
            {
                name: 'App.tsx',
                language: 'tsx',
                code: \`export default function App() {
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
\`,
            },
        ],
        entryFile: 'App.tsx',
        height: 320,
    },
    {
        id: 'fixed',
        label: 'After — useState',
        description:
            'useState returns a value plus a setter. Calling the setter tells React the value changed, which schedules a re-render.',
        files: [
            {
                name: 'App.tsx',
                language: 'tsx',
                code: \`import { useState } from 'react'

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
\`,
            },
        ],
        entryFile: 'App.tsx',
        height: 350,
    },
]

export default function StateBasics() {
    const [count, setCount] = useState(0)
    const [name, setName] = useState('')
    const [isVisible, setIsVisible] = useState(true)

    return (
        <LessonLayout title="State Basics" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>
            <div>
            <p>
                State lets components "remember" information and respond to user interactions. The{' '}
                <code>useState</code> hook is how we add state to function components.
            </p>

            {/* Section 1: What is State? */}
            <section style={{ marginBottom: 'var(--space-8)' }}>
                <h2>What is State?</h2>
                <p>
                    State is data that changes over time. When state changes, React automatically re-renders
                    the component to reflect the new data.
                </p>

                <div
                    style={{
                        background: 'var(--bg-secondary)',
                        padding: 'var(--space-6)',
                        borderRadius: 'var(--radius-lg)',
                        marginTop: 'var(--space-4)',
                    }}
                >
                    <h3>Counter Example:</h3>
                    <div style={{ fontSize: 'var(--font-size-3xl)', marginBottom: 'var(--space-4)' }}>
                        Count: <strong style={{ color: 'var(--color-primary-600)' }}>{count}</strong>
                    </div>
                    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                        <button
                            onClick={() => setCount(c => c + 1)}
                            style={{
                                padding: 'var(--space-3) var(--space-6)',
                                background: 'var(--color-primary-500)',
                                color: 'white',
                                border: 'none',
                                borderRadius: 'var(--radius-md)',
                                cursor: 'pointer',
                                fontSize: 'var(--font-size-base)',
                            }}
                        >
                            Increment
                        </button>
                        <button
                            onClick={() => setCount(c => c - 1)}
                            style={{
                                padding: 'var(--space-3) var(--space-6)',
                                background: 'var(--color-accent-500)',
                                color: 'white',
                                border: 'none',
                                borderRadius: 'var(--radius-md)',
                                cursor: 'pointer',
                                fontSize: 'var(--font-size-base)',
                            }}
                        >
                            Decrement
                        </button>
                        <button
                            onClick={() => setCount(0)}
                            style={{
                                padding: 'var(--space-3) var(--space-6)',
                                background: 'var(--color-gray-500)',
                                color: 'white',
                                border: 'none',
                                borderRadius: 'var(--radius-md)',
                                cursor: 'pointer',
                                fontSize: 'var(--font-size-base)',
                            }}
                        >
                            Reset
                        </button>
                    </div>

                    <pre style={{ marginTop: 'var(--space-4)' }}>
                        <code>{\`// useState returns [currentValue, setterFunction]
const [count, setCount] = useState(0);

// Update state by calling the setter
<button onClick={() => setCount(c => c + 1)}>
  Increment
</button>\`}</code>
                    </pre>
                </div>
            </section>

            {/* Section 2: Multiple State Variables */}
            <section style={{ marginBottom: 'var(--space-8)' }}>
                <h2>Multiple State Variables</h2>
                <p>You can use multiple useState hooks in a single component for different pieces of state.</p>

                <div
                    style={{
                        background: 'var(--bg-secondary)',
                        padding: 'var(--space-6)',
                        borderRadius: 'var(--radius-lg)',
                        marginTop: 'var(--space-4)',
                    }}
                >
                    <h3>Form Example:</h3>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name..."
                        style={{
                            width: '100%',
                            padding: 'var(--space-3)',
                            border: '1px solid var(--border-color)',
                            borderRadius: 'var(--radius-md)',
                            fontSize: 'var(--font-size-base)',
                            marginBottom: 'var(--space-4)',
                        }}
                    />
                    <div
                        style={{
                            padding: 'var(--space-4)',
                            background: 'var(--bg-tertiary)',
                            borderRadius: 'var(--radius-md)',
                        }}
                    >
                        {name ? (
                            <p>
                                Hello, <strong>{name}</strong>!
                            </p>
                        ) : (
                            <p style={{ color: 'var(--text-tertiary)' }}>Type your name above...</p>
                        )}
                    </div>
                </div>
            </section>

            {/* Section 3: State vs Props */}
            <section style={{ marginBottom: 'var(--space-8)' }}>
                <h2>State vs Props</h2>
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: 'var(--space-4)',
                        marginTop: 'var(--space-4)',
                    }}
                >
                    <div
                        style={{
                            padding: 'var(--space-4)',
                            background: 'var(--surface-primary)',
                            borderRadius: 'var(--radius-lg)',
                        }}
                    >
                        <h3 style={{ color: 'var(--on-surface-primary)' }}>State</h3>
                        <ul>
                            <li>Owned by the component</li>
                            <li>Can be changed by the component</li>
                            <li>Triggers re-renders when updated</li>
                            <li>Private and local</li>
                        </ul>
                    </div>
                    <div
                        style={{
                            padding: 'var(--space-4)',
                            background: 'var(--surface-accent)',
                            borderRadius: 'var(--radius-lg)',
                        }}
                    >
                        <h3 style={{ color: 'var(--on-surface-accent)' }}>Props</h3>
                        <ul>
                            <li>Passed from parent</li>
                            <li>Read-only (immutable)</li>
                            <li>Can be passed down</li>
                            <li>Configuration for component</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Section 4: Conditional Rendering with State */}
            <section style={{ marginBottom: 'var(--space-8)' }}>
                <h2>Conditional Rendering with State</h2>
                <p>State is perfect for controlling what gets rendered:</p>

                <div
                    style={{
                        background: 'var(--bg-secondary)',
                        padding: 'var(--space-6)',
                        borderRadius: 'var(--radius-lg)',
                        marginTop: 'var(--space-4)',
                    }}
                >
                    <button
                        onClick={() => setIsVisible(!isVisible)}
                        style={{
                            padding: 'var(--space-3) var(--space-6)',
                            background: 'var(--color-primary-500)',
                            color: 'white',
                            border: 'none',
                            borderRadius: 'var(--radius-md)',
                            cursor: 'pointer',
                            marginBottom: 'var(--space-4)',
                        }}
                    >
                        {isVisible ? 'Hide' : 'Show'} Message
                    </button>

                    {isVisible && (
                        <div
                            style={{
                                padding: 'var(--space-4)',
                                background: 'var(--color-success)',
                                color: 'white',
                                borderRadius: 'var(--radius-md)',
                            }}
                        >
                            <p>This message is conditionally rendered based on state!</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Section 5: Under the Hood - State Batching */}
            <section style={{ marginBottom: 'var(--space-8)' }}>
                <h2>Under the Hood: State Batching</h2>
                <p>
                    React doesn't update state immediately. Instead, it "batches" updates together for
                    performance. This means multiple state updates in the same event handler might result
                    in only ONE re-render!
                </p>

                <div
                    style={{
                        background: 'var(--color-info)',
                        color: 'white',
                        padding: 'var(--space-4)',
                        borderRadius: 'var(--radius-lg)',
                        marginTop: 'var(--space-4)',
                    }}
                >
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>How Batching Works</h3>
                    <pre style={{ background: 'transparent' }}>
                        <code style={{ color: 'white' }}>{\`// Render Count: 0

const handleClick = () => {
  setCount(c => c + 1); // Update queued
  setName('Alice');     // Update queued
  setIsVisible(false);  // Update queued

  // React reconciles ALL changes in one go!
  // Component re-renders ONCE with all new values.
}
\`}</code>
                    </pre>
                </div>
            </section>

            {/* Key Takeaways */}
            <section>
                <h2>Key Takeaways</h2>
                <ul>
                    <li>
                        Use <code>useState</code> to add state to function components
                    </li>
                    <li>State changes trigger component re-renders</li>
                    <li>You can have multiple state variables in one component</li>
                    <li>State is local and private to the component</li>
                    <li>Props are read-only, state is mutable</li>
                    <li>Always use the setter function to update state, never mutate directly</li>
                </ul>
            </section>
            </div>
        </LessonLayout>
    )
}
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
`}],entryFile:"App.tsx",height:350}];function m(){const[o,a]=s.useState(0),[r,i]=s.useState(""),[n,d]=s.useState(!0);return e.jsx(c,{title:"State Basics",playgroundVariants:u,sourceCode:l,children:e.jsxs("div",{children:[e.jsxs("p",{children:['State lets components "remember" information and respond to user interactions. The'," ",e.jsx("code",{children:"useState"})," hook is how we add state to function components."]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What is State?"}),e.jsx("p",{children:"State is data that changes over time. When state changes, React automatically re-renders the component to reflect the new data."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Counter Example:"}),e.jsxs("div",{style:{fontSize:"var(--font-size-3xl)",marginBottom:"var(--space-4)"},children:["Count: ",e.jsx("strong",{style:{color:"var(--color-primary-600)"},children:o})]}),e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)"},children:[e.jsx("button",{onClick:()=>a(t=>t+1),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",fontSize:"var(--font-size-base)"},children:"Increment"}),e.jsx("button",{onClick:()=>a(t=>t-1),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",fontSize:"var(--font-size-base)"},children:"Decrement"}),e.jsx("button",{onClick:()=>a(0),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-gray-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",fontSize:"var(--font-size-base)"},children:"Reset"})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`// useState returns [currentValue, setterFunction]
const [count, setCount] = useState(0);

// Update state by calling the setter
<button onClick={() => setCount(c => c + 1)}>
  Increment
</button>`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Multiple State Variables"}),e.jsx("p",{children:"You can use multiple useState hooks in a single component for different pieces of state."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Form Example:"}),e.jsx("input",{type:"text",value:r,onChange:t=>i(t.target.value),placeholder:"Enter your name...",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginBottom:"var(--space-4)"}}),e.jsx("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:r?e.jsxs("p",{children:["Hello, ",e.jsx("strong",{children:r}),"!"]}):e.jsx("p",{style:{color:"var(--text-tertiary)"},children:"Type your name above..."})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"State vs Props"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{style:{color:"var(--on-surface-primary)"},children:"State"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Owned by the component"}),e.jsx("li",{children:"Can be changed by the component"}),e.jsx("li",{children:"Triggers re-renders when updated"}),e.jsx("li",{children:"Private and local"})]})]}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{style:{color:"var(--on-surface-accent)"},children:"Props"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Passed from parent"}),e.jsx("li",{children:"Read-only (immutable)"}),e.jsx("li",{children:"Can be passed down"}),e.jsx("li",{children:"Configuration for component"})]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Conditional Rendering with State"}),e.jsx("p",{children:"State is perfect for controlling what gets rendered:"}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsxs("button",{onClick:()=>d(!n),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:[n?"Hide":"Show"," Message"]}),n&&e.jsx("div",{style:{padding:"var(--space-4)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:e.jsx("p",{children:"This message is conditionally rendered based on state!"})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Under the Hood: State Batching"}),e.jsx("p",{children:`React doesn't update state immediately. Instead, it "batches" updates together for performance. This means multiple state updates in the same event handler might result in only ONE re-render!`}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"How Batching Works"}),e.jsx("pre",{style:{background:"transparent"},children:e.jsx("code",{style:{color:"white"},children:`// Render Count: 0

const handleClick = () => {
  setCount(c => c + 1); // Update queued
  setName('Alice');     // Update queued
  setIsVisible(false);  // Update queued

  // React reconciles ALL changes in one go!
  // Component re-renders ONCE with all new values.
}
`})})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsxs("li",{children:["Use ",e.jsx("code",{children:"useState"})," to add state to function components"]}),e.jsx("li",{children:"State changes trigger component re-renders"}),e.jsx("li",{children:"You can have multiple state variables in one component"}),e.jsx("li",{children:"State is local and private to the component"}),e.jsx("li",{children:"Props are read-only, state is mutable"}),e.jsx("li",{children:"Always use the setter function to update state, never mutate directly"})]})]})]})})}export{m as default,u as playgroundVariants};
//# sourceMappingURL=StateBasics-D_xzPtuw.js.map
