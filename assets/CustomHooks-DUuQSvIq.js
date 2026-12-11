import{j as e,r as a}from"./react-vendor-olMRkPl8.js";import{L as u}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const d=`import { useState, useEffect, useRef, useCallback } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import sourceCode from './CustomHooks.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
  {\r
    id: 'duplicated',\r
    label: 'Before — duplicated logic',\r
    description:\r
      'Two components, both reading from localStorage. Same boilerplate copy-pasted: load on mount, listen for changes, parse JSON. A bug fixed in one will get missed in the other.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useEffect } from 'react'\r
\r
function ThemePicker() {\r
    const [theme, setTheme] = useState(() => {\r
        try { return localStorage.getItem('theme') ?? 'light' } catch { return 'light' }\r
    })\r
    useEffect(() => {\r
        try { localStorage.setItem('theme', theme) } catch {}\r
    }, [theme])\r
    return (\r
        <div style={{ marginBottom: 12 }}>\r
            <strong>Theme:</strong>\r
            <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')} style={{ marginLeft: 8 }}>\r
                Toggle ({theme})\r
            </button>\r
        </div>\r
    )\r
}\r
\r
function FontSizePicker() {\r
    // Same pattern, copy-pasted, with a different key.\r
    const [size, setSize] = useState(() => {\r
        try { return Number(localStorage.getItem('font-size')) || 14 } catch { return 14 }\r
    })\r
    useEffect(() => {\r
        try { localStorage.setItem('font-size', String(size)) } catch {}\r
    }, [size])\r
    return (\r
        <div>\r
            <strong>Font size:</strong>\r
            <button onClick={() => setSize(s => s + 1)} style={{ marginLeft: 8 }}>+</button>\r
            <button onClick={() => setSize(s => Math.max(8, s - 1))} style={{ marginLeft: 4 }}>-</button>\r
            <span style={{ marginLeft: 8 }}>{size}px</span>\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Two components, identical localStorage boilerplate</h2>\r
            <ThemePicker />\r
            <FontSizePicker />\r
        </div>\r
    )\r
}\r
\`,\r
      },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 280,\r
  },\r
  {\r
    id: 'extracted',\r
    label: 'After — useLocalStorage hook',\r
    description:\r
      "Extract the pattern into a hook that takes a key and a default. The two components now read like 'plain useState' — the persistence detail is centralized and testable in one place.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useEffect } from 'react'\r
\r
function useLocalStorage<T>(key: string, fallback: T) {\r
    const [value, setValue] = useState<T>(() => {\r
        try {\r
            const raw = localStorage.getItem(key)\r
            return raw === null ? fallback : JSON.parse(raw)\r
        } catch {\r
            return fallback\r
        }\r
    })\r
    useEffect(() => {\r
        try { localStorage.setItem(key, JSON.stringify(value)) } catch {}\r
    }, [key, value])\r
    return [value, setValue] as const\r
}\r
\r
function ThemePicker() {\r
    const [theme, setTheme] = useLocalStorage('theme', 'light')\r
    return (\r
        <div style={{ marginBottom: 12 }}>\r
            <strong>Theme:</strong>\r
            <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')} style={{ marginLeft: 8 }}>\r
                Toggle ({theme})\r
            </button>\r
        </div>\r
    )\r
}\r
\r
function FontSizePicker() {\r
    const [size, setSize] = useLocalStorage('font-size', 14)\r
    return (\r
        <div>\r
            <strong>Font size:</strong>\r
            <button onClick={() => setSize(s => s + 1)} style={{ marginLeft: 8 }}>+</button>\r
            <button onClick={() => setSize(s => Math.max(8, s - 1))} style={{ marginLeft: 4 }}>-</button>\r
            <span style={{ marginLeft: 8 }}>{size}px</span>\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>One reusable useLocalStorage hook</h2>\r
            <ThemePicker />\r
            <FontSizePicker />\r
        </div>\r
    )\r
}\r
\`,\r
      },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 280,\r
  },\r
  {\r
    id: 'extra',\r
    label: 'More custom hooks',\r
    description:\r
      'Beyond useLocalStorage: useDebounce, useFetch, useToggle. Patterns for sharing logic without sharing UI.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useEffect, useCallback } from 'react'\r
\r
// Custom Hook: useLocalStorage\r
function useLocalStorage<T>(key: string, initialValue: T) {\r
  const [value, setValue] = useState<T>(() => {\r
    try {\r
      const item = window.localStorage.getItem(key)\r
      return item ? JSON.parse(item) : initialValue\r
    } catch {\r
      return initialValue\r
    }\r
  })\r
\r
  useEffect(() => {\r
    try {\r
      window.localStorage.setItem(key, JSON.stringify(value))\r
    } catch (error) {\r
      console.error('Error saving to localStorage:', error)\r
    }\r
  }, [key, value])\r
\r
  return [value, setValue] as const\r
}\r
\r
// Custom Hook: useToggle\r
function useToggle(initialValue: boolean = false) {\r
  const [value, setValue] = useState(initialValue)\r
\r
  const toggle = useCallback(() => setValue(v => !v), [])\r
  const setTrue = useCallback(() => setValue(true), [])\r
  const setFalse = useCallback(() => setValue(false), [])\r
\r
  return { value, toggle, setTrue, setFalse }\r
}\r
\r
export default function App() {\r
  const [name, setName] = useLocalStorage('playground-name', '')\r
  const [theme, setTheme] = useLocalStorage('playground-theme', 'light')\r
  const modal = useToggle(false)\r
  const darkMode = useToggle(false)\r
\r
  return (\r
    <div style={{\r
      padding: 16,\r
      fontFamily: 'sans-serif',\r
      background: darkMode.value ? '#1f2937' : 'white',\r
      color: darkMode.value ? 'white' : '#111',\r
      minHeight: 300,\r
    }}>\r
      <h2>useLocalStorage Demo</h2>\r
      <input\r
        value={name}\r
        onChange={e => setName(e.target.value)}\r
        placeholder="Type your name (persists in localStorage)..."\r
        style={{\r
          padding: 8, fontSize: 14, width: '100%', marginBottom: 8,\r
          border: '1px solid var(--pg-card-border)', borderRadius: 4,\r
        }}\r
      />\r
      <p>Stored value: <strong>{name || '(empty)'}</strong></p>\r
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>\r
        This value persists across page reloads via localStorage.\r
      </p>\r
\r
      <hr style={{ margin: '20px 0' }} />\r
\r
      <h2>useToggle Demo</h2>\r
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>\r
        <button\r
          onClick={modal.toggle}\r
          style={{\r
            padding: '8px 16px',\r
            background: modal.value ? '#ef4444' : '#22c55e',\r
            color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer',\r
          }}\r
        >\r
          {modal.value ? 'Hide' : 'Show'} Modal\r
        </button>\r
        <button\r
          onClick={darkMode.toggle}\r
          style={{\r
            padding: '8px 16px',\r
            background: darkMode.value ? '#374151' : '#e5e7eb',\r
            color: darkMode.value ? 'white' : '#111',\r
            border: 'none', borderRadius: 6, cursor: 'pointer',\r
          }}\r
        >\r
          {darkMode.value ? 'Dark Mode' : 'Light Mode'}\r
        </button>\r
      </div>\r
\r
      {modal.value && (\r
        <div style={{\r
          padding: 16, background: '#3b82f6', color: 'white',\r
          borderRadius: 8, marginBottom: 12,\r
        }}>\r
          <p style={{ fontWeight: 'bold' }}>Modal is visible!</p>\r
          <p>Controlled by useToggle hook</p>\r
          <button\r
            onClick={modal.setFalse}\r
            style={{ padding: '4px 12px', background: 'var(--pg-card)', color: '#3b82f6', border: 'none', borderRadius: 4, cursor: 'pointer' }}\r
          >\r
            Close\r
          </button>\r
        </div>\r
      )}\r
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
export default function CustomHooks() {\r
  return (\r
    <LessonLayout title="Custom Hooks" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <p>\r
        Custom hooks let you extract component logic into reusable functions. They're just\r
        JavaScript functions that use other hooks!\r
      </p>\r
\r
      {/* Section 1: What are Custom Hooks? */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>What are Custom Hooks?</h2>\r
        <p>\r
          Custom hooks are functions that start with "<code>use</code>" and can call other hooks.\r
          They let you share stateful logic between components.\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Key Rules:</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Must start with "<code>use</code>" (e.g., <code>useWindowSize</code>)\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Can call other hooks (<code>useState</code>, <code>useEffect</code>, etc.)\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Follow the same rules as built-in hooks\r
            </li>\r
            <li style={{ color: 'white' }}>Share logic, not state (each call is independent)</li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Section 2: useLocalStorage */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Example 1: useLocalStorage</h2>\r
        <p>Sync state with localStorage - persist data across page reloads.</p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Try it:</h3>\r
          <LocalStorageDemo />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function useLocalStorage<T>(key: string, initialValue: T) {\r
  // Get initial value from localStorage or use default\r
  const [value, setValue] = useState<T>(() => {\r
    try {\r
      const item = window.localStorage.getItem(key);\r
      return item ? JSON.parse(item) : initialValue;\r
    } catch {\r
      return initialValue;\r
    }\r
  });\r
\r
  // Update localStorage when value changes\r
  useEffect(() => {\r
    try {\r
      window.localStorage.setItem(key, JSON.stringify(value));\r
    } catch (error) {\r
      console.error('Error saving to localStorage:', error);\r
    }\r
  }, [key, value]);\r
\r
  return [value, setValue] as const;\r
}\r
\r
// Usage\r
function App() {\r
  const [name, setName] = useLocalStorage('name', '');\r
  return <input value={name} onChange={(e) => setName(e.target.value)} />;\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 3: useWindowSize */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Example 2: useWindowSize</h2>\r
        <p>Track window dimensions - useful for responsive behavior.</p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Current Window Size:</h3>\r
          <WindowSizeDemo />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function useWindowSize() {\r
  const [size, setSize] = useState({\r
    width: window.innerWidth,\r
    height: window.innerHeight,\r
  });\r
\r
  useEffect(() => {\r
    const handleResize = () => {\r
      setSize({\r
        width: window.innerWidth,\r
        height: window.innerHeight,\r
      });\r
    };\r
\r
    window.addEventListener('resize', handleResize);\r
    return () => window.removeEventListener('resize', handleResize);\r
  }, []);\r
\r
  return size;\r
}\r
\r
// Usage\r
function App() {\r
  const { width, height } = useWindowSize();\r
  return <div>Window: {width} x {height}</div>;\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 4: useDebounce */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Example 3: useDebounce</h2>\r
        <p>Delay updating a value until user stops typing - perfect for search inputs.</p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Debounced Search:</h3>\r
          <DebounceDemo />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function useDebounce<T>(value: T, delay: number): T {\r
  const [debouncedValue, setDebouncedValue] = useState<T>(value);\r
\r
  useEffect(() => {\r
    // Set up the timeout\r
    const timer = setTimeout(() => {\r
      setDebouncedValue(value);\r
    }, delay);\r
\r
    // Cleanup: clear timeout if value changes\r
    return () => {\r
      clearTimeout(timer);\r
    };\r
  }, [value, delay]);\r
\r
  return debouncedValue;\r
}\r
\r
// Usage\r
function SearchBar() {\r
  const [search, setSearch] = useState('');\r
  const debouncedSearch = useDebounce(search, 500);\r
\r
  useEffect(() => {\r
    // API call only happens after user stops typing\r
    if (debouncedSearch) {\r
      fetchResults(debouncedSearch);\r
    }\r
  }, [debouncedSearch]);\r
\r
  return <input value={search} onChange={(e) => setSearch(e.target.value)} />;\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 5: useToggle */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Example 4: useToggle</h2>\r
        <p>Simple hook for boolean state - cleaner than useState for toggles.</p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Toggle Demo:</h3>\r
          <ToggleDemo />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function useToggle(initialValue: boolean = false) {\r
  const [value, setValue] = useState(initialValue);\r
\r
  const toggle = useCallback(() => {\r
    setValue(v => !v);\r
  }, []);\r
\r
  const setTrue = useCallback(() => {\r
    setValue(true);\r
  }, []);\r
\r
  const setFalse = useCallback(() => {\r
    setValue(false);\r
  }, []);\r
\r
  return { value, toggle, setTrue, setFalse };\r
}\r
\r
// Usage\r
function App() {\r
  const modal = useToggle(false);\r
\r
  return (\r
    <>\r
      <button onClick={modal.toggle}>Toggle Modal</button>\r
      {modal.value && <Modal onClose={modal.setFalse} />}\r
    </>\r
  );\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 6: usePrevious */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Example 5: usePrevious</h2>\r
        <p>Get the previous value of state or props - useful for comparisons.</p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Previous Value:</h3>\r
          <PreviousDemo />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function usePrevious<T>(value: T): T | undefined {\r
  const ref = useRef<T>();\r
\r
  useEffect(() => {\r
    ref.current = value;\r
  }, [value]);\r
\r
  return ref.current;\r
}\r
\r
// Usage\r
function Counter() {\r
  const [count, setCount] = useState(0);\r
  const prevCount = usePrevious(count);\r
\r
  return (\r
    <div>\r
      <p>Current: {count}</p>\r
      <p>Previous: {prevCount}</p>\r
      <button onClick={() => setCount(c => c + 1)}>Increment</button>\r
    </div>\r
  );\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 7: Best Practices */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Best Practices</h2>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Do's</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Always start hook names with "use"\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Extract logic that's used in multiple components\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Keep hooks focused on a single responsibility\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Return values in a consistent format (array or object)\r
            </li>\r
            <li style={{ color: 'white' }}>Document your custom hooks with examples</li>\r
          </ul>\r
        </div>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Don'ts</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Don't call hooks conditionally\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Don't create hooks for everything (keep it simple)\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Don't share state between hook calls (each is independent)\r
            </li>\r
            <li style={{ color: 'white' }}>Don't forget to clean up side effects</li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Key Takeaways */}\r
      <section>\r
        <h2>Key Takeaways</h2>\r
        <ul>\r
          <li>\r
            Custom hooks extract reusable logic from components\r
          </li>\r
          <li>\r
            Must start with "use" and can call other hooks\r
          </li>\r
          <li>Each hook call has its own isolated state</li>\r
          <li>Common patterns: localStorage, window events, debouncing, toggles</li>\r
          <li>Keep hooks focused and well-documented</li>\r
          <li>Custom hooks make your code more maintainable and testable</li>\r
        </ul>\r
      </section>\r
    </LessonLayout>\r
  )\r
}\r
\r
// Custom hook implementations\r
\r
function useLocalStorage<T>(key: string, initialValue: T) {\r
  const [value, setValue] = useState<T>(() => {\r
    try {\r
      const item = window.localStorage.getItem(key)\r
      return item ? JSON.parse(item) : initialValue\r
    } catch {\r
      return initialValue\r
    }\r
  })\r
\r
  useEffect(() => {\r
    try {\r
      window.localStorage.setItem(key, JSON.stringify(value))\r
    } catch (error) {\r
      console.error('Error saving to localStorage:', error)\r
    }\r
  }, [key, value])\r
\r
  return [value, setValue] as const\r
}\r
\r
function useWindowSize() {\r
  const [size, setSize] = useState({\r
    width: typeof window !== 'undefined' ? window.innerWidth : 0,\r
    height: typeof window !== 'undefined' ? window.innerHeight : 0,\r
  })\r
\r
  useEffect(() => {\r
    const handleResize = () => {\r
      setSize({\r
        width: window.innerWidth,\r
        height: window.innerHeight,\r
      })\r
    }\r
\r
    window.addEventListener('resize', handleResize)\r
    return () => window.removeEventListener('resize', handleResize)\r
  }, [])\r
\r
  return size\r
}\r
\r
function useDebounce<T>(value: T, delay: number): T {\r
  const [debouncedValue, setDebouncedValue] = useState<T>(value)\r
\r
  useEffect(() => {\r
    const timer = setTimeout(() => {\r
      setDebouncedValue(value)\r
    }, delay)\r
\r
    return () => {\r
      clearTimeout(timer)\r
    }\r
  }, [value, delay])\r
\r
  return debouncedValue\r
}\r
\r
function useToggle(initialValue: boolean = false) {\r
  const [value, setValue] = useState(initialValue)\r
\r
  const toggle = useCallback(() => {\r
    setValue((v) => !v)\r
  }, [])\r
\r
  const setTrue = useCallback(() => {\r
    setValue(true)\r
  }, [])\r
\r
  const setFalse = useCallback(() => {\r
    setValue(false)\r
  }, [])\r
\r
  return { value, toggle, setTrue, setFalse }\r
}\r
\r
function usePrevious<T>(value: T): T | undefined {\r
  const ref = useRef<T | undefined>(undefined)\r
\r
  useEffect(() => {\r
    ref.current = value\r
  }, [value])\r
\r
  return ref.current\r
}\r
\r
// Demo components\r
\r
function LocalStorageDemo() {\r
  const [name, setName] = useLocalStorage('tutorial-name', '')\r
\r
  return (\r
    <div>\r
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
        <p>\r
          <strong>Stored value:</strong> {name || '(empty)'}\r
        </p>\r
        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>\r
          Refresh the page - your input persists!\r
        </p>\r
      </div>\r
    </div>\r
  )\r
}\r
\r
function WindowSizeDemo() {\r
  const { width, height } = useWindowSize()\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--surface-primary)',\r
        borderRadius: 'var(--radius-md)',\r
        textAlign: 'center',\r
      }}\r
    >\r
      <p style={{ color: 'var(--on-surface-primary)', fontWeight: 'bold', fontSize: 'var(--font-size-2xl)' }}>\r
        {width} x {height}\r
      </p>\r
      <p style={{ color: 'var(--color-primary-600)', fontSize: 'var(--font-size-sm)' }}>\r
        Resize your browser window to see it update!\r
      </p>\r
    </div>\r
  )\r
}\r
\r
function DebounceDemo() {\r
  const [search, setSearch] = useState('')\r
  const debouncedSearch = useDebounce(search, 500)\r
\r
  return (\r
    <div>\r
      <input\r
        type="text"\r
        value={search}\r
        onChange={(e) => setSearch(e.target.value)}\r
        placeholder="Type to search..."\r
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
          <strong>Immediate value:</strong> {search || '(empty)'}\r
        </p>\r
        <p>\r
          <strong>Debounced value (500ms):</strong> {debouncedSearch || '(empty)'}\r
        </p>\r
        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>\r
          API calls would use the debounced value to avoid excessive requests\r
        </p>\r
      </div>\r
    </div>\r
  )\r
}\r
\r
function ToggleDemo() {\r
  const modal = useToggle(false)\r
  const darkMode = useToggle(false)\r
\r
  return (\r
    <div>\r
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>\r
        <button\r
          onClick={modal.toggle}\r
          style={{\r
            padding: 'var(--space-3) var(--space-6)',\r
            background: modal.value ? 'var(--color-error)' : 'var(--color-success)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          {modal.value ? 'Hide' : 'Show'} Modal\r
        </button>\r
        <button\r
          onClick={darkMode.toggle}\r
          style={{\r
            padding: 'var(--space-3) var(--space-6)',\r
            background: darkMode.value ? 'var(--color-gray-800)' : 'var(--color-gray-200)',\r
            color: darkMode.value ? 'white' : 'var(--text-primary)',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          {darkMode.value ? 'Dark' : 'Light'}\r
        </button>\r
      </div>\r
\r
      {modal.value && (\r
        <div\r
          style={{\r
            padding: 'var(--space-4)',\r
            background: 'var(--color-info)',\r
            color: 'white',\r
            borderRadius: 'var(--radius-md)',\r
            marginBottom: 'var(--space-4)',\r
          }}\r
        >\r
          <p style={{ color: 'white', fontWeight: 'bold' }}>Modal is visible!</p>\r
          <p style={{ color: 'white' }}>Using useToggle hook</p>\r
        </div>\r
      )}\r
\r
      <div\r
        style={{\r
          padding: 'var(--space-4)',\r
          background: darkMode.value ? 'var(--color-gray-800)' : 'var(--color-gray-100)',\r
          color: darkMode.value ? 'white' : 'var(--text-primary)',\r
          borderRadius: 'var(--radius-md)',\r
        }}\r
      >\r
        <p style={{ fontWeight: 'bold' }}>\r
          {darkMode.value ? 'Dark mode enabled' : 'Light mode enabled'}\r
        </p>\r
      </div>\r
    </div>\r
  )\r
}\r
\r
function PreviousDemo() {\r
  const [count, setCount] = useState(0)\r
  const prevCount = usePrevious(count)\r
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
        <strong>Previous:</strong> {prevCount ?? 'undefined'}\r
      </p>\r
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-3)' }}>\r
        Previous value is tracked using useRef\r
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
        }}\r
      >\r
        Increment\r
      </button>\r
    </div>\r
  )\r
}\r
`,g=[{id:"duplicated",label:"Before — duplicated logic",description:"Two components, both reading from localStorage. Same boilerplate copy-pasted: load on mount, listen for changes, parse JSON. A bug fixed in one will get missed in the other.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect } from 'react'

function ThemePicker() {
    const [theme, setTheme] = useState(() => {
        try { return localStorage.getItem('theme') ?? 'light' } catch { return 'light' }
    })
    useEffect(() => {
        try { localStorage.setItem('theme', theme) } catch {}
    }, [theme])
    return (
        <div style={{ marginBottom: 12 }}>
            <strong>Theme:</strong>
            <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')} style={{ marginLeft: 8 }}>
                Toggle ({theme})
            </button>
        </div>
    )
}

function FontSizePicker() {
    // Same pattern, copy-pasted, with a different key.
    const [size, setSize] = useState(() => {
        try { return Number(localStorage.getItem('font-size')) || 14 } catch { return 14 }
    })
    useEffect(() => {
        try { localStorage.setItem('font-size', String(size)) } catch {}
    }, [size])
    return (
        <div>
            <strong>Font size:</strong>
            <button onClick={() => setSize(s => s + 1)} style={{ marginLeft: 8 }}>+</button>
            <button onClick={() => setSize(s => Math.max(8, s - 1))} style={{ marginLeft: 4 }}>-</button>
            <span style={{ marginLeft: 8 }}>{size}px</span>
        </div>
    )
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Two components, identical localStorage boilerplate</h2>
            <ThemePicker />
            <FontSizePicker />
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"extracted",label:"After — useLocalStorage hook",description:"Extract the pattern into a hook that takes a key and a default. The two components now read like 'plain useState' — the persistence detail is centralized and testable in one place.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect } from 'react'

function useLocalStorage<T>(key: string, fallback: T) {
    const [value, setValue] = useState<T>(() => {
        try {
            const raw = localStorage.getItem(key)
            return raw === null ? fallback : JSON.parse(raw)
        } catch {
            return fallback
        }
    })
    useEffect(() => {
        try { localStorage.setItem(key, JSON.stringify(value)) } catch {}
    }, [key, value])
    return [value, setValue] as const
}

function ThemePicker() {
    const [theme, setTheme] = useLocalStorage('theme', 'light')
    return (
        <div style={{ marginBottom: 12 }}>
            <strong>Theme:</strong>
            <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')} style={{ marginLeft: 8 }}>
                Toggle ({theme})
            </button>
        </div>
    )
}

function FontSizePicker() {
    const [size, setSize] = useLocalStorage('font-size', 14)
    return (
        <div>
            <strong>Font size:</strong>
            <button onClick={() => setSize(s => s + 1)} style={{ marginLeft: 8 }}>+</button>
            <button onClick={() => setSize(s => Math.max(8, s - 1))} style={{ marginLeft: 4 }}>-</button>
            <span style={{ marginLeft: 8 }}>{size}px</span>
        </div>
    )
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>One reusable useLocalStorage hook</h2>
            <ThemePicker />
            <FontSizePicker />
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"extra",label:"More custom hooks",description:"Beyond useLocalStorage: useDebounce, useFetch, useToggle. Patterns for sharing logic without sharing UI.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect, useCallback } from 'react'

// Custom Hook: useLocalStorage
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Error saving to localStorage:', error)
    }
  }, [key, value])

  return [value, setValue] as const
}

// Custom Hook: useToggle
function useToggle(initialValue: boolean = false) {
  const [value, setValue] = useState(initialValue)

  const toggle = useCallback(() => setValue(v => !v), [])
  const setTrue = useCallback(() => setValue(true), [])
  const setFalse = useCallback(() => setValue(false), [])

  return { value, toggle, setTrue, setFalse }
}

export default function App() {
  const [name, setName] = useLocalStorage('playground-name', '')
  const [theme, setTheme] = useLocalStorage('playground-theme', 'light')
  const modal = useToggle(false)
  const darkMode = useToggle(false)

  return (
    <div style={{
      padding: 16,
      fontFamily: 'sans-serif',
      background: darkMode.value ? '#1f2937' : 'white',
      color: darkMode.value ? 'white' : '#111',
      minHeight: 300,
    }}>
      <h2>useLocalStorage Demo</h2>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Type your name (persists in localStorage)..."
        style={{
          padding: 8, fontSize: 14, width: '100%', marginBottom: 8,
          border: '1px solid var(--pg-card-border)', borderRadius: 4,
        }}
      />
      <p>Stored value: <strong>{name || '(empty)'}</strong></p>
      <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>
        This value persists across page reloads via localStorage.
      </p>

      <hr style={{ margin: '20px 0' }} />

      <h2>useToggle Demo</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button
          onClick={modal.toggle}
          style={{
            padding: '8px 16px',
            background: modal.value ? '#ef4444' : '#22c55e',
            color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer',
          }}
        >
          {modal.value ? 'Hide' : 'Show'} Modal
        </button>
        <button
          onClick={darkMode.toggle}
          style={{
            padding: '8px 16px',
            background: darkMode.value ? '#374151' : '#e5e7eb',
            color: darkMode.value ? 'white' : '#111',
            border: 'none', borderRadius: 6, cursor: 'pointer',
          }}
        >
          {darkMode.value ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>

      {modal.value && (
        <div style={{
          padding: 16, background: '#3b82f6', color: 'white',
          borderRadius: 8, marginBottom: 12,
        }}>
          <p style={{ fontWeight: 'bold' }}>Modal is visible!</p>
          <p>Controlled by useToggle hook</p>
          <button
            onClick={modal.setFalse}
            style={{ padding: '4px 12px', background: 'var(--pg-card)', color: '#3b82f6', border: 'none', borderRadius: 4, cursor: 'pointer' }}
          >
            Close
          </button>
        </div>
      )}
    </div>
  )
}
`}],entryFile:"App.tsx",height:450}];function j(){return e.jsxs(u,{title:"Custom Hooks",playgroundVariants:g,sourceCode:d,children:[e.jsx("p",{children:"Custom hooks let you extract component logic into reusable functions. They're just JavaScript functions that use other hooks!"}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What are Custom Hooks?"}),e.jsxs("p",{children:['Custom hooks are functions that start with "',e.jsx("code",{children:"use"}),'" and can call other hooks. They let you share stateful logic between components.']}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Key Rules:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:['Must start with "',e.jsx("code",{children:"use"}),'" (e.g., ',e.jsx("code",{children:"useWindowSize"}),")"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:["Can call other hooks (",e.jsx("code",{children:"useState"}),", ",e.jsx("code",{children:"useEffect"}),", etc.)"]}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Follow the same rules as built-in hooks"}),e.jsx("li",{style:{color:"white"},children:"Share logic, not state (each call is independent)"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example 1: useLocalStorage"}),e.jsx("p",{children:"Sync state with localStorage - persist data across page reloads."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Try it:"}),e.jsx(f,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function useLocalStorage<T>(key: string, initialValue: T) {
  // Get initial value from localStorage or use default
  const [value, setValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // Update localStorage when value changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }, [key, value]);

  return [value, setValue] as const;
}

// Usage
function App() {
  const [name, setName] = useLocalStorage('name', '');
  return <input value={name} onChange={(e) => setName(e.target.value)} />;
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example 2: useWindowSize"}),e.jsx("p",{children:"Track window dimensions - useful for responsive behavior."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Current Window Size:"}),e.jsx(y,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}

// Usage
function App() {
  const { width, height } = useWindowSize();
  return <div>Window: {width} x {height}</div>;
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example 3: useDebounce"}),e.jsx("p",{children:"Delay updating a value until user stops typing - perfect for search inputs."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Debounced Search:"}),e.jsx(b,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Set up the timeout
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup: clear timeout if value changes
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

// Usage
function SearchBar() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    // API call only happens after user stops typing
    if (debouncedSearch) {
      fetchResults(debouncedSearch);
    }
  }, [debouncedSearch]);

  return <input value={search} onChange={(e) => setSearch(e.target.value)} />;
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example 4: useToggle"}),e.jsx("p",{children:"Simple hook for boolean state - cleaner than useState for toggles."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Toggle Demo:"}),e.jsx(S,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function useToggle(initialValue: boolean = false) {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => {
    setValue(v => !v);
  }, []);

  const setTrue = useCallback(() => {
    setValue(true);
  }, []);

  const setFalse = useCallback(() => {
    setValue(false);
  }, []);

  return { value, toggle, setTrue, setFalse };
}

// Usage
function App() {
  const modal = useToggle(false);

  return (
    <>
      <button onClick={modal.toggle}>Toggle Modal</button>
      {modal.value && <Modal onClose={modal.setFalse} />}
    </>
  );
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example 5: usePrevious"}),e.jsx("p",{children:"Get the previous value of state or props - useful for comparisons."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Previous Value:"}),e.jsx(k,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T>();

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}

// Usage
function Counter() {
  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);

  return (
    <div>
      <p>Current: {count}</p>
      <p>Previous: {prevCount}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
    </div>
  );
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Best Practices"}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Do's"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:'Always start hook names with "use"'}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Extract logic that's used in multiple components"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Keep hooks focused on a single responsibility"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Return values in a consistent format (array or object)"}),e.jsx("li",{style:{color:"white"},children:"Document your custom hooks with examples"})]})]}),e.jsxs("div",{style:{background:"var(--color-error)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Don'ts"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Don't call hooks conditionally"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Don't create hooks for everything (keep it simple)"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Don't share state between hook calls (each is independent)"}),e.jsx("li",{style:{color:"white"},children:"Don't forget to clean up side effects"})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Custom hooks extract reusable logic from components"}),e.jsx("li",{children:'Must start with "use" and can call other hooks'}),e.jsx("li",{children:"Each hook call has its own isolated state"}),e.jsx("li",{children:"Common patterns: localStorage, window events, debouncing, toggles"}),e.jsx("li",{children:"Keep hooks focused and well-documented"}),e.jsx("li",{children:"Custom hooks make your code more maintainable and testable"})]})]})]})}function p(r,t){const[o,s]=a.useState(()=>{try{const n=window.localStorage.getItem(r);return n?JSON.parse(n):t}catch{return t}});return a.useEffect(()=>{try{window.localStorage.setItem(r,JSON.stringify(o))}catch(n){console.error("Error saving to localStorage:",n)}},[r,o]),[o,s]}function h(){const[r,t]=a.useState({width:typeof window<"u"?window.innerWidth:0,height:typeof window<"u"?window.innerHeight:0});return a.useEffect(()=>{const o=()=>{t({width:window.innerWidth,height:window.innerHeight})};return window.addEventListener("resize",o),()=>window.removeEventListener("resize",o)},[]),r}function m(r,t){const[o,s]=a.useState(r);return a.useEffect(()=>{const n=setTimeout(()=>{s(r)},t);return()=>{clearTimeout(n)}},[r,t]),o}function i(r=!1){const[t,o]=a.useState(r),s=a.useCallback(()=>{o(c=>!c)},[]),n=a.useCallback(()=>{o(!0)},[]),l=a.useCallback(()=>{o(!1)},[]);return{value:t,toggle:s,setTrue:n,setFalse:l}}function v(r){const t=a.useRef(void 0);return a.useEffect(()=>{t.current=r},[r]),t.current}function f(){const[r,t]=p("tutorial-name","");return e.jsxs("div",{children:[e.jsx("input",{type:"text",value:r,onChange:o=>t(o.target.value),placeholder:"Enter your name...",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginBottom:"var(--space-4)"}}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Stored value:"})," ",r||"(empty)"]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"Refresh the page - your input persists!"})]})]})}function y(){const{width:r,height:t}=h();return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-md)",textAlign:"center"},children:[e.jsxs("p",{style:{color:"var(--on-surface-primary)",fontWeight:"bold",fontSize:"var(--font-size-2xl)"},children:[r," x ",t]}),e.jsx("p",{style:{color:"var(--color-primary-600)",fontSize:"var(--font-size-sm)"},children:"Resize your browser window to see it update!"})]})}function b(){const[r,t]=a.useState(""),o=m(r,500);return e.jsxs("div",{children:[e.jsx("input",{type:"text",value:r,onChange:s=>t(s.target.value),placeholder:"Type to search...",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginBottom:"var(--space-4)"}}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Immediate value:"})," ",r||"(empty)"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Debounced value (500ms):"})," ",o||"(empty)"]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"API calls would use the debounced value to avoid excessive requests"})]})]})}function S(){const r=i(!1),t=i(!1);return e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-4)"},children:[e.jsxs("button",{onClick:r.toggle,style:{padding:"var(--space-3) var(--space-6)",background:r.value?"var(--color-error)":"var(--color-success)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:[r.value?"Hide":"Show"," Modal"]}),e.jsx("button",{onClick:t.toggle,style:{padding:"var(--space-3) var(--space-6)",background:t.value?"var(--color-gray-800)":"var(--color-gray-200)",color:t.value?"white":"var(--text-primary)",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:t.value?"Dark":"Light"})]}),r.value&&e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--color-info)",color:"white",borderRadius:"var(--radius-md)",marginBottom:"var(--space-4)"},children:[e.jsx("p",{style:{color:"white",fontWeight:"bold"},children:"Modal is visible!"}),e.jsx("p",{style:{color:"white"},children:"Using useToggle hook"})]}),e.jsx("div",{style:{padding:"var(--space-4)",background:t.value?"var(--color-gray-800)":"var(--color-gray-100)",color:t.value?"white":"var(--text-primary)",borderRadius:"var(--radius-md)"},children:e.jsx("p",{style:{fontWeight:"bold"},children:t.value?"Dark mode enabled":"Light mode enabled"})})]})}function k(){const[r,t]=a.useState(0),o=v(r);return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Current:"})," ",r]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Previous:"})," ",o??"undefined"]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginBottom:"var(--space-3)"},children:"Previous value is tracked using useRef"}),e.jsx("button",{onClick:()=>t(s=>s+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Increment"})]})}export{j as default,g as playgroundVariants};
//# sourceMappingURL=CustomHooks-DUuQSvIq.js.map
