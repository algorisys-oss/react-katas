import{j as e,r}from"./react-vendor-olMRkPl8.js";import{L as u}from"./lesson-layout-C1b7roRx.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";const d=`import { useState, useEffect, useRef, useCallback } from 'react'
import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundVariant } from '@components/playground'
import sourceCode from './CustomHooks.tsx?raw'

export const playgroundVariants: PlaygroundVariant[] = [
  {
    id: 'duplicated',
    label: 'Before — duplicated logic',
    description:
      'Two components, both reading from localStorage. Same boilerplate copy-pasted: load on mount, listen for changes, parse JSON. A bug fixed in one will get missed in the other.',
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState, useEffect } from 'react'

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
\`,
      },
    ],
    entryFile: 'App.tsx',
    height: 280,
  },
  {
    id: 'extracted',
    label: 'After — useLocalStorage hook',
    description:
      "Extract the pattern into a hook that takes a key and a default. The two components now read like 'plain useState' — the persistence detail is centralized and testable in one place.",
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState, useEffect } from 'react'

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
\`,
      },
    ],
    entryFile: 'App.tsx',
    height: 280,
  },
  {
    id: 'extra',
    label: 'More custom hooks',
    description:
      'Beyond useLocalStorage: useDebounce, useFetch, useToggle. Patterns for sharing logic without sharing UI.',
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState, useEffect, useCallback } from 'react'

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
\`,
      },
    ],
    entryFile: 'App.tsx',
    height: 450,
  },
]

export default function CustomHooks() {
  return (
    <LessonLayout title="Custom Hooks" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>
      <p>
        Custom hooks let you extract component logic into reusable functions. They're just
        JavaScript functions that use other hooks!
      </p>

      {/* Section 1: What are Custom Hooks? */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>What are Custom Hooks?</h2>
        <p>
          Custom hooks are functions that start with "<code>use</code>" and can call other hooks.
          They let you share stateful logic between components.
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Key Rules:</h3>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Must start with "<code>use</code>" (e.g., <code>useWindowSize</code>)
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Can call other hooks (<code>useState</code>, <code>useEffect</code>, etc.)
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Follow the same rules as built-in hooks
            </li>
            <li style={{ color: 'white' }}>Share logic, not state (each call is independent)</li>
          </ul>
        </div>
      </section>

      {/* Section 2: useLocalStorage */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Example 1: useLocalStorage</h2>
        <p>Sync state with localStorage - persist data across page reloads.</p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Try it:</h3>
          <LocalStorageDemo />

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function useLocalStorage<T>(key: string, initialValue: T) {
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
}\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 3: useWindowSize */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Example 2: useWindowSize</h2>
        <p>Track window dimensions - useful for responsive behavior.</p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Current Window Size:</h3>
          <WindowSizeDemo />

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function useWindowSize() {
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
}\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 4: useDebounce */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Example 3: useDebounce</h2>
        <p>Delay updating a value until user stops typing - perfect for search inputs.</p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Debounced Search:</h3>
          <DebounceDemo />

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function useDebounce<T>(value: T, delay: number): T {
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
}\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 5: useToggle */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Example 4: useToggle</h2>
        <p>Simple hook for boolean state - cleaner than useState for toggles.</p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Toggle Demo:</h3>
          <ToggleDemo />

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function useToggle(initialValue: boolean = false) {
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
}\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 6: usePrevious */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Example 5: usePrevious</h2>
        <p>Get the previous value of state or props - useful for comparisons.</p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Previous Value:</h3>
          <PreviousDemo />

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function usePrevious<T>(value: T): T | undefined {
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
}\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 7: Best Practices */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Best Practices</h2>

        <div
          style={{
            background: 'var(--color-success)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Do's</h3>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Always start hook names with "use"
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Extract logic that's used in multiple components
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Keep hooks focused on a single responsibility
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Return values in a consistent format (array or object)
            </li>
            <li style={{ color: 'white' }}>Document your custom hooks with examples</li>
          </ul>
        </div>

        <div
          style={{
            background: 'var(--color-error)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Don'ts</h3>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Don't call hooks conditionally
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Don't create hooks for everything (keep it simple)
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Don't share state between hook calls (each is independent)
            </li>
            <li style={{ color: 'white' }}>Don't forget to clean up side effects</li>
          </ul>
        </div>
      </section>

      {/* Key Takeaways */}
      <section>
        <h2>Key Takeaways</h2>
        <ul>
          <li>
            Custom hooks extract reusable logic from components
          </li>
          <li>
            Must start with "use" and can call other hooks
          </li>
          <li>Each hook call has its own isolated state</li>
          <li>Common patterns: localStorage, window events, debouncing, toggles</li>
          <li>Keep hooks focused and well-documented</li>
          <li>Custom hooks make your code more maintainable and testable</li>
        </ul>
      </section>
    </LessonLayout>
  )
}

// Custom hook implementations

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

function useWindowSize() {
  const [size, setSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  })

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return size
}

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(timer)
    }
  }, [value, delay])

  return debouncedValue
}

function useToggle(initialValue: boolean = false) {
  const [value, setValue] = useState(initialValue)

  const toggle = useCallback(() => {
    setValue((v) => !v)
  }, [])

  const setTrue = useCallback(() => {
    setValue(true)
  }, [])

  const setFalse = useCallback(() => {
    setValue(false)
  }, [])

  return { value, toggle, setTrue, setFalse }
}

function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined)

  useEffect(() => {
    ref.current = value
  }, [value])

  return ref.current
}

// Demo components

function LocalStorageDemo() {
  const [name, setName] = useLocalStorage('tutorial-name', '')

  return (
    <div>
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
        <p>
          <strong>Stored value:</strong> {name || '(empty)'}
        </p>
        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>
          Refresh the page - your input persists!
        </p>
      </div>
    </div>
  )
}

function WindowSizeDemo() {
  const { width, height } = useWindowSize()

  return (
    <div
      style={{
        padding: 'var(--space-4)',
        background: 'var(--surface-primary)',
        borderRadius: 'var(--radius-md)',
        textAlign: 'center',
      }}
    >
      <p style={{ color: 'var(--on-surface-primary)', fontWeight: 'bold', fontSize: 'var(--font-size-2xl)' }}>
        {width} x {height}
      </p>
      <p style={{ color: 'var(--color-primary-600)', fontSize: 'var(--font-size-sm)' }}>
        Resize your browser window to see it update!
      </p>
    </div>
  )
}

function DebounceDemo() {
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 500)

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Type to search..."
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
        <p>
          <strong>Immediate value:</strong> {search || '(empty)'}
        </p>
        <p>
          <strong>Debounced value (500ms):</strong> {debouncedSearch || '(empty)'}
        </p>
        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>
          API calls would use the debounced value to avoid excessive requests
        </p>
      </div>
    </div>
  )
}

function ToggleDemo() {
  const modal = useToggle(false)
  const darkMode = useToggle(false)

  return (
    <div>
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
        <button
          onClick={modal.toggle}
          style={{
            padding: 'var(--space-3) var(--space-6)',
            background: modal.value ? 'var(--color-error)' : 'var(--color-success)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
          }}
        >
          {modal.value ? 'Hide' : 'Show'} Modal
        </button>
        <button
          onClick={darkMode.toggle}
          style={{
            padding: 'var(--space-3) var(--space-6)',
            background: darkMode.value ? 'var(--color-gray-800)' : 'var(--color-gray-200)',
            color: darkMode.value ? 'white' : 'var(--text-primary)',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
          }}
        >
          {darkMode.value ? 'Dark' : 'Light'}
        </button>
      </div>

      {modal.value && (
        <div
          style={{
            padding: 'var(--space-4)',
            background: 'var(--color-info)',
            color: 'white',
            borderRadius: 'var(--radius-md)',
            marginBottom: 'var(--space-4)',
          }}
        >
          <p style={{ color: 'white', fontWeight: 'bold' }}>Modal is visible!</p>
          <p style={{ color: 'white' }}>Using useToggle hook</p>
        </div>
      )}

      <div
        style={{
          padding: 'var(--space-4)',
          background: darkMode.value ? 'var(--color-gray-800)' : 'var(--color-gray-100)',
          color: darkMode.value ? 'white' : 'var(--text-primary)',
          borderRadius: 'var(--radius-md)',
        }}
      >
        <p style={{ fontWeight: 'bold' }}>
          {darkMode.value ? 'Dark mode enabled' : 'Light mode enabled'}
        </p>
      </div>
    </div>
  )
}

function PreviousDemo() {
  const [count, setCount] = useState(0)
  const prevCount = usePrevious(count)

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
        <strong>Previous:</strong> {prevCount ?? 'undefined'}
      </p>
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-3)' }}>
        Previous value is tracked using useRef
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
        }}
      >
        Increment
      </button>
    </div>
  )
}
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
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Best Practices"}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Do's"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:'Always start hook names with "use"'}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Extract logic that's used in multiple components"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Keep hooks focused on a single responsibility"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Return values in a consistent format (array or object)"}),e.jsx("li",{style:{color:"white"},children:"Document your custom hooks with examples"})]})]}),e.jsxs("div",{style:{background:"var(--color-error)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Don'ts"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Don't call hooks conditionally"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Don't create hooks for everything (keep it simple)"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Don't share state between hook calls (each is independent)"}),e.jsx("li",{style:{color:"white"},children:"Don't forget to clean up side effects"})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Custom hooks extract reusable logic from components"}),e.jsx("li",{children:'Must start with "use" and can call other hooks'}),e.jsx("li",{children:"Each hook call has its own isolated state"}),e.jsx("li",{children:"Common patterns: localStorage, window events, debouncing, toggles"}),e.jsx("li",{children:"Keep hooks focused and well-documented"}),e.jsx("li",{children:"Custom hooks make your code more maintainable and testable"})]})]})]})}function p(t,o){const[a,s]=r.useState(()=>{try{const n=window.localStorage.getItem(t);return n?JSON.parse(n):o}catch{return o}});return r.useEffect(()=>{try{window.localStorage.setItem(t,JSON.stringify(a))}catch(n){console.error("Error saving to localStorage:",n)}},[t,a]),[a,s]}function h(){const[t,o]=r.useState({width:typeof window<"u"?window.innerWidth:0,height:typeof window<"u"?window.innerHeight:0});return r.useEffect(()=>{const a=()=>{o({width:window.innerWidth,height:window.innerHeight})};return window.addEventListener("resize",a),()=>window.removeEventListener("resize",a)},[]),t}function m(t,o){const[a,s]=r.useState(t);return r.useEffect(()=>{const n=setTimeout(()=>{s(t)},o);return()=>{clearTimeout(n)}},[t,o]),a}function i(t=!1){const[o,a]=r.useState(t),s=r.useCallback(()=>{a(c=>!c)},[]),n=r.useCallback(()=>{a(!0)},[]),l=r.useCallback(()=>{a(!1)},[]);return{value:o,toggle:s,setTrue:n,setFalse:l}}function v(t){const o=r.useRef(void 0);return r.useEffect(()=>{o.current=t},[t]),o.current}function f(){const[t,o]=p("tutorial-name","");return e.jsxs("div",{children:[e.jsx("input",{type:"text",value:t,onChange:a=>o(a.target.value),placeholder:"Enter your name...",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginBottom:"var(--space-4)"}}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Stored value:"})," ",t||"(empty)"]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"Refresh the page - your input persists!"})]})]})}function y(){const{width:t,height:o}=h();return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-md)",textAlign:"center"},children:[e.jsxs("p",{style:{color:"var(--on-surface-primary)",fontWeight:"bold",fontSize:"var(--font-size-2xl)"},children:[t," x ",o]}),e.jsx("p",{style:{color:"var(--color-primary-600)",fontSize:"var(--font-size-sm)"},children:"Resize your browser window to see it update!"})]})}function b(){const[t,o]=r.useState(""),a=m(t,500);return e.jsxs("div",{children:[e.jsx("input",{type:"text",value:t,onChange:s=>o(s.target.value),placeholder:"Type to search...",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginBottom:"var(--space-4)"}}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Immediate value:"})," ",t||"(empty)"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Debounced value (500ms):"})," ",a||"(empty)"]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"API calls would use the debounced value to avoid excessive requests"})]})]})}function S(){const t=i(!1),o=i(!1);return e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-4)"},children:[e.jsxs("button",{onClick:t.toggle,style:{padding:"var(--space-3) var(--space-6)",background:t.value?"var(--color-error)":"var(--color-success)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:[t.value?"Hide":"Show"," Modal"]}),e.jsx("button",{onClick:o.toggle,style:{padding:"var(--space-3) var(--space-6)",background:o.value?"var(--color-gray-800)":"var(--color-gray-200)",color:o.value?"white":"var(--text-primary)",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:o.value?"Dark":"Light"})]}),t.value&&e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--color-info)",color:"white",borderRadius:"var(--radius-md)",marginBottom:"var(--space-4)"},children:[e.jsx("p",{style:{color:"white",fontWeight:"bold"},children:"Modal is visible!"}),e.jsx("p",{style:{color:"white"},children:"Using useToggle hook"})]}),e.jsx("div",{style:{padding:"var(--space-4)",background:o.value?"var(--color-gray-800)":"var(--color-gray-100)",color:o.value?"white":"var(--text-primary)",borderRadius:"var(--radius-md)"},children:e.jsx("p",{style:{fontWeight:"bold"},children:o.value?"Dark mode enabled":"Light mode enabled"})})]})}function k(){const[t,o]=r.useState(0),a=v(t);return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Current:"})," ",t]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Previous:"})," ",a??"undefined"]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginBottom:"var(--space-3)"},children:"Previous value is tracked using useRef"}),e.jsx("button",{onClick:()=>o(s=>s+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Increment"})]})}export{j as default,g as playgroundVariants};
//# sourceMappingURL=CustomHooks-D7Z5OQEK.js.map
