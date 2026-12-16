import{j as e,r as t}from"./react-vendor-olMRkPl8.js";import{L as l}from"./lesson-layout-C1b7roRx.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";const p=`import React, { useState, useRef, useEffect } from 'react'
import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundVariant } from '@components/playground'
import sourceCode from './UseRef.tsx?raw'

export const playgroundVariants: PlaygroundVariant[] = [
  {
    id: 'state-loop',
    label: 'Before — useState for non-render value',
    description:
      'Trying to count renders with useState causes an infinite loop: the increment triggers a re-render, which re-runs the effect, which increments again. React aborts with "Too many re-renders".',
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState, useEffect } from 'react'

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
\`,
      },
    ],
    entryFile: 'App.tsx',
    height: 240,
  },
  {
    id: 'ref-counter',
    label: 'After — useRef',
    description:
      "useRef stores a mutable value that survives renders without triggering one. Perfect for values you need to read but don't want to drive UI updates.",
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState, useRef } from 'react'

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
\`,
      },
    ],
    entryFile: 'App.tsx',
    height: 240,
  },
  {
    id: 'use-cases-tour',
    label: 'DOM access + stopwatch',
    description:
      'Two canonical useRef use cases: focusing an input via a ref to the DOM node, and a stopwatch where the interval handle lives in a ref so it can be cleared later.',
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState, useRef, useEffect } from 'react'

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
\`,
      },
    ],
    entryFile: 'App.tsx',
    height: 500,
  },
]

export default function UseRef() {
  return (
    <LessonLayout title="useRef Hook" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>
      <p>
        The <code>useRef</code> hook lets you reference values that don't trigger re-renders when
        changed. It's perfect for accessing DOM elements and storing mutable values.
      </p>

      {/* Section 1: What is useRef? */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>What is useRef?</h2>
        <p>
          <code>useRef</code> returns a mutable object with a <code>.current</code> property that
          persists across renders.
        </p>

        <pre>
          <code>{\`const ref = useRef(initialValue);

// Access the value
console.log(ref.current);

// Update the value (doesn't cause re-render!)
ref.current = newValue;\`}</code>
        </pre>

        <div
          style={{
            background: 'var(--color-info)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <p style={{ color: 'white', fontWeight: 'bold' }}>Key Difference:</p>
          <p style={{ color: 'white' }}>
            Changing <code>ref.current</code> does NOT trigger a re-render, unlike{' '}
            <code>setState</code>!
          </p>
        </div>
      </section>

      {/* Section 2: DOM Access */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Use Case 1: Accessing DOM Elements</h2>
        <p>The most common use - directly access and manipulate DOM elements.</p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Focus Input Example:</h3>
          <FocusInput />

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function FocusInput() {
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
}\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 3: Mutable Values */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Use Case 2: Storing Mutable Values</h2>
        <p>
          Use refs to store values that change but shouldn't trigger re-renders (timers, previous
          values, etc.)
        </p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Render Counter:</h3>
          <RenderCounter />

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function RenderCounter() {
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
}\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 4: Previous Value */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Use Case 3: Tracking Previous Values</h2>
        <p>Store the previous value of state or props using refs.</p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Previous Value Tracker:</h3>
          <PreviousValue />

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function PreviousValue() {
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
}\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 5: Timer Management */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Use Case 4: Managing Timers</h2>
        <p>Store timer IDs in refs so you can clear them from any function.</p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Stopwatch:</h3>
          <Stopwatch />

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function Stopwatch() {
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
}\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 6: Scroll to Element */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Use Case 5: Scrolling to Elements</h2>
        <p>Use refs to programmatically scroll to specific elements.</p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Scroll Example:</h3>
          <ScrollToElement />

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function ScrollToElement() {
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
}\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 7: Refs vs State */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>useRef vs useState</h2>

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
            <h3 style={{ color: 'var(--on-surface-primary)' }}>useState</h3>
            <ul>
              <li>Triggers re-render when updated</li>
              <li>Use for UI data</li>
              <li>Asynchronous updates</li>
              <li>Immutable update pattern</li>
            </ul>
            <pre style={{ marginTop: 'var(--space-3)' }}>
              <code>{\`const [count, setCount] = useState(0);
setCount(c => c + 1); // Re-renders\`}</code>
            </pre>
          </div>

          <div
            style={{
              padding: 'var(--space-4)',
              background: 'var(--surface-accent)',
              borderRadius: 'var(--radius-lg)',
            }}
          >
            <h3 style={{ color: 'var(--on-surface-accent)' }}>useRef</h3>
            <ul>
              <li>No re-render when updated</li>
              <li>Use for non-UI data</li>
              <li>Synchronous updates</li>
              <li>Mutable .current property</li>
            </ul>
            <pre style={{ marginTop: 'var(--space-3)' }}>
              <code>{\`const countRef = useRef(0);
countRef.current += 1; // No re-render\`}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Section 8: Common Patterns */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Common Patterns</h2>

        <div
          style={{
            background: 'var(--color-success)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>When to Use useRef</h3>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Accessing DOM elements (focus, scroll, measure)
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Storing timer/interval IDs
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Tracking previous values
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Storing mutable values that don't affect rendering
            </li>
            <li style={{ color: 'white' }}>Avoiding re-renders for internal state</li>
          </ul>
        </div>
      </section>

      {/* Key Takeaways */}
      <section>
        <h2>Key Takeaways</h2>
        <ul>
          <li>
            <code>useRef</code> creates a mutable object that persists across renders
          </li>
          <li>
            Changing <code>ref.current</code> doesn't trigger re-renders
          </li>
          <li>Perfect for accessing DOM elements with the ref attribute</li>
          <li>Use refs for values that change but don't affect the UI</li>
          <li>Common uses: DOM access, timers, previous values, instance variables</li>
          <li>
            Use <code>useState</code> for UI data, <code>useRef</code> for everything else
          </li>
        </ul>
      </section>
    </LessonLayout>
  )
}

// Helper components

function FocusInput() {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFocus = () => {
    inputRef.current?.focus()
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        placeholder="Click button to focus me"
        style={{
          padding: 'var(--space-3)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          fontSize: 'var(--font-size-base)',
          marginRight: 'var(--space-2)',
        }}
      />
      <button
        onClick={handleFocus}
        style={{
          padding: 'var(--space-3) var(--space-6)',
          background: 'var(--color-primary-500)',
          color: 'white',
          border: 'none',
          borderRadius: 'var(--radius-md)',
          cursor: 'pointer',
        }}
      >
        Focus Input
      </button>
    </div>
  )
}

function RenderCounter() {
  const [count, setCount] = useState(0)
  const renderCount = useRef(0)

  // This runs on every render but doesn't cause a re-render
  renderCount.current += 1

  return (
    <div
      style={{
        padding: 'var(--space-4)',
        background: 'var(--bg-tertiary)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <p>
        <strong>State Count:</strong> {count}
      </p>
      <p>
        <strong>Render Count:</strong> {renderCount.current}
      </p>
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>
        Notice: Render count increases without causing additional renders!
      </p>
      <button
        onClick={() => setCount(c => c + 1)}
        style={{
          padding: 'var(--space-2) var(--space-4)',
          background: 'var(--color-primary-500)',
          color: 'white',
          border: 'none',
          borderRadius: 'var(--radius-md)',
          cursor: 'pointer',
          marginTop: 'var(--space-3)',
        }}
      >
        Increment State
      </button>
    </div>
  )
}

function PreviousValue() {
  const [count, setCount] = useState(0)
  const prevCountRef = useRef(0)

  useEffect(() => {
    prevCountRef.current = count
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
        <strong>Current:</strong> {count}
      </p>
      <p>
        <strong>Previous:</strong> {prevCountRef.current}
      </p>
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>
        The previous value is stored in a ref and updated after each render
      </p>
      <button
        onClick={() => setCount(c => c + 1)}
        style={{
          padding: 'var(--space-2) var(--space-4)',
          background: 'var(--color-accent-500)',
          color: 'white',
          border: 'none',
          borderRadius: 'var(--radius-md)',
          cursor: 'pointer',
          marginTop: 'var(--space-3)',
        }}
      >
        Increment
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
      setTime((t) => t + 1)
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
    <div
      style={{
        padding: 'var(--space-4)',
        background: 'var(--bg-tertiary)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <div
        style={{
          fontSize: 'var(--font-size-3xl)',
          fontWeight: 'bold',
          color: 'var(--color-primary-600)',
          marginBottom: 'var(--space-4)',
          textAlign: 'center',
        }}
      >
        {time}s
      </div>
      <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
        <button
          onClick={start}
          disabled={isRunning}
          style={{
            padding: 'var(--space-2) var(--space-4)',
            background: isRunning ? 'var(--color-gray-400)' : 'var(--color-success)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: isRunning ? 'not-allowed' : 'pointer',
          }}
        >
          Start
        </button>
        <button
          onClick={stop}
          disabled={!isRunning}
          style={{
            padding: 'var(--space-2) var(--space-4)',
            background: !isRunning ? 'var(--color-gray-400)' : 'var(--color-error)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: !isRunning ? 'not-allowed' : 'pointer',
          }}
        >
          Stop
        </button>
        <button
          onClick={reset}
          style={{
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--color-gray-500)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
          }}
        >
          Reset
        </button>
      </div>
    </div>
  )
}

function ScrollToElement() {
  const topRef = useRef<HTMLDivElement>(null)
  const middleRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    })
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
        <button
          onClick={() => scrollTo(topRef)}
          style={{
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--color-primary-500)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
          }}
        >
          Scroll to Top
        </button>
        <button
          onClick={() => scrollTo(middleRef)}
          style={{
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--color-accent-500)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
          }}
        >
          Scroll to Middle
        </button>
        <button
          onClick={() => scrollTo(bottomRef)}
          style={{
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--color-success)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
          }}
        >
          Scroll to Bottom
        </button>
      </div>

      <div
        style={{
          maxHeight: '300px',
          overflow: 'auto',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: 'var(--space-4)',
        }}
      >
        <div
          ref={topRef}
          style={{
            padding: 'var(--space-4)',
            background: 'var(--surface-primary)',
            borderRadius: 'var(--radius-md)',
            marginBottom: 'var(--space-4)',
          }}
        >
          <strong>Top Section</strong>
          <p>This is the top of the scrollable area</p>
        </div>

        <div style={{ height: '200px', background: 'var(--bg-tertiary)', marginBottom: 'var(--space-4)' }}>
          <p style={{ padding: 'var(--space-4)' }}>Spacer content...</p>
        </div>

        <div
          ref={middleRef}
          style={{
            padding: 'var(--space-4)',
            background: 'var(--surface-accent)',
            borderRadius: 'var(--radius-md)',
            marginBottom: 'var(--space-4)',
          }}
        >
          <strong>Middle Section</strong>
          <p>This is the middle of the scrollable area</p>
        </div>

        <div style={{ height: '200px', background: 'var(--bg-tertiary)', marginBottom: 'var(--space-4)' }}>
          <p style={{ padding: 'var(--space-4)' }}>More spacer content...</p>
        </div>

        <div
          ref={bottomRef}
          style={{
            padding: 'var(--space-4)',
            background: 'var(--color-success)',
            color: 'white',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <strong style={{ color: 'white' }}>Bottom Section</strong>
          <p style={{ color: 'white' }}>This is the bottom of the scrollable area</p>
        </div>
      </div>
    </div>
  )
}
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
`}],entryFile:"App.tsx",height:500}];function j(){return e.jsxs(l,{title:"useRef Hook",playgroundVariants:v,sourceCode:p,children:[e.jsxs("p",{children:["The ",e.jsx("code",{children:"useRef"})," hook lets you reference values that don't trigger re-renders when changed. It's perfect for accessing DOM elements and storing mutable values."]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What is useRef?"}),e.jsxs("p",{children:[e.jsx("code",{children:"useRef"})," returns a mutable object with a ",e.jsx("code",{children:".current"})," property that persists across renders."]}),e.jsx("pre",{children:e.jsx("code",{children:`const ref = useRef(initialValue);

// Access the value
console.log(ref.current);

// Update the value (doesn't cause re-render!)
ref.current = newValue;`})}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("p",{style:{color:"white",fontWeight:"bold"},children:"Key Difference:"}),e.jsxs("p",{style:{color:"white"},children:["Changing ",e.jsx("code",{children:"ref.current"})," does NOT trigger a re-render, unlike"," ",e.jsx("code",{children:"setState"}),"!"]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Use Case 1: Accessing DOM Elements"}),e.jsx("p",{children:"The most common use - directly access and manipulate DOM elements."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Focus Input Example:"}),e.jsx(g,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function FocusInput() {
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
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Use Case 2: Storing Mutable Values"}),e.jsx("p",{children:"Use refs to store values that change but shouldn't trigger re-renders (timers, previous values, etc.)"}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Render Counter:"}),e.jsx(f,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function RenderCounter() {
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
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Use Case 3: Tracking Previous Values"}),e.jsx("p",{children:"Store the previous value of state or props using refs."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Previous Value Tracker:"}),e.jsx(h,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function PreviousValue() {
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
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Use Case 4: Managing Timers"}),e.jsx("p",{children:"Store timer IDs in refs so you can clear them from any function."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Stopwatch:"}),e.jsx(m,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function Stopwatch() {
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
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Use Case 5: Scrolling to Elements"}),e.jsx("p",{children:"Use refs to programmatically scroll to specific elements."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Scroll Example:"}),e.jsx(b,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function ScrollToElement() {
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
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"useRef vs useState"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{style:{color:"var(--on-surface-primary)"},children:"useState"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Triggers re-render when updated"}),e.jsx("li",{children:"Use for UI data"}),e.jsx("li",{children:"Asynchronous updates"}),e.jsx("li",{children:"Immutable update pattern"})]}),e.jsx("pre",{style:{marginTop:"var(--space-3)"},children:e.jsx("code",{children:`const [count, setCount] = useState(0);
setCount(c => c + 1); // Re-renders`})})]}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{style:{color:"var(--on-surface-accent)"},children:"useRef"}),e.jsxs("ul",{children:[e.jsx("li",{children:"No re-render when updated"}),e.jsx("li",{children:"Use for non-UI data"}),e.jsx("li",{children:"Synchronous updates"}),e.jsx("li",{children:"Mutable .current property"})]}),e.jsx("pre",{style:{marginTop:"var(--space-3)"},children:e.jsx("code",{children:`const countRef = useRef(0);
countRef.current += 1; // No re-render`})})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Common Patterns"}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"When to Use useRef"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Accessing DOM elements (focus, scroll, measure)"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Storing timer/interval IDs"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Tracking previous values"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Storing mutable values that don't affect rendering"}),e.jsx("li",{style:{color:"white"},children:"Avoiding re-renders for internal state"})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("code",{children:"useRef"})," creates a mutable object that persists across renders"]}),e.jsxs("li",{children:["Changing ",e.jsx("code",{children:"ref.current"})," doesn't trigger re-renders"]}),e.jsx("li",{children:"Perfect for accessing DOM elements with the ref attribute"}),e.jsx("li",{children:"Use refs for values that change but don't affect the UI"}),e.jsx("li",{children:"Common uses: DOM access, timers, previous values, instance variables"}),e.jsxs("li",{children:["Use ",e.jsx("code",{children:"useState"})," for UI data, ",e.jsx("code",{children:"useRef"})," for everything else"]})]})]})]})}function g(){const r=t.useRef(null),o=()=>{var n;(n=r.current)==null||n.focus()};return e.jsxs("div",{children:[e.jsx("input",{ref:r,type:"text",placeholder:"Click button to focus me",style:{padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginRight:"var(--space-2)"}}),e.jsx("button",{onClick:o,style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Focus Input"})]})}function f(){const[r,o]=t.useState(0),n=t.useRef(0);return n.current+=1,e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"State Count:"})," ",r]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Render Count:"})," ",n.current]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"Notice: Render count increases without causing additional renders!"}),e.jsx("button",{onClick:()=>o(s=>s+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginTop:"var(--space-3)"},children:"Increment State"})]})}function h(){const[r,o]=t.useState(0),n=t.useRef(0);return t.useEffect(()=>{n.current=r},[r]),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Current:"})," ",r]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Previous:"})," ",n.current]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"The previous value is stored in a ref and updated after each render"}),e.jsx("button",{onClick:()=>o(s=>s+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginTop:"var(--space-3)"},children:"Increment"})]})}function m(){const[r,o]=t.useState(0),[n,s]=t.useState(!1),a=t.useRef(null),i=()=>{a.current||(s(!0),a.current=window.setInterval(()=>{o(u=>u+1)},1e3))},c=()=>{a.current&&(clearInterval(a.current),a.current=null,s(!1))},d=()=>{c(),o(0)};return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("div",{style:{fontSize:"var(--font-size-3xl)",fontWeight:"bold",color:"var(--color-primary-600)",marginBottom:"var(--space-4)",textAlign:"center"},children:[r,"s"]}),e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)"},children:[e.jsx("button",{onClick:i,disabled:n,style:{padding:"var(--space-2) var(--space-4)",background:n?"var(--color-gray-400)":"var(--color-success)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:n?"not-allowed":"pointer"},children:"Start"}),e.jsx("button",{onClick:c,disabled:!n,style:{padding:"var(--space-2) var(--space-4)",background:n?"var(--color-error)":"var(--color-gray-400)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:n?"pointer":"not-allowed"},children:"Stop"}),e.jsx("button",{onClick:d,style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-gray-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Reset"})]})]})}function b(){const r=t.useRef(null),o=t.useRef(null),n=t.useRef(null),s=a=>{var i;(i=a.current)==null||i.scrollIntoView({behavior:"smooth",block:"center"})};return e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-4)"},children:[e.jsx("button",{onClick:()=>s(r),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Scroll to Top"}),e.jsx("button",{onClick:()=>s(o),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Scroll to Middle"}),e.jsx("button",{onClick:()=>s(n),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-success)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Scroll to Bottom"})]}),e.jsxs("div",{style:{maxHeight:"300px",overflow:"auto",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",padding:"var(--space-4)"},children:[e.jsxs("div",{ref:r,style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-4)"},children:[e.jsx("strong",{children:"Top Section"}),e.jsx("p",{children:"This is the top of the scrollable area"})]}),e.jsx("div",{style:{height:"200px",background:"var(--bg-tertiary)",marginBottom:"var(--space-4)"},children:e.jsx("p",{style:{padding:"var(--space-4)"},children:"Spacer content..."})}),e.jsxs("div",{ref:o,style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-4)"},children:[e.jsx("strong",{children:"Middle Section"}),e.jsx("p",{children:"This is the middle of the scrollable area"})]}),e.jsx("div",{style:{height:"200px",background:"var(--bg-tertiary)",marginBottom:"var(--space-4)"},children:e.jsx("p",{style:{padding:"var(--space-4)"},children:"More spacer content..."})}),e.jsxs("div",{ref:n,style:{padding:"var(--space-4)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{style:{color:"white"},children:"Bottom Section"}),e.jsx("p",{style:{color:"white"},children:"This is the bottom of the scrollable area"})]})]})]})}export{j as default,v as playgroundVariants};
//# sourceMappingURL=UseRef-BzLLF4IU.js.map
