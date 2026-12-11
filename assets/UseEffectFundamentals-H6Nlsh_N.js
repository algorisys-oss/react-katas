import{r as n,j as e}from"./react-vendor-olMRkPl8.js";import{L as v}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const y=`import { useState, useEffect } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import sourceCode from './UseEffectFundamentals.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
  {\r
    id: 'derived-state-effect',\r
    label: 'Before — useEffect for derived state',\r
    description:\r
      "A common anti-pattern: storing derived data in state and syncing it via an effect. Each keystroke schedules an extra render — open the console to see the effect firing.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useEffect } from 'react'\r
\r
export default function App() {\r
  const [firstName, setFirstName] = useState('Ada')\r
  const [lastName, setLastName] = useState('Lovelace')\r
  const [fullName, setFullName] = useState('') // redundant state\r
\r
  // Anti-pattern: useEffect to compute a value derived from props/state.\r
  useEffect(() => {\r
    setFullName(firstName + ' ' + lastName)\r
    console.log('effect ran — extra render scheduled')\r
  }, [firstName, lastName])\r
\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>Hello, {fullName || '...'}!</h2>\r
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>\r
        Every keystroke triggers an effect that schedules an extra render\r
        to update fullName. fullName can also be briefly stale.\r
      </p>\r
      <input\r
        value={firstName}\r
        onChange={e => setFirstName(e.target.value)}\r
        placeholder="First name"\r
        style={{ display: 'block', padding: 8, marginBottom: 8, width: '100%' }}\r
      />\r
      <input\r
        value={lastName}\r
        onChange={e => setLastName(e.target.value)}\r
        placeholder="Last name"\r
        style={{ display: 'block', padding: 8, width: '100%' }}\r
      />\r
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
    id: 'derived-inline',\r
    label: 'After — derive during render',\r
    description:\r
      "Most 'derived state' isn't state — it's a value you can compute from existing state during render. No effect, no extra render, no risk of staleness.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState } from 'react'\r
\r
export default function App() {\r
  const [firstName, setFirstName] = useState('Ada')\r
  const [lastName, setLastName] = useState('Lovelace')\r
  const fullName = firstName + ' ' + lastName // just compute it\r
\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>Hello, {fullName}!</h2>\r
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>\r
        No state, no effect. Rendering is a function call —\r
        recomputing during render is fine.\r
      </p>\r
      <input\r
        value={firstName}\r
        onChange={e => setFirstName(e.target.value)}\r
        placeholder="First name"\r
        style={{ display: 'block', padding: 8, marginBottom: 8, width: '100%' }}\r
      />\r
      <input\r
        value={lastName}\r
        onChange={e => setLastName(e.target.value)}\r
        placeholder="Last name"\r
        style={{ display: 'block', padding: 8, width: '100%' }}\r
      />\r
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
    id: 'genuine-effects',\r
    label: 'When effects are right',\r
    description:\r
      "Effects are for syncing with external systems: document.title, intervals, subscriptions. Here, both — a title sync and a cleaned-up interval timer.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useEffect } from 'react'\r
\r
export default function App() {\r
  const [count, setCount] = useState(0)\r
  const [seconds, setSeconds] = useState(0)\r
  const [isRunning, setIsRunning] = useState(false)\r
\r
  // Sync to an external system: the document title.\r
  useEffect(() => {\r
    document.title = \\\`Count: \\\${count}\\\`\r
  })\r
\r
  // Subscribe to a timer; cleanup cancels it.\r
  useEffect(() => {\r
    if (!isRunning) return\r
    const interval = setInterval(() => setSeconds(s => s + 1), 1000)\r
    return () => clearInterval(interval)\r
  }, [isRunning])\r
\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>Document Title Updater</h2>\r
      <p>Count: <strong>{count}</strong></p>\r
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>\r
        Check the browser tab title — it updates with the count.\r
      </p>\r
      <button onClick={() => setCount(c => c + 1)} style={{ marginRight: 8 }}>Increment</button>\r
      <button onClick={() => setCount(0)}>Reset</button>\r
\r
      <hr style={{ margin: '20px 0' }} />\r
\r
      <h2>Timer with Cleanup</h2>\r
      <p style={{ fontSize: 32, fontWeight: 'bold' }}>{seconds}s</p>\r
      <div style={{ display: 'flex', gap: 8 }}>\r
        <button onClick={() => setIsRunning(r => !r)}>\r
          {isRunning ? 'Stop' : 'Start'}\r
        </button>\r
        <button onClick={() => { setIsRunning(false); setSeconds(0) }}>Reset</button>\r
      </div>\r
      <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 8 }}>\r
        The interval is cleaned up when stopped or when the component unmounts.\r
      </p>\r
    </div>\r
  )\r
}\r
\`,\r
      },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 400,\r
  },\r
]\r
\r
export default function UseEffectFundamentals() {\r
  const [count, setCount] = useState(0)\r
  const [seconds, setSeconds] = useState(0)\r
  const [isRunning, setIsRunning] = useState(false)\r
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)\r
  const [isLoading, setIsLoading] = useState(false)\r
  const [windowWidth, setWindowWidth] = useState(\r
    typeof window !== 'undefined' ? window.innerWidth : 0\r
  )\r
\r
  // Example 1: Effect runs after every render\r
  useEffect(() => {\r
    document.title = \`Count: \${count}\`\r
  })\r
\r
  // Example 2: Effect runs only once (on mount)\r
  useEffect(() => {\r
    console.log('Component mounted!')\r
  }, [])\r
\r
  // Example 3: Effect runs when specific dependency changes\r
  useEffect(() => {\r
    console.log(\`Count changed to: \${count}\`)\r
  }, [count])\r
\r
  // Example 4: Timer effect\r
  useEffect(() => {\r
    if (isRunning) {\r
      const interval = setInterval(() => {\r
        setSeconds((s) => s + 1)\r
      }, 1000)\r
\r
      // Cleanup function - runs before next effect and on unmount\r
      return () => {\r
        clearInterval(interval)\r
      }\r
    }\r
  }, [isRunning])\r
\r
  // Example 5: Window resize listener\r
  useEffect(() => {\r
    const handleResize = () => {\r
      setWindowWidth(window.innerWidth)\r
    }\r
\r
    window.addEventListener('resize', handleResize)\r
\r
    // Cleanup: remove event listener\r
    return () => {\r
      window.removeEventListener('resize', handleResize)\r
    }\r
  }, [])\r
\r
  // Simulate API call\r
  const fetchUser = () => {\r
    setIsLoading(true)\r
    setUser(null)\r
\r
    // Simulate network delay\r
    setTimeout(() => {\r
      setUser({\r
        name: 'John Doe',\r
        email: 'john@example.com',\r
      })\r
      setIsLoading(false)\r
    }, 1500)\r
  }\r
\r
  return (\r
    <LessonLayout title="useEffect Fundamentals" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <p>\r
        The <code>useEffect</code> hook lets you perform <strong>side effects</strong> in function\r
        components. Side effects include data fetching, subscriptions, timers, and manually\r
        changing the DOM.\r
      </p>\r
\r
      {/* Section 1: What are Side Effects? */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>What are Side Effects?</h2>\r
        <p>\r
          Side effects are operations that affect something outside the component's scope:\r
        </p>\r
        <ul>\r
          <li>Fetching data from an API</li>\r
          <li>Setting up subscriptions or timers</li>\r
          <li>Manually updating the DOM</li>\r
          <li>Logging to console</li>\r
          <li>Setting up event listeners</li>\r
        </ul>\r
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
          <p style={{ color: 'white' }}>\r
            <strong>Key Concept:</strong> Effects run <em>after</em> React updates the DOM.\r
            This ensures your UI is always in sync before side effects execute.\r
          </p>\r
        </div>\r
      </section>\r
\r
      {/* Section 2: Basic Syntax */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Basic Syntax</h2>\r
\r
        <pre>\r
          <code>{\`useEffect(() => {\r
  // Your side effect code here\r
  console.log('Effect ran!');\r
\r
  // Optional: return cleanup function\r
  return () => {\r
    console.log('Cleanup!');\r
  };\r
}, [dependencies]); // Dependency array\`}</code>\r
        </pre>\r
\r
        <p style={{ marginTop: 'var(--space-4)' }}>\r
          The dependency array controls <strong>when</strong> the effect runs:\r
        </p>\r
        <ul>\r
          <li>\r
            <strong>No array:</strong> Runs after every render\r
          </li>\r
          <li>\r
            <strong>Empty array []:</strong> Runs only once (on mount)\r
          </li>\r
          <li>\r
            <strong>[dep1, dep2]:</strong> Runs when dependencies change\r
          </li>\r
        </ul>\r
      </section>\r
\r
      {/* Section 3: Document Title Example */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Example 1: Updating Document Title</h2>\r
        <p>\r
          This effect runs after every render and updates the browser tab title with the current\r
          count.\r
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
          <div\r
            style={{\r
              fontSize: 'var(--font-size-2xl)',\r
              marginBottom: 'var(--space-4)',\r
              color: 'var(--color-primary-600)',\r
            }}\r
          >\r
            Count: <strong>{count}</strong>\r
          </div>\r
          <p style={{ marginBottom: 'var(--space-4)', color: 'var(--text-secondary)' }}>\r
            Check your browser tab - the title updates with the count!\r
          </p>\r
          <button\r
            onClick={() => setCount(c => c + 1)}\r
            style={{\r
              padding: 'var(--space-3) var(--space-6)',\r
              background: 'var(--color-primary-500)',\r
              color: 'white',\r
              border: 'none',\r
              borderRadius: 'var(--radius-md)',\r
              cursor: 'pointer',\r
            }}\r
          >\r
            Increment\r
          </button>\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`// Runs after EVERY render (no dependency array)\r
useEffect(() => {\r
  document.title = \\\`Count: \\\${count}\\\`;\r
});\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 4: Run Once on Mount */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Example 2: Run Once on Mount</h2>\r
        <p>\r
          Use an empty dependency array <code>[]</code> to run an effect only once when the\r
          component mounts.\r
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
          <p style={{ marginBottom: 'var(--space-4)' }}>\r
            Open your browser console to see the "Component mounted!" message (appears only once).\r
          </p>\r
\r
          <pre>\r
            <code>{\`// Runs only ONCE when component mounts\r
useEffect(() => {\r
  console.log('Component mounted!');\r
  // Perfect for initial data fetching\r
}, []); // Empty dependency array\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 5: Timer Example */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Example 3: Timer with Cleanup</h2>\r
        <p>\r
          Effects can return a <strong>cleanup function</strong> that runs before the next effect\r
          and when the component unmounts.\r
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
          <div\r
            style={{\r
              fontSize: 'var(--font-size-3xl)',\r
              marginBottom: 'var(--space-4)',\r
              color: 'var(--color-accent-600)',\r
              textAlign: 'center',\r
            }}\r
          >\r
            {seconds}s\r
          </div>\r
          <button\r
            onClick={() => setIsRunning(!isRunning)}\r
            style={{\r
              padding: 'var(--space-3) var(--space-6)',\r
              background: isRunning ? 'var(--color-error)' : 'var(--color-success)',\r
              color: 'white',\r
              border: 'none',\r
              borderRadius: 'var(--radius-md)',\r
              cursor: 'pointer',\r
              marginRight: 'var(--space-2)',\r
            }}\r
          >\r
            {isRunning ? 'Stop' : 'Start'}\r
          </button>\r
          <button\r
            onClick={() => setSeconds(0)}\r
            style={{\r
              padding: 'var(--space-3) var(--space-6)',\r
              background: 'var(--color-gray-500)',\r
              color: 'white',\r
              border: 'none',\r
              borderRadius: 'var(--radius-md)',\r
              cursor: 'pointer',\r
            }}\r
          >\r
            Reset\r
          </button>\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`useEffect(() => {\r
  if (isRunning) {\r
    const interval = setInterval(() => {\r
      setSeconds(s => s + 1);\r
    }, 1000);\r
\r
    // Cleanup: clear interval when effect re-runs or unmounts\r
    return () => {\r
      clearInterval(interval);\r
    };\r
  }\r
}, [isRunning]); // Re-run when isRunning changes\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 6: Event Listeners */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Example 4: Window Resize Listener</h2>\r
        <p>Always clean up event listeners to prevent memory leaks!</p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <div\r
            style={{\r
              padding: 'var(--space-4)',\r
              background: 'var(--surface-primary)',\r
              borderRadius: 'var(--radius-md)',\r
              textAlign: 'center',\r
              marginBottom: 'var(--space-4)',\r
            }}\r
          >\r
            <p style={{ color: 'var(--on-surface-primary)', fontWeight: 'bold' }}>\r
              Window Width: {windowWidth}px\r
            </p>\r
            <p style={{ color: 'var(--color-primary-600)', fontSize: 'var(--font-size-sm)' }}>\r
              Try resizing your browser window!\r
            </p>\r
          </div>\r
\r
          <pre>\r
            <code>{\`useEffect(() => {\r
  const handleResize = () => {\r
    setWindowWidth(window.innerWidth);\r
  };\r
\r
  // Add event listener\r
  window.addEventListener('resize', handleResize);\r
\r
  // Cleanup: remove event listener\r
  return () => {\r
    window.removeEventListener('resize', handleResize);\r
  };\r
}, []); // Empty array - set up once on mount\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 7: Data Fetching Pattern */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Example 5: Data Fetching Pattern</h2>\r
        <p>\r
          A common pattern: fetch data on mount or when dependencies change. We'll explore this\r
          more in the next lesson!\r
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
          <button\r
            onClick={fetchUser}\r
            disabled={isLoading}\r
            style={{\r
              padding: 'var(--space-3) var(--space-6)',\r
              background: isLoading ? 'var(--color-gray-400)' : 'var(--color-accent-500)',\r
              color: 'white',\r
              border: 'none',\r
              borderRadius: 'var(--radius-md)',\r
              cursor: isLoading ? 'not-allowed' : 'pointer',\r
              marginBottom: 'var(--space-4)',\r
            }}\r
          >\r
            {isLoading ? 'Loading...' : 'Fetch User'}\r
          </button>\r
\r
          {user && (\r
            <div\r
              style={{\r
                background: 'var(--color-success)',\r
                color: 'white',\r
                padding: 'var(--space-4)',\r
                borderRadius: 'var(--radius-md)',\r
              }}\r
            >\r
              <p style={{ color: 'white', fontWeight: 'bold' }}>User Data:</p>\r
              <p style={{ color: 'white' }}>Name: {user.name}</p>\r
              <p style={{ color: 'white' }}>Email: {user.email}</p>\r
            </div>\r
          )}\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`useEffect(() => {\r
  // Fetch data when component mounts\r
  async function fetchData() {\r
    const response = await fetch('/api/user');\r
    const data = await response.json();\r
    setUser(data);\r
  }\r
\r
  fetchData();\r
}, []); // Empty array - fetch once on mount\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Common Mistakes */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Common Mistakes</h2>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Watch Out For:</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Missing dependencies:</strong> Always include all values used in the effect\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Infinite loops:</strong> Updating state that's in the dependency array\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Forgetting cleanup:</strong> Always clean up timers, subscriptions, listeners\r
            </li>\r
            <li style={{ color: 'white' }}>\r
              <strong>Async effects:</strong> Can't make the effect function itself async\r
            </li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Key Takeaways */}\r
      <section>\r
        <h2>Key Takeaways</h2>\r
        <ul>\r
          <li>\r
            <code>useEffect</code> runs side effects after React updates the DOM\r
          </li>\r
          <li>Effects run after every render by default</li>\r
          <li>\r
            Use dependency array to control when effects run: <code>[]</code> for once,{' '}\r
            <code>[dep]</code> for when dep changes\r
          </li>\r
          <li>Return a cleanup function to clean up subscriptions, timers, and listeners</li>\r
          <li>Common uses: data fetching, subscriptions, timers, event listeners</li>\r
          <li>Always include all dependencies used in the effect</li>\r
          <li>Next lesson: useEffect cleanup patterns and advanced techniques!</li>\r
        </ul>\r
      </section>\r
    </LessonLayout>\r
  )\r
}\r
`,x=[{id:"derived-state-effect",label:"Before — useEffect for derived state",description:"A common anti-pattern: storing derived data in state and syncing it via an effect. Each keystroke schedules an extra render — open the console to see the effect firing.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect } from 'react'

export default function App() {
  const [firstName, setFirstName] = useState('Ada')
  const [lastName, setLastName] = useState('Lovelace')
  const [fullName, setFullName] = useState('') // redundant state

  // Anti-pattern: useEffect to compute a value derived from props/state.
  useEffect(() => {
    setFullName(firstName + ' ' + lastName)
    console.log('effect ran — extra render scheduled')
  }, [firstName, lastName])

  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>Hello, {fullName || '...'}!</h2>
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>
        Every keystroke triggers an effect that schedules an extra render
        to update fullName. fullName can also be briefly stale.
      </p>
      <input
        value={firstName}
        onChange={e => setFirstName(e.target.value)}
        placeholder="First name"
        style={{ display: 'block', padding: 8, marginBottom: 8, width: '100%' }}
      />
      <input
        value={lastName}
        onChange={e => setLastName(e.target.value)}
        placeholder="Last name"
        style={{ display: 'block', padding: 8, width: '100%' }}
      />
    </div>
  )
}
`}],entryFile:"App.tsx",height:320},{id:"derived-inline",label:"After — derive during render",description:"Most 'derived state' isn't state — it's a value you can compute from existing state during render. No effect, no extra render, no risk of staleness.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
  const [firstName, setFirstName] = useState('Ada')
  const [lastName, setLastName] = useState('Lovelace')
  const fullName = firstName + ' ' + lastName // just compute it

  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>Hello, {fullName}!</h2>
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>
        No state, no effect. Rendering is a function call —
        recomputing during render is fine.
      </p>
      <input
        value={firstName}
        onChange={e => setFirstName(e.target.value)}
        placeholder="First name"
        style={{ display: 'block', padding: 8, marginBottom: 8, width: '100%' }}
      />
      <input
        value={lastName}
        onChange={e => setLastName(e.target.value)}
        placeholder="Last name"
        style={{ display: 'block', padding: 8, width: '100%' }}
      />
    </div>
  )
}
`}],entryFile:"App.tsx",height:320},{id:"genuine-effects",label:"When effects are right",description:"Effects are for syncing with external systems: document.title, intervals, subscriptions. Here, both — a title sync and a cleaned-up interval timer.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  // Sync to an external system: the document title.
  useEffect(() => {
    document.title = \`Count: \${count}\`
  })

  // Subscribe to a timer; cleanup cancels it.
  useEffect(() => {
    if (!isRunning) return
    const interval = setInterval(() => setSeconds(s => s + 1), 1000)
    return () => clearInterval(interval)
  }, [isRunning])

  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>Document Title Updater</h2>
      <p>Count: <strong>{count}</strong></p>
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>
        Check the browser tab title — it updates with the count.
      </p>
      <button onClick={() => setCount(c => c + 1)} style={{ marginRight: 8 }}>Increment</button>
      <button onClick={() => setCount(0)}>Reset</button>

      <hr style={{ margin: '20px 0' }} />

      <h2>Timer with Cleanup</h2>
      <p style={{ fontSize: 32, fontWeight: 'bold' }}>{seconds}s</p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => setIsRunning(r => !r)}>
          {isRunning ? 'Stop' : 'Start'}
        </button>
        <button onClick={() => { setIsRunning(false); setSeconds(0) }}>Reset</button>
      </div>
      <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 8 }}>
        The interval is cleaned up when stopped or when the component unmounts.
      </p>
    </div>
  )
}
`}],entryFile:"App.tsx",height:400}];function R(){const[s,d]=n.useState(0),[u,i]=n.useState(0),[t,p]=n.useState(!1),[o,c]=n.useState(null),[a,l]=n.useState(!1),[f,m]=n.useState(typeof window<"u"?window.innerWidth:0);n.useEffect(()=>{document.title=`Count: ${s}`}),n.useEffect(()=>{console.log("Component mounted!")},[]),n.useEffect(()=>{console.log(`Count changed to: ${s}`)},[s]),n.useEffect(()=>{if(t){const r=setInterval(()=>{i(g=>g+1)},1e3);return()=>{clearInterval(r)}}},[t]),n.useEffect(()=>{const r=()=>{m(window.innerWidth)};return window.addEventListener("resize",r),()=>{window.removeEventListener("resize",r)}},[]);const h=()=>{l(!0),c(null),setTimeout(()=>{c({name:"John Doe",email:"john@example.com"}),l(!1)},1500)};return e.jsxs(v,{title:"useEffect Fundamentals",playgroundVariants:x,sourceCode:y,children:[e.jsxs("p",{children:["The ",e.jsx("code",{children:"useEffect"})," hook lets you perform ",e.jsx("strong",{children:"side effects"})," in function components. Side effects include data fetching, subscriptions, timers, and manually changing the DOM."]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What are Side Effects?"}),e.jsx("p",{children:"Side effects are operations that affect something outside the component's scope:"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Fetching data from an API"}),e.jsx("li",{children:"Setting up subscriptions or timers"}),e.jsx("li",{children:"Manually updating the DOM"}),e.jsx("li",{children:"Logging to console"}),e.jsx("li",{children:"Setting up event listeners"})]}),e.jsx("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:e.jsxs("p",{style:{color:"white"},children:[e.jsx("strong",{children:"Key Concept:"})," Effects run ",e.jsx("em",{children:"after"})," React updates the DOM. This ensures your UI is always in sync before side effects execute."]})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Basic Syntax"}),e.jsx("pre",{children:e.jsx("code",{children:`useEffect(() => {
  // Your side effect code here
  console.log('Effect ran!');

  // Optional: return cleanup function
  return () => {
    console.log('Cleanup!');
  };
}, [dependencies]); // Dependency array`})}),e.jsxs("p",{style:{marginTop:"var(--space-4)"},children:["The dependency array controls ",e.jsx("strong",{children:"when"})," the effect runs:"]}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"No array:"})," Runs after every render"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Empty array []:"})," Runs only once (on mount)"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"[dep1, dep2]:"})," Runs when dependencies change"]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example 1: Updating Document Title"}),e.jsx("p",{children:"This effect runs after every render and updates the browser tab title with the current count."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{fontSize:"var(--font-size-2xl)",marginBottom:"var(--space-4)",color:"var(--color-primary-600)"},children:["Count: ",e.jsx("strong",{children:s})]}),e.jsx("p",{style:{marginBottom:"var(--space-4)",color:"var(--text-secondary)"},children:"Check your browser tab - the title updates with the count!"}),e.jsx("button",{onClick:()=>d(r=>r+1),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Increment"}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:"// Runs after EVERY render (no dependency array)\nuseEffect(() => {\n  document.title = `Count: ${count}`;\n});"})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example 2: Run Once on Mount"}),e.jsxs("p",{children:["Use an empty dependency array ",e.jsx("code",{children:"[]"})," to run an effect only once when the component mounts."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("p",{style:{marginBottom:"var(--space-4)"},children:'Open your browser console to see the "Component mounted!" message (appears only once).'}),e.jsx("pre",{children:e.jsx("code",{children:`// Runs only ONCE when component mounts
useEffect(() => {
  console.log('Component mounted!');
  // Perfect for initial data fetching
}, []); // Empty dependency array`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example 3: Timer with Cleanup"}),e.jsxs("p",{children:["Effects can return a ",e.jsx("strong",{children:"cleanup function"})," that runs before the next effect and when the component unmounts."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{fontSize:"var(--font-size-3xl)",marginBottom:"var(--space-4)",color:"var(--color-accent-600)",textAlign:"center"},children:[u,"s"]}),e.jsx("button",{onClick:()=>p(!t),style:{padding:"var(--space-3) var(--space-6)",background:t?"var(--color-error)":"var(--color-success)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginRight:"var(--space-2)"},children:t?"Stop":"Start"}),e.jsx("button",{onClick:()=>i(0),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-gray-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Reset"}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`useEffect(() => {
  if (isRunning) {
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    // Cleanup: clear interval when effect re-runs or unmounts
    return () => {
      clearInterval(interval);
    };
  }
}, [isRunning]); // Re-run when isRunning changes`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example 4: Window Resize Listener"}),e.jsx("p",{children:"Always clean up event listeners to prevent memory leaks!"}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-md)",textAlign:"center",marginBottom:"var(--space-4)"},children:[e.jsxs("p",{style:{color:"var(--on-surface-primary)",fontWeight:"bold"},children:["Window Width: ",f,"px"]}),e.jsx("p",{style:{color:"var(--color-primary-600)",fontSize:"var(--font-size-sm)"},children:"Try resizing your browser window!"})]}),e.jsx("pre",{children:e.jsx("code",{children:`useEffect(() => {
  const handleResize = () => {
    setWindowWidth(window.innerWidth);
  };

  // Add event listener
  window.addEventListener('resize', handleResize);

  // Cleanup: remove event listener
  return () => {
    window.removeEventListener('resize', handleResize);
  };
}, []); // Empty array - set up once on mount`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example 5: Data Fetching Pattern"}),e.jsx("p",{children:"A common pattern: fetch data on mount or when dependencies change. We'll explore this more in the next lesson!"}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("button",{onClick:h,disabled:a,style:{padding:"var(--space-3) var(--space-6)",background:a?"var(--color-gray-400)":"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:a?"not-allowed":"pointer",marginBottom:"var(--space-4)"},children:a?"Loading...":"Fetch User"}),o&&e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{color:"white",fontWeight:"bold"},children:"User Data:"}),e.jsxs("p",{style:{color:"white"},children:["Name: ",o.name]}),e.jsxs("p",{style:{color:"white"},children:["Email: ",o.email]})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`useEffect(() => {
  // Fetch data when component mounts
  async function fetchData() {
    const response = await fetch('/api/user');
    const data = await response.json();
    setUser(data);
  }

  fetchData();
}, []); // Empty array - fetch once on mount`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Common Mistakes"}),e.jsxs("div",{style:{background:"var(--color-warning)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Watch Out For:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Missing dependencies:"})," Always include all values used in the effect"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Infinite loops:"})," Updating state that's in the dependency array"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Forgetting cleanup:"})," Always clean up timers, subscriptions, listeners"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Async effects:"})," Can't make the effect function itself async"]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("code",{children:"useEffect"})," runs side effects after React updates the DOM"]}),e.jsx("li",{children:"Effects run after every render by default"}),e.jsxs("li",{children:["Use dependency array to control when effects run: ",e.jsx("code",{children:"[]"})," for once,"," ",e.jsx("code",{children:"[dep]"})," for when dep changes"]}),e.jsx("li",{children:"Return a cleanup function to clean up subscriptions, timers, and listeners"}),e.jsx("li",{children:"Common uses: data fetching, subscriptions, timers, event listeners"}),e.jsx("li",{children:"Always include all dependencies used in the effect"}),e.jsx("li",{children:"Next lesson: useEffect cleanup patterns and advanced techniques!"})]})]})]})}export{R as default,x as playgroundVariants};
//# sourceMappingURL=UseEffectFundamentals-H6Nlsh_N.js.map
