import{r as t,j as e}from"./react-vendor-olMRkPl8.js";import{L as k}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const C=`import { useState, FormEvent, ChangeEvent, MouseEvent, KeyboardEvent } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import sourceCode from './EventHandling.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
    {\r
        id: 'invoking-handler',\r
        label: 'Before — onClick={fn()}',\r
        description:\r
            "onClick={alert('hi')} calls alert *during render* and passes its return value (undefined) as the handler. The dialog fires on mount and every re-render — the actual click does nothing.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [count, setCount] = useState(0)\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Wrong: invoking on render</h2>\r
            <p>Re-renders: {count}</p>\r
            {/* WRONG: alert is invoked NOW, not on click. */}\r
            <button onClick={alert('clicked!')}>Click me</button>\r
            <button onClick={() => setCount(c => c + 1)} style={{ marginLeft: 8 }}>\r
                Force a re-render\r
            </button>\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 240,\r
    },\r
    {\r
        id: 'pass-handler',\r
        label: 'After — pass the function',\r
        description:\r
            'Pass the function (or wrap it in an arrow): React invokes it when the event fires and hands the SyntheticEvent in as the argument.',\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [count, setCount] = useState(0)\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Right: pass the function</h2>\r
            <p>Clicks: {count}</p>\r
            <button onClick={() => alert('clicked!')}>Show alert</button>\r
            <button onClick={() => setCount(c => c + 1)} style={{ marginLeft: 8 }}>\r
                Increment\r
            </button>\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 240,\r
    },\r
    {\r
        id: 'broad-demo',\r
        label: 'Click + key + form',\r
        description:\r
            'A wider tour of synthetic events: click handlers, keyDown on inputs, and form submission with preventDefault.',\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [clicks, setClicks] = useState(0)\r
    const [lastKey, setLastKey] = useState('')\r
    const [formData, setFormData] = useState({ name: '', email: '' })\r
    const [submitted, setSubmitted] = useState<{ name: string; email: string } | null>(null)\r
\r
    const handleSubmit = (e: React.FormEvent) => {\r
        e.preventDefault()\r
        setSubmitted(formData)\r
        setFormData({ name: '', email: '' })\r
    }\r
\r
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {\r
        const { name, value } = e.target\r
        setFormData(prev => ({ ...prev, [name]: value }))\r
    }\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Event Handling Demo</h2>\r
\r
            {/* Click events */}\r
            <section style={{ marginBottom: 20 }}>\r
                <h3>Click Events</h3>\r
                <p>Clicked <strong>{clicks}</strong> times</p>\r
                <button\r
                    onClick={() => setClicks(c => c + 1)}\r
                    style={{ padding: '8px 16px', marginRight: 8 }}\r
                >\r
                    Click me\r
                </button>\r
                <button\r
                    onClick={() => setClicks(0)}\r
                    style={{ padding: '8px 16px' }}\r
                >\r
                    Reset\r
                </button>\r
            </section>\r
\r
            {/* Keyboard events */}\r
            <section style={{ marginBottom: 20 }}>\r
                <h3>Keyboard Events</h3>\r
                <input\r
                    placeholder="Press any key..."\r
                    onKeyDown={e => setLastKey(e.key)}\r
                    style={{ padding: 8, fontSize: 14, width: '100%', marginBottom: 8 }}\r
                />\r
                {lastKey && <p>Last key: <strong>{lastKey}</strong></p>}\r
            </section>\r
\r
            {/* Form events */}\r
            <section>\r
                <h3>Form Events</h3>\r
                <form onSubmit={handleSubmit}>\r
                    <input\r
                        name="name"\r
                        value={formData.name}\r
                        onChange={handleChange}\r
                        placeholder="Name"\r
                        style={{ padding: 8, fontSize: 14, width: '100%', marginBottom: 8 }}\r
                    />\r
                    <input\r
                        name="email"\r
                        value={formData.email}\r
                        onChange={handleChange}\r
                        placeholder="Email"\r
                        style={{ padding: 8, fontSize: 14, width: '100%', marginBottom: 8 }}\r
                    />\r
                    <button type="submit" style={{ padding: '8px 16px' }}>\r
                        Submit\r
                    </button>\r
                </form>\r
                {submitted && (\r
                    <div style={{\r
                        marginTop: 12,\r
                        padding: 12,\r
                        background: '#d1fae5',\r
                        borderRadius: 6,\r
                    }}>\r
                        <p><strong>Submitted:</strong> {submitted.name} ({submitted.email})</p>\r
                    </div>\r
                )}\r
            </section>\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 450,\r
    },\r
]\r
\r
export default function EventHandling() {\r
    const [clickCount, setClickCount] = useState(0)\r
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })\r
    const [formData, setFormData] = useState({ name: '', email: '' })\r
    const [submittedData, setSubmittedData] = useState<{ name: string; email: string } | null>(null)\r
    const [keyPressed, setKeyPressed] = useState('')\r
\r
    // Click event handler\r
    const handleClick = () => {\r
        setClickCount(clickCount + 1)\r
    }\r
\r
    // Mouse move event handler\r
    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {\r
        setMousePosition({ x: e.clientX, y: e.clientY })\r
    }\r
\r
    // Form input change handler\r
    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {\r
        const { name, value } = e.target\r
        setFormData((prev) => ({ ...prev, [name]: value }))\r
    }\r
\r
    // Form submit handler\r
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {\r
        e.preventDefault() // Prevent page reload\r
        setSubmittedData(formData)\r
        setFormData({ name: '', email: '' }) // Reset form\r
    }\r
\r
    // Keyboard event handler\r
    const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {\r
        setKeyPressed(e.key)\r
    }\r
\r
    return (\r
        <LessonLayout title="Event Handling" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
            <div>\r
            <p>\r
                React uses <strong>synthetic events</strong> - a cross-browser wrapper around the browser's\r
                native event system. This ensures events work consistently across all browsers.\r
            </p>\r
\r
            {/* Section 1: Click Events */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Click Events</h2>\r
                <p>\r
                    The most common event in React. Use <code>onClick</code> to handle clicks on buttons,\r
                    divs, and other elements.\r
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
                    <h3>Interactive Example:</h3>\r
                    <div\r
                        style={{\r
                            fontSize: 'var(--font-size-2xl)',\r
                            marginBottom: 'var(--space-4)',\r
                            color: 'var(--color-primary-600)',\r
                        }}\r
                    >\r
                        Clicks: <strong>{clickCount}</strong>\r
                    </div>\r
                    <button\r
                        onClick={handleClick}\r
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
                        Click Me!\r
                    </button>\r
\r
                    <pre style={{ marginTop: 'var(--space-4)' }}>\r
                        <code>{\`// Event handler function\r
const handleClick = () => {\r
  setClickCount(clickCount + 1);\r
};\r
\r
// Attach to button\r
<button onClick={handleClick}>\r
  Click Me!\r
</button>\`}</code>\r
                    </pre>\r
                </div>\r
            </section>\r
\r
            {/* Section 2: Mouse Events */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Mouse Events</h2>\r
                <p>\r
                    React supports various mouse events: <code>onMouseMove</code>, <code>onMouseEnter</code>,{' '}\r
                    <code>onMouseLeave</code>, etc.\r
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
                    <h3>Track Mouse Position:</h3>\r
                    <div\r
                        onMouseMove={handleMouseMove}\r
                        style={{\r
                            background: 'var(--surface-primary)',\r
                            padding: 'var(--space-8)',\r
                            borderRadius: 'var(--radius-md)',\r
                            textAlign: 'center',\r
                            cursor: 'crosshair',\r
                            marginBottom: 'var(--space-4)',\r
                        }}\r
                    >\r
                        <p style={{ color: 'var(--on-surface-primary)', fontWeight: 'bold' }}>\r
                            Move your mouse here!\r
                        </p>\r
                        <p style={{ color: 'var(--color-primary-600)' }}>\r
                            X: {mousePosition.x}, Y: {mousePosition.y}\r
                        </p>\r
                    </div>\r
\r
                    <pre>\r
                        <code>{\`const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {\r
  setMousePosition({ x: e.clientX, y: e.clientY });\r
};\r
\r
<div onMouseMove={handleMouseMove}>\r
  Move your mouse here!\r
</div>\`}</code>\r
                    </pre>\r
                </div>\r
            </section>\r
\r
            {/* Section 3: Form Events */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Form Events</h2>\r
                <p>\r
                    Forms are central to web apps. Handle <code>onChange</code> for inputs and{' '}\r
                    <code>onSubmit</code> for forms.\r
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
                    <h3>Form Example:</h3>\r
                    <form onSubmit={handleSubmit} style={{ marginBottom: 'var(--space-4)' }}>\r
                        <div style={{ marginBottom: 'var(--space-3)' }}>\r
                            <label\r
                                htmlFor="name"\r
                                style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 'bold' }}\r
                            >\r
                                Name:\r
                            </label>\r
                            <input\r
                                type="text"\r
                                id="name"\r
                                name="name"\r
                                value={formData.name}\r
                                onChange={handleInputChange}\r
                                style={{\r
                                    width: '100%',\r
                                    padding: 'var(--space-3)',\r
                                    border: '1px solid var(--border-color)',\r
                                    borderRadius: 'var(--radius-md)',\r
                                    fontSize: 'var(--font-size-base)',\r
                                }}\r
                            />\r
                        </div>\r
\r
                        <div style={{ marginBottom: 'var(--space-4)' }}>\r
                            <label\r
                                htmlFor="email"\r
                                style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 'bold' }}\r
                            >\r
                                Email:\r
                            </label>\r
                            <input\r
                                type="email"\r
                                id="email"\r
                                name="email"\r
                                value={formData.email}\r
                                onChange={handleInputChange}\r
                                style={{\r
                                    width: '100%',\r
                                    padding: 'var(--space-3)',\r
                                    border: '1px solid var(--border-color)',\r
                                    borderRadius: 'var(--radius-md)',\r
                                    fontSize: 'var(--font-size-base)',\r
                                }}\r
                            />\r
                        </div>\r
\r
                        <button\r
                            type="submit"\r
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
                            Submit\r
                        </button>\r
                    </form>\r
\r
                    {submittedData && (\r
                        <div\r
                            style={{\r
                                background: 'var(--color-success)',\r
                                color: 'white',\r
                                padding: 'var(--space-4)',\r
                                borderRadius: 'var(--radius-md)',\r
                                marginBottom: 'var(--space-4)',\r
                            }}\r
                        >\r
                            <p>\r
                                <strong>Form Submitted!</strong>\r
                            </p>\r
                            <p>Name: {submittedData.name}</p>\r
                            <p>Email: {submittedData.email}</p>\r
                        </div>\r
                    )}\r
\r
                    <pre>\r
                        <code>{\`// Handle input changes\r
const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {\r
  const { name, value } = e.target;\r
  setFormData(prev => ({ ...prev, [name]: value }));\r
};\r
\r
// Handle form submission\r
const handleSubmit = (e: FormEvent<HTMLFormElement>) => {\r
  e.preventDefault(); // Prevent page reload!\r
  console.log(formData);\r
};\r
\r
<form onSubmit={handleSubmit}>\r
  <input\r
    name="name"\r
    value={formData.name}\r
    onChange={handleInputChange}\r
  />\r
</form>\`}</code>\r
                    </pre>\r
                </div>\r
            </section>\r
\r
            {/* Section 4: Keyboard Events */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Keyboard Events</h2>\r
                <p>\r
                    Handle keyboard input with <code>onKeyDown</code>, <code>onKeyUp</code>, and{' '}\r
                    <code>onKeyPress</code>.\r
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
                    <h3>Keyboard Detection:</h3>\r
                    <input\r
                        type="text"\r
                        placeholder="Type something..."\r
                        onKeyDown={handleKeyPress}\r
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
                            background: 'var(--bg-tertiary)',\r
                            padding: 'var(--space-4)',\r
                            borderRadius: 'var(--radius-md)',\r
                        }}\r
                    >\r
                        {keyPressed ? (\r
                            <p>\r
                                Last key pressed: <strong style={{ color: 'var(--color-accent-600)' }}>{keyPressed}</strong>\r
                            </p>\r
                        ) : (\r
                            <p style={{ color: 'var(--text-tertiary)' }}>Press any key...</p>\r
                        )}\r
                    </div>\r
                </div>\r
            </section>\r
\r
            {/* Section 5: Event Object */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>The Event Object</h2>\r
                <p>\r
                    Event handlers receive a <strong>synthetic event object</strong> with useful properties:\r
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
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>\r
                        Common Event Properties\r
                    </h3>\r
                    <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <code>e.target</code> - The element that triggered the event\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <code>e.currentTarget</code> - The element the handler is attached to\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <code>e.preventDefault()</code> - Prevent default behavior (e.g., form submission)\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <code>e.stopPropagation()</code> - Stop event from bubbling up\r
                        </li>\r
                        <li style={{ color: 'white' }}>\r
                            <code>e.key</code>, <code>e.clientX</code>, <code>e.clientY</code> - Event-specific\r
                            data\r
                        </li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            {/* Section 6: Event Handler Patterns */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Event Handler Patterns</h2>\r
\r
                <div\r
                    style={{\r
                        display: 'grid',\r
                        gridTemplateColumns: '1fr 1fr',\r
                        gap: 'var(--space-4)',\r
                        marginTop: 'var(--space-4)',\r
                    }}\r
                >\r
                    <div>\r
                        <h4>Don't Call Immediately:</h4>\r
                        <pre>\r
                            <code>{\`// This calls the function immediately!\r
<button onClick={handleClick()}>\r
  Wrong\r
</button>\`}</code>\r
                        </pre>\r
                    </div>\r
\r
                    <div>\r
                        <h4>Pass Function Reference:</h4>\r
                        <pre>\r
                            <code>{\`// This passes the function to be called later\r
<button onClick={handleClick}>\r
  Correct\r
</button>\`}</code>\r
                        </pre>\r
                    </div>\r
\r
                    <div>\r
                        <h4>Inline Arrow Function:</h4>\r
                        <pre>\r
                            <code>{\`// Use when you need to pass arguments\r
<button onClick={() => handleClick(id)}>\r
  With Args\r
</button>\`}</code>\r
                        </pre>\r
                    </div>\r
\r
                    <div>\r
                        <h4>With Event Object:</h4>\r
                        <pre>\r
                            <code>{\`// Access event object\r
<button onClick={(e) => {\r
  console.log(e.target);\r
}}>\r
  With Event\r
</button>\`}</code>\r
                        </pre>\r
                    </div>\r
                </div>\r
            </section>\r
\r
            {/* Section 7: Under the Hood - Event Delegation */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Under the Hood: Event Delegation</h2>\r
                <p>\r
                    React doesn't attach event listeners to every single element. Instead, it uses <strong>Event Delegation</strong>.\r
                </p>\r
\r
                <div\r
                    style={{\r
                        background: 'var(--color-accent-600)',\r
                        color: 'white',\r
                        padding: 'var(--space-4)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                    }}\r
                >\r
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>How It Works</h3>\r
                    <p style={{ marginBottom: 'var(--space-3)' }}>\r
                        React attaches a SINGLE event listener for each event type (click, change, etc.) to the <strong>root</strong> of your app (usually the div you mounted React into).\r
                    </p>\r
                    <ul style={{ paddingLeft: 'var(--space-6)', marginBottom: 'var(--space-4)' }}>\r
                        <li>When you click a button, the browser's native event bubbles up to the root.</li>\r
                        <li>React catches it at the root.</li>\r
                        <li>React figures out which component fired it.</li>\r
                        <li>React creates a "Synthetic Event" wrapper.</li>\r
                        <li>React calls your <code>onClick</code> handler.</li>\r
                    </ul>\r
                    <p style={{ fontSize: 'var(--font-size-sm)', fontStyle: 'italic', borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: 'var(--space-2)' }}>\r
                        This is why <code>e.stopPropagation()</code> works in React even if you stop propagation to parent DOM nodes - React handles its own bubbling logic!\r
                    </p>\r
                </div>\r
            </section>\r
\r
            {/* Key Takeaways */}\r
            <section>\r
                <h2>Key Takeaways</h2>\r
                <ul>\r
                    <li>React uses synthetic events for cross-browser compatibility</li>\r
                    <li>\r
                        Common events: <code>onClick</code>, <code>onChange</code>, <code>onSubmit</code>,{' '}\r
                        <code>onMouseMove</code>\r
                    </li>\r
                    <li>\r
                        Always use <code>e.preventDefault()</code> in form submit handlers to prevent page\r
                        reload\r
                    </li>\r
                    <li>Pass function references, not function calls, to event handlers</li>\r
                    <li>Use arrow functions when you need to pass arguments to handlers</li>\r
                    <li>Event handlers receive a synthetic event object with useful properties</li>\r
                </ul>\r
            </section>\r
            </div>\r
        </LessonLayout>\r
    )\r
}\r
`,j=[{id:"invoking-handler",label:"Before — onClick={fn()}",description:"onClick={alert('hi')} calls alert *during render* and passes its return value (undefined) as the handler. The dialog fires on mount and every re-render — the actual click does nothing.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [count, setCount] = useState(0)

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Wrong: invoking on render</h2>
            <p>Re-renders: {count}</p>
            {/* WRONG: alert is invoked NOW, not on click. */}
            <button onClick={alert('clicked!')}>Click me</button>
            <button onClick={() => setCount(c => c + 1)} style={{ marginLeft: 8 }}>
                Force a re-render
            </button>
        </div>
    )
}
`}],entryFile:"App.tsx",height:240},{id:"pass-handler",label:"After — pass the function",description:"Pass the function (or wrap it in an arrow): React invokes it when the event fires and hands the SyntheticEvent in as the argument.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [count, setCount] = useState(0)

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Right: pass the function</h2>
            <p>Clicks: {count}</p>
            <button onClick={() => alert('clicked!')}>Show alert</button>
            <button onClick={() => setCount(c => c + 1)} style={{ marginLeft: 8 }}>
                Increment
            </button>
        </div>
    )
}
`}],entryFile:"App.tsx",height:240},{id:"broad-demo",label:"Click + key + form",description:"A wider tour of synthetic events: click handlers, keyDown on inputs, and form submission with preventDefault.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [clicks, setClicks] = useState(0)
    const [lastKey, setLastKey] = useState('')
    const [formData, setFormData] = useState({ name: '', email: '' })
    const [submitted, setSubmitted] = useState<{ name: string; email: string } | null>(null)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitted(formData)
        setFormData({ name: '', email: '' })
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Event Handling Demo</h2>

            {/* Click events */}
            <section style={{ marginBottom: 20 }}>
                <h3>Click Events</h3>
                <p>Clicked <strong>{clicks}</strong> times</p>
                <button
                    onClick={() => setClicks(c => c + 1)}
                    style={{ padding: '8px 16px', marginRight: 8 }}
                >
                    Click me
                </button>
                <button
                    onClick={() => setClicks(0)}
                    style={{ padding: '8px 16px' }}
                >
                    Reset
                </button>
            </section>

            {/* Keyboard events */}
            <section style={{ marginBottom: 20 }}>
                <h3>Keyboard Events</h3>
                <input
                    placeholder="Press any key..."
                    onKeyDown={e => setLastKey(e.key)}
                    style={{ padding: 8, fontSize: 14, width: '100%', marginBottom: 8 }}
                />
                {lastKey && <p>Last key: <strong>{lastKey}</strong></p>}
            </section>

            {/* Form events */}
            <section>
                <h3>Form Events</h3>
                <form onSubmit={handleSubmit}>
                    <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Name"
                        style={{ padding: 8, fontSize: 14, width: '100%', marginBottom: 8 }}
                    />
                    <input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email"
                        style={{ padding: 8, fontSize: 14, width: '100%', marginBottom: 8 }}
                    />
                    <button type="submit" style={{ padding: '8px 16px' }}>
                        Submit
                    </button>
                </form>
                {submitted && (
                    <div style={{
                        marginTop: 12,
                        padding: 12,
                        background: '#d1fae5',
                        borderRadius: 6,
                    }}>
                        <p><strong>Submitted:</strong> {submitted.name} ({submitted.email})</p>
                    </div>
                )}
            </section>
        </div>
    )
}
`}],entryFile:"App.tsx",height:450}];function D(){const[a,d]=t.useState(0),[s,u]=t.useState({x:0,y:0}),[n,i]=t.useState({name:"",email:""}),[o,p]=t.useState(null),[l,m]=t.useState(""),h=()=>{d(a+1)},v=r=>{u({x:r.clientX,y:r.clientY})},c=r=>{const{name:b,value:f}=r.target;i(x=>({...x,[b]:f}))},g=r=>{r.preventDefault(),p(n),i({name:"",email:""})},y=r=>{m(r.key)};return e.jsx(k,{title:"Event Handling",playgroundVariants:j,sourceCode:C,children:e.jsxs("div",{children:[e.jsxs("p",{children:["React uses ",e.jsx("strong",{children:"synthetic events"})," - a cross-browser wrapper around the browser's native event system. This ensures events work consistently across all browsers."]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Click Events"}),e.jsxs("p",{children:["The most common event in React. Use ",e.jsx("code",{children:"onClick"})," to handle clicks on buttons, divs, and other elements."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Example:"}),e.jsxs("div",{style:{fontSize:"var(--font-size-2xl)",marginBottom:"var(--space-4)",color:"var(--color-primary-600)"},children:["Clicks: ",e.jsx("strong",{children:a})]}),e.jsx("button",{onClick:h,style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",fontSize:"var(--font-size-base)"},children:"Click Me!"}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`// Event handler function
const handleClick = () => {
  setClickCount(clickCount + 1);
};

// Attach to button
<button onClick={handleClick}>
  Click Me!
</button>`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Mouse Events"}),e.jsxs("p",{children:["React supports various mouse events: ",e.jsx("code",{children:"onMouseMove"}),", ",e.jsx("code",{children:"onMouseEnter"}),","," ",e.jsx("code",{children:"onMouseLeave"}),", etc."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Track Mouse Position:"}),e.jsxs("div",{onMouseMove:v,style:{background:"var(--surface-primary)",padding:"var(--space-8)",borderRadius:"var(--radius-md)",textAlign:"center",cursor:"crosshair",marginBottom:"var(--space-4)"},children:[e.jsx("p",{style:{color:"var(--on-surface-primary)",fontWeight:"bold"},children:"Move your mouse here!"}),e.jsxs("p",{style:{color:"var(--color-primary-600)"},children:["X: ",s.x,", Y: ",s.y]})]}),e.jsx("pre",{children:e.jsx("code",{children:`const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
  setMousePosition({ x: e.clientX, y: e.clientY });
};

<div onMouseMove={handleMouseMove}>
  Move your mouse here!
</div>`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Form Events"}),e.jsxs("p",{children:["Forms are central to web apps. Handle ",e.jsx("code",{children:"onChange"})," for inputs and"," ",e.jsx("code",{children:"onSubmit"})," for forms."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Form Example:"}),e.jsxs("form",{onSubmit:g,style:{marginBottom:"var(--space-4)"},children:[e.jsxs("div",{style:{marginBottom:"var(--space-3)"},children:[e.jsx("label",{htmlFor:"name",style:{display:"block",marginBottom:"var(--space-2)",fontWeight:"bold"},children:"Name:"}),e.jsx("input",{type:"text",id:"name",name:"name",value:n.name,onChange:c,style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)"}})]}),e.jsxs("div",{style:{marginBottom:"var(--space-4)"},children:[e.jsx("label",{htmlFor:"email",style:{display:"block",marginBottom:"var(--space-2)",fontWeight:"bold"},children:"Email:"}),e.jsx("input",{type:"email",id:"email",name:"email",value:n.email,onChange:c,style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)"}})]}),e.jsx("button",{type:"submit",style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",fontSize:"var(--font-size-base)"},children:"Submit"})]}),o&&e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-4)"},children:[e.jsx("p",{children:e.jsx("strong",{children:"Form Submitted!"})}),e.jsxs("p",{children:["Name: ",o.name]}),e.jsxs("p",{children:["Email: ",o.email]})]}),e.jsx("pre",{children:e.jsx("code",{children:`// Handle input changes
const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
  const { name, value } = e.target;
  setFormData(prev => ({ ...prev, [name]: value }));
};

// Handle form submission
const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault(); // Prevent page reload!
  console.log(formData);
};

<form onSubmit={handleSubmit}>
  <input
    name="name"
    value={formData.name}
    onChange={handleInputChange}
  />
</form>`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Keyboard Events"}),e.jsxs("p",{children:["Handle keyboard input with ",e.jsx("code",{children:"onKeyDown"}),", ",e.jsx("code",{children:"onKeyUp"}),", and"," ",e.jsx("code",{children:"onKeyPress"}),"."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Keyboard Detection:"}),e.jsx("input",{type:"text",placeholder:"Type something...",onKeyDown:y,style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginBottom:"var(--space-4)"}}),e.jsx("div",{style:{background:"var(--bg-tertiary)",padding:"var(--space-4)",borderRadius:"var(--radius-md)"},children:l?e.jsxs("p",{children:["Last key pressed: ",e.jsx("strong",{style:{color:"var(--color-accent-600)"},children:l})]}):e.jsx("p",{style:{color:"var(--text-tertiary)"},children:"Press any key..."})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"The Event Object"}),e.jsxs("p",{children:["Event handlers receive a ",e.jsx("strong",{children:"synthetic event object"})," with useful properties:"]}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Common Event Properties"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("code",{children:"e.target"})," - The element that triggered the event"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("code",{children:"e.currentTarget"})," - The element the handler is attached to"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("code",{children:"e.preventDefault()"})," - Prevent default behavior (e.g., form submission)"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("code",{children:"e.stopPropagation()"})," - Stop event from bubbling up"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("code",{children:"e.key"}),", ",e.jsx("code",{children:"e.clientX"}),", ",e.jsx("code",{children:"e.clientY"})," - Event-specific data"]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Event Handler Patterns"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{children:[e.jsx("h4",{children:"Don't Call Immediately:"}),e.jsx("pre",{children:e.jsx("code",{children:`// This calls the function immediately!
<button onClick={handleClick()}>
  Wrong
</button>`})})]}),e.jsxs("div",{children:[e.jsx("h4",{children:"Pass Function Reference:"}),e.jsx("pre",{children:e.jsx("code",{children:`// This passes the function to be called later
<button onClick={handleClick}>
  Correct
</button>`})})]}),e.jsxs("div",{children:[e.jsx("h4",{children:"Inline Arrow Function:"}),e.jsx("pre",{children:e.jsx("code",{children:`// Use when you need to pass arguments
<button onClick={() => handleClick(id)}>
  With Args
</button>`})})]}),e.jsxs("div",{children:[e.jsx("h4",{children:"With Event Object:"}),e.jsx("pre",{children:e.jsx("code",{children:`// Access event object
<button onClick={(e) => {
  console.log(e.target);
}}>
  With Event
</button>`})})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Under the Hood: Event Delegation"}),e.jsxs("p",{children:["React doesn't attach event listeners to every single element. Instead, it uses ",e.jsx("strong",{children:"Event Delegation"}),"."]}),e.jsxs("div",{style:{background:"var(--color-accent-600)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"How It Works"}),e.jsxs("p",{style:{marginBottom:"var(--space-3)"},children:["React attaches a SINGLE event listener for each event type (click, change, etc.) to the ",e.jsx("strong",{children:"root"})," of your app (usually the div you mounted React into)."]}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)",marginBottom:"var(--space-4)"},children:[e.jsx("li",{children:"When you click a button, the browser's native event bubbles up to the root."}),e.jsx("li",{children:"React catches it at the root."}),e.jsx("li",{children:"React figures out which component fired it."}),e.jsx("li",{children:'React creates a "Synthetic Event" wrapper.'}),e.jsxs("li",{children:["React calls your ",e.jsx("code",{children:"onClick"})," handler."]})]}),e.jsxs("p",{style:{fontSize:"var(--font-size-sm)",fontStyle:"italic",borderTop:"1px solid rgba(255,255,255,0.2)",paddingTop:"var(--space-2)"},children:["This is why ",e.jsx("code",{children:"e.stopPropagation()"})," works in React even if you stop propagation to parent DOM nodes - React handles its own bubbling logic!"]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"React uses synthetic events for cross-browser compatibility"}),e.jsxs("li",{children:["Common events: ",e.jsx("code",{children:"onClick"}),", ",e.jsx("code",{children:"onChange"}),", ",e.jsx("code",{children:"onSubmit"}),","," ",e.jsx("code",{children:"onMouseMove"})]}),e.jsxs("li",{children:["Always use ",e.jsx("code",{children:"e.preventDefault()"})," in form submit handlers to prevent page reload"]}),e.jsx("li",{children:"Pass function references, not function calls, to event handlers"}),e.jsx("li",{children:"Use arrow functions when you need to pass arguments to handlers"}),e.jsx("li",{children:"Event handlers receive a synthetic event object with useful properties"})]})]})]})})}export{D as default,j as playgroundVariants};
//# sourceMappingURL=EventHandling-Cmi1xmHJ.js.map
