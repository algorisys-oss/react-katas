import{j as e,r as i}from"./react-vendor-olMRkPl8.js";import{L as v}from"./lesson-layout-C1b7roRx.js";import{D as m}from"./diagram-D0Z9zeCF.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";function f(){return e.jsxs(m,{title:"Behavioral Hooks — logic without UI coupling",caption:"useClickOutside is just a behavior — wires up event listeners, exposes a ref. Each consumer renders its own UI; the click-outside concern is centralized in one hook that all of them call.",viewBox:"0 0 720 300",children:[e.jsx("rect",{x:"40",y:"100",width:"220",height:"100",rx:"10",className:"box-accent"}),e.jsx("text",{x:"60",y:"128",className:"label",children:"useClickOutside(ref, fn)"}),e.jsx("text",{x:"60",y:"150",className:"label-mono",children:"addEventListener('pointerdown')"}),e.jsx("text",{x:"60",y:"170",className:"label-mono",children:"cleanup on unmount"}),e.jsx("text",{x:"60",y:"190",className:"label-accent",children:"BEHAVIOR"}),[{y:30,label:"Dropdown",detail:"open menu, dismiss outside"},{y:120,label:"Tooltip",detail:"hover/focus tip, dismiss outside"},{y:210,label:"Popover",detail:"rich popover, dismiss outside"}].map(({y:n,label:o,detail:r},t)=>e.jsxs("g",{children:[e.jsx("rect",{x:"460",y:n,width:"220",height:"74",rx:"8",className:"box"}),e.jsx("text",{x:"478",y:n+26,className:"label",children:`<${o} />`}),e.jsx("text",{x:"478",y:n+46,className:"label-mono",children:"useClickOutside(ref, close)"}),e.jsx("text",{x:"478",y:n+64,className:"label-muted",children:r}),e.jsx("path",{d:`M 260 150 Q 360 ${n+37}, 460 ${n+37}`,className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"})]},t)),e.jsx("text",{x:"360",y:"290",textAnchor:"middle",className:"label-muted",children:"Same behavior, three different UIs — the hook owns the wiring, the components own the look"})]})}const g=`import { useState, useEffect, useRef, useCallback, RefObject } from 'react'
import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundVariant } from '@components/playground'
import { BehavioralHooksDiagram } from '@components/diagrams'

import sourceCode from './BehavioralHooks.tsx?raw'

export const playgroundVariants: PlaygroundVariant[] = [
  {
    id: 'inline',
    label: 'Before — behavior tangled in component',
    description:
      "The Dropdown component carries open-state, click-outside detection, ref management, AND its own UI. The behavior is not reusable — to add another popover or menu we'd copy-paste the effect.",
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState, useEffect, useRef } from 'react'

function Dropdown() {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    // Click-outside logic baked into the component.
    useEffect(() => {
        if (!open) return
        function onPointerDown(e: PointerEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false)
            }
        }
        document.addEventListener('pointerdown', onPointerDown)
        return () => document.removeEventListener('pointerdown', onPointerDown)
    }, [open])

    return (
        <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
            <button onClick={() => setOpen(o => !o)}>Open menu</button>
            {open && (
                <div style={{ position: 'absolute', top: '100%', background: 'var(--pg-card)', border: '1px solid var(--pg-card-border)', padding: 8, marginTop: 4 }}>
                    <button onClick={() => setOpen(false)}>Item 1</button>
                </div>
            )}
        </div>
    )
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Click-outside logic embedded in the component</h2>
            <Dropdown />
            <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 12 }}>
                Need the same behavior on a tooltip? You'd copy 12 lines.
            </p>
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
    label: 'After — useClickOutside',
    description:
      "Extract the behavior into a hook that takes a ref and a callback. Dropdown becomes a UI component again; the behavior is now reusable on Tooltip, Popover, Modal — anywhere.",
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState, useEffect, useRef, RefObject } from 'react'

function useClickOutside<T extends HTMLElement>(
    ref: RefObject<T | null>,
    onOutside: () => void,
    enabled = true,
) {
    useEffect(() => {
        if (!enabled) return
        function onPointerDown(e: PointerEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                onOutside()
            }
        }
        document.addEventListener('pointerdown', onPointerDown)
        return () => document.removeEventListener('pointerdown', onPointerDown)
    }, [ref, onOutside, enabled])
}

function Dropdown() {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)
    useClickOutside(ref, () => setOpen(false), open)

    return (
        <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
            <button onClick={() => setOpen(o => !o)}>Open menu</button>
            {open && (
                <div style={{ position: 'absolute', top: '100%', background: 'var(--pg-card)', border: '1px solid var(--pg-card-border)', padding: 8, marginTop: 4 }}>
                    <button onClick={() => setOpen(false)}>Item 1</button>
                </div>
            )}
        </div>
    )
}

function Tooltip() {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)
    useClickOutside(ref, () => setOpen(false), open)

    return (
        <div ref={ref} style={{ display: 'inline-block', marginLeft: 16 }}>
            <button onClick={() => setOpen(true)}>Show tooltip</button>
            {open && <span style={{ marginLeft: 8, padding: 4, background: '#1f2937', color: '#fff', borderRadius: 4 }}>tip!</span>}
        </div>
    )
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>One hook, two consumers</h2>
            <Dropdown />
            <Tooltip />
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
    id: 'rich',
    label: 'Full demo',
    description:
      'The richer version with the original Dropdown UI and useClickOutside extracted.',
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState, useEffect, useRef, useCallback } from 'react'

// --- useClickOutside hook ---
function useClickOutside<T extends HTMLElement>(
    ref: React.RefObject<T | null>,
    handler: () => void
) {
    useEffect(() => {
        function handleClick(event: MouseEvent) {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                handler()
            }
        }
        document.addEventListener('mousedown', handleClick)
        return () => document.removeEventListener('mousedown', handleClick)
    }, [ref, handler])
}

// --- Dropdown using useClickOutside ---
function Dropdown() {
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    const close = useCallback(() => setIsOpen(false), [])
    useClickOutside(dropdownRef, close)

    const options = ['Profile', 'Settings', 'Notifications', 'Logout']

    return (
        <div ref={dropdownRef} style={{ position: 'relative', display: 'inline-block' }}>
            <button
                onClick={() => setIsOpen(o => !o)}
                style={{
                    padding: '8px 16px',
                    background: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontSize: 14,
                }}
            >
                Menu {isOpen ? '(open)' : '(closed)'}
            </button>

            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    marginTop: 4,
                    background: 'var(--pg-card)',
                    border: '1px solid #e5e7eb',
                    borderRadius: 6,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    minWidth: 160,
                    zIndex: 10,
                }}>
                    {options.map(option => (
                        <button
                            key={option}
                            onClick={() => { alert(option + ' clicked'); setIsOpen(false) }}
                            style={{
                                display: 'block',
                                width: '100%',
                                padding: '8px 16px',
                                border: 'none',
                                background: 'none',
                                textAlign: 'left',
                                cursor: 'pointer',
                                fontSize: 14,
                            }}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default function App() {
    return (
        <div style={{ padding: 24, fontFamily: 'sans-serif' }}>
            <h2>Behavioral Hooks: useClickOutside</h2>
            <p style={{ marginBottom: 16 }}>
                Click the button to open the dropdown, then click outside to close it.
            </p>
            <Dropdown />
            <p style={{ marginTop: 24, color: 'var(--pg-muted)', fontSize: 13 }}>
                Try clicking anywhere outside the dropdown menu to see useClickOutside in action.
            </p>
        </div>
    )
}
\`,
      },
    ],
    entryFile: 'App.tsx',
    height: 400,
  },
]

// --- Custom Hooks ---

function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T | null>,
  handler: () => void
) {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        handler()
      }
    }

    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [ref, handler])
}

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia(query).matches
    }
    return false
  })

  useEffect(() => {
    const mql = window.matchMedia(query)

    const handleChange = (e: MediaQueryListEvent) => {
      setMatches(e.matches)
    }

    mql.addEventListener('change', handleChange)
    setMatches(mql.matches)

    return () => mql.removeEventListener('change', handleChange)
  }, [query])

  return matches
}

function useKeyboardShortcut(
  key: string,
  callback: () => void,
  modifiers: { ctrl?: boolean; shift?: boolean; alt?: boolean; meta?: boolean } = {}
) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const { ctrl = false, shift = false, alt = false, meta = false } = modifiers

      if (
        event.key.toLowerCase() === key.toLowerCase() &&
        event.ctrlKey === ctrl &&
        event.shiftKey === shift &&
        event.altKey === alt &&
        event.metaKey === meta
      ) {
        event.preventDefault()
        callback()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [key, callback, modifiers])
}

// --- Demo Components ---

function ClickOutsideDemo() {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const close = useCallback(() => setIsOpen(false), [])
  useClickOutside(dropdownRef, close)

  const options = ['Profile', 'Settings', 'Notifications', 'Logout']

  return (
    <div
      style={{
        padding: 'var(--space-4)',
        background: 'var(--bg-tertiary)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <div ref={dropdownRef} style={{ position: 'relative', display: 'inline-block' }}>
        <button
          onClick={() => setIsOpen((o) => !o)}
          style={{
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--color-primary-500)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
          }}
        >
          {isOpen ? 'Close' : 'Open'} Menu
        </button>

        {isOpen && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              marginTop: 'var(--space-1)',
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              minWidth: 160,
              zIndex: 10,
              overflow: 'hidden',
            }}
          >
            {options.map((option) => (
              <button
                key={option}
                onClick={() => {
                  setIsOpen(false)
                }}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: 'var(--space-2) var(--space-4)',
                  border: 'none',
                  background: 'none',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontSize: 'var(--font-size-sm)',
                }}
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>

      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>
        Click the button to open, then click anywhere outside to close. The dropdown ref is passed
        to <code>useClickOutside</code> which listens for clicks outside the ref element.
      </p>
    </div>
  )
}

function MediaQueryDemo() {
  const isMobile = useMediaQuery('(max-width: 640px)')
  const isTablet = useMediaQuery('(min-width: 641px) and (max-width: 1024px)')
  const isDesktop = useMediaQuery('(min-width: 1025px)')
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)')
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  const breakpoints = [
    { label: 'Mobile (< 640px)', active: isMobile },
    { label: 'Tablet (641px - 1024px)', active: isTablet },
    { label: 'Desktop (> 1025px)', active: isDesktop },
  ]

  return (
    <div
      style={{
        padding: 'var(--space-4)',
        background: 'var(--bg-tertiary)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <h4 style={{ marginBottom: 'var(--space-3)' }}>Current Breakpoint:</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        {breakpoints.map(({ label, active }) => (
          <div
            key={label}
            style={{
              padding: 'var(--space-2) var(--space-3)',
              background: active ? 'var(--color-primary-500)' : 'var(--bg-secondary)',
              color: active ? 'white' : 'var(--text-secondary)',
              borderRadius: 'var(--radius-md)',
              fontWeight: active ? 'bold' : 'normal',
              transition: 'all 0.2s ease',
            }}
          >
            {active ? '[Active] ' : ''}{label}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 'var(--space-4)' }}>
        <h4 style={{ marginBottom: 'var(--space-2)' }}>User Preferences:</h4>
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <span
            style={{
              padding: 'var(--space-1) var(--space-3)',
              background: prefersDark ? 'var(--color-gray-800)' : 'var(--color-gray-200)',
              color: prefersDark ? 'white' : 'var(--text-primary)',
              borderRadius: 'var(--radius-full)',
              fontSize: 'var(--font-size-sm)',
            }}
          >
            {prefersDark ? 'Dark mode' : 'Light mode'}
          </span>
          <span
            style={{
              padding: 'var(--space-1) var(--space-3)',
              background: prefersReducedMotion ? 'var(--color-warning)' : 'var(--color-gray-200)',
              color: prefersReducedMotion ? 'white' : 'var(--text-primary)',
              borderRadius: 'var(--radius-full)',
              fontSize: 'var(--font-size-sm)',
            }}
          >
            {prefersReducedMotion ? 'Reduced motion' : 'Motion OK'}
          </span>
        </div>
      </div>

      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>
        Resize your browser window to see the breakpoint update in real time.
      </p>
    </div>
  )
}

function KeyboardShortcutDemo() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [lastShortcut, setLastShortcut] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const toggleSearch = useCallback(() => {
    setSearchOpen((prev) => {
      const next = !prev
      if (next) {
        setLastShortcut('Ctrl+K')
        setTimeout(() => inputRef.current?.focus(), 0)
      }
      return next
    })
  }, [])

  const closeSearch = useCallback(() => {
    setSearchOpen(false)
    setLastShortcut('Escape')
  }, [])

  useKeyboardShortcut('k', toggleSearch, { ctrl: true })
  useKeyboardShortcut('Escape', closeSearch)

  return (
    <div
      style={{
        padding: 'var(--space-4)',
        background: 'var(--bg-tertiary)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
        <kbd
          style={{
            padding: 'var(--space-1) var(--space-2)',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-sm)',
            fontFamily: 'monospace',
            fontSize: 'var(--font-size-sm)',
          }}
        >
          Ctrl+K
        </kbd>
        <span>Toggle search</span>

        <kbd
          style={{
            padding: 'var(--space-1) var(--space-2)',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-sm)',
            fontFamily: 'monospace',
            fontSize: 'var(--font-size-sm)',
          }}
        >
          Escape
        </kbd>
        <span>Close search</span>
      </div>

      {searchOpen && (
        <div
          style={{
            padding: 'var(--space-3)',
            background: 'var(--bg-primary)',
            border: '2px solid var(--color-primary-500)',
            borderRadius: 'var(--radius-md)',
            marginBottom: 'var(--space-3)',
          }}
        >
          <input
            ref={inputRef}
            type="text"
            placeholder="Search..."
            style={{
              width: '100%',
              padding: 'var(--space-2)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              fontSize: 'var(--font-size-base)',
            }}
          />
        </div>
      )}

      {lastShortcut && (
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
          Last shortcut pressed: <strong>{lastShortcut}</strong>
        </p>
      )}

      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>
        Press Ctrl+K on your keyboard to toggle the search bar. Press Escape to close it.
      </p>
    </div>
  )
}

// --- Main Lesson ---

export default function BehavioralHooks() {
  return (
    <LessonLayout title="Behavioral Hooks" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>
      <div>
        <p>
          Behavioral hooks encapsulate complex DOM interactions and event handling into reusable
          functions. They isolate browser-level concerns from your component logic, keeping
          components clean and focused on rendering.
        </p>

        <BehavioralHooksDiagram />

        {/* Section 1: What are Behavioral Hooks? */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>What are Behavioral Hooks?</h2>
          <p>
            Behavioral hooks are custom hooks that manage complex interactions with the DOM and
            browser APIs. Instead of scattering event listeners and refs across your components,
            you encapsulate them in a hook with a clean, declarative API.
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Common Behavioral Hooks:</h3>
            <ul style={{ paddingLeft: 'var(--space-6)' }}>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                <strong>useClickOutside</strong> -- Detect clicks outside a ref element
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                <strong>useMediaQuery</strong> -- Reactive CSS media query matching
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                <strong>useKeyboardShortcut</strong> -- Listen for specific key combos
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                <strong>useFocusTrap</strong> -- Keep focus within a container (modals)
              </li>
              <li style={{ color: 'white' }}>
                <strong>useIntersectionObserver</strong> -- Detect when elements enter the viewport
              </li>
            </ul>
          </div>

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`// The pattern: wrap DOM interactions in a hook
function useBehavior(ref, options) {
  useEffect(() => {
    // 1. Set up event listeners / observers
    const handler = (event) => { /* ... */ }
    document.addEventListener('event', handler)

    // 2. Clean up on unmount or dependency change
    return () => document.removeEventListener('event', handler)
  }, [ref, ...dependencies])
}\`}</code>
          </pre>
        </section>

        {/* Section 2: useClickOutside */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>Example 1: useClickOutside</h2>
          <p>
            Detect clicks that happen outside a specified element. Essential for dropdowns, modals,
            tooltips, and any UI that should close when clicking away.
          </p>

          <div
            style={{
              background: 'var(--bg-secondary)',
              padding: 'var(--space-6)',
              borderRadius: 'var(--radius-lg)',
              marginTop: 'var(--space-4)',
            }}
          >
            <h3>Interactive Demo: Dropdown</h3>
            <ClickOutsideDemo />
          </div>

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T | null>,
  handler: () => void
) {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      // Check if click target is outside the ref element
      if (ref.current && !ref.current.contains(event.target as Node)) {
        handler()
      }
    }

    // Use 'mousedown' instead of 'click' for better UX
    // (fires before 'click', preventing race conditions)
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [ref, handler])
}

// Usage
function Dropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const close = useCallback(() => setIsOpen(false), [])
  useClickOutside(ref, close)

  return (
    <div ref={ref}>
      <button onClick={() => setIsOpen(o => !o)}>Menu</button>
      {isOpen && <DropdownMenu />}
    </div>
  )
}\`}</code>
          </pre>

          <div
            style={{
              background: 'var(--color-success)',
              color: 'white',
              padding: 'var(--space-4)',
              borderRadius: 'var(--radius-lg)',
              marginTop: 'var(--space-4)',
            }}
          >
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Implementation Details:</h3>
            <ul style={{ paddingLeft: 'var(--space-6)' }}>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Use <code>mousedown</code> instead of <code>click</code> to fire before focus changes
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                <code>ref.current.contains(event.target)</code> checks if the click was inside the element
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                The handler should be stable (use <code>useCallback</code>) to avoid re-attaching listeners
              </li>
              <li style={{ color: 'white' }}>
                Always clean up the event listener in the useEffect return
              </li>
            </ul>
          </div>
        </section>

        {/* Section 3: useMediaQuery */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>Example 2: useMediaQuery</h2>
          <p>
            Subscribe to CSS media query changes reactively. Useful for responsive logic that cannot
            be achieved with CSS alone, such as conditionally rendering entirely different component trees.
          </p>

          <div
            style={{
              background: 'var(--bg-secondary)',
              padding: 'var(--space-6)',
              borderRadius: 'var(--radius-lg)',
              marginTop: 'var(--space-4)',
            }}
          >
            <h3>Interactive Demo: Breakpoint Detector</h3>
            <MediaQueryDemo />
          </div>

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    const mql = window.matchMedia(query)

    const handleChange = (e: MediaQueryListEvent) => {
      setMatches(e.matches)
    }

    // Use addEventListener (addListener is deprecated)
    mql.addEventListener('change', handleChange)
    // Sync in case it changed between render and effect
    setMatches(mql.matches)

    return () => mql.removeEventListener('change', handleChange)
  }, [query])

  return matches
}

// Usage
function Layout() {
  const isMobile = useMediaQuery('(max-width: 640px)')
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)')

  if (isMobile) {
    return <MobileLayout />
  }
  return <DesktopLayout theme={prefersDark ? 'dark' : 'light'} />
}\`}</code>
          </pre>

          <div
            style={{
              background: 'var(--bg-tertiary)',
              padding: 'var(--space-4)',
              borderRadius: 'var(--radius-lg)',
              marginTop: 'var(--space-4)',
            }}
          >
            <h4 style={{ marginBottom: 'var(--space-2)' }}>When to Use useMediaQuery vs CSS:</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div>
                <p style={{ fontWeight: 'bold', marginBottom: 'var(--space-2)' }}>Use CSS media queries for:</p>
                <ul>
                  <li>Showing/hiding elements</li>
                  <li>Changing layout and spacing</li>
                  <li>Adjusting font sizes</li>
                </ul>
              </div>
              <div>
                <p style={{ fontWeight: 'bold', marginBottom: 'var(--space-2)' }}>Use useMediaQuery for:</p>
                <ul>
                  <li>Rendering different component trees</li>
                  <li>Changing behavior (not just styles)</li>
                  <li>Loading different data based on screen size</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: useKeyboardShortcut */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>Example 3: useKeyboardShortcut</h2>
          <p>
            Listen for specific keyboard combinations. Useful for command palettes, navigation
            shortcuts, and accessibility enhancements.
          </p>

          <div
            style={{
              background: 'var(--bg-secondary)',
              padding: 'var(--space-6)',
              borderRadius: 'var(--radius-lg)',
              marginTop: 'var(--space-4)',
            }}
          >
            <h3>Interactive Demo: Press Ctrl+K to Toggle Search</h3>
            <KeyboardShortcutDemo />
          </div>

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function useKeyboardShortcut(
  key: string,
  callback: () => void,
  modifiers: {
    ctrl?: boolean
    shift?: boolean
    alt?: boolean
    meta?: boolean
  } = {}
) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const { ctrl = false, shift = false, alt = false, meta = false } = modifiers

      if (
        event.key.toLowerCase() === key.toLowerCase() &&
        event.ctrlKey === ctrl &&
        event.shiftKey === shift &&
        event.altKey === alt &&
        event.metaKey === meta
      ) {
        event.preventDefault()
        callback()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [key, callback, modifiers])
}

// Usage
function App() {
  const [searchOpen, setSearchOpen] = useState(false)

  const toggle = useCallback(() => setSearchOpen(p => !p), [])
  const close = useCallback(() => setSearchOpen(false), [])

  useKeyboardShortcut('k', toggle, { ctrl: true })
  useKeyboardShortcut('Escape', close)

  return searchOpen ? <SearchPanel /> : null
}\`}</code>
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Implementation Notes:</h3>
            <ul style={{ paddingLeft: 'var(--space-6)' }}>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Always call <code>event.preventDefault()</code> to prevent browser defaults (e.g., Ctrl+K opens browser search)
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Compare modifier keys explicitly (ctrlKey, shiftKey, altKey, metaKey)
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Use <code>.toLowerCase()</code> for case-insensitive key matching
              </li>
              <li style={{ color: 'white' }}>
                Ensure callback is stable with <code>useCallback</code> to avoid re-registering listeners
              </li>
            </ul>
          </div>
        </section>

        {/* Section 5: Composing Behavioral Hooks */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>Composing Behavioral Hooks</h2>
          <p>
            The real power of behavioral hooks is that they compose naturally. A single component
            can use multiple behavioral hooks without any conflicts.
          </p>

          <pre>
            <code>{\`function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  // Compose multiple behavioral hooks
  useKeyboardShortcut('k', () => setIsOpen(true), { ctrl: true })
  useKeyboardShortcut('Escape', () => setIsOpen(false))
  useClickOutside(panelRef, () => setIsOpen(false))

  const isMobile = useMediaQuery('(max-width: 640px)')

  if (!isOpen) return null

  return (
    <div ref={panelRef} className={isMobile ? 'fullscreen' : 'centered'}>
      <SearchInput />
      <ResultsList />
    </div>
  )
}

// Each hook manages its own concern:
// - useKeyboardShortcut: opening/closing via keyboard
// - useClickOutside: closing when clicking outside
// - useMediaQuery: adapting layout to screen size\`}</code>
          </pre>
        </section>

        {/* Section 6: Best Practices */}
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Do:</h3>
            <ul style={{ paddingLeft: 'var(--space-6)' }}>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Always clean up event listeners and observers in the useEffect return
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Accept refs as parameters rather than creating them internally (more flexible)
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Stabilize callbacks with <code>useCallback</code> before passing to hooks
              </li>
              <li style={{ color: 'white' }}>
                Handle SSR by checking <code>typeof window !== 'undefined'</code>
              </li>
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Avoid:</h3>
            <ul style={{ paddingLeft: 'var(--space-6)' }}>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Creating unstable callbacks that cause constant re-subscriptions
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Forgetting to clean up listeners (memory leaks)
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Using behavioral hooks for things CSS can handle (e.g., hover states)
              </li>
              <li style={{ color: 'white' }}>
                Making hooks that do too many things -- keep each hook focused on one behavior
              </li>
            </ul>
          </div>
        </section>

        {/* Key Takeaways */}
        <section>
          <h2>Key Takeaways</h2>
          <ul>
            <li>
              Behavioral hooks encapsulate complex DOM/event interactions into reusable, composable functions
            </li>
            <li>
              <strong>useClickOutside</strong>: uses <code>useEffect</code> + event listener + <code>ref.current.contains()</code>
            </li>
            <li>
              <strong>useMediaQuery</strong>: uses <code>useState</code> + <code>window.matchMedia</code> + change listener
            </li>
            <li>
              <strong>useKeyboardShortcut</strong>: uses <code>useEffect</code> + keydown listener + modifier checks
            </li>
            <li>
              They compose naturally -- a single component can use multiple behavioral hooks without conflicts
            </li>
            <li>
              Always clean up listeners, stabilize callbacks, and handle SSR gracefully
            </li>
          </ul>
        </section>
      </div>
    </LessonLayout>
  )
}
`,y=[{id:"inline",label:"Before — behavior tangled in component",description:"The Dropdown component carries open-state, click-outside detection, ref management, AND its own UI. The behavior is not reusable — to add another popover or menu we'd copy-paste the effect.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect, useRef } from 'react'

function Dropdown() {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    // Click-outside logic baked into the component.
    useEffect(() => {
        if (!open) return
        function onPointerDown(e: PointerEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false)
            }
        }
        document.addEventListener('pointerdown', onPointerDown)
        return () => document.removeEventListener('pointerdown', onPointerDown)
    }, [open])

    return (
        <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
            <button onClick={() => setOpen(o => !o)}>Open menu</button>
            {open && (
                <div style={{ position: 'absolute', top: '100%', background: 'var(--pg-card)', border: '1px solid var(--pg-card-border)', padding: 8, marginTop: 4 }}>
                    <button onClick={() => setOpen(false)}>Item 1</button>
                </div>
            )}
        </div>
    )
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Click-outside logic embedded in the component</h2>
            <Dropdown />
            <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 12 }}>
                Need the same behavior on a tooltip? You'd copy 12 lines.
            </p>
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"extracted",label:"After — useClickOutside",description:"Extract the behavior into a hook that takes a ref and a callback. Dropdown becomes a UI component again; the behavior is now reusable on Tooltip, Popover, Modal — anywhere.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect, useRef, RefObject } from 'react'

function useClickOutside<T extends HTMLElement>(
    ref: RefObject<T | null>,
    onOutside: () => void,
    enabled = true,
) {
    useEffect(() => {
        if (!enabled) return
        function onPointerDown(e: PointerEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                onOutside()
            }
        }
        document.addEventListener('pointerdown', onPointerDown)
        return () => document.removeEventListener('pointerdown', onPointerDown)
    }, [ref, onOutside, enabled])
}

function Dropdown() {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)
    useClickOutside(ref, () => setOpen(false), open)

    return (
        <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
            <button onClick={() => setOpen(o => !o)}>Open menu</button>
            {open && (
                <div style={{ position: 'absolute', top: '100%', background: 'var(--pg-card)', border: '1px solid var(--pg-card-border)', padding: 8, marginTop: 4 }}>
                    <button onClick={() => setOpen(false)}>Item 1</button>
                </div>
            )}
        </div>
    )
}

function Tooltip() {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)
    useClickOutside(ref, () => setOpen(false), open)

    return (
        <div ref={ref} style={{ display: 'inline-block', marginLeft: 16 }}>
            <button onClick={() => setOpen(true)}>Show tooltip</button>
            {open && <span style={{ marginLeft: 8, padding: 4, background: '#1f2937', color: '#fff', borderRadius: 4 }}>tip!</span>}
        </div>
    )
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>One hook, two consumers</h2>
            <Dropdown />
            <Tooltip />
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"rich",label:"Full demo",description:"The richer version with the original Dropdown UI and useClickOutside extracted.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect, useRef, useCallback } from 'react'

// --- useClickOutside hook ---
function useClickOutside<T extends HTMLElement>(
    ref: React.RefObject<T | null>,
    handler: () => void
) {
    useEffect(() => {
        function handleClick(event: MouseEvent) {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                handler()
            }
        }
        document.addEventListener('mousedown', handleClick)
        return () => document.removeEventListener('mousedown', handleClick)
    }, [ref, handler])
}

// --- Dropdown using useClickOutside ---
function Dropdown() {
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    const close = useCallback(() => setIsOpen(false), [])
    useClickOutside(dropdownRef, close)

    const options = ['Profile', 'Settings', 'Notifications', 'Logout']

    return (
        <div ref={dropdownRef} style={{ position: 'relative', display: 'inline-block' }}>
            <button
                onClick={() => setIsOpen(o => !o)}
                style={{
                    padding: '8px 16px',
                    background: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontSize: 14,
                }}
            >
                Menu {isOpen ? '(open)' : '(closed)'}
            </button>

            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    marginTop: 4,
                    background: 'var(--pg-card)',
                    border: '1px solid #e5e7eb',
                    borderRadius: 6,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    minWidth: 160,
                    zIndex: 10,
                }}>
                    {options.map(option => (
                        <button
                            key={option}
                            onClick={() => { alert(option + ' clicked'); setIsOpen(false) }}
                            style={{
                                display: 'block',
                                width: '100%',
                                padding: '8px 16px',
                                border: 'none',
                                background: 'none',
                                textAlign: 'left',
                                cursor: 'pointer',
                                fontSize: 14,
                            }}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default function App() {
    return (
        <div style={{ padding: 24, fontFamily: 'sans-serif' }}>
            <h2>Behavioral Hooks: useClickOutside</h2>
            <p style={{ marginBottom: 16 }}>
                Click the button to open the dropdown, then click outside to close it.
            </p>
            <Dropdown />
            <p style={{ marginTop: 24, color: 'var(--pg-muted)', fontSize: 13 }}>
                Try clicking anywhere outside the dropdown menu to see useClickOutside in action.
            </p>
        </div>
    )
}
`}],entryFile:"App.tsx",height:400}];function b(n,o){i.useEffect(()=>{function r(t){n.current&&!n.current.contains(t.target)&&o()}return document.addEventListener("mousedown",r),()=>document.removeEventListener("mousedown",r)},[n,o])}function d(n){const[o,r]=i.useState(()=>typeof window<"u"?window.matchMedia(n).matches:!1);return i.useEffect(()=>{const t=window.matchMedia(n),s=a=>{r(a.matches)};return t.addEventListener("change",s),r(t.matches),()=>t.removeEventListener("change",s)},[n]),o}function h(n,o,r={}){i.useEffect(()=>{function t(s){const{ctrl:a=!1,shift:c=!1,alt:l=!1,meta:u=!1}=r;s.key.toLowerCase()===n.toLowerCase()&&s.ctrlKey===a&&s.shiftKey===c&&s.altKey===l&&s.metaKey===u&&(s.preventDefault(),o())}return document.addEventListener("keydown",t),()=>document.removeEventListener("keydown",t)},[n,o,r])}function k(){const[n,o]=i.useState(!1),r=i.useRef(null),t=i.useCallback(()=>o(!1),[]);b(r,t);const s=["Profile","Settings","Notifications","Logout"];return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("div",{ref:r,style:{position:"relative",display:"inline-block"},children:[e.jsxs("button",{onClick:()=>o(a=>!a),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:[n?"Close":"Open"," Menu"]}),n&&e.jsx("div",{style:{position:"absolute",top:"100%",left:0,marginTop:"var(--space-1)",background:"var(--bg-primary)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",boxShadow:"0 4px 12px rgba(0,0,0,0.15)",minWidth:160,zIndex:10,overflow:"hidden"},children:s.map(a=>e.jsx("button",{onClick:()=>{o(!1)},style:{display:"block",width:"100%",padding:"var(--space-2) var(--space-4)",border:"none",background:"none",textAlign:"left",cursor:"pointer",fontSize:"var(--font-size-sm)"},children:a},a))})]}),e.jsxs("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:["Click the button to open, then click anywhere outside to close. The dropdown ref is passed to ",e.jsx("code",{children:"useClickOutside"})," which listens for clicks outside the ref element."]})]})}function x(){const n=d("(max-width: 640px)"),o=d("(min-width: 641px) and (max-width: 1024px)"),r=d("(min-width: 1025px)"),t=d("(prefers-color-scheme: dark)"),s=d("(prefers-reduced-motion: reduce)"),a=[{label:"Mobile (< 640px)",active:n},{label:"Tablet (641px - 1024px)",active:o},{label:"Desktop (> 1025px)",active:r}];return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsx("h4",{style:{marginBottom:"var(--space-3)"},children:"Current Breakpoint:"}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-2)"},children:a.map(({label:c,active:l})=>e.jsxs("div",{style:{padding:"var(--space-2) var(--space-3)",background:l?"var(--color-primary-500)":"var(--bg-secondary)",color:l?"white":"var(--text-secondary)",borderRadius:"var(--radius-md)",fontWeight:l?"bold":"normal",transition:"all 0.2s ease"},children:[l?"[Active] ":"",c]},c))}),e.jsxs("div",{style:{marginTop:"var(--space-4)"},children:[e.jsx("h4",{style:{marginBottom:"var(--space-2)"},children:"User Preferences:"}),e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",flexWrap:"wrap"},children:[e.jsx("span",{style:{padding:"var(--space-1) var(--space-3)",background:t?"var(--color-gray-800)":"var(--color-gray-200)",color:t?"white":"var(--text-primary)",borderRadius:"var(--radius-full)",fontSize:"var(--font-size-sm)"},children:t?"Dark mode":"Light mode"}),e.jsx("span",{style:{padding:"var(--space-1) var(--space-3)",background:s?"var(--color-warning)":"var(--color-gray-200)",color:s?"white":"var(--text-primary)",borderRadius:"var(--radius-full)",fontSize:"var(--font-size-sm)"},children:s?"Reduced motion":"Motion OK"})]})]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:"Resize your browser window to see the breakpoint update in real time."})]})}function w(){const[n,o]=i.useState(!1),[r,t]=i.useState(null),s=i.useRef(null),a=i.useCallback(()=>{o(l=>{const u=!l;return u&&(t("Ctrl+K"),setTimeout(()=>{var p;return(p=s.current)==null?void 0:p.focus()},0)),u})},[]),c=i.useCallback(()=>{o(!1),t("Escape")},[]);return h("k",a,{ctrl:!0}),h("Escape",c),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("div",{style:{display:"flex",gap:"var(--space-3)",alignItems:"center",marginBottom:"var(--space-3)"},children:[e.jsx("kbd",{style:{padding:"var(--space-1) var(--space-2)",background:"var(--bg-secondary)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-sm)",fontFamily:"monospace",fontSize:"var(--font-size-sm)"},children:"Ctrl+K"}),e.jsx("span",{children:"Toggle search"}),e.jsx("kbd",{style:{padding:"var(--space-1) var(--space-2)",background:"var(--bg-secondary)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-sm)",fontFamily:"monospace",fontSize:"var(--font-size-sm)"},children:"Escape"}),e.jsx("span",{children:"Close search"})]}),n&&e.jsx("div",{style:{padding:"var(--space-3)",background:"var(--bg-primary)",border:"2px solid var(--color-primary-500)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-3)"},children:e.jsx("input",{ref:s,type:"text",placeholder:"Search...",style:{width:"100%",padding:"var(--space-2)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)"}})}),r&&e.jsxs("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--text-secondary)"},children:["Last shortcut pressed: ",e.jsx("strong",{children:r})]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:"Press Ctrl+K on your keyboard to toggle the search bar. Press Escape to close it."})]})}function D(){return e.jsx(v,{title:"Behavioral Hooks",playgroundVariants:y,sourceCode:g,children:e.jsxs("div",{children:[e.jsx("p",{children:"Behavioral hooks encapsulate complex DOM interactions and event handling into reusable functions. They isolate browser-level concerns from your component logic, keeping components clean and focused on rendering."}),e.jsx(f,{}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What are Behavioral Hooks?"}),e.jsx("p",{children:"Behavioral hooks are custom hooks that manage complex interactions with the DOM and browser APIs. Instead of scattering event listeners and refs across your components, you encapsulate them in a hook with a clean, declarative API."}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Common Behavioral Hooks:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"useClickOutside"})," -- Detect clicks outside a ref element"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"useMediaQuery"})," -- Reactive CSS media query matching"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"useKeyboardShortcut"})," -- Listen for specific key combos"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"useFocusTrap"})," -- Keep focus within a container (modals)"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"useIntersectionObserver"})," -- Detect when elements enter the viewport"]})]})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`// The pattern: wrap DOM interactions in a hook
function useBehavior(ref, options) {
  useEffect(() => {
    // 1. Set up event listeners / observers
    const handler = (event) => { /* ... */ }
    document.addEventListener('event', handler)

    // 2. Clean up on unmount or dependency change
    return () => document.removeEventListener('event', handler)
  }, [ref, ...dependencies])
}`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example 1: useClickOutside"}),e.jsx("p",{children:"Detect clicks that happen outside a specified element. Essential for dropdowns, modals, tooltips, and any UI that should close when clicking away."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Demo: Dropdown"}),e.jsx(k,{})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T | null>,
  handler: () => void
) {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      // Check if click target is outside the ref element
      if (ref.current && !ref.current.contains(event.target as Node)) {
        handler()
      }
    }

    // Use 'mousedown' instead of 'click' for better UX
    // (fires before 'click', preventing race conditions)
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [ref, handler])
}

// Usage
function Dropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const close = useCallback(() => setIsOpen(false), [])
  useClickOutside(ref, close)

  return (
    <div ref={ref}>
      <button onClick={() => setIsOpen(o => !o)}>Menu</button>
      {isOpen && <DropdownMenu />}
    </div>
  )
}`})}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Implementation Details:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:["Use ",e.jsx("code",{children:"mousedown"})," instead of ",e.jsx("code",{children:"click"})," to fire before focus changes"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("code",{children:"ref.current.contains(event.target)"})," checks if the click was inside the element"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:["The handler should be stable (use ",e.jsx("code",{children:"useCallback"}),") to avoid re-attaching listeners"]}),e.jsx("li",{style:{color:"white"},children:"Always clean up the event listener in the useEffect return"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example 2: useMediaQuery"}),e.jsx("p",{children:"Subscribe to CSS media query changes reactively. Useful for responsive logic that cannot be achieved with CSS alone, such as conditionally rendering entirely different component trees."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Demo: Breakpoint Detector"}),e.jsx(x,{})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    const mql = window.matchMedia(query)

    const handleChange = (e: MediaQueryListEvent) => {
      setMatches(e.matches)
    }

    // Use addEventListener (addListener is deprecated)
    mql.addEventListener('change', handleChange)
    // Sync in case it changed between render and effect
    setMatches(mql.matches)

    return () => mql.removeEventListener('change', handleChange)
  }, [query])

  return matches
}

// Usage
function Layout() {
  const isMobile = useMediaQuery('(max-width: 640px)')
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)')

  if (isMobile) {
    return <MobileLayout />
  }
  return <DesktopLayout theme={prefersDark ? 'dark' : 'light'} />
}`})}),e.jsxs("div",{style:{background:"var(--bg-tertiary)",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h4",{style:{marginBottom:"var(--space-2)"},children:"When to Use useMediaQuery vs CSS:"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)"},children:[e.jsxs("div",{children:[e.jsx("p",{style:{fontWeight:"bold",marginBottom:"var(--space-2)"},children:"Use CSS media queries for:"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Showing/hiding elements"}),e.jsx("li",{children:"Changing layout and spacing"}),e.jsx("li",{children:"Adjusting font sizes"})]})]}),e.jsxs("div",{children:[e.jsx("p",{style:{fontWeight:"bold",marginBottom:"var(--space-2)"},children:"Use useMediaQuery for:"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Rendering different component trees"}),e.jsx("li",{children:"Changing behavior (not just styles)"}),e.jsx("li",{children:"Loading different data based on screen size"})]})]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example 3: useKeyboardShortcut"}),e.jsx("p",{children:"Listen for specific keyboard combinations. Useful for command palettes, navigation shortcuts, and accessibility enhancements."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Demo: Press Ctrl+K to Toggle Search"}),e.jsx(w,{})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function useKeyboardShortcut(
  key: string,
  callback: () => void,
  modifiers: {
    ctrl?: boolean
    shift?: boolean
    alt?: boolean
    meta?: boolean
  } = {}
) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const { ctrl = false, shift = false, alt = false, meta = false } = modifiers

      if (
        event.key.toLowerCase() === key.toLowerCase() &&
        event.ctrlKey === ctrl &&
        event.shiftKey === shift &&
        event.altKey === alt &&
        event.metaKey === meta
      ) {
        event.preventDefault()
        callback()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [key, callback, modifiers])
}

// Usage
function App() {
  const [searchOpen, setSearchOpen] = useState(false)

  const toggle = useCallback(() => setSearchOpen(p => !p), [])
  const close = useCallback(() => setSearchOpen(false), [])

  useKeyboardShortcut('k', toggle, { ctrl: true })
  useKeyboardShortcut('Escape', close)

  return searchOpen ? <SearchPanel /> : null
}`})}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Implementation Notes:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:["Always call ",e.jsx("code",{children:"event.preventDefault()"})," to prevent browser defaults (e.g., Ctrl+K opens browser search)"]}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Compare modifier keys explicitly (ctrlKey, shiftKey, altKey, metaKey)"}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:["Use ",e.jsx("code",{children:".toLowerCase()"})," for case-insensitive key matching"]}),e.jsxs("li",{style:{color:"white"},children:["Ensure callback is stable with ",e.jsx("code",{children:"useCallback"})," to avoid re-registering listeners"]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Composing Behavioral Hooks"}),e.jsx("p",{children:"The real power of behavioral hooks is that they compose naturally. A single component can use multiple behavioral hooks without any conflicts."}),e.jsx("pre",{children:e.jsx("code",{children:`function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  // Compose multiple behavioral hooks
  useKeyboardShortcut('k', () => setIsOpen(true), { ctrl: true })
  useKeyboardShortcut('Escape', () => setIsOpen(false))
  useClickOutside(panelRef, () => setIsOpen(false))

  const isMobile = useMediaQuery('(max-width: 640px)')

  if (!isOpen) return null

  return (
    <div ref={panelRef} className={isMobile ? 'fullscreen' : 'centered'}>
      <SearchInput />
      <ResultsList />
    </div>
  )
}

// Each hook manages its own concern:
// - useKeyboardShortcut: opening/closing via keyboard
// - useClickOutside: closing when clicking outside
// - useMediaQuery: adapting layout to screen size`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Best Practices"}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Do:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Always clean up event listeners and observers in the useEffect return"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Accept refs as parameters rather than creating them internally (more flexible)"}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:["Stabilize callbacks with ",e.jsx("code",{children:"useCallback"})," before passing to hooks"]}),e.jsxs("li",{style:{color:"white"},children:["Handle SSR by checking ",e.jsx("code",{children:"typeof window !== 'undefined'"})]})]})]}),e.jsxs("div",{style:{background:"var(--color-error)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Avoid:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Creating unstable callbacks that cause constant re-subscriptions"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Forgetting to clean up listeners (memory leaks)"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Using behavioral hooks for things CSS can handle (e.g., hover states)"}),e.jsx("li",{style:{color:"white"},children:"Making hooks that do too many things -- keep each hook focused on one behavior"})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Behavioral hooks encapsulate complex DOM/event interactions into reusable, composable functions"}),e.jsxs("li",{children:[e.jsx("strong",{children:"useClickOutside"}),": uses ",e.jsx("code",{children:"useEffect"})," + event listener + ",e.jsx("code",{children:"ref.current.contains()"})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"useMediaQuery"}),": uses ",e.jsx("code",{children:"useState"})," + ",e.jsx("code",{children:"window.matchMedia"})," + change listener"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"useKeyboardShortcut"}),": uses ",e.jsx("code",{children:"useEffect"})," + keydown listener + modifier checks"]}),e.jsx("li",{children:"They compose naturally -- a single component can use multiple behavioral hooks without conflicts"}),e.jsx("li",{children:"Always clean up listeners, stabilize callbacks, and handle SSR gracefully"})]})]})]})})}export{D as default,y as playgroundVariants};
//# sourceMappingURL=BehavioralHooks-BK2IMKSW.js.map
