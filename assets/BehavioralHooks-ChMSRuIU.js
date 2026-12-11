import{j as e,r as i}from"./react-vendor-olMRkPl8.js";import{L as v}from"./lesson-layout-NT7USJ6a.js";import{D as m}from"./diagram-k6dL6BqA.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";function f(){return e.jsxs(m,{title:"Behavioral Hooks — logic without UI coupling",caption:"useClickOutside is just a behavior — wires up event listeners, exposes a ref. Each consumer renders its own UI; the click-outside concern is centralized in one hook that all of them call.",viewBox:"0 0 720 300",children:[e.jsx("rect",{x:"40",y:"100",width:"220",height:"100",rx:"10",className:"box-accent"}),e.jsx("text",{x:"60",y:"128",className:"label",children:"useClickOutside(ref, fn)"}),e.jsx("text",{x:"60",y:"150",className:"label-mono",children:"addEventListener('pointerdown')"}),e.jsx("text",{x:"60",y:"170",className:"label-mono",children:"cleanup on unmount"}),e.jsx("text",{x:"60",y:"190",className:"label-accent",children:"BEHAVIOR"}),[{y:30,label:"Dropdown",detail:"open menu, dismiss outside"},{y:120,label:"Tooltip",detail:"hover/focus tip, dismiss outside"},{y:210,label:"Popover",detail:"rich popover, dismiss outside"}].map(({y:r,label:t,detail:o},n)=>e.jsxs("g",{children:[e.jsx("rect",{x:"460",y:r,width:"220",height:"74",rx:"8",className:"box"}),e.jsx("text",{x:"478",y:r+26,className:"label",children:`<${t} />`}),e.jsx("text",{x:"478",y:r+46,className:"label-mono",children:"useClickOutside(ref, close)"}),e.jsx("text",{x:"478",y:r+64,className:"label-muted",children:o}),e.jsx("path",{d:`M 260 150 Q 360 ${r+37}, 460 ${r+37}`,className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"})]},n)),e.jsx("text",{x:"360",y:"290",textAnchor:"middle",className:"label-muted",children:"Same behavior, three different UIs — the hook owns the wiring, the components own the look"})]})}const g=`import { useState, useEffect, useRef, useCallback, RefObject } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import { BehavioralHooksDiagram } from '@components/diagrams'\r
\r
import sourceCode from './BehavioralHooks.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
  {\r
    id: 'inline',\r
    label: 'Before — behavior tangled in component',\r
    description:\r
      "The Dropdown component carries open-state, click-outside detection, ref management, AND its own UI. The behavior is not reusable — to add another popover or menu we'd copy-paste the effect.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useEffect, useRef } from 'react'\r
\r
function Dropdown() {\r
    const [open, setOpen] = useState(false)\r
    const ref = useRef<HTMLDivElement>(null)\r
\r
    // Click-outside logic baked into the component.\r
    useEffect(() => {\r
        if (!open) return\r
        function onPointerDown(e: PointerEvent) {\r
            if (ref.current && !ref.current.contains(e.target as Node)) {\r
                setOpen(false)\r
            }\r
        }\r
        document.addEventListener('pointerdown', onPointerDown)\r
        return () => document.removeEventListener('pointerdown', onPointerDown)\r
    }, [open])\r
\r
    return (\r
        <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>\r
            <button onClick={() => setOpen(o => !o)}>Open menu</button>\r
            {open && (\r
                <div style={{ position: 'absolute', top: '100%', background: 'var(--pg-card)', border: '1px solid var(--pg-card-border)', padding: 8, marginTop: 4 }}>\r
                    <button onClick={() => setOpen(false)}>Item 1</button>\r
                </div>\r
            )}\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Click-outside logic embedded in the component</h2>\r
            <Dropdown />\r
            <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 12 }}>\r
                Need the same behavior on a tooltip? You'd copy 12 lines.\r
            </p>\r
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
    label: 'After — useClickOutside',\r
    description:\r
      "Extract the behavior into a hook that takes a ref and a callback. Dropdown becomes a UI component again; the behavior is now reusable on Tooltip, Popover, Modal — anywhere.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useEffect, useRef, RefObject } from 'react'\r
\r
function useClickOutside<T extends HTMLElement>(\r
    ref: RefObject<T | null>,\r
    onOutside: () => void,\r
    enabled = true,\r
) {\r
    useEffect(() => {\r
        if (!enabled) return\r
        function onPointerDown(e: PointerEvent) {\r
            if (ref.current && !ref.current.contains(e.target as Node)) {\r
                onOutside()\r
            }\r
        }\r
        document.addEventListener('pointerdown', onPointerDown)\r
        return () => document.removeEventListener('pointerdown', onPointerDown)\r
    }, [ref, onOutside, enabled])\r
}\r
\r
function Dropdown() {\r
    const [open, setOpen] = useState(false)\r
    const ref = useRef<HTMLDivElement>(null)\r
    useClickOutside(ref, () => setOpen(false), open)\r
\r
    return (\r
        <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>\r
            <button onClick={() => setOpen(o => !o)}>Open menu</button>\r
            {open && (\r
                <div style={{ position: 'absolute', top: '100%', background: 'var(--pg-card)', border: '1px solid var(--pg-card-border)', padding: 8, marginTop: 4 }}>\r
                    <button onClick={() => setOpen(false)}>Item 1</button>\r
                </div>\r
            )}\r
        </div>\r
    )\r
}\r
\r
function Tooltip() {\r
    const [open, setOpen] = useState(false)\r
    const ref = useRef<HTMLDivElement>(null)\r
    useClickOutside(ref, () => setOpen(false), open)\r
\r
    return (\r
        <div ref={ref} style={{ display: 'inline-block', marginLeft: 16 }}>\r
            <button onClick={() => setOpen(true)}>Show tooltip</button>\r
            {open && <span style={{ marginLeft: 8, padding: 4, background: '#1f2937', color: '#fff', borderRadius: 4 }}>tip!</span>}\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>One hook, two consumers</h2>\r
            <Dropdown />\r
            <Tooltip />\r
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
    id: 'rich',\r
    label: 'Full demo',\r
    description:\r
      'The richer version with the original Dropdown UI and useClickOutside extracted.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useEffect, useRef, useCallback } from 'react'\r
\r
// --- useClickOutside hook ---\r
function useClickOutside<T extends HTMLElement>(\r
    ref: React.RefObject<T | null>,\r
    handler: () => void\r
) {\r
    useEffect(() => {\r
        function handleClick(event: MouseEvent) {\r
            if (ref.current && !ref.current.contains(event.target as Node)) {\r
                handler()\r
            }\r
        }\r
        document.addEventListener('mousedown', handleClick)\r
        return () => document.removeEventListener('mousedown', handleClick)\r
    }, [ref, handler])\r
}\r
\r
// --- Dropdown using useClickOutside ---\r
function Dropdown() {\r
    const [isOpen, setIsOpen] = useState(false)\r
    const dropdownRef = useRef<HTMLDivElement>(null)\r
\r
    const close = useCallback(() => setIsOpen(false), [])\r
    useClickOutside(dropdownRef, close)\r
\r
    const options = ['Profile', 'Settings', 'Notifications', 'Logout']\r
\r
    return (\r
        <div ref={dropdownRef} style={{ position: 'relative', display: 'inline-block' }}>\r
            <button\r
                onClick={() => setIsOpen(o => !o)}\r
                style={{\r
                    padding: '8px 16px',\r
                    background: '#3b82f6',\r
                    color: 'white',\r
                    border: 'none',\r
                    borderRadius: 6,\r
                    cursor: 'pointer',\r
                    fontSize: 14,\r
                }}\r
            >\r
                Menu {isOpen ? '(open)' : '(closed)'}\r
            </button>\r
\r
            {isOpen && (\r
                <div style={{\r
                    position: 'absolute',\r
                    top: '100%',\r
                    left: 0,\r
                    marginTop: 4,\r
                    background: 'var(--pg-card)',\r
                    border: '1px solid #e5e7eb',\r
                    borderRadius: 6,\r
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',\r
                    minWidth: 160,\r
                    zIndex: 10,\r
                }}>\r
                    {options.map(option => (\r
                        <button\r
                            key={option}\r
                            onClick={() => { alert(option + ' clicked'); setIsOpen(false) }}\r
                            style={{\r
                                display: 'block',\r
                                width: '100%',\r
                                padding: '8px 16px',\r
                                border: 'none',\r
                                background: 'none',\r
                                textAlign: 'left',\r
                                cursor: 'pointer',\r
                                fontSize: 14,\r
                            }}\r
                        >\r
                            {option}\r
                        </button>\r
                    ))}\r
                </div>\r
            )}\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 24, fontFamily: 'sans-serif' }}>\r
            <h2>Behavioral Hooks: useClickOutside</h2>\r
            <p style={{ marginBottom: 16 }}>\r
                Click the button to open the dropdown, then click outside to close it.\r
            </p>\r
            <Dropdown />\r
            <p style={{ marginTop: 24, color: 'var(--pg-muted)', fontSize: 13 }}>\r
                Try clicking anywhere outside the dropdown menu to see useClickOutside in action.\r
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
// --- Custom Hooks ---\r
\r
function useClickOutside<T extends HTMLElement>(\r
  ref: RefObject<T | null>,\r
  handler: () => void\r
) {\r
  useEffect(() => {\r
    function handleClick(event: MouseEvent) {\r
      if (ref.current && !ref.current.contains(event.target as Node)) {\r
        handler()\r
      }\r
    }\r
\r
    document.addEventListener('mousedown', handleClick)\r
    return () => document.removeEventListener('mousedown', handleClick)\r
  }, [ref, handler])\r
}\r
\r
function useMediaQuery(query: string): boolean {\r
  const [matches, setMatches] = useState(() => {\r
    if (typeof window !== 'undefined') {\r
      return window.matchMedia(query).matches\r
    }\r
    return false\r
  })\r
\r
  useEffect(() => {\r
    const mql = window.matchMedia(query)\r
\r
    const handleChange = (e: MediaQueryListEvent) => {\r
      setMatches(e.matches)\r
    }\r
\r
    mql.addEventListener('change', handleChange)\r
    setMatches(mql.matches)\r
\r
    return () => mql.removeEventListener('change', handleChange)\r
  }, [query])\r
\r
  return matches\r
}\r
\r
function useKeyboardShortcut(\r
  key: string,\r
  callback: () => void,\r
  modifiers: { ctrl?: boolean; shift?: boolean; alt?: boolean; meta?: boolean } = {}\r
) {\r
  useEffect(() => {\r
    function handleKeyDown(event: KeyboardEvent) {\r
      const { ctrl = false, shift = false, alt = false, meta = false } = modifiers\r
\r
      if (\r
        event.key.toLowerCase() === key.toLowerCase() &&\r
        event.ctrlKey === ctrl &&\r
        event.shiftKey === shift &&\r
        event.altKey === alt &&\r
        event.metaKey === meta\r
      ) {\r
        event.preventDefault()\r
        callback()\r
      }\r
    }\r
\r
    document.addEventListener('keydown', handleKeyDown)\r
    return () => document.removeEventListener('keydown', handleKeyDown)\r
  }, [key, callback, modifiers])\r
}\r
\r
// --- Demo Components ---\r
\r
function ClickOutsideDemo() {\r
  const [isOpen, setIsOpen] = useState(false)\r
  const dropdownRef = useRef<HTMLDivElement>(null)\r
\r
  const close = useCallback(() => setIsOpen(false), [])\r
  useClickOutside(dropdownRef, close)\r
\r
  const options = ['Profile', 'Settings', 'Notifications', 'Logout']\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <div ref={dropdownRef} style={{ position: 'relative', display: 'inline-block' }}>\r
        <button\r
          onClick={() => setIsOpen((o) => !o)}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: 'var(--color-primary-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          {isOpen ? 'Close' : 'Open'} Menu\r
        </button>\r
\r
        {isOpen && (\r
          <div\r
            style={{\r
              position: 'absolute',\r
              top: '100%',\r
              left: 0,\r
              marginTop: 'var(--space-1)',\r
              background: 'var(--bg-primary)',\r
              border: '1px solid var(--border-color)',\r
              borderRadius: 'var(--radius-md)',\r
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',\r
              minWidth: 160,\r
              zIndex: 10,\r
              overflow: 'hidden',\r
            }}\r
          >\r
            {options.map((option) => (\r
              <button\r
                key={option}\r
                onClick={() => {\r
                  setIsOpen(false)\r
                }}\r
                style={{\r
                  display: 'block',\r
                  width: '100%',\r
                  padding: 'var(--space-2) var(--space-4)',\r
                  border: 'none',\r
                  background: 'none',\r
                  textAlign: 'left',\r
                  cursor: 'pointer',\r
                  fontSize: 'var(--font-size-sm)',\r
                }}\r
              >\r
                {option}\r
              </button>\r
            ))}\r
          </div>\r
        )}\r
      </div>\r
\r
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>\r
        Click the button to open, then click anywhere outside to close. The dropdown ref is passed\r
        to <code>useClickOutside</code> which listens for clicks outside the ref element.\r
      </p>\r
    </div>\r
  )\r
}\r
\r
function MediaQueryDemo() {\r
  const isMobile = useMediaQuery('(max-width: 640px)')\r
  const isTablet = useMediaQuery('(min-width: 641px) and (max-width: 1024px)')\r
  const isDesktop = useMediaQuery('(min-width: 1025px)')\r
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)')\r
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')\r
\r
  const breakpoints = [\r
    { label: 'Mobile (< 640px)', active: isMobile },\r
    { label: 'Tablet (641px - 1024px)', active: isTablet },\r
    { label: 'Desktop (> 1025px)', active: isDesktop },\r
  ]\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <h4 style={{ marginBottom: 'var(--space-3)' }}>Current Breakpoint:</h4>\r
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>\r
        {breakpoints.map(({ label, active }) => (\r
          <div\r
            key={label}\r
            style={{\r
              padding: 'var(--space-2) var(--space-3)',\r
              background: active ? 'var(--color-primary-500)' : 'var(--bg-secondary)',\r
              color: active ? 'white' : 'var(--text-secondary)',\r
              borderRadius: 'var(--radius-md)',\r
              fontWeight: active ? 'bold' : 'normal',\r
              transition: 'all 0.2s ease',\r
            }}\r
          >\r
            {active ? '[Active] ' : ''}{label}\r
          </div>\r
        ))}\r
      </div>\r
\r
      <div style={{ marginTop: 'var(--space-4)' }}>\r
        <h4 style={{ marginBottom: 'var(--space-2)' }}>User Preferences:</h4>\r
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>\r
          <span\r
            style={{\r
              padding: 'var(--space-1) var(--space-3)',\r
              background: prefersDark ? 'var(--color-gray-800)' : 'var(--color-gray-200)',\r
              color: prefersDark ? 'white' : 'var(--text-primary)',\r
              borderRadius: 'var(--radius-full)',\r
              fontSize: 'var(--font-size-sm)',\r
            }}\r
          >\r
            {prefersDark ? 'Dark mode' : 'Light mode'}\r
          </span>\r
          <span\r
            style={{\r
              padding: 'var(--space-1) var(--space-3)',\r
              background: prefersReducedMotion ? 'var(--color-warning)' : 'var(--color-gray-200)',\r
              color: prefersReducedMotion ? 'white' : 'var(--text-primary)',\r
              borderRadius: 'var(--radius-full)',\r
              fontSize: 'var(--font-size-sm)',\r
            }}\r
          >\r
            {prefersReducedMotion ? 'Reduced motion' : 'Motion OK'}\r
          </span>\r
        </div>\r
      </div>\r
\r
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>\r
        Resize your browser window to see the breakpoint update in real time.\r
      </p>\r
    </div>\r
  )\r
}\r
\r
function KeyboardShortcutDemo() {\r
  const [searchOpen, setSearchOpen] = useState(false)\r
  const [lastShortcut, setLastShortcut] = useState<string | null>(null)\r
  const inputRef = useRef<HTMLInputElement>(null)\r
\r
  const toggleSearch = useCallback(() => {\r
    setSearchOpen((prev) => {\r
      const next = !prev\r
      if (next) {\r
        setLastShortcut('Ctrl+K')\r
        setTimeout(() => inputRef.current?.focus(), 0)\r
      }\r
      return next\r
    })\r
  }, [])\r
\r
  const closeSearch = useCallback(() => {\r
    setSearchOpen(false)\r
    setLastShortcut('Escape')\r
  }, [])\r
\r
  useKeyboardShortcut('k', toggleSearch, { ctrl: true })\r
  useKeyboardShortcut('Escape', closeSearch)\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center', marginBottom: 'var(--space-3)' }}>\r
        <kbd\r
          style={{\r
            padding: 'var(--space-1) var(--space-2)',\r
            background: 'var(--bg-secondary)',\r
            border: '1px solid var(--border-color)',\r
            borderRadius: 'var(--radius-sm)',\r
            fontFamily: 'monospace',\r
            fontSize: 'var(--font-size-sm)',\r
          }}\r
        >\r
          Ctrl+K\r
        </kbd>\r
        <span>Toggle search</span>\r
\r
        <kbd\r
          style={{\r
            padding: 'var(--space-1) var(--space-2)',\r
            background: 'var(--bg-secondary)',\r
            border: '1px solid var(--border-color)',\r
            borderRadius: 'var(--radius-sm)',\r
            fontFamily: 'monospace',\r
            fontSize: 'var(--font-size-sm)',\r
          }}\r
        >\r
          Escape\r
        </kbd>\r
        <span>Close search</span>\r
      </div>\r
\r
      {searchOpen && (\r
        <div\r
          style={{\r
            padding: 'var(--space-3)',\r
            background: 'var(--bg-primary)',\r
            border: '2px solid var(--color-primary-500)',\r
            borderRadius: 'var(--radius-md)',\r
            marginBottom: 'var(--space-3)',\r
          }}\r
        >\r
          <input\r
            ref={inputRef}\r
            type="text"\r
            placeholder="Search..."\r
            style={{\r
              width: '100%',\r
              padding: 'var(--space-2)',\r
              border: '1px solid var(--border-color)',\r
              borderRadius: 'var(--radius-md)',\r
              fontSize: 'var(--font-size-base)',\r
            }}\r
          />\r
        </div>\r
      )}\r
\r
      {lastShortcut && (\r
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>\r
          Last shortcut pressed: <strong>{lastShortcut}</strong>\r
        </p>\r
      )}\r
\r
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>\r
        Press Ctrl+K on your keyboard to toggle the search bar. Press Escape to close it.\r
      </p>\r
    </div>\r
  )\r
}\r
\r
// --- Main Lesson ---\r
\r
export default function BehavioralHooks() {\r
  return (\r
    <LessonLayout title="Behavioral Hooks" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <div>\r
        <p>\r
          Behavioral hooks encapsulate complex DOM interactions and event handling into reusable\r
          functions. They isolate browser-level concerns from your component logic, keeping\r
          components clean and focused on rendering.\r
        </p>\r
\r
        <BehavioralHooksDiagram />\r
\r
        {/* Section 1: What are Behavioral Hooks? */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>What are Behavioral Hooks?</h2>\r
          <p>\r
            Behavioral hooks are custom hooks that manage complex interactions with the DOM and\r
            browser APIs. Instead of scattering event listeners and refs across your components,\r
            you encapsulate them in a hook with a clean, declarative API.\r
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Common Behavioral Hooks:</h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <strong>useClickOutside</strong> -- Detect clicks outside a ref element\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <strong>useMediaQuery</strong> -- Reactive CSS media query matching\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <strong>useKeyboardShortcut</strong> -- Listen for specific key combos\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <strong>useFocusTrap</strong> -- Keep focus within a container (modals)\r
              </li>\r
              <li style={{ color: 'white' }}>\r
                <strong>useIntersectionObserver</strong> -- Detect when elements enter the viewport\r
              </li>\r
            </ul>\r
          </div>\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`// The pattern: wrap DOM interactions in a hook\r
function useBehavior(ref, options) {\r
  useEffect(() => {\r
    // 1. Set up event listeners / observers\r
    const handler = (event) => { /* ... */ }\r
    document.addEventListener('event', handler)\r
\r
    // 2. Clean up on unmount or dependency change\r
    return () => document.removeEventListener('event', handler)\r
  }, [ref, ...dependencies])\r
}\`}</code>\r
          </pre>\r
        </section>\r
\r
        {/* Section 2: useClickOutside */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Example 1: useClickOutside</h2>\r
          <p>\r
            Detect clicks that happen outside a specified element. Essential for dropdowns, modals,\r
            tooltips, and any UI that should close when clicking away.\r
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
            <h3>Interactive Demo: Dropdown</h3>\r
            <ClickOutsideDemo />\r
          </div>\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function useClickOutside<T extends HTMLElement>(\r
  ref: RefObject<T | null>,\r
  handler: () => void\r
) {\r
  useEffect(() => {\r
    function handleClick(event: MouseEvent) {\r
      // Check if click target is outside the ref element\r
      if (ref.current && !ref.current.contains(event.target as Node)) {\r
        handler()\r
      }\r
    }\r
\r
    // Use 'mousedown' instead of 'click' for better UX\r
    // (fires before 'click', preventing race conditions)\r
    document.addEventListener('mousedown', handleClick)\r
    return () => document.removeEventListener('mousedown', handleClick)\r
  }, [ref, handler])\r
}\r
\r
// Usage\r
function Dropdown() {\r
  const [isOpen, setIsOpen] = useState(false)\r
  const ref = useRef<HTMLDivElement>(null)\r
\r
  const close = useCallback(() => setIsOpen(false), [])\r
  useClickOutside(ref, close)\r
\r
  return (\r
    <div ref={ref}>\r
      <button onClick={() => setIsOpen(o => !o)}>Menu</button>\r
      {isOpen && <DropdownMenu />}\r
    </div>\r
  )\r
}\`}</code>\r
          </pre>\r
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Implementation Details:</h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Use <code>mousedown</code> instead of <code>click</code> to fire before focus changes\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <code>ref.current.contains(event.target)</code> checks if the click was inside the element\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                The handler should be stable (use <code>useCallback</code>) to avoid re-attaching listeners\r
              </li>\r
              <li style={{ color: 'white' }}>\r
                Always clean up the event listener in the useEffect return\r
              </li>\r
            </ul>\r
          </div>\r
        </section>\r
\r
        {/* Section 3: useMediaQuery */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Example 2: useMediaQuery</h2>\r
          <p>\r
            Subscribe to CSS media query changes reactively. Useful for responsive logic that cannot\r
            be achieved with CSS alone, such as conditionally rendering entirely different component trees.\r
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
            <h3>Interactive Demo: Breakpoint Detector</h3>\r
            <MediaQueryDemo />\r
          </div>\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function useMediaQuery(query: string): boolean {\r
  const [matches, setMatches] = useState(() => {\r
    return window.matchMedia(query).matches\r
  })\r
\r
  useEffect(() => {\r
    const mql = window.matchMedia(query)\r
\r
    const handleChange = (e: MediaQueryListEvent) => {\r
      setMatches(e.matches)\r
    }\r
\r
    // Use addEventListener (addListener is deprecated)\r
    mql.addEventListener('change', handleChange)\r
    // Sync in case it changed between render and effect\r
    setMatches(mql.matches)\r
\r
    return () => mql.removeEventListener('change', handleChange)\r
  }, [query])\r
\r
  return matches\r
}\r
\r
// Usage\r
function Layout() {\r
  const isMobile = useMediaQuery('(max-width: 640px)')\r
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)')\r
\r
  if (isMobile) {\r
    return <MobileLayout />\r
  }\r
  return <DesktopLayout theme={prefersDark ? 'dark' : 'light'} />\r
}\`}</code>\r
          </pre>\r
\r
          <div\r
            style={{\r
              background: 'var(--bg-tertiary)',\r
              padding: 'var(--space-4)',\r
              borderRadius: 'var(--radius-lg)',\r
              marginTop: 'var(--space-4)',\r
            }}\r
          >\r
            <h4 style={{ marginBottom: 'var(--space-2)' }}>When to Use useMediaQuery vs CSS:</h4>\r
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>\r
              <div>\r
                <p style={{ fontWeight: 'bold', marginBottom: 'var(--space-2)' }}>Use CSS media queries for:</p>\r
                <ul>\r
                  <li>Showing/hiding elements</li>\r
                  <li>Changing layout and spacing</li>\r
                  <li>Adjusting font sizes</li>\r
                </ul>\r
              </div>\r
              <div>\r
                <p style={{ fontWeight: 'bold', marginBottom: 'var(--space-2)' }}>Use useMediaQuery for:</p>\r
                <ul>\r
                  <li>Rendering different component trees</li>\r
                  <li>Changing behavior (not just styles)</li>\r
                  <li>Loading different data based on screen size</li>\r
                </ul>\r
              </div>\r
            </div>\r
          </div>\r
        </section>\r
\r
        {/* Section 4: useKeyboardShortcut */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Example 3: useKeyboardShortcut</h2>\r
          <p>\r
            Listen for specific keyboard combinations. Useful for command palettes, navigation\r
            shortcuts, and accessibility enhancements.\r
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
            <h3>Interactive Demo: Press Ctrl+K to Toggle Search</h3>\r
            <KeyboardShortcutDemo />\r
          </div>\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function useKeyboardShortcut(\r
  key: string,\r
  callback: () => void,\r
  modifiers: {\r
    ctrl?: boolean\r
    shift?: boolean\r
    alt?: boolean\r
    meta?: boolean\r
  } = {}\r
) {\r
  useEffect(() => {\r
    function handleKeyDown(event: KeyboardEvent) {\r
      const { ctrl = false, shift = false, alt = false, meta = false } = modifiers\r
\r
      if (\r
        event.key.toLowerCase() === key.toLowerCase() &&\r
        event.ctrlKey === ctrl &&\r
        event.shiftKey === shift &&\r
        event.altKey === alt &&\r
        event.metaKey === meta\r
      ) {\r
        event.preventDefault()\r
        callback()\r
      }\r
    }\r
\r
    document.addEventListener('keydown', handleKeyDown)\r
    return () => document.removeEventListener('keydown', handleKeyDown)\r
  }, [key, callback, modifiers])\r
}\r
\r
// Usage\r
function App() {\r
  const [searchOpen, setSearchOpen] = useState(false)\r
\r
  const toggle = useCallback(() => setSearchOpen(p => !p), [])\r
  const close = useCallback(() => setSearchOpen(false), [])\r
\r
  useKeyboardShortcut('k', toggle, { ctrl: true })\r
  useKeyboardShortcut('Escape', close)\r
\r
  return searchOpen ? <SearchPanel /> : null\r
}\`}</code>\r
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Implementation Notes:</h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Always call <code>event.preventDefault()</code> to prevent browser defaults (e.g., Ctrl+K opens browser search)\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Compare modifier keys explicitly (ctrlKey, shiftKey, altKey, metaKey)\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Use <code>.toLowerCase()</code> for case-insensitive key matching\r
              </li>\r
              <li style={{ color: 'white' }}>\r
                Ensure callback is stable with <code>useCallback</code> to avoid re-registering listeners\r
              </li>\r
            </ul>\r
          </div>\r
        </section>\r
\r
        {/* Section 5: Composing Behavioral Hooks */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Composing Behavioral Hooks</h2>\r
          <p>\r
            The real power of behavioral hooks is that they compose naturally. A single component\r
            can use multiple behavioral hooks without any conflicts.\r
          </p>\r
\r
          <pre>\r
            <code>{\`function CommandPalette() {\r
  const [isOpen, setIsOpen] = useState(false)\r
  const panelRef = useRef<HTMLDivElement>(null)\r
\r
  // Compose multiple behavioral hooks\r
  useKeyboardShortcut('k', () => setIsOpen(true), { ctrl: true })\r
  useKeyboardShortcut('Escape', () => setIsOpen(false))\r
  useClickOutside(panelRef, () => setIsOpen(false))\r
\r
  const isMobile = useMediaQuery('(max-width: 640px)')\r
\r
  if (!isOpen) return null\r
\r
  return (\r
    <div ref={panelRef} className={isMobile ? 'fullscreen' : 'centered'}>\r
      <SearchInput />\r
      <ResultsList />\r
    </div>\r
  )\r
}\r
\r
// Each hook manages its own concern:\r
// - useKeyboardShortcut: opening/closing via keyboard\r
// - useClickOutside: closing when clicking outside\r
// - useMediaQuery: adapting layout to screen size\`}</code>\r
          </pre>\r
        </section>\r
\r
        {/* Section 6: Best Practices */}\r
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Do:</h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Always clean up event listeners and observers in the useEffect return\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Accept refs as parameters rather than creating them internally (more flexible)\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Stabilize callbacks with <code>useCallback</code> before passing to hooks\r
              </li>\r
              <li style={{ color: 'white' }}>\r
                Handle SSR by checking <code>typeof window !== 'undefined'</code>\r
              </li>\r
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Avoid:</h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Creating unstable callbacks that cause constant re-subscriptions\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Forgetting to clean up listeners (memory leaks)\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Using behavioral hooks for things CSS can handle (e.g., hover states)\r
              </li>\r
              <li style={{ color: 'white' }}>\r
                Making hooks that do too many things -- keep each hook focused on one behavior\r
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
              Behavioral hooks encapsulate complex DOM/event interactions into reusable, composable functions\r
            </li>\r
            <li>\r
              <strong>useClickOutside</strong>: uses <code>useEffect</code> + event listener + <code>ref.current.contains()</code>\r
            </li>\r
            <li>\r
              <strong>useMediaQuery</strong>: uses <code>useState</code> + <code>window.matchMedia</code> + change listener\r
            </li>\r
            <li>\r
              <strong>useKeyboardShortcut</strong>: uses <code>useEffect</code> + keydown listener + modifier checks\r
            </li>\r
            <li>\r
              They compose naturally -- a single component can use multiple behavioral hooks without conflicts\r
            </li>\r
            <li>\r
              Always clean up listeners, stabilize callbacks, and handle SSR gracefully\r
            </li>\r
          </ul>\r
        </section>\r
      </div>\r
    </LessonLayout>\r
  )\r
}\r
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
`}],entryFile:"App.tsx",height:400}];function b(r,t){i.useEffect(()=>{function o(n){r.current&&!r.current.contains(n.target)&&t()}return document.addEventListener("mousedown",o),()=>document.removeEventListener("mousedown",o)},[r,t])}function d(r){const[t,o]=i.useState(()=>typeof window<"u"?window.matchMedia(r).matches:!1);return i.useEffect(()=>{const n=window.matchMedia(r),s=a=>{o(a.matches)};return n.addEventListener("change",s),o(n.matches),()=>n.removeEventListener("change",s)},[r]),t}function h(r,t,o={}){i.useEffect(()=>{function n(s){const{ctrl:a=!1,shift:c=!1,alt:l=!1,meta:u=!1}=o;s.key.toLowerCase()===r.toLowerCase()&&s.ctrlKey===a&&s.shiftKey===c&&s.altKey===l&&s.metaKey===u&&(s.preventDefault(),t())}return document.addEventListener("keydown",n),()=>document.removeEventListener("keydown",n)},[r,t,o])}function k(){const[r,t]=i.useState(!1),o=i.useRef(null),n=i.useCallback(()=>t(!1),[]);b(o,n);const s=["Profile","Settings","Notifications","Logout"];return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("div",{ref:o,style:{position:"relative",display:"inline-block"},children:[e.jsxs("button",{onClick:()=>t(a=>!a),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:[r?"Close":"Open"," Menu"]}),r&&e.jsx("div",{style:{position:"absolute",top:"100%",left:0,marginTop:"var(--space-1)",background:"var(--bg-primary)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",boxShadow:"0 4px 12px rgba(0,0,0,0.15)",minWidth:160,zIndex:10,overflow:"hidden"},children:s.map(a=>e.jsx("button",{onClick:()=>{t(!1)},style:{display:"block",width:"100%",padding:"var(--space-2) var(--space-4)",border:"none",background:"none",textAlign:"left",cursor:"pointer",fontSize:"var(--font-size-sm)"},children:a},a))})]}),e.jsxs("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:["Click the button to open, then click anywhere outside to close. The dropdown ref is passed to ",e.jsx("code",{children:"useClickOutside"})," which listens for clicks outside the ref element."]})]})}function x(){const r=d("(max-width: 640px)"),t=d("(min-width: 641px) and (max-width: 1024px)"),o=d("(min-width: 1025px)"),n=d("(prefers-color-scheme: dark)"),s=d("(prefers-reduced-motion: reduce)"),a=[{label:"Mobile (< 640px)",active:r},{label:"Tablet (641px - 1024px)",active:t},{label:"Desktop (> 1025px)",active:o}];return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsx("h4",{style:{marginBottom:"var(--space-3)"},children:"Current Breakpoint:"}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-2)"},children:a.map(({label:c,active:l})=>e.jsxs("div",{style:{padding:"var(--space-2) var(--space-3)",background:l?"var(--color-primary-500)":"var(--bg-secondary)",color:l?"white":"var(--text-secondary)",borderRadius:"var(--radius-md)",fontWeight:l?"bold":"normal",transition:"all 0.2s ease"},children:[l?"[Active] ":"",c]},c))}),e.jsxs("div",{style:{marginTop:"var(--space-4)"},children:[e.jsx("h4",{style:{marginBottom:"var(--space-2)"},children:"User Preferences:"}),e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",flexWrap:"wrap"},children:[e.jsx("span",{style:{padding:"var(--space-1) var(--space-3)",background:n?"var(--color-gray-800)":"var(--color-gray-200)",color:n?"white":"var(--text-primary)",borderRadius:"var(--radius-full)",fontSize:"var(--font-size-sm)"},children:n?"Dark mode":"Light mode"}),e.jsx("span",{style:{padding:"var(--space-1) var(--space-3)",background:s?"var(--color-warning)":"var(--color-gray-200)",color:s?"white":"var(--text-primary)",borderRadius:"var(--radius-full)",fontSize:"var(--font-size-sm)"},children:s?"Reduced motion":"Motion OK"})]})]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:"Resize your browser window to see the breakpoint update in real time."})]})}function w(){const[r,t]=i.useState(!1),[o,n]=i.useState(null),s=i.useRef(null),a=i.useCallback(()=>{t(l=>{const u=!l;return u&&(n("Ctrl+K"),setTimeout(()=>{var p;return(p=s.current)==null?void 0:p.focus()},0)),u})},[]),c=i.useCallback(()=>{t(!1),n("Escape")},[]);return h("k",a,{ctrl:!0}),h("Escape",c),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("div",{style:{display:"flex",gap:"var(--space-3)",alignItems:"center",marginBottom:"var(--space-3)"},children:[e.jsx("kbd",{style:{padding:"var(--space-1) var(--space-2)",background:"var(--bg-secondary)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-sm)",fontFamily:"monospace",fontSize:"var(--font-size-sm)"},children:"Ctrl+K"}),e.jsx("span",{children:"Toggle search"}),e.jsx("kbd",{style:{padding:"var(--space-1) var(--space-2)",background:"var(--bg-secondary)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-sm)",fontFamily:"monospace",fontSize:"var(--font-size-sm)"},children:"Escape"}),e.jsx("span",{children:"Close search"})]}),r&&e.jsx("div",{style:{padding:"var(--space-3)",background:"var(--bg-primary)",border:"2px solid var(--color-primary-500)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-3)"},children:e.jsx("input",{ref:s,type:"text",placeholder:"Search...",style:{width:"100%",padding:"var(--space-2)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)"}})}),o&&e.jsxs("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--text-secondary)"},children:["Last shortcut pressed: ",e.jsx("strong",{children:o})]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:"Press Ctrl+K on your keyboard to toggle the search bar. Press Escape to close it."})]})}function D(){return e.jsx(v,{title:"Behavioral Hooks",playgroundVariants:y,sourceCode:g,children:e.jsxs("div",{children:[e.jsx("p",{children:"Behavioral hooks encapsulate complex DOM interactions and event handling into reusable functions. They isolate browser-level concerns from your component logic, keeping components clean and focused on rendering."}),e.jsx(f,{}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What are Behavioral Hooks?"}),e.jsx("p",{children:"Behavioral hooks are custom hooks that manage complex interactions with the DOM and browser APIs. Instead of scattering event listeners and refs across your components, you encapsulate them in a hook with a clean, declarative API."}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Common Behavioral Hooks:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"useClickOutside"})," -- Detect clicks outside a ref element"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"useMediaQuery"})," -- Reactive CSS media query matching"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"useKeyboardShortcut"})," -- Listen for specific key combos"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"useFocusTrap"})," -- Keep focus within a container (modals)"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"useIntersectionObserver"})," -- Detect when elements enter the viewport"]})]})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`// The pattern: wrap DOM interactions in a hook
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
//# sourceMappingURL=BehavioralHooks-ChMSRuIU.js.map
