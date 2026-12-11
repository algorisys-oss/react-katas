import{j as r,r as t}from"./react-vendor-olMRkPl8.js";import{L as l}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const p=`import React, { useState, useRef, useEffect } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import sourceCode from './UseRef.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
  {\r
    id: 'state-loop',\r
    label: 'Before — useState for non-render value',\r
    description:\r
      'Trying to count renders with useState causes an infinite loop: the increment triggers a re-render, which re-runs the effect, which increments again. React aborts with "Too many re-renders".',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useEffect } from 'react'\r
\r
export default function App() {\r
    const [text, setText] = useState('')\r
    const [renderCount, setRenderCount] = useState(0)\r
\r
    // Bug: setting state on every render → infinite loop\r
    useEffect(() => {\r
        setRenderCount(c => c + 1)\r
    })\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Counting renders with useState (broken)</h2>\r
            <p>Renders: {renderCount}</p>\r
            <input\r
                value={text}\r
                onChange={e => setText(e.target.value)}\r
                placeholder="Type to trigger renders..."\r
                style={{ padding: 8, width: '100%' }}\r
            />\r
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
    id: 'ref-counter',\r
    label: 'After — useRef',\r
    description:\r
      "useRef stores a mutable value that survives renders without triggering one. Perfect for values you need to read but don't want to drive UI updates.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useRef } from 'react'\r
\r
export default function App() {\r
    const [text, setText] = useState('')\r
    const renderCount = useRef(0)\r
    renderCount.current += 1\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Counting renders with useRef</h2>\r
            <p>Renders: {renderCount.current}</p>\r
            <input\r
                value={text}\r
                onChange={e => setText(e.target.value)}\r
                placeholder="Type — renders count, no loops..."\r
                style={{ padding: 8, width: '100%' }}\r
            />\r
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
    id: 'use-cases-tour',\r
    label: 'DOM access + stopwatch',\r
    description:\r
      'Two canonical useRef use cases: focusing an input via a ref to the DOM node, and a stopwatch where the interval handle lives in a ref so it can be cleared later.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useRef, useEffect } from 'react'\r
\r
function FocusDemo() {\r
  const inputRef = useRef<HTMLInputElement>(null)\r
\r
  return (\r
    <div style={{ marginBottom: 24 }}>\r
      <h3>Focus an Input with Ref</h3>\r
      <input\r
        ref={inputRef}\r
        type="text"\r
        placeholder="Click button to focus me"\r
        style={{ padding: 8, fontSize: 14, marginRight: 8, border: '1px solid var(--pg-card-border)', borderRadius: 4 }}\r
      />\r
      <button\r
        onClick={() => inputRef.current?.focus()}\r
        style={{ padding: '8px 16px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}\r
      >\r
        Focus Input\r
      </button>\r
    </div>\r
  )\r
}\r
\r
function RenderCounter() {\r
  const [count, setCount] = useState(0)\r
  const renderCount = useRef(0)\r
\r
  renderCount.current += 1\r
\r
  return (\r
    <div style={{ marginBottom: 24 }}>\r
      <h3>Render Counter</h3>\r
      <p>State Count: <strong>{count}</strong></p>\r
      <p>Render Count: <strong>{renderCount.current}</strong></p>\r
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>\r
        Render count increments without causing re-renders!\r
      </p>\r
      <button\r
        onClick={() => setCount(c => c + 1)}\r
        style={{ padding: '8px 16px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}\r
      >\r
        Increment State\r
      </button>\r
    </div>\r
  )\r
}\r
\r
function Stopwatch() {\r
  const [time, setTime] = useState(0)\r
  const [isRunning, setIsRunning] = useState(false)\r
  const intervalRef = useRef<number | null>(null)\r
\r
  const start = () => {\r
    if (intervalRef.current) return\r
    setIsRunning(true)\r
    intervalRef.current = window.setInterval(() => {\r
      setTime(t => t + 1)\r
    }, 1000)\r
  }\r
\r
  const stop = () => {\r
    if (intervalRef.current) {\r
      clearInterval(intervalRef.current)\r
      intervalRef.current = null\r
      setIsRunning(false)\r
    }\r
  }\r
\r
  const reset = () => {\r
    stop()\r
    setTime(0)\r
  }\r
\r
  return (\r
    <div>\r
      <h3>Stopwatch (useRef for interval ID)</h3>\r
      <p style={{ fontSize: 32, fontWeight: 'bold' }}>{time}s</p>\r
      <div style={{ display: 'flex', gap: 8 }}>\r
        <button\r
          onClick={start}\r
          disabled={isRunning}\r
          style={{ padding: '8px 16px', background: isRunning ? '#9ca3af' : '#22c55e', color: 'white', border: 'none', borderRadius: 4, cursor: isRunning ? 'not-allowed' : 'pointer' }}\r
        >\r
          Start\r
        </button>\r
        <button\r
          onClick={stop}\r
          disabled={!isRunning}\r
          style={{ padding: '8px 16px', background: !isRunning ? '#9ca3af' : '#ef4444', color: 'white', border: 'none', borderRadius: 4, cursor: !isRunning ? 'not-allowed' : 'pointer' }}\r
        >\r
          Stop\r
        </button>\r
        <button\r
          onClick={reset}\r
          style={{ padding: '8px 16px', background: '#6b7280', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}\r
        >\r
          Reset\r
        </button>\r
      </div>\r
    </div>\r
  )\r
}\r
\r
export default function App() {\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <FocusDemo />\r
      <hr />\r
      <RenderCounter />\r
      <hr />\r
      <Stopwatch />\r
    </div>\r
  )\r
}\r
\`,\r
      },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 500,\r
  },\r
]\r
\r
export default function UseRef() {\r
  return (\r
    <LessonLayout title="useRef Hook" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <p>\r
        The <code>useRef</code> hook lets you reference values that don't trigger re-renders when\r
        changed. It's perfect for accessing DOM elements and storing mutable values.\r
      </p>\r
\r
      {/* Section 1: What is useRef? */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>What is useRef?</h2>\r
        <p>\r
          <code>useRef</code> returns a mutable object with a <code>.current</code> property that\r
          persists across renders.\r
        </p>\r
\r
        <pre>\r
          <code>{\`const ref = useRef(initialValue);\r
\r
// Access the value\r
console.log(ref.current);\r
\r
// Update the value (doesn't cause re-render!)\r
ref.current = newValue;\`}</code>\r
        </pre>\r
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
          <p style={{ color: 'white', fontWeight: 'bold' }}>Key Difference:</p>\r
          <p style={{ color: 'white' }}>\r
            Changing <code>ref.current</code> does NOT trigger a re-render, unlike{' '}\r
            <code>setState</code>!\r
          </p>\r
        </div>\r
      </section>\r
\r
      {/* Section 2: DOM Access */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Use Case 1: Accessing DOM Elements</h2>\r
        <p>The most common use - directly access and manipulate DOM elements.</p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Focus Input Example:</h3>\r
          <FocusInput />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function FocusInput() {\r
  const inputRef = useRef<HTMLInputElement>(null);\r
\r
  const handleFocus = () => {\r
    // Access the DOM element directly\r
    inputRef.current?.focus();\r
  };\r
\r
  return (\r
    <>\r
      <input ref={inputRef} type="text" />\r
      <button onClick={handleFocus}>Focus Input</button>\r
    </>\r
  );\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 3: Mutable Values */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Use Case 2: Storing Mutable Values</h2>\r
        <p>\r
          Use refs to store values that change but shouldn't trigger re-renders (timers, previous\r
          values, etc.)\r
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
          <h3>Render Counter:</h3>\r
          <RenderCounter />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function RenderCounter() {\r
  const [count, setCount] = useState(0);\r
  const renderCount = useRef(0);\r
\r
  // Increment on every render (doesn't cause re-render)\r
  renderCount.current += 1;\r
\r
  return (\r
    <div>\r
      <p>State: {count}</p>\r
      <p>Renders: {renderCount.current}</p>\r
      <button onClick={() => setCount(c => c + 1)}>\r
        Increment\r
      </button>\r
    </div>\r
  );\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 4: Previous Value */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Use Case 3: Tracking Previous Values</h2>\r
        <p>Store the previous value of state or props using refs.</p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Previous Value Tracker:</h3>\r
          <PreviousValue />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function PreviousValue() {\r
  const [count, setCount] = useState(0);\r
  const prevCountRef = useRef(0);\r
\r
  useEffect(() => {\r
    // Update previous value after render\r
    prevCountRef.current = count;\r
  }, [count]);\r
\r
  return (\r
    <div>\r
      <p>Current: {count}</p>\r
      <p>Previous: {prevCountRef.current}</p>\r
      <button onClick={() => setCount(c => c + 1)}>\r
        Increment\r
      </button>\r
    </div>\r
  );\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 5: Timer Management */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Use Case 4: Managing Timers</h2>\r
        <p>Store timer IDs in refs so you can clear them from any function.</p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Stopwatch:</h3>\r
          <Stopwatch />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function Stopwatch() {\r
  const [time, setTime] = useState(0);\r
  const intervalRef = useRef<number | null>(null);\r
\r
  const start = () => {\r
    if (intervalRef.current) return; // Already running\r
\r
    intervalRef.current = setInterval(() => {\r
      setTime(t => t + 1);\r
    }, 1000);\r
  };\r
\r
  const stop = () => {\r
    if (intervalRef.current) {\r
      clearInterval(intervalRef.current);\r
      intervalRef.current = null;\r
    }\r
  };\r
\r
  return (\r
    <>\r
      <p>Time: {time}s</p>\r
      <button onClick={start}>Start</button>\r
      <button onClick={stop}>Stop</button>\r
    </>\r
  );\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 6: Scroll to Element */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Use Case 5: Scrolling to Elements</h2>\r
        <p>Use refs to programmatically scroll to specific elements.</p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Scroll Example:</h3>\r
          <ScrollToElement />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function ScrollToElement() {\r
  const targetRef = useRef<HTMLDivElement>(null);\r
\r
  const scrollToTarget = () => {\r
    targetRef.current?.scrollIntoView({\r
      behavior: 'smooth',\r
      block: 'center'\r
    });\r
  };\r
\r
  return (\r
    <>\r
      <button onClick={scrollToTarget}>Scroll to Target</button>\r
      {/* ... lots of content ... */}\r
      <div ref={targetRef}>Target Element</div>\r
    </>\r
  );\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 7: Refs vs State */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>useRef vs useState</h2>\r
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
            <h3 style={{ color: 'var(--on-surface-primary)' }}>useState</h3>\r
            <ul>\r
              <li>Triggers re-render when updated</li>\r
              <li>Use for UI data</li>\r
              <li>Asynchronous updates</li>\r
              <li>Immutable update pattern</li>\r
            </ul>\r
            <pre style={{ marginTop: 'var(--space-3)' }}>\r
              <code>{\`const [count, setCount] = useState(0);\r
setCount(c => c + 1); // Re-renders\`}</code>\r
            </pre>\r
          </div>\r
\r
          <div\r
            style={{\r
              padding: 'var(--space-4)',\r
              background: 'var(--surface-accent)',\r
              borderRadius: 'var(--radius-lg)',\r
            }}\r
          >\r
            <h3 style={{ color: 'var(--on-surface-accent)' }}>useRef</h3>\r
            <ul>\r
              <li>No re-render when updated</li>\r
              <li>Use for non-UI data</li>\r
              <li>Synchronous updates</li>\r
              <li>Mutable .current property</li>\r
            </ul>\r
            <pre style={{ marginTop: 'var(--space-3)' }}>\r
              <code>{\`const countRef = useRef(0);\r
countRef.current += 1; // No re-render\`}</code>\r
            </pre>\r
          </div>\r
        </div>\r
      </section>\r
\r
      {/* Section 8: Common Patterns */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Common Patterns</h2>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>When to Use useRef</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Accessing DOM elements (focus, scroll, measure)\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Storing timer/interval IDs\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Tracking previous values\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Storing mutable values that don't affect rendering\r
            </li>\r
            <li style={{ color: 'white' }}>Avoiding re-renders for internal state</li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Key Takeaways */}\r
      <section>\r
        <h2>Key Takeaways</h2>\r
        <ul>\r
          <li>\r
            <code>useRef</code> creates a mutable object that persists across renders\r
          </li>\r
          <li>\r
            Changing <code>ref.current</code> doesn't trigger re-renders\r
          </li>\r
          <li>Perfect for accessing DOM elements with the ref attribute</li>\r
          <li>Use refs for values that change but don't affect the UI</li>\r
          <li>Common uses: DOM access, timers, previous values, instance variables</li>\r
          <li>\r
            Use <code>useState</code> for UI data, <code>useRef</code> for everything else\r
          </li>\r
        </ul>\r
      </section>\r
    </LessonLayout>\r
  )\r
}\r
\r
// Helper components\r
\r
function FocusInput() {\r
  const inputRef = useRef<HTMLInputElement>(null)\r
\r
  const handleFocus = () => {\r
    inputRef.current?.focus()\r
  }\r
\r
  return (\r
    <div>\r
      <input\r
        ref={inputRef}\r
        type="text"\r
        placeholder="Click button to focus me"\r
        style={{\r
          padding: 'var(--space-3)',\r
          border: '1px solid var(--border-color)',\r
          borderRadius: 'var(--radius-md)',\r
          fontSize: 'var(--font-size-base)',\r
          marginRight: 'var(--space-2)',\r
        }}\r
      />\r
      <button\r
        onClick={handleFocus}\r
        style={{\r
          padding: 'var(--space-3) var(--space-6)',\r
          background: 'var(--color-primary-500)',\r
          color: 'white',\r
          border: 'none',\r
          borderRadius: 'var(--radius-md)',\r
          cursor: 'pointer',\r
        }}\r
      >\r
        Focus Input\r
      </button>\r
    </div>\r
  )\r
}\r
\r
function RenderCounter() {\r
  const [count, setCount] = useState(0)\r
  const renderCount = useRef(0)\r
\r
  // This runs on every render but doesn't cause a re-render\r
  renderCount.current += 1\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <p>\r
        <strong>State Count:</strong> {count}\r
      </p>\r
      <p>\r
        <strong>Render Count:</strong> {renderCount.current}\r
      </p>\r
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>\r
        Notice: Render count increases without causing additional renders!\r
      </p>\r
      <button\r
        onClick={() => setCount(c => c + 1)}\r
        style={{\r
          padding: 'var(--space-2) var(--space-4)',\r
          background: 'var(--color-primary-500)',\r
          color: 'white',\r
          border: 'none',\r
          borderRadius: 'var(--radius-md)',\r
          cursor: 'pointer',\r
          marginTop: 'var(--space-3)',\r
        }}\r
      >\r
        Increment State\r
      </button>\r
    </div>\r
  )\r
}\r
\r
function PreviousValue() {\r
  const [count, setCount] = useState(0)\r
  const prevCountRef = useRef(0)\r
\r
  useEffect(() => {\r
    prevCountRef.current = count\r
  }, [count])\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <p>\r
        <strong>Current:</strong> {count}\r
      </p>\r
      <p>\r
        <strong>Previous:</strong> {prevCountRef.current}\r
      </p>\r
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>\r
        The previous value is stored in a ref and updated after each render\r
      </p>\r
      <button\r
        onClick={() => setCount(c => c + 1)}\r
        style={{\r
          padding: 'var(--space-2) var(--space-4)',\r
          background: 'var(--color-accent-500)',\r
          color: 'white',\r
          border: 'none',\r
          borderRadius: 'var(--radius-md)',\r
          cursor: 'pointer',\r
          marginTop: 'var(--space-3)',\r
        }}\r
      >\r
        Increment\r
      </button>\r
    </div>\r
  )\r
}\r
\r
function Stopwatch() {\r
  const [time, setTime] = useState(0)\r
  const [isRunning, setIsRunning] = useState(false)\r
  const intervalRef = useRef<number | null>(null)\r
\r
  const start = () => {\r
    if (intervalRef.current) return\r
\r
    setIsRunning(true)\r
    intervalRef.current = window.setInterval(() => {\r
      setTime((t) => t + 1)\r
    }, 1000)\r
  }\r
\r
  const stop = () => {\r
    if (intervalRef.current) {\r
      clearInterval(intervalRef.current)\r
      intervalRef.current = null\r
      setIsRunning(false)\r
    }\r
  }\r
\r
  const reset = () => {\r
    stop()\r
    setTime(0)\r
  }\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <div\r
        style={{\r
          fontSize: 'var(--font-size-3xl)',\r
          fontWeight: 'bold',\r
          color: 'var(--color-primary-600)',\r
          marginBottom: 'var(--space-4)',\r
          textAlign: 'center',\r
        }}\r
      >\r
        {time}s\r
      </div>\r
      <div style={{ display: 'flex', gap: 'var(--space-2)' }}>\r
        <button\r
          onClick={start}\r
          disabled={isRunning}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: isRunning ? 'var(--color-gray-400)' : 'var(--color-success)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: isRunning ? 'not-allowed' : 'pointer',\r
          }}\r
        >\r
          Start\r
        </button>\r
        <button\r
          onClick={stop}\r
          disabled={!isRunning}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: !isRunning ? 'var(--color-gray-400)' : 'var(--color-error)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: !isRunning ? 'not-allowed' : 'pointer',\r
          }}\r
        >\r
          Stop\r
        </button>\r
        <button\r
          onClick={reset}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: 'var(--color-gray-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          Reset\r
        </button>\r
      </div>\r
    </div>\r
  )\r
}\r
\r
function ScrollToElement() {\r
  const topRef = useRef<HTMLDivElement>(null)\r
  const middleRef = useRef<HTMLDivElement>(null)\r
  const bottomRef = useRef<HTMLDivElement>(null)\r
\r
  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {\r
    ref.current?.scrollIntoView({\r
      behavior: 'smooth',\r
      block: 'center',\r
    })\r
  }\r
\r
  return (\r
    <div>\r
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>\r
        <button\r
          onClick={() => scrollTo(topRef)}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: 'var(--color-primary-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          Scroll to Top\r
        </button>\r
        <button\r
          onClick={() => scrollTo(middleRef)}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: 'var(--color-accent-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          Scroll to Middle\r
        </button>\r
        <button\r
          onClick={() => scrollTo(bottomRef)}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: 'var(--color-success)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          Scroll to Bottom\r
        </button>\r
      </div>\r
\r
      <div\r
        style={{\r
          maxHeight: '300px',\r
          overflow: 'auto',\r
          border: '1px solid var(--border-color)',\r
          borderRadius: 'var(--radius-md)',\r
          padding: 'var(--space-4)',\r
        }}\r
      >\r
        <div\r
          ref={topRef}\r
          style={{\r
            padding: 'var(--space-4)',\r
            background: 'var(--surface-primary)',\r
            borderRadius: 'var(--radius-md)',\r
            marginBottom: 'var(--space-4)',\r
          }}\r
        >\r
          <strong>Top Section</strong>\r
          <p>This is the top of the scrollable area</p>\r
        </div>\r
\r
        <div style={{ height: '200px', background: 'var(--bg-tertiary)', marginBottom: 'var(--space-4)' }}>\r
          <p style={{ padding: 'var(--space-4)' }}>Spacer content...</p>\r
        </div>\r
\r
        <div\r
          ref={middleRef}\r
          style={{\r
            padding: 'var(--space-4)',\r
            background: 'var(--surface-accent)',\r
            borderRadius: 'var(--radius-md)',\r
            marginBottom: 'var(--space-4)',\r
          }}\r
        >\r
          <strong>Middle Section</strong>\r
          <p>This is the middle of the scrollable area</p>\r
        </div>\r
\r
        <div style={{ height: '200px', background: 'var(--bg-tertiary)', marginBottom: 'var(--space-4)' }}>\r
          <p style={{ padding: 'var(--space-4)' }}>More spacer content...</p>\r
        </div>\r
\r
        <div\r
          ref={bottomRef}\r
          style={{\r
            padding: 'var(--space-4)',\r
            background: 'var(--color-success)',\r
            color: 'white',\r
            borderRadius: 'var(--radius-md)',\r
          }}\r
        >\r
          <strong style={{ color: 'white' }}>Bottom Section</strong>\r
          <p style={{ color: 'white' }}>This is the bottom of the scrollable area</p>\r
        </div>\r
      </div>\r
    </div>\r
  )\r
}\r
`,v=[{id:"state-loop",label:"Before — useState for non-render value",description:'Trying to count renders with useState causes an infinite loop: the increment triggers a re-render, which re-runs the effect, which increments again. React aborts with "Too many re-renders".',files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect } from 'react'

export default function App() {
    const [text, setText] = useState('')
    const [renderCount, setRenderCount] = useState(0)

    // Bug: setting state on every render → infinite loop
    useEffect(() => {
        setRenderCount(c => c + 1)
    })

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Counting renders with useState (broken)</h2>
            <p>Renders: {renderCount}</p>
            <input
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Type to trigger renders..."
                style={{ padding: 8, width: '100%' }}
            />
        </div>
    )
}
`}],entryFile:"App.tsx",height:240},{id:"ref-counter",label:"After — useRef",description:"useRef stores a mutable value that survives renders without triggering one. Perfect for values you need to read but don't want to drive UI updates.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useRef } from 'react'

export default function App() {
    const [text, setText] = useState('')
    const renderCount = useRef(0)
    renderCount.current += 1

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Counting renders with useRef</h2>
            <p>Renders: {renderCount.current}</p>
            <input
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Type — renders count, no loops..."
                style={{ padding: 8, width: '100%' }}
            />
        </div>
    )
}
`}],entryFile:"App.tsx",height:240},{id:"use-cases-tour",label:"DOM access + stopwatch",description:"Two canonical useRef use cases: focusing an input via a ref to the DOM node, and a stopwatch where the interval handle lives in a ref so it can be cleared later.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useRef, useEffect } from 'react'

function FocusDemo() {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div style={{ marginBottom: 24 }}>
      <h3>Focus an Input with Ref</h3>
      <input
        ref={inputRef}
        type="text"
        placeholder="Click button to focus me"
        style={{ padding: 8, fontSize: 14, marginRight: 8, border: '1px solid var(--pg-card-border)', borderRadius: 4 }}
      />
      <button
        onClick={() => inputRef.current?.focus()}
        style={{ padding: '8px 16px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
      >
        Focus Input
      </button>
    </div>
  )
}

function RenderCounter() {
  const [count, setCount] = useState(0)
  const renderCount = useRef(0)

  renderCount.current += 1

  return (
    <div style={{ marginBottom: 24 }}>
      <h3>Render Counter</h3>
      <p>State Count: <strong>{count}</strong></p>
      <p>Render Count: <strong>{renderCount.current}</strong></p>
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>
        Render count increments without causing re-renders!
      </p>
      <button
        onClick={() => setCount(c => c + 1)}
        style={{ padding: '8px 16px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
      >
        Increment State
      </button>
    </div>
  )
}

function Stopwatch() {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef<number | null>(null)

  const start = () => {
    if (intervalRef.current) return
    setIsRunning(true)
    intervalRef.current = window.setInterval(() => {
      setTime(t => t + 1)
    }, 1000)
  }

  const stop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
      setIsRunning(false)
    }
  }

  const reset = () => {
    stop()
    setTime(0)
  }

  return (
    <div>
      <h3>Stopwatch (useRef for interval ID)</h3>
      <p style={{ fontSize: 32, fontWeight: 'bold' }}>{time}s</p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={start}
          disabled={isRunning}
          style={{ padding: '8px 16px', background: isRunning ? '#9ca3af' : '#22c55e', color: 'white', border: 'none', borderRadius: 4, cursor: isRunning ? 'not-allowed' : 'pointer' }}
        >
          Start
        </button>
        <button
          onClick={stop}
          disabled={!isRunning}
          style={{ padding: '8px 16px', background: !isRunning ? '#9ca3af' : '#ef4444', color: 'white', border: 'none', borderRadius: 4, cursor: !isRunning ? 'not-allowed' : 'pointer' }}
        >
          Stop
        </button>
        <button
          onClick={reset}
          style={{ padding: '8px 16px', background: '#6b7280', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <FocusDemo />
      <hr />
      <RenderCounter />
      <hr />
      <Stopwatch />
    </div>
  )
}
`}],entryFile:"App.tsx",height:500}];function j(){return r.jsxs(l,{title:"useRef Hook",playgroundVariants:v,sourceCode:p,children:[r.jsxs("p",{children:["The ",r.jsx("code",{children:"useRef"})," hook lets you reference values that don't trigger re-renders when changed. It's perfect for accessing DOM elements and storing mutable values."]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"What is useRef?"}),r.jsxs("p",{children:[r.jsx("code",{children:"useRef"})," returns a mutable object with a ",r.jsx("code",{children:".current"})," property that persists across renders."]}),r.jsx("pre",{children:r.jsx("code",{children:`const ref = useRef(initialValue);

// Access the value
console.log(ref.current);

// Update the value (doesn't cause re-render!)
ref.current = newValue;`})}),r.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("p",{style:{color:"white",fontWeight:"bold"},children:"Key Difference:"}),r.jsxs("p",{style:{color:"white"},children:["Changing ",r.jsx("code",{children:"ref.current"})," does NOT trigger a re-render, unlike"," ",r.jsx("code",{children:"setState"}),"!"]})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Use Case 1: Accessing DOM Elements"}),r.jsx("p",{children:"The most common use - directly access and manipulate DOM elements."}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Focus Input Example:"}),r.jsx(g,{}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`function FocusInput() {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFocus = () => {
    // Access the DOM element directly
    inputRef.current?.focus();
  };

  return (
    <>
      <input ref={inputRef} type="text" />
      <button onClick={handleFocus}>Focus Input</button>
    </>
  );
}`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Use Case 2: Storing Mutable Values"}),r.jsx("p",{children:"Use refs to store values that change but shouldn't trigger re-renders (timers, previous values, etc.)"}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Render Counter:"}),r.jsx(f,{}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`function RenderCounter() {
  const [count, setCount] = useState(0);
  const renderCount = useRef(0);

  // Increment on every render (doesn't cause re-render)
  renderCount.current += 1;

  return (
    <div>
      <p>State: {count}</p>
      <p>Renders: {renderCount.current}</p>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>
    </div>
  );
}`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Use Case 3: Tracking Previous Values"}),r.jsx("p",{children:"Store the previous value of state or props using refs."}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Previous Value Tracker:"}),r.jsx(h,{}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`function PreviousValue() {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef(0);

  useEffect(() => {
    // Update previous value after render
    prevCountRef.current = count;
  }, [count]);

  return (
    <div>
      <p>Current: {count}</p>
      <p>Previous: {prevCountRef.current}</p>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>
    </div>
  );
}`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Use Case 4: Managing Timers"}),r.jsx("p",{children:"Store timer IDs in refs so you can clear them from any function."}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Stopwatch:"}),r.jsx(m,{}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`function Stopwatch() {
  const [time, setTime] = useState(0);
  const intervalRef = useRef<number | null>(null);

  const start = () => {
    if (intervalRef.current) return; // Already running

    intervalRef.current = setInterval(() => {
      setTime(t => t + 1);
    }, 1000);
  };

  const stop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  return (
    <>
      <p>Time: {time}s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </>
  );
}`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Use Case 5: Scrolling to Elements"}),r.jsx("p",{children:"Use refs to programmatically scroll to specific elements."}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Scroll Example:"}),r.jsx(b,{}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`function ScrollToElement() {
  const targetRef = useRef<HTMLDivElement>(null);

  const scrollToTarget = () => {
    targetRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  };

  return (
    <>
      <button onClick={scrollToTarget}>Scroll to Target</button>
      {/* ... lots of content ... */}
      <div ref={targetRef}>Target Element</div>
    </>
  );
}`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"useRef vs useState"}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-lg)"},children:[r.jsx("h3",{style:{color:"var(--on-surface-primary)"},children:"useState"}),r.jsxs("ul",{children:[r.jsx("li",{children:"Triggers re-render when updated"}),r.jsx("li",{children:"Use for UI data"}),r.jsx("li",{children:"Asynchronous updates"}),r.jsx("li",{children:"Immutable update pattern"})]}),r.jsx("pre",{style:{marginTop:"var(--space-3)"},children:r.jsx("code",{children:`const [count, setCount] = useState(0);
setCount(c => c + 1); // Re-renders`})})]}),r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-lg)"},children:[r.jsx("h3",{style:{color:"var(--on-surface-accent)"},children:"useRef"}),r.jsxs("ul",{children:[r.jsx("li",{children:"No re-render when updated"}),r.jsx("li",{children:"Use for non-UI data"}),r.jsx("li",{children:"Synchronous updates"}),r.jsx("li",{children:"Mutable .current property"})]}),r.jsx("pre",{style:{marginTop:"var(--space-3)"},children:r.jsx("code",{children:`const countRef = useRef(0);
countRef.current += 1; // No re-render`})})]})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Common Patterns"}),r.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"When to Use useRef"}),r.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Accessing DOM elements (focus, scroll, measure)"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Storing timer/interval IDs"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Tracking previous values"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Storing mutable values that don't affect rendering"}),r.jsx("li",{style:{color:"white"},children:"Avoiding re-renders for internal state"})]})]})]}),r.jsxs("section",{children:[r.jsx("h2",{children:"Key Takeaways"}),r.jsxs("ul",{children:[r.jsxs("li",{children:[r.jsx("code",{children:"useRef"})," creates a mutable object that persists across renders"]}),r.jsxs("li",{children:["Changing ",r.jsx("code",{children:"ref.current"})," doesn't trigger re-renders"]}),r.jsx("li",{children:"Perfect for accessing DOM elements with the ref attribute"}),r.jsx("li",{children:"Use refs for values that change but don't affect the UI"}),r.jsx("li",{children:"Common uses: DOM access, timers, previous values, instance variables"}),r.jsxs("li",{children:["Use ",r.jsx("code",{children:"useState"})," for UI data, ",r.jsx("code",{children:"useRef"})," for everything else"]})]})]})]})}function g(){const n=t.useRef(null),o=()=>{var e;(e=n.current)==null||e.focus()};return r.jsxs("div",{children:[r.jsx("input",{ref:n,type:"text",placeholder:"Click button to focus me",style:{padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginRight:"var(--space-2)"}}),r.jsx("button",{onClick:o,style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Focus Input"})]})}function f(){const[n,o]=t.useState(0),e=t.useRef(0);return e.current+=1,r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[r.jsxs("p",{children:[r.jsx("strong",{children:"State Count:"})," ",n]}),r.jsxs("p",{children:[r.jsx("strong",{children:"Render Count:"})," ",e.current]}),r.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"Notice: Render count increases without causing additional renders!"}),r.jsx("button",{onClick:()=>o(s=>s+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginTop:"var(--space-3)"},children:"Increment State"})]})}function h(){const[n,o]=t.useState(0),e=t.useRef(0);return t.useEffect(()=>{e.current=n},[n]),r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[r.jsxs("p",{children:[r.jsx("strong",{children:"Current:"})," ",n]}),r.jsxs("p",{children:[r.jsx("strong",{children:"Previous:"})," ",e.current]}),r.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"The previous value is stored in a ref and updated after each render"}),r.jsx("button",{onClick:()=>o(s=>s+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginTop:"var(--space-3)"},children:"Increment"})]})}function m(){const[n,o]=t.useState(0),[e,s]=t.useState(!1),a=t.useRef(null),i=()=>{a.current||(s(!0),a.current=window.setInterval(()=>{o(u=>u+1)},1e3))},c=()=>{a.current&&(clearInterval(a.current),a.current=null,s(!1))},d=()=>{c(),o(0)};return r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[r.jsxs("div",{style:{fontSize:"var(--font-size-3xl)",fontWeight:"bold",color:"var(--color-primary-600)",marginBottom:"var(--space-4)",textAlign:"center"},children:[n,"s"]}),r.jsxs("div",{style:{display:"flex",gap:"var(--space-2)"},children:[r.jsx("button",{onClick:i,disabled:e,style:{padding:"var(--space-2) var(--space-4)",background:e?"var(--color-gray-400)":"var(--color-success)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:e?"not-allowed":"pointer"},children:"Start"}),r.jsx("button",{onClick:c,disabled:!e,style:{padding:"var(--space-2) var(--space-4)",background:e?"var(--color-error)":"var(--color-gray-400)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:e?"pointer":"not-allowed"},children:"Stop"}),r.jsx("button",{onClick:d,style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-gray-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Reset"})]})]})}function b(){const n=t.useRef(null),o=t.useRef(null),e=t.useRef(null),s=a=>{var i;(i=a.current)==null||i.scrollIntoView({behavior:"smooth",block:"center"})};return r.jsxs("div",{children:[r.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-4)"},children:[r.jsx("button",{onClick:()=>s(n),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Scroll to Top"}),r.jsx("button",{onClick:()=>s(o),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Scroll to Middle"}),r.jsx("button",{onClick:()=>s(e),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-success)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Scroll to Bottom"})]}),r.jsxs("div",{style:{maxHeight:"300px",overflow:"auto",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",padding:"var(--space-4)"},children:[r.jsxs("div",{ref:n,style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-4)"},children:[r.jsx("strong",{children:"Top Section"}),r.jsx("p",{children:"This is the top of the scrollable area"})]}),r.jsx("div",{style:{height:"200px",background:"var(--bg-tertiary)",marginBottom:"var(--space-4)"},children:r.jsx("p",{style:{padding:"var(--space-4)"},children:"Spacer content..."})}),r.jsxs("div",{ref:o,style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-4)"},children:[r.jsx("strong",{children:"Middle Section"}),r.jsx("p",{children:"This is the middle of the scrollable area"})]}),r.jsx("div",{style:{height:"200px",background:"var(--bg-tertiary)",marginBottom:"var(--space-4)"},children:r.jsx("p",{style:{padding:"var(--space-4)"},children:"More spacer content..."})}),r.jsxs("div",{ref:e,style:{padding:"var(--space-4)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:[r.jsx("strong",{style:{color:"white"},children:"Bottom Section"}),r.jsx("p",{style:{color:"white"},children:"This is the bottom of the scrollable area"})]})]})]})}export{j as default,v as playgroundVariants};
//# sourceMappingURL=UseRef-DxD-Jc2X.js.map
