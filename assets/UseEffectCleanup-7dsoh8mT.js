import{r,j as e}from"./react-vendor-olMRkPl8.js";import{L as d}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const p=`import { useState, useEffect } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import sourceCode from './UseEffectCleanup.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
  {\r
    id: 'leaking',\r
    label: 'Before — no cleanup (leaks)',\r
    description:\r
      'Mount the timer, then unmount, then mount again. Watch the console: each unmounted timer keeps ticking forever, and a new one starts on every remount. After 3 mounts you have 3 intervals firing in parallel.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useEffect } from 'react'\r
\r
function Timer({ id }: { id: number }) {\r
  useEffect(() => {\r
    console.log('starting timer #' + id)\r
    setInterval(() => {\r
      console.log('timer #' + id + ' tick')\r
    }, 1000)\r
    // No cleanup! The interval survives unmount.\r
  }, [])\r
\r
  return (\r
    <div style={{ padding: 12, background: '#fef2f2', borderRadius: 8, marginBottom: 8 }}>\r
      <strong>Timer #{id}</strong> running — open the console.\r
    </div>\r
  )\r
}\r
\r
export default function App() {\r
  const [show, setShow] = useState(true)\r
  const [id, setId] = useState(1)\r
\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>Leaking timer</h2>\r
      <button\r
        onClick={() => {\r
          if (show) setShow(false)\r
          else { setId(n => n + 1); setShow(true) }\r
        }}\r
        style={{ padding: '8px 16px', background: show ? '#ef4444' : '#22c55e', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer', marginBottom: 12 }}\r
      >\r
        {show ? 'Unmount' : 'Mount a new timer'}\r
      </button>\r
      {show && <Timer id={id} />}\r
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>\r
        Unmount the timer. Old ticks keep firing. Mount again — now two are firing.\r
      </p>\r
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
    id: 'cleaned-up',\r
    label: 'After — return cleanup',\r
    description:\r
      "useEffect's return value is a cleanup function. React runs it when the component unmounts and before the effect re-runs. Now mounting/unmounting is safe — each unmount stops its own interval.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useEffect } from 'react'\r
\r
function Timer({ id }: { id: number }) {\r
  useEffect(() => {\r
    console.log('starting timer #' + id)\r
    const handle = setInterval(() => {\r
      console.log('timer #' + id + ' tick')\r
    }, 1000)\r
    return () => {\r
      console.log('cleaning up timer #' + id)\r
      clearInterval(handle)\r
    }\r
  }, [id])\r
\r
  return (\r
    <div style={{ padding: 12, background: '#ecfdf5', borderRadius: 8, marginBottom: 8 }}>\r
      <strong>Timer #{id}</strong> running — open the console.\r
    </div>\r
  )\r
}\r
\r
export default function App() {\r
  const [show, setShow] = useState(true)\r
  const [id, setId] = useState(1)\r
\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>Properly cleaned up</h2>\r
      <button\r
        onClick={() => {\r
          if (show) setShow(false)\r
          else { setId(n => n + 1); setShow(true) }\r
        }}\r
        style={{ padding: '8px 16px', background: show ? '#ef4444' : '#22c55e', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer', marginBottom: 12 }}\r
      >\r
        {show ? 'Unmount' : 'Mount a new timer'}\r
      </button>\r
      {show && <Timer id={id} />}\r
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>\r
        Unmount fires "cleaning up". Each timer stops with its component.\r
      </p>\r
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
    id: 'mouse-tracker',\r
    label: 'Event listeners',\r
    description:\r
      "Same pattern for window event listeners: subscribe in the effect, unsubscribe in the cleanup. Without cleanup you'd accumulate listeners on every re-mount.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useEffect } from 'react'\r
\r
export default function App() {\r
  const [pos, setPos] = useState({ x: 0, y: 0 })\r
\r
  useEffect(() => {\r
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })\r
    window.addEventListener('mousemove', onMove)\r
    return () => window.removeEventListener('mousemove', onMove)\r
  }, [])\r
\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>Mouse Tracker</h2>\r
      <p>X: {pos.x} · Y: {pos.y}</p>\r
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>\r
        Move your mouse over the preview. The listener is attached once and removed on unmount.\r
      </p>\r
    </div>\r
  )\r
}\r
\`,\r
      },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 240,\r
  },\r
]\r
\r
export default function UseEffectCleanup() {\r
  const [showTimer, setShowTimer] = useState(false)\r
  const [showChat, setShowChat] = useState(false)\r
  const [showMouseTracker, setShowMouseTracker] = useState(false)\r
  const [searchTerm, setSearchTerm] = useState('')\r
\r
\r
  return (\r
    <LessonLayout title="useEffect Cleanup" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <p>\r
        Cleanup functions prevent <strong>memory leaks</strong> and unwanted behavior. They run\r
        before the effect re-executes and when the component unmounts.\r
      </p>\r
\r
      {/* Section 1: Why Cleanup Matters */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Why Cleanup Matters</h2>\r
        <p>Without proper cleanup, you can have:</p>\r
        <ul>\r
          <li>\r
            <strong>Memory leaks:</strong> Timers and listeners that keep running\r
          </li>\r
          <li>\r
            <strong>Stale closures:</strong> Effects using old state values\r
          </li>\r
          <li>\r
            <strong>Race conditions:</strong> Multiple async operations conflicting\r
          </li>\r
          <li>\r
            <strong>Performance issues:</strong> Unnecessary computations\r
          </li>\r
        </ul>\r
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
          <p style={{ color: 'white', fontWeight: 'bold' }}>Critical Rule:</p>\r
          <p style={{ color: 'white' }}>\r
            If your effect sets up something (timer, subscription, listener), it MUST clean it up!\r
          </p>\r
        </div>\r
      </section>\r
\r
      {/* Section 2: Timer Cleanup */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Pattern 1: Cleaning Up Timers</h2>\r
        <p>\r
          Always clear intervals and timeouts to prevent them from running after the component\r
          unmounts.\r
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
            onClick={() => setShowTimer(!showTimer)}\r
            style={{\r
              padding: 'var(--space-3) var(--space-6)',\r
              background: showTimer ? 'var(--color-error)' : 'var(--color-success)',\r
              color: 'white',\r
              border: 'none',\r
              borderRadius: 'var(--radius-md)',\r
              cursor: 'pointer',\r
              marginBottom: 'var(--space-4)',\r
            }}\r
          >\r
            {showTimer ? 'Unmount Timer' : 'Mount Timer'}\r
          </button>\r
\r
          {showTimer && <TimerComponent />}\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function TimerComponent() {\r
  const [seconds, setSeconds] = useState(0);\r
\r
  useEffect(() => {\r
    // Set up the interval\r
    const interval = setInterval(() => {\r
      setSeconds(s => s + 1);\r
    }, 1000);\r
\r
    // Cleanup: clear the interval\r
    return () => {\r
      clearInterval(interval);\r
      console.log('Timer cleaned up!');\r
    };\r
  }, []);\r
\r
  return <div>Seconds: {seconds}</div>;\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 3: Event Listener Cleanup */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Pattern 2: Cleaning Up Event Listeners</h2>\r
        <p>Remove event listeners to prevent memory leaks, especially with window/document events.</p>\r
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
            onClick={() => setShowMouseTracker(!showMouseTracker)}\r
            style={{\r
              padding: 'var(--space-3) var(--space-6)',\r
              background: showMouseTracker ? 'var(--color-error)' : 'var(--color-success)',\r
              color: 'white',\r
              border: 'none',\r
              borderRadius: 'var(--radius-md)',\r
              cursor: 'pointer',\r
              marginBottom: 'var(--space-4)',\r
            }}\r
          >\r
            {showMouseTracker ? 'Stop Tracking' : 'Start Tracking'}\r
          </button>\r
\r
          {showMouseTracker && <MouseTracker />}\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function MouseTracker() {\r
  const [position, setPosition] = useState({ x: 0, y: 0 });\r
\r
  useEffect(() => {\r
    // Define the handler\r
    const handleMouseMove = (e: MouseEvent) => {\r
      setPosition({ x: e.clientX, y: e.clientY });\r
    };\r
\r
    // Add listener\r
    window.addEventListener('mousemove', handleMouseMove);\r
\r
    // Cleanup: remove listener\r
    return () => {\r
      window.removeEventListener('mousemove', handleMouseMove);\r
      console.log('Mouse listener removed!');\r
    };\r
  }, []);\r
\r
  return <div>Mouse: {position.x}, {position.y}</div>;\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 4: Subscription Cleanup */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Pattern 3: Cleaning Up Subscriptions</h2>\r
        <p>\r
          WebSocket connections, Firebase listeners, and other subscriptions must be cleaned up.\r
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
            onClick={() => setShowChat(!showChat)}\r
            style={{\r
              padding: 'var(--space-3) var(--space-6)',\r
              background: showChat ? 'var(--color-error)' : 'var(--color-success)',\r
              color: 'white',\r
              border: 'none',\r
              borderRadius: 'var(--radius-md)',\r
              cursor: 'pointer',\r
              marginBottom: 'var(--space-4)',\r
            }}\r
          >\r
            {showChat ? 'Disconnect' : 'Connect'} Chat\r
          </button>\r
\r
          {showChat && <ChatComponent />}\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function ChatComponent() {\r
  const [messages, setMessages] = useState([]);\r
\r
  useEffect(() => {\r
    // Simulate WebSocket connection\r
    const ws = new WebSocket('wss://chat.example.com');\r
\r
    ws.onmessage = (event) => {\r
      setMessages(prev => [...prev, event.data]);\r
    };\r
\r
    // Cleanup: close connection\r
    return () => {\r
      ws.close();\r
      console.log('WebSocket closed!');\r
    };\r
  }, []);\r
\r
  return <div>Messages: {messages.length}</div>;\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 5: Async Cleanup (Abort Controller) */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Pattern 4: Canceling Async Operations</h2>\r
        <p>\r
          Use <code>AbortController</code> to cancel fetch requests and prevent state updates on\r
          unmounted components.\r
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
          <input\r
            type="text"\r
            value={searchTerm}\r
            onChange={(e) => setSearchTerm(e.target.value)}\r
            placeholder="Search..."\r
            style={{\r
              width: '100%',\r
              padding: 'var(--space-3)',\r
              border: '1px solid var(--border-color)',\r
              borderRadius: 'var(--radius-md)',\r
              fontSize: 'var(--font-size-base)',\r
              marginBottom: 'var(--space-4)',\r
            }}\r
          />\r
\r
          <SearchResults searchTerm={searchTerm} />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function SearchResults({ searchTerm }) {\r
  const [results, setResults] = useState([]);\r
\r
  useEffect(() => {\r
    // Create abort controller\r
    const controller = new AbortController();\r
\r
    async function search() {\r
      try {\r
        const response = await fetch(\r
          \\\`/api/search?q=\\\${searchTerm}\\\`,\r
          { signal: controller.signal } // Pass signal\r
        );\r
        const data = await response.json();\r
        setResults(data);\r
      } catch (error) {\r
        if (error.name === 'AbortError') {\r
          console.log('Fetch aborted');\r
        }\r
      }\r
    }\r
\r
    if (searchTerm) search();\r
\r
    // Cleanup: abort the fetch\r
    return () => {\r
      controller.abort();\r
    };\r
  }, [searchTerm]);\r
\r
  return <div>Results: {results.length}</div>;\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 6: Debouncing with Cleanup */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Pattern 5: Debouncing with Cleanup</h2>\r
        <p>Use cleanup to implement debouncing - delay execution until user stops typing.</p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <DebouncedSearch />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function DebouncedSearch() {\r
  const [input, setInput] = useState('');\r
  const [debouncedValue, setDebouncedValue] = useState('');\r
\r
  useEffect(() => {\r
    // Set up timeout\r
    const timer = setTimeout(() => {\r
      setDebouncedValue(input);\r
    }, 500); // Wait 500ms after user stops typing\r
\r
    // Cleanup: clear timeout if input changes again\r
    return () => {\r
      clearTimeout(timer);\r
    };\r
  }, [input]); // Re-run when input changes\r
\r
  return (\r
    <input\r
      value={input}\r
      onChange={(e) => setInput(e.target.value)}\r
    />\r
  );\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 7: Common Pitfalls */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Common Cleanup Pitfalls</h2>\r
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
              background: 'var(--color-error)',\r
              color: 'white',\r
              borderRadius: 'var(--radius-lg)',\r
            }}\r
          >\r
            <h4 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Wrong</h4>\r
            <pre>\r
              <code style={{ color: 'white' }}>{\`useEffect(() => {\r
  setInterval(() => {\r
    console.log('tick');\r
  }, 1000);\r
  // No cleanup!\r
}, []);\`}</code>\r
            </pre>\r
            <p style={{ color: 'white', fontSize: 'var(--font-size-sm)' }}>\r
              Interval keeps running forever!\r
            </p>\r
          </div>\r
\r
          <div\r
            style={{\r
              padding: 'var(--space-4)',\r
              background: 'var(--color-success)',\r
              color: 'white',\r
              borderRadius: 'var(--radius-lg)',\r
            }}\r
          >\r
            <h4 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Correct</h4>\r
            <pre>\r
              <code style={{ color: 'white' }}>{\`useEffect(() => {\r
  const id = setInterval(() => {\r
    console.log('tick');\r
  }, 1000);\r
\r
  return () => clearInterval(id);\r
}, []);\`}</code>\r
            </pre>\r
            <p style={{ color: 'white', fontSize: 'var(--font-size-sm)' }}>\r
              Cleanup clears the interval!\r
            </p>\r
          </div>\r
        </div>\r
      </section>\r
\r
      {/* Key Takeaways */}\r
      <section>\r
        <h2>Key Takeaways</h2>\r
        <ul>\r
          <li>Cleanup functions run before the next effect and on unmount</li>\r
          <li>\r
            Always clean up: timers (<code>clearInterval</code>, <code>clearTimeout</code>)\r
          </li>\r
          <li>\r
            Always clean up: event listeners (<code>removeEventListener</code>)\r
          </li>\r
          <li>\r
            Always clean up: subscriptions (WebSocket <code>close()</code>, unsubscribe functions)\r
          </li>\r
          <li>\r
            Use <code>AbortController</code> to cancel fetch requests\r
          </li>\r
          <li>Cleanup enables debouncing and other timing patterns</li>\r
          <li>Forgetting cleanup leads to memory leaks and bugs!</li>\r
        </ul>\r
      </section>\r
    </LessonLayout>\r
  )\r
}\r
\r
// Helper components\r
\r
function TimerComponent() {\r
  const [seconds, setSeconds] = useState(0)\r
\r
  useEffect(() => {\r
    console.log('Timer mounted')\r
    const interval = setInterval(() => {\r
      setSeconds((s) => s + 1)\r
    }, 1000)\r
\r
    return () => {\r
      clearInterval(interval)\r
      console.log('Timer cleaned up!')\r
    }\r
  }, [])\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--surface-primary)',\r
        borderRadius: 'var(--radius-md)',\r
        marginBottom: 'var(--space-4)',\r
      }}\r
    >\r
      <p style={{ color: 'var(--on-surface-primary)', fontWeight: 'bold' }}>\r
        Timer: {seconds} seconds\r
      </p>\r
      <p style={{ color: 'var(--color-primary-600)', fontSize: 'var(--font-size-sm)' }}>\r
        Check console - cleanup runs when you unmount!\r
      </p>\r
    </div>\r
  )\r
}\r
\r
function MouseTracker() {\r
  const [position, setPosition] = useState({ x: 0, y: 0 })\r
\r
  useEffect(() => {\r
    console.log('Mouse tracker mounted')\r
    const handleMouseMove = (e: MouseEvent) => {\r
      setPosition({ x: e.clientX, y: e.clientY })\r
    }\r
\r
    window.addEventListener('mousemove', handleMouseMove)\r
\r
    return () => {\r
      window.removeEventListener('mousemove', handleMouseMove)\r
      console.log('Mouse listener removed!')\r
    }\r
  }, [])\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--surface-accent)',\r
        borderRadius: 'var(--radius-md)',\r
        marginBottom: 'var(--space-4)',\r
      }}\r
    >\r
      <p style={{ color: 'var(--on-surface-accent)', fontWeight: 'bold' }}>\r
        Mouse Position: X: {position.x}, Y: {position.y}\r
      </p>\r
      <p style={{ color: 'var(--color-accent-600)', fontSize: 'var(--font-size-sm)' }}>\r
        Move your mouse! Listener is cleaned up on unmount.\r
      </p>\r
    </div>\r
  )\r
}\r
\r
function ChatComponent() {\r
  const [messageCount, setMessageCount] = useState(0)\r
  const [isConnected, setIsConnected] = useState(false)\r
\r
  useEffect(() => {\r
    console.log('Chat connecting...')\r
    setIsConnected(true)\r
\r
    // Simulate receiving messages\r
    const interval = setInterval(() => {\r
      setMessageCount((c) => c + 1)\r
    }, 2000)\r
\r
    return () => {\r
      clearInterval(interval)\r
      setIsConnected(false)\r
      console.log('Chat disconnected!')\r
    }\r
  }, [])\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--color-success)',\r
        color: 'white',\r
        borderRadius: 'var(--radius-md)',\r
        marginBottom: 'var(--space-4)',\r
      }}\r
    >\r
      <p style={{ color: 'white', fontWeight: 'bold' }}>\r
        Chat {isConnected ? 'Connected' : 'Disconnected'}\r
      </p>\r
      <p style={{ color: 'white' }}>Messages received: {messageCount}</p>\r
      <p style={{ color: 'white', fontSize: 'var(--font-size-sm)' }}>\r
        Simulated WebSocket - cleanup closes connection\r
      </p>\r
    </div>\r
  )\r
}\r
\r
function SearchResults({ searchTerm }: { searchTerm: string }) {\r
  const [results, setResults] = useState<string[]>([])\r
  const [isLoading, setIsLoading] = useState(false)\r
\r
  useEffect(() => {\r
    if (!searchTerm) {\r
      setResults([])\r
      return\r
    }\r
\r
    const controller = new AbortController()\r
    setIsLoading(true)\r
\r
    // Simulate API call\r
    const timer = setTimeout(() => {\r
      setResults([\r
        \`Result 1 for "\${searchTerm}"\`,\r
        \`Result 2 for "\${searchTerm}"\`,\r
        \`Result 3 for "\${searchTerm}"\`,\r
      ])\r
      setIsLoading(false)\r
    }, 1000)\r
\r
    return () => {\r
      controller.abort()\r
      clearTimeout(timer)\r
      console.log('Search aborted for:', searchTerm)\r
    }\r
  }, [searchTerm])\r
\r
  if (!searchTerm) return null\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
        marginBottom: 'var(--space-4)',\r
      }}\r
    >\r
      {isLoading ? (\r
        <p>Searching...</p>\r
      ) : (\r
        <>\r
          <p style={{ fontWeight: 'bold', marginBottom: 'var(--space-2)' }}>\r
            Results for "{searchTerm}":\r
          </p>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            {results.map((result, i) => (\r
              <li key={i}>{result}</li>\r
            ))}\r
          </ul>\r
        </>\r
      )}\r
    </div>\r
  )\r
}\r
\r
function DebouncedSearch() {\r
  const [input, setInput] = useState('')\r
  const [debouncedValue, setDebouncedValue] = useState('')\r
\r
  useEffect(() => {\r
    const timer = setTimeout(() => {\r
      setDebouncedValue(input)\r
      console.log('Debounced value updated:', input)\r
    }, 500)\r
\r
    return () => {\r
      clearTimeout(timer)\r
    }\r
  }, [input])\r
\r
  return (\r
    <div>\r
      <input\r
        type="text"\r
        value={input}\r
        onChange={(e) => setInput(e.target.value)}\r
        placeholder="Type to see debouncing..."\r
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
        <p>\r
          <strong>Immediate value:</strong> {input || '(empty)'}\r
        </p>\r
        <p>\r
          <strong>Debounced value (500ms delay):</strong> {debouncedValue || '(empty)'}\r
        </p>\r
        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>\r
          The debounced value updates 500ms after you stop typing\r
        </p>\r
      </div>\r
    </div>\r
  )\r
}\r
`,m=[{id:"leaking",label:"Before — no cleanup (leaks)",description:"Mount the timer, then unmount, then mount again. Watch the console: each unmounted timer keeps ticking forever, and a new one starts on every remount. After 3 mounts you have 3 intervals firing in parallel.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect } from 'react'

function Timer({ id }: { id: number }) {
  useEffect(() => {
    console.log('starting timer #' + id)
    setInterval(() => {
      console.log('timer #' + id + ' tick')
    }, 1000)
    // No cleanup! The interval survives unmount.
  }, [])

  return (
    <div style={{ padding: 12, background: '#fef2f2', borderRadius: 8, marginBottom: 8 }}>
      <strong>Timer #{id}</strong> running — open the console.
    </div>
  )
}

export default function App() {
  const [show, setShow] = useState(true)
  const [id, setId] = useState(1)

  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>Leaking timer</h2>
      <button
        onClick={() => {
          if (show) setShow(false)
          else { setId(n => n + 1); setShow(true) }
        }}
        style={{ padding: '8px 16px', background: show ? '#ef4444' : '#22c55e', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer', marginBottom: 12 }}
      >
        {show ? 'Unmount' : 'Mount a new timer'}
      </button>
      {show && <Timer id={id} />}
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>
        Unmount the timer. Old ticks keep firing. Mount again — now two are firing.
      </p>
    </div>
  )
}
`}],entryFile:"App.tsx",height:320},{id:"cleaned-up",label:"After — return cleanup",description:"useEffect's return value is a cleanup function. React runs it when the component unmounts and before the effect re-runs. Now mounting/unmounting is safe — each unmount stops its own interval.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect } from 'react'

function Timer({ id }: { id: number }) {
  useEffect(() => {
    console.log('starting timer #' + id)
    const handle = setInterval(() => {
      console.log('timer #' + id + ' tick')
    }, 1000)
    return () => {
      console.log('cleaning up timer #' + id)
      clearInterval(handle)
    }
  }, [id])

  return (
    <div style={{ padding: 12, background: '#ecfdf5', borderRadius: 8, marginBottom: 8 }}>
      <strong>Timer #{id}</strong> running — open the console.
    </div>
  )
}

export default function App() {
  const [show, setShow] = useState(true)
  const [id, setId] = useState(1)

  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>Properly cleaned up</h2>
      <button
        onClick={() => {
          if (show) setShow(false)
          else { setId(n => n + 1); setShow(true) }
        }}
        style={{ padding: '8px 16px', background: show ? '#ef4444' : '#22c55e', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer', marginBottom: 12 }}
      >
        {show ? 'Unmount' : 'Mount a new timer'}
      </button>
      {show && <Timer id={id} />}
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>
        Unmount fires "cleaning up". Each timer stops with its component.
      </p>
    </div>
  )
}
`}],entryFile:"App.tsx",height:320},{id:"mouse-tracker",label:"Event listeners",description:"Same pattern for window event listeners: subscribe in the effect, unsubscribe in the cleanup. Without cleanup you'd accumulate listeners on every re-mount.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect } from 'react'

export default function App() {
  const [pos, setPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>Mouse Tracker</h2>
      <p>X: {pos.x} · Y: {pos.y}</p>
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>
        Move your mouse over the preview. The listener is attached once and removed on unmount.
      </p>
    </div>
  )
}
`}],entryFile:"App.tsx",height:240}];function T(){const[n,a]=r.useState(!1),[t,o]=r.useState(!1),[s,i]=r.useState(!1),[c,l]=r.useState("");return e.jsxs(d,{title:"useEffect Cleanup",playgroundVariants:m,sourceCode:p,children:[e.jsxs("p",{children:["Cleanup functions prevent ",e.jsx("strong",{children:"memory leaks"})," and unwanted behavior. They run before the effect re-executes and when the component unmounts."]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Why Cleanup Matters"}),e.jsx("p",{children:"Without proper cleanup, you can have:"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Memory leaks:"})," Timers and listeners that keep running"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Stale closures:"})," Effects using old state values"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Race conditions:"})," Multiple async operations conflicting"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Performance issues:"})," Unnecessary computations"]})]}),e.jsxs("div",{style:{background:"var(--color-error)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("p",{style:{color:"white",fontWeight:"bold"},children:"Critical Rule:"}),e.jsx("p",{style:{color:"white"},children:"If your effect sets up something (timer, subscription, listener), it MUST clean it up!"})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Pattern 1: Cleaning Up Timers"}),e.jsx("p",{children:"Always clear intervals and timeouts to prevent them from running after the component unmounts."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("button",{onClick:()=>a(!n),style:{padding:"var(--space-3) var(--space-6)",background:n?"var(--color-error)":"var(--color-success)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:n?"Unmount Timer":"Mount Timer"}),n&&e.jsx(v,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function TimerComponent() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    // Set up the interval
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    // Cleanup: clear the interval
    return () => {
      clearInterval(interval);
      console.log('Timer cleaned up!');
    };
  }, []);

  return <div>Seconds: {seconds}</div>;
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Pattern 2: Cleaning Up Event Listeners"}),e.jsx("p",{children:"Remove event listeners to prevent memory leaks, especially with window/document events."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("button",{onClick:()=>i(!s),style:{padding:"var(--space-3) var(--space-6)",background:s?"var(--color-error)":"var(--color-success)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:s?"Stop Tracking":"Start Tracking"}),s&&e.jsx(h,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function MouseTracker() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Define the handler
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    // Add listener
    window.addEventListener('mousemove', handleMouseMove);

    // Cleanup: remove listener
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      console.log('Mouse listener removed!');
    };
  }, []);

  return <div>Mouse: {position.x}, {position.y}</div>;
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Pattern 3: Cleaning Up Subscriptions"}),e.jsx("p",{children:"WebSocket connections, Firebase listeners, and other subscriptions must be cleaned up."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsxs("button",{onClick:()=>o(!t),style:{padding:"var(--space-3) var(--space-6)",background:t?"var(--color-error)":"var(--color-success)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:[t?"Disconnect":"Connect"," Chat"]}),t&&e.jsx(g,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function ChatComponent() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // Simulate WebSocket connection
    const ws = new WebSocket('wss://chat.example.com');

    ws.onmessage = (event) => {
      setMessages(prev => [...prev, event.data]);
    };

    // Cleanup: close connection
    return () => {
      ws.close();
      console.log('WebSocket closed!');
    };
  }, []);

  return <div>Messages: {messages.length}</div>;
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Pattern 4: Canceling Async Operations"}),e.jsxs("p",{children:["Use ",e.jsx("code",{children:"AbortController"})," to cancel fetch requests and prevent state updates on unmounted components."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("input",{type:"text",value:c,onChange:u=>l(u.target.value),placeholder:"Search...",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginBottom:"var(--space-4)"}}),e.jsx(f,{searchTerm:c}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function SearchResults({ searchTerm }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    // Create abort controller
    const controller = new AbortController();

    async function search() {
      try {
        const response = await fetch(
          \`/api/search?q=\${searchTerm}\`,
          { signal: controller.signal } // Pass signal
        );
        const data = await response.json();
        setResults(data);
      } catch (error) {
        if (error.name === 'AbortError') {
          console.log('Fetch aborted');
        }
      }
    }

    if (searchTerm) search();

    // Cleanup: abort the fetch
    return () => {
      controller.abort();
    };
  }, [searchTerm]);

  return <div>Results: {results.length}</div>;
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Pattern 5: Debouncing with Cleanup"}),e.jsx("p",{children:"Use cleanup to implement debouncing - delay execution until user stops typing."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx(y,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function DebouncedSearch() {
  const [input, setInput] = useState('');
  const [debouncedValue, setDebouncedValue] = useState('');

  useEffect(() => {
    // Set up timeout
    const timer = setTimeout(() => {
      setDebouncedValue(input);
    }, 500); // Wait 500ms after user stops typing

    // Cleanup: clear timeout if input changes again
    return () => {
      clearTimeout(timer);
    };
  }, [input]); // Re-run when input changes

  return (
    <input
      value={input}
      onChange={(e) => setInput(e.target.value)}
    />
  );
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Common Cleanup Pitfalls"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--color-error)",color:"white",borderRadius:"var(--radius-lg)"},children:[e.jsx("h4",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Wrong"}),e.jsx("pre",{children:e.jsx("code",{style:{color:"white"},children:`useEffect(() => {
  setInterval(() => {
    console.log('tick');
  }, 1000);
  // No cleanup!
}, []);`})}),e.jsx("p",{style:{color:"white",fontSize:"var(--font-size-sm)"},children:"Interval keeps running forever!"})]}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-lg)"},children:[e.jsx("h4",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Correct"}),e.jsx("pre",{children:e.jsx("code",{style:{color:"white"},children:`useEffect(() => {
  const id = setInterval(() => {
    console.log('tick');
  }, 1000);

  return () => clearInterval(id);
}, []);`})}),e.jsx("p",{style:{color:"white",fontSize:"var(--font-size-sm)"},children:"Cleanup clears the interval!"})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Cleanup functions run before the next effect and on unmount"}),e.jsxs("li",{children:["Always clean up: timers (",e.jsx("code",{children:"clearInterval"}),", ",e.jsx("code",{children:"clearTimeout"}),")"]}),e.jsxs("li",{children:["Always clean up: event listeners (",e.jsx("code",{children:"removeEventListener"}),")"]}),e.jsxs("li",{children:["Always clean up: subscriptions (WebSocket ",e.jsx("code",{children:"close()"}),", unsubscribe functions)"]}),e.jsxs("li",{children:["Use ",e.jsx("code",{children:"AbortController"})," to cancel fetch requests"]}),e.jsx("li",{children:"Cleanup enables debouncing and other timing patterns"}),e.jsx("li",{children:"Forgetting cleanup leads to memory leaks and bugs!"})]})]})]})}function v(){const[n,a]=r.useState(0);return r.useEffect(()=>{console.log("Timer mounted");const t=setInterval(()=>{a(o=>o+1)},1e3);return()=>{clearInterval(t),console.log("Timer cleaned up!")}},[]),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-4)"},children:[e.jsxs("p",{style:{color:"var(--on-surface-primary)",fontWeight:"bold"},children:["Timer: ",n," seconds"]}),e.jsx("p",{style:{color:"var(--color-primary-600)",fontSize:"var(--font-size-sm)"},children:"Check console - cleanup runs when you unmount!"})]})}function h(){const[n,a]=r.useState({x:0,y:0});return r.useEffect(()=>{console.log("Mouse tracker mounted");const t=o=>{a({x:o.clientX,y:o.clientY})};return window.addEventListener("mousemove",t),()=>{window.removeEventListener("mousemove",t),console.log("Mouse listener removed!")}},[]),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-4)"},children:[e.jsxs("p",{style:{color:"var(--on-surface-accent)",fontWeight:"bold"},children:["Mouse Position: X: ",n.x,", Y: ",n.y]}),e.jsx("p",{style:{color:"var(--color-accent-600)",fontSize:"var(--font-size-sm)"},children:"Move your mouse! Listener is cleaned up on unmount."})]})}function g(){const[n,a]=r.useState(0),[t,o]=r.useState(!1);return r.useEffect(()=>{console.log("Chat connecting..."),o(!0);const s=setInterval(()=>{a(i=>i+1)},2e3);return()=>{clearInterval(s),o(!1),console.log("Chat disconnected!")}},[]),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)",marginBottom:"var(--space-4)"},children:[e.jsxs("p",{style:{color:"white",fontWeight:"bold"},children:["Chat ",t?"Connected":"Disconnected"]}),e.jsxs("p",{style:{color:"white"},children:["Messages received: ",n]}),e.jsx("p",{style:{color:"white",fontSize:"var(--font-size-sm)"},children:"Simulated WebSocket - cleanup closes connection"})]})}function f({searchTerm:n}){const[a,t]=r.useState([]),[o,s]=r.useState(!1);return r.useEffect(()=>{if(!n){t([]);return}const i=new AbortController;s(!0);const c=setTimeout(()=>{t([`Result 1 for "${n}"`,`Result 2 for "${n}"`,`Result 3 for "${n}"`]),s(!1)},1e3);return()=>{i.abort(),clearTimeout(c),console.log("Search aborted for:",n)}},[n]),n?e.jsx("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-4)"},children:o?e.jsx("p",{children:"Searching..."}):e.jsxs(e.Fragment,{children:[e.jsxs("p",{style:{fontWeight:"bold",marginBottom:"var(--space-2)"},children:['Results for "',n,'":']}),e.jsx("ul",{style:{paddingLeft:"var(--space-6)"},children:a.map((i,c)=>e.jsx("li",{children:i},c))})]})}):null}function y(){const[n,a]=r.useState(""),[t,o]=r.useState("");return r.useEffect(()=>{const s=setTimeout(()=>{o(n),console.log("Debounced value updated:",n)},500);return()=>{clearTimeout(s)}},[n]),e.jsxs("div",{children:[e.jsx("input",{type:"text",value:n,onChange:s=>a(s.target.value),placeholder:"Type to see debouncing...",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginBottom:"var(--space-4)"}}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Immediate value:"})," ",n||"(empty)"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Debounced value (500ms delay):"})," ",t||"(empty)"]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"The debounced value updates 500ms after you stop typing"})]})]})}export{T as default,m as playgroundVariants};
//# sourceMappingURL=UseEffectCleanup-7dsoh8mT.js.map
