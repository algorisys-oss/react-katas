import{j as e,r as t}from"./react-vendor-olMRkPl8.js";import{L as p}from"./lesson-layout-C1b7roRx.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";const m=`import { useState, useMemo, useCallback, memo, useRef } from 'react'
import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundConfig } from '@components/playground'
import sourceCode from './MemoizationWhenNeeded.tsx?raw'

export const playgroundConfig: PlaygroundConfig = {
  files: [
    {
      name: 'App.tsx',
      language: 'tsx',
      code: \`import { useState, useMemo, useCallback, memo } from 'react'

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
\`,
    },
  ],
  entryFile: 'App.tsx',
  height: 450,
}

export default function MemoizationWhenNeeded() {
  return (
    <LessonLayout title="Memoization (When You Need It)" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>
      <p>
        In React 19, the <strong>React Compiler</strong> automatically optimizes most components.
        Manual memoization with <code>useMemo</code> and <code>useCallback</code> is now optional
        in many cases!
      </p>

      {/* Section 1: React 19 Changes */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>React 19 & The Compiler</h2>
        <p>
          React 19 introduces an automatic compiler that memoizes components and values behind the
          scenes. This means:
        </p>

        <div
          style={{
            background: 'var(--color-success)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>What's Automatic:</h3>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Component re-renders are optimized automatically
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Simple calculations are memoized by the compiler
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Object and array references are stable when possible
            </li>
            <li style={{ color: 'white' }}>Most cases don't need manual memoization!</li>
          </ul>
        </div>

        <div
          style={{
            background: 'var(--color-warning)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>
            When You Still Need Manual Memoization:
          </h3>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Expensive computations (heavy calculations, large data processing)
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Referential equality for dependencies (useEffect, custom hooks)
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Preventing unnecessary child re-renders in large lists
            </li>
            <li style={{ color: 'white' }}>
              When profiling shows a performance issue
            </li>
          </ul>
        </div>
      </section>

      {/* Section 2: useMemo */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>useMemo - Memoizing Values</h2>
        <p>
          <code>useMemo</code> caches the result of a calculation between re-renders. Use it for
          expensive computations.
        </p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Expensive Calculation Example:</h3>
          <ExpensiveCalculation />

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function ExpensiveCalculation() {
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
}\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 3: useCallback */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>useCallback - Memoizing Functions</h2>
        <p>
          <code>useCallback</code> returns a memoized callback function. Useful when passing
          callbacks to optimized child components.
        </p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Callback Example:</h3>
          <CallbackExample />

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function Parent() {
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
});\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 4: React.memo */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>React.memo - Memoizing Components</h2>
        <p>
          <code>React.memo</code> prevents re-renders if props haven't changed. Less needed in
          React 19, but still useful for expensive components.
        </p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Component Memoization:</h3>
          <MemoDemo />

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`// Without memo: re-renders on every parent render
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
}\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 5: When NOT to Memoize */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>When NOT to Use Memoization</h2>

        <div
          style={{
            background: 'var(--color-error)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>
            Don't Memoize These:
          </h3>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Simple calculations (addition, string concatenation)
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Components that always re-render anyway
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Premature optimization without profiling
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Small lists (under 100 items)
            </li>
            <li style={{ color: 'white' }}>
              When the memoization cost exceeds the benefit
            </li>
          </ul>
        </div>
      </section>

      {/* Section 6: Modern Approach */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>The Modern React 19 Approach</h2>

        <div
          style={{
            background: 'var(--color-info)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>
            Best Practice in React 19:
          </h3>
          <ol style={{ paddingLeft: 'var(--space-6)' }}>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              <strong>Start without memoization</strong> - Let the compiler optimize
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              <strong>Profile your app</strong> - Use React DevTools Profiler
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              <strong>Identify bottlenecks</strong> - Find actual performance issues
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              <strong>Add memoization selectively</strong> - Only where needed
            </li>
            <li style={{ color: 'white' }}>
              <strong>Focus on composition</strong> - Better architecture beats memoization
            </li>
          </ol>
        </div>
      </section>

      {/* Key Takeaways */}
      <section>
        <h2>Key Takeaways</h2>
        <ul>
          <li>React 19 compiler automatically optimizes most cases</li>
          <li>
            <code>useMemo</code> for expensive calculations, <code>useCallback</code> for stable
            function references
          </li>
          <li>
            <code>React.memo</code> for preventing unnecessary component re-renders
          </li>
          <li>Don't memoize prematurely - profile first!</li>
          <li>Component composition is often better than memoization</li>
          <li>In React 19, memoization is an optimization, not a requirement</li>
          <li>Next section: Performance patterns that work better than memoization!</li>
        </ul>
      </section>
    </LessonLayout>
  )
}

// Example components

function ExpensiveCalculation() {
  const [count, setCount] = useState(0)
  const [input, setInput] = useState('')
  const renderCount = useRef(0)
  renderCount.current += 1

  // Simulate expensive operation. ~3M iterations is perceptibly slow
  // without freezing the browser.
  const expensiveOperation = (num: number) => {
    let result = 0
    for (let i = 0; i < 3_000_000; i++) {
      result += num
    }
    return result
  }

  // Memoized: only recompute when count changes — typing in the input
  // triggers re-renders but reuses the cached result.
  const result = useMemo(() => {
    console.log('Computing expensive result...')
    return expensiveOperation(count)
  }, [count])

  return (
    <div
      style={{
        padding: 'var(--space-4)',
        background: 'var(--bg-tertiary)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <p>
        <strong>Count:</strong> {count}
      </p>
      <p>
        <strong>Expensive Result:</strong> {result}
      </p>
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>
        Renders: {renderCount.current} · check console for computation logs
      </p>

      <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-3)' }}>
        <button
          onClick={() => setCount((c) => c + 1)}
          style={{
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--color-primary-500)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
          }}
        >
          Increment Count (triggers calculation)
        </button>
      </div>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type here (doesn't trigger calculation)"
        style={{
          width: '100%',
          padding: 'var(--space-3)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          fontSize: 'var(--font-size-base)',
          marginTop: 'var(--space-3)',
        }}
      />
    </div>
  )
}

function CallbackExample() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('')

  // Memoized callback
  const handleClick = useCallback(() => {
    setCount((c) => c + 1)
  }, [])

  return (
    <div
      style={{
        padding: 'var(--space-4)',
        background: 'var(--bg-tertiary)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <p>
        <strong>Count:</strong> {count}
      </p>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here..."
        style={{
          width: '100%',
          padding: 'var(--space-3)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          fontSize: 'var(--font-size-base)',
          marginBottom: 'var(--space-3)',
        }}
      />
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>
        Check console - child only re-renders when necessary
      </p>
      <MemoizedButton onClick={handleClick} />
    </div>
  )
}

const MemoizedButton = memo(function MemoizedButton({ onClick }: { onClick: () => void }) {
  console.log('MemoizedButton rendered')
  return (
    <button
      onClick={onClick}
      style={{
        padding: 'var(--space-3) var(--space-6)',
        background: 'var(--color-accent-500)',
        color: 'white',
        border: 'none',
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
      }}
    >
      Increment Count
    </button>
  )
})

function MemoDemo() {
  const [count, setCount] = useState(0)
  const [other, setOther] = useState(0)

  return (
    <div
      style={{
        padding: 'var(--space-4)',
        background: 'var(--bg-tertiary)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <p>
        <strong>Count:</strong> {count}
      </p>
      <p>
        <strong>Other:</strong> {other}
      </p>
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-3)' }}>
        Check console - ExpensiveChild only re-renders when count changes
      </p>

      <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
        <button
          onClick={() => setCount((c) => c + 1)}
          style={{
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--color-primary-500)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
          }}
        >
          Update Count (child re-renders)
        </button>
        <button
          onClick={() => setOther((o) => o + 1)}
          style={{
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--color-gray-500)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
          }}
        >
          Update Other (child doesn't re-render)
        </button>
      </div>

      <div style={{ marginTop: 'var(--space-4)' }}>
        <ExpensiveChild value={count} />
      </div>
    </div>
  )
}

const ExpensiveChild = memo(function ExpensiveChild({ value }: { value: number }) {
  console.log('ExpensiveChild rendered with value:', value)
  return (
    <div
      style={{
        padding: 'var(--space-3)',
        background: 'var(--color-success)',
        color: 'white',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <p style={{ color: 'white' }}>Memoized Child Component</p>
      <p style={{ color: 'white' }}>Value: {value}</p>
    </div>
  )
})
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
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"When NOT to Use Memoization"}),e.jsxs("div",{style:{background:"var(--color-error)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Don't Memoize These:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Simple calculations (addition, string concatenation)"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Components that always re-render anyway"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Premature optimization without profiling"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Small lists (under 100 items)"}),e.jsx("li",{style:{color:"white"},children:"When the memoization cost exceeds the benefit"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"The Modern React 19 Approach"}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Best Practice in React 19:"}),e.jsxs("ol",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Start without memoization"})," - Let the compiler optimize"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Profile your app"})," - Use React DevTools Profiler"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Identify bottlenecks"})," - Find actual performance issues"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Add memoization selectively"})," - Only where needed"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Focus on composition"})," - Better architecture beats memoization"]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"React 19 compiler automatically optimizes most cases"}),e.jsxs("li",{children:[e.jsx("code",{children:"useMemo"})," for expensive calculations, ",e.jsx("code",{children:"useCallback"})," for stable function references"]}),e.jsxs("li",{children:[e.jsx("code",{children:"React.memo"})," for preventing unnecessary component re-renders"]}),e.jsx("li",{children:"Don't memoize prematurely - profile first!"}),e.jsx("li",{children:"Component composition is often better than memoization"}),e.jsx("li",{children:"In React 19, memoization is an optimization, not a requirement"}),e.jsx("li",{children:"Next section: Performance patterns that work better than memoization!"})]})]})]})}function v(){const[o,n]=t.useState(0),[s,i]=t.useState(""),r=t.useRef(0);r.current+=1;const a=c=>{let l=0;for(let d=0;d<3e6;d++)l+=c;return l},u=t.useMemo(()=>(console.log("Computing expensive result..."),a(o)),[o]);return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Count:"})," ",o]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Expensive Result:"})," ",u]}),e.jsxs("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:["Renders: ",r.current," · check console for computation logs"]}),e.jsx("div",{style:{display:"flex",gap:"var(--space-2)",marginTop:"var(--space-3)"},children:e.jsx("button",{onClick:()=>n(c=>c+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Increment Count (triggers calculation)"})}),e.jsx("input",{type:"text",value:s,onChange:c=>i(c.target.value),placeholder:"Type here (doesn't trigger calculation)",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginTop:"var(--space-3)"}})]})}function g(){const[o,n]=t.useState(0),[s,i]=t.useState(""),r=t.useCallback(()=>{n(a=>a+1)},[]);return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Count:"})," ",o]}),e.jsx("input",{type:"text",value:s,onChange:a=>i(a.target.value),placeholder:"Type here...",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginBottom:"var(--space-3)"}}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"Check console - child only re-renders when necessary"}),e.jsx(y,{onClick:r})]})}const y=t.memo(function({onClick:n}){return console.log("MemoizedButton rendered"),e.jsx("button",{onClick:n,style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Increment Count"})});function x(){const[o,n]=t.useState(0),[s,i]=t.useState(0);return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Count:"})," ",o]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Other:"})," ",s]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginBottom:"var(--space-3)"},children:"Check console - ExpensiveChild only re-renders when count changes"}),e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)"},children:[e.jsx("button",{onClick:()=>n(r=>r+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Update Count (child re-renders)"}),e.jsx("button",{onClick:()=>i(r=>r+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-gray-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Update Other (child doesn't re-render)"})]}),e.jsx("div",{style:{marginTop:"var(--space-4)"},children:e.jsx(b,{value:o})})]})}const b=t.memo(function({value:n}){return console.log("ExpensiveChild rendered with value:",n),e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{color:"white"},children:"Memoized Child Component"}),e.jsxs("p",{style:{color:"white"},children:["Value: ",n]})]})});export{j as default,h as playgroundConfig};
//# sourceMappingURL=MemoizationWhenNeeded-Dwxdzjly.js.map
