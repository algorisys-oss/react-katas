import{j as e,r}from"./react-vendor-olMRkPl8.js";import{L as p}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const m=`import { useState, useMemo, useCallback, memo, useRef } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundConfig } from '@components/playground'\r
import sourceCode from './MemoizationWhenNeeded.tsx?raw'\r
\r
export const playgroundConfig: PlaygroundConfig = {\r
  files: [\r
    {\r
      name: 'App.tsx',\r
      language: 'tsx',\r
      code: \`import { useState, useMemo, useCallback, memo } from 'react'\r
\r
// Simulate an expensive calculation\r
function expensiveCalculation(num: number): number {\r
  console.log('Computing expensive result...')\r
  let result = 0\r
  for (let i = 0; i < 3_000_000; i++) {\r
    result += num\r
  }\r
  return result\r
}\r
\r
// Memoized child component\r
const MemoizedButton = memo(function MemoizedButton({ onClick, label }: { onClick: () => void; label: string }) {\r
  console.log('MemoizedButton rendered:', label)\r
  return (\r
    <button\r
      onClick={onClick}\r
      style={{ padding: '8px 16px', background: '#8b5cf6', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer', marginRight: 8 }}\r
    >\r
      {label}\r
    </button>\r
  )\r
})\r
\r
export default function App() {\r
  const [count, setCount] = useState(0)\r
  const [text, setText] = useState('')\r
\r
  // useMemo: only recompute when count changes\r
  const expensiveResult = useMemo(() => {\r
    return expensiveCalculation(count)\r
  }, [count])\r
\r
  // useCallback: stable function reference\r
  const handleIncrement = useCallback(() => {\r
    setCount(c => c + 1)\r
  }, [])\r
\r
  const handleReset = useCallback(() => {\r
    setCount(0)\r
  }, [])\r
\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>useMemo - Expensive Calculation</h2>\r
      <p>Count: <strong>{count}</strong></p>\r
      <p>Expensive Result: <strong>{expensiveResult}</strong></p>\r
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>\r
        Check the console - computation only runs when count changes, not when you type.\r
      </p>\r
\r
      <input\r
        value={text}\r
        onChange={e => setText(e.target.value)}\r
        placeholder="Type here (no recomputation)..."\r
        style={{ padding: 8, fontSize: 14, width: '100%', marginBottom: 16, border: '1px solid var(--pg-card-border)', borderRadius: 4 }}\r
      />\r
\r
      <hr style={{ margin: '20px 0' }} />\r
\r
      <h2>useCallback - Stable References</h2>\r
      <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginBottom: 8 }}>\r
        Check the console - MemoizedButton only renders when its props change.\r
      </p>\r
      <MemoizedButton onClick={handleIncrement} label="Increment" />\r
      <MemoizedButton onClick={handleReset} label="Reset" />\r
    </div>\r
  )\r
}\r
\`,\r
    },\r
  ],\r
  entryFile: 'App.tsx',\r
  height: 450,\r
}\r
\r
export default function MemoizationWhenNeeded() {\r
  return (\r
    <LessonLayout title="Memoization (When You Need It)" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>\r
      <p>\r
        In React 19, the <strong>React Compiler</strong> automatically optimizes most components.\r
        Manual memoization with <code>useMemo</code> and <code>useCallback</code> is now optional\r
        in many cases!\r
      </p>\r
\r
      {/* Section 1: React 19 Changes */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>React 19 & The Compiler</h2>\r
        <p>\r
          React 19 introduces an automatic compiler that memoizes components and values behind the\r
          scenes. This means:\r
        </p>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>What's Automatic:</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Component re-renders are optimized automatically\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Simple calculations are memoized by the compiler\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Object and array references are stable when possible\r
            </li>\r
            <li style={{ color: 'white' }}>Most cases don't need manual memoization!</li>\r
          </ul>\r
        </div>\r
\r
        <div\r
          style={{\r
            background: 'var(--color-warning)',\r
            color: 'white',\r
            padding: 'var(--space-4)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>\r
            When You Still Need Manual Memoization:\r
          </h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Expensive computations (heavy calculations, large data processing)\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Referential equality for dependencies (useEffect, custom hooks)\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Preventing unnecessary child re-renders in large lists\r
            </li>\r
            <li style={{ color: 'white' }}>\r
              When profiling shows a performance issue\r
            </li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Section 2: useMemo */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>useMemo - Memoizing Values</h2>\r
        <p>\r
          <code>useMemo</code> caches the result of a calculation between re-renders. Use it for\r
          expensive computations.\r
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
          <h3>Expensive Calculation Example:</h3>\r
          <ExpensiveCalculation />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function ExpensiveCalculation() {\r
  const [count, setCount] = useState(0);\r
  const [input, setInput] = useState('');\r
\r
  // Without useMemo: runs on every render\r
  // const result = expensiveOperation(count);\r
\r
  // With useMemo: only runs when count changes\r
  const result = useMemo(() => {\r
    console.log('Computing...');\r
    return expensiveOperation(count);\r
  }, [count]); // Only recompute when count changes\r
\r
  return (\r
    <>\r
      <p>Result: {result}</p>\r
      <button onClick={() => setCount(c => c + 1)}>Increment</button>\r
      <input value={input} onChange={(e) => setInput(e.target.value)} />\r
    </>\r
  );\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 3: useCallback */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>useCallback - Memoizing Functions</h2>\r
        <p>\r
          <code>useCallback</code> returns a memoized callback function. Useful when passing\r
          callbacks to optimized child components.\r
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
          <h3>Callback Example:</h3>\r
          <CallbackExample />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function Parent() {\r
  const [count, setCount] = useState(0);\r
  const [text, setText] = useState('');\r
\r
  // Without useCallback: new function on every render\r
  // const handleClick = () => setCount(c => c + 1);\r
\r
  // With useCallback: same function reference\r
  const handleClick = useCallback(() => {\r
    setCount(c => c + 1);\r
  }, []); // Empty deps - function never changes\r
\r
  return (\r
    <>\r
      <input value={text} onChange={(e) => setText(e.target.value)} />\r
      <MemoizedChild onClick={handleClick} />\r
    </>\r
  );\r
}\r
\r
// Child only re-renders if onClick changes\r
const MemoizedChild = memo(({ onClick }) => {\r
  console.log('Child rendered');\r
  return <button onClick={onClick}>Click</button>;\r
});\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 4: React.memo */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>React.memo - Memoizing Components</h2>\r
        <p>\r
          <code>React.memo</code> prevents re-renders if props haven't changed. Less needed in\r
          React 19, but still useful for expensive components.\r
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
          <h3>Component Memoization:</h3>\r
          <MemoDemo />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`// Without memo: re-renders on every parent render\r
function ExpensiveChild({ value }) {\r
  console.log('Rendering ExpensiveChild');\r
  // ... expensive rendering logic\r
  return <div>{value}</div>;\r
}\r
\r
// With memo: only re-renders if value changes\r
const ExpensiveChild = memo(function ExpensiveChild({ value }) {\r
  console.log('Rendering ExpensiveChild');\r
  // ... expensive rendering logic\r
  return <div>{value}</div>;\r
});\r
\r
function Parent() {\r
  const [count, setCount] = useState(0);\r
  const [other, setOther] = useState(0);\r
\r
  return (\r
    <>\r
      <button onClick={() => setOther(o => o + 1)}>\r
        Update Other\r
      </button>\r
      <ExpensiveChild value={count} />\r
      {/* Child doesn't re-render when 'other' changes */}\r
    </>\r
  );\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 5: When NOT to Memoize */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>When NOT to Use Memoization</h2>\r
\r
        <div\r
          style={{\r
            background: 'var(--color-error)',\r
            color: 'white',\r
            padding: 'var(--space-4)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>\r
            Don't Memoize These:\r
          </h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Simple calculations (addition, string concatenation)\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Components that always re-render anyway\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Premature optimization without profiling\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Small lists (under 100 items)\r
            </li>\r
            <li style={{ color: 'white' }}>\r
              When the memoization cost exceeds the benefit\r
            </li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Section 6: Modern Approach */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>The Modern React 19 Approach</h2>\r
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
            Best Practice in React 19:\r
          </h3>\r
          <ol style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Start without memoization</strong> - Let the compiler optimize\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Profile your app</strong> - Use React DevTools Profiler\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Identify bottlenecks</strong> - Find actual performance issues\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Add memoization selectively</strong> - Only where needed\r
            </li>\r
            <li style={{ color: 'white' }}>\r
              <strong>Focus on composition</strong> - Better architecture beats memoization\r
            </li>\r
          </ol>\r
        </div>\r
      </section>\r
\r
      {/* Key Takeaways */}\r
      <section>\r
        <h2>Key Takeaways</h2>\r
        <ul>\r
          <li>React 19 compiler automatically optimizes most cases</li>\r
          <li>\r
            <code>useMemo</code> for expensive calculations, <code>useCallback</code> for stable\r
            function references\r
          </li>\r
          <li>\r
            <code>React.memo</code> for preventing unnecessary component re-renders\r
          </li>\r
          <li>Don't memoize prematurely - profile first!</li>\r
          <li>Component composition is often better than memoization</li>\r
          <li>In React 19, memoization is an optimization, not a requirement</li>\r
          <li>Next section: Performance patterns that work better than memoization!</li>\r
        </ul>\r
      </section>\r
    </LessonLayout>\r
  )\r
}\r
\r
// Example components\r
\r
function ExpensiveCalculation() {\r
  const [count, setCount] = useState(0)\r
  const [input, setInput] = useState('')\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
\r
  // Simulate expensive operation. ~3M iterations is perceptibly slow\r
  // without freezing the browser.\r
  const expensiveOperation = (num: number) => {\r
    let result = 0\r
    for (let i = 0; i < 3_000_000; i++) {\r
      result += num\r
    }\r
    return result\r
  }\r
\r
  // Memoized: only recompute when count changes — typing in the input\r
  // triggers re-renders but reuses the cached result.\r
  const result = useMemo(() => {\r
    console.log('Computing expensive result...')\r
    return expensiveOperation(count)\r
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
        <strong>Count:</strong> {count}\r
      </p>\r
      <p>\r
        <strong>Expensive Result:</strong> {result}\r
      </p>\r
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>\r
        Renders: {renderCount.current} · check console for computation logs\r
      </p>\r
\r
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-3)' }}>\r
        <button\r
          onClick={() => setCount((c) => c + 1)}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: 'var(--color-primary-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          Increment Count (triggers calculation)\r
        </button>\r
      </div>\r
\r
      <input\r
        type="text"\r
        value={input}\r
        onChange={(e) => setInput(e.target.value)}\r
        placeholder="Type here (doesn't trigger calculation)"\r
        style={{\r
          width: '100%',\r
          padding: 'var(--space-3)',\r
          border: '1px solid var(--border-color)',\r
          borderRadius: 'var(--radius-md)',\r
          fontSize: 'var(--font-size-base)',\r
          marginTop: 'var(--space-3)',\r
        }}\r
      />\r
    </div>\r
  )\r
}\r
\r
function CallbackExample() {\r
  const [count, setCount] = useState(0)\r
  const [text, setText] = useState('')\r
\r
  // Memoized callback\r
  const handleClick = useCallback(() => {\r
    setCount((c) => c + 1)\r
  }, [])\r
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
        <strong>Count:</strong> {count}\r
      </p>\r
      <input\r
        type="text"\r
        value={text}\r
        onChange={(e) => setText(e.target.value)}\r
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
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>\r
        Check console - child only re-renders when necessary\r
      </p>\r
      <MemoizedButton onClick={handleClick} />\r
    </div>\r
  )\r
}\r
\r
const MemoizedButton = memo(function MemoizedButton({ onClick }: { onClick: () => void }) {\r
  console.log('MemoizedButton rendered')\r
  return (\r
    <button\r
      onClick={onClick}\r
      style={{\r
        padding: 'var(--space-3) var(--space-6)',\r
        background: 'var(--color-accent-500)',\r
        color: 'white',\r
        border: 'none',\r
        borderRadius: 'var(--radius-md)',\r
        cursor: 'pointer',\r
      }}\r
    >\r
      Increment Count\r
    </button>\r
  )\r
})\r
\r
function MemoDemo() {\r
  const [count, setCount] = useState(0)\r
  const [other, setOther] = useState(0)\r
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
        <strong>Count:</strong> {count}\r
      </p>\r
      <p>\r
        <strong>Other:</strong> {other}\r
      </p>\r
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-3)' }}>\r
        Check console - ExpensiveChild only re-renders when count changes\r
      </p>\r
\r
      <div style={{ display: 'flex', gap: 'var(--space-2)' }}>\r
        <button\r
          onClick={() => setCount((c) => c + 1)}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: 'var(--color-primary-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          Update Count (child re-renders)\r
        </button>\r
        <button\r
          onClick={() => setOther((o) => o + 1)}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: 'var(--color-gray-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          Update Other (child doesn't re-render)\r
        </button>\r
      </div>\r
\r
      <div style={{ marginTop: 'var(--space-4)' }}>\r
        <ExpensiveChild value={count} />\r
      </div>\r
    </div>\r
  )\r
}\r
\r
const ExpensiveChild = memo(function ExpensiveChild({ value }: { value: number }) {\r
  console.log('ExpensiveChild rendered with value:', value)\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-3)',\r
        background: 'var(--color-success)',\r
        color: 'white',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <p style={{ color: 'white' }}>Memoized Child Component</p>\r
      <p style={{ color: 'white' }}>Value: {value}</p>\r
    </div>\r
  )\r
})\r
`,h={files:[{name:"App.tsx",language:"tsx",code:`import { useState, useMemo, useCallback, memo } from 'react'

// Simulate an expensive calculation
function expensiveCalculation(num: number): number {
  console.log('Computing expensive result...')
  let result = 0
  for (let i = 0; i < 3_000_000; i++) {
    result += num
  }
  return result
}

// Memoized child component
const MemoizedButton = memo(function MemoizedButton({ onClick, label }: { onClick: () => void; label: string }) {
  console.log('MemoizedButton rendered:', label)
  return (
    <button
      onClick={onClick}
      style={{ padding: '8px 16px', background: '#8b5cf6', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer', marginRight: 8 }}
    >
      {label}
    </button>
  )
})

export default function App() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('')

  // useMemo: only recompute when count changes
  const expensiveResult = useMemo(() => {
    return expensiveCalculation(count)
  }, [count])

  // useCallback: stable function reference
  const handleIncrement = useCallback(() => {
    setCount(c => c + 1)
  }, [])

  const handleReset = useCallback(() => {
    setCount(0)
  }, [])

  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>useMemo - Expensive Calculation</h2>
      <p>Count: <strong>{count}</strong></p>
      <p>Expensive Result: <strong>{expensiveResult}</strong></p>
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>
        Check the console - computation only runs when count changes, not when you type.
      </p>

      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type here (no recomputation)..."
        style={{ padding: 8, fontSize: 14, width: '100%', marginBottom: 16, border: '1px solid var(--pg-card-border)', borderRadius: 4 }}
      />

      <hr style={{ margin: '20px 0' }} />

      <h2>useCallback - Stable References</h2>
      <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginBottom: 8 }}>
        Check the console - MemoizedButton only renders when its props change.
      </p>
      <MemoizedButton onClick={handleIncrement} label="Increment" />
      <MemoizedButton onClick={handleReset} label="Reset" />
    </div>
  )
}
`}],entryFile:"App.tsx",height:450};function j(){return e.jsxs(p,{title:"Memoization (When You Need It)",playgroundConfig:h,sourceCode:m,children:[e.jsxs("p",{children:["In React 19, the ",e.jsx("strong",{children:"React Compiler"})," automatically optimizes most components. Manual memoization with ",e.jsx("code",{children:"useMemo"})," and ",e.jsx("code",{children:"useCallback"})," is now optional in many cases!"]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"React 19 & The Compiler"}),e.jsx("p",{children:"React 19 introduces an automatic compiler that memoizes components and values behind the scenes. This means:"}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"What's Automatic:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Component re-renders are optimized automatically"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Simple calculations are memoized by the compiler"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Object and array references are stable when possible"}),e.jsx("li",{style:{color:"white"},children:"Most cases don't need manual memoization!"})]})]}),e.jsxs("div",{style:{background:"var(--color-warning)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"When You Still Need Manual Memoization:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Expensive computations (heavy calculations, large data processing)"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Referential equality for dependencies (useEffect, custom hooks)"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Preventing unnecessary child re-renders in large lists"}),e.jsx("li",{style:{color:"white"},children:"When profiling shows a performance issue"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"useMemo - Memoizing Values"}),e.jsxs("p",{children:[e.jsx("code",{children:"useMemo"})," caches the result of a calculation between re-renders. Use it for expensive computations."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Expensive Calculation Example:"}),e.jsx(v,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function ExpensiveCalculation() {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState('');

  // Without useMemo: runs on every render
  // const result = expensiveOperation(count);

  // With useMemo: only runs when count changes
  const result = useMemo(() => {
    console.log('Computing...');
    return expensiveOperation(count);
  }, [count]); // Only recompute when count changes

  return (
    <>
      <p>Result: {result}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
    </>
  );
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"useCallback - Memoizing Functions"}),e.jsxs("p",{children:[e.jsx("code",{children:"useCallback"})," returns a memoized callback function. Useful when passing callbacks to optimized child components."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Callback Example:"}),e.jsx(g,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function Parent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // Without useCallback: new function on every render
  // const handleClick = () => setCount(c => c + 1);

  // With useCallback: same function reference
  const handleClick = useCallback(() => {
    setCount(c => c + 1);
  }, []); // Empty deps - function never changes

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <MemoizedChild onClick={handleClick} />
    </>
  );
}

// Child only re-renders if onClick changes
const MemoizedChild = memo(({ onClick }) => {
  console.log('Child rendered');
  return <button onClick={onClick}>Click</button>;
});`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"React.memo - Memoizing Components"}),e.jsxs("p",{children:[e.jsx("code",{children:"React.memo"})," prevents re-renders if props haven't changed. Less needed in React 19, but still useful for expensive components."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Component Memoization:"}),e.jsx(x,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`// Without memo: re-renders on every parent render
function ExpensiveChild({ value }) {
  console.log('Rendering ExpensiveChild');
  // ... expensive rendering logic
  return <div>{value}</div>;
}

// With memo: only re-renders if value changes
const ExpensiveChild = memo(function ExpensiveChild({ value }) {
  console.log('Rendering ExpensiveChild');
  // ... expensive rendering logic
  return <div>{value}</div>;
});

function Parent() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  return (
    <>
      <button onClick={() => setOther(o => o + 1)}>
        Update Other
      </button>
      <ExpensiveChild value={count} />
      {/* Child doesn't re-render when 'other' changes */}
    </>
  );
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"When NOT to Use Memoization"}),e.jsxs("div",{style:{background:"var(--color-error)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Don't Memoize These:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Simple calculations (addition, string concatenation)"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Components that always re-render anyway"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Premature optimization without profiling"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Small lists (under 100 items)"}),e.jsx("li",{style:{color:"white"},children:"When the memoization cost exceeds the benefit"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"The Modern React 19 Approach"}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Best Practice in React 19:"}),e.jsxs("ol",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Start without memoization"})," - Let the compiler optimize"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Profile your app"})," - Use React DevTools Profiler"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Identify bottlenecks"})," - Find actual performance issues"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Add memoization selectively"})," - Only where needed"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Focus on composition"})," - Better architecture beats memoization"]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"React 19 compiler automatically optimizes most cases"}),e.jsxs("li",{children:[e.jsx("code",{children:"useMemo"})," for expensive calculations, ",e.jsx("code",{children:"useCallback"})," for stable function references"]}),e.jsxs("li",{children:[e.jsx("code",{children:"React.memo"})," for preventing unnecessary component re-renders"]}),e.jsx("li",{children:"Don't memoize prematurely - profile first!"}),e.jsx("li",{children:"Component composition is often better than memoization"}),e.jsx("li",{children:"In React 19, memoization is an optimization, not a requirement"}),e.jsx("li",{children:"Next section: Performance patterns that work better than memoization!"})]})]})]})}function v(){const[t,o]=r.useState(0),[s,i]=r.useState(""),n=r.useRef(0);n.current+=1;const a=c=>{let l=0;for(let d=0;d<3e6;d++)l+=c;return l},u=r.useMemo(()=>(console.log("Computing expensive result..."),a(t)),[t]);return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Count:"})," ",t]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Expensive Result:"})," ",u]}),e.jsxs("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:["Renders: ",n.current," · check console for computation logs"]}),e.jsx("div",{style:{display:"flex",gap:"var(--space-2)",marginTop:"var(--space-3)"},children:e.jsx("button",{onClick:()=>o(c=>c+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Increment Count (triggers calculation)"})}),e.jsx("input",{type:"text",value:s,onChange:c=>i(c.target.value),placeholder:"Type here (doesn't trigger calculation)",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginTop:"var(--space-3)"}})]})}function g(){const[t,o]=r.useState(0),[s,i]=r.useState(""),n=r.useCallback(()=>{o(a=>a+1)},[]);return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Count:"})," ",t]}),e.jsx("input",{type:"text",value:s,onChange:a=>i(a.target.value),placeholder:"Type here...",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginBottom:"var(--space-3)"}}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"Check console - child only re-renders when necessary"}),e.jsx(y,{onClick:n})]})}const y=r.memo(function({onClick:o}){return console.log("MemoizedButton rendered"),e.jsx("button",{onClick:o,style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Increment Count"})});function x(){const[t,o]=r.useState(0),[s,i]=r.useState(0);return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Count:"})," ",t]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Other:"})," ",s]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginBottom:"var(--space-3)"},children:"Check console - ExpensiveChild only re-renders when count changes"}),e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)"},children:[e.jsx("button",{onClick:()=>o(n=>n+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Update Count (child re-renders)"}),e.jsx("button",{onClick:()=>i(n=>n+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-gray-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Update Other (child doesn't re-render)"})]}),e.jsx("div",{style:{marginTop:"var(--space-4)"},children:e.jsx(b,{value:t})})]})}const b=r.memo(function({value:o}){return console.log("ExpensiveChild rendered with value:",o),e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{color:"white"},children:"Memoized Child Component"}),e.jsxs("p",{style:{color:"white"},children:["Value: ",o]})]})});export{j as default,h as playgroundConfig};
//# sourceMappingURL=MemoizationWhenNeeded-CkuNfMLZ.js.map
