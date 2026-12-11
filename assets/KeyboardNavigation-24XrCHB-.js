import{j as e,r as s}from"./react-vendor-olMRkPl8.js";import{L as b}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const v=`import { useState, useRef, createContext, useContext, KeyboardEvent } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import sourceCode from './KeyboardNavigation.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
    {\r
        id: 'tab-trap-broken',\r
        label: 'Before — modal leaks focus',\r
        description:\r
            "Open the modal, then press Tab repeatedly. Focus walks out of the modal back into the page behind it — the user can interact with content they shouldn't reach until the modal closes.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [open, setOpen] = useState(false)\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <button onClick={() => setOpen(true)}>Open modal</button>\r
            <input placeholder="Background input (should be unreachable when modal is open)" style={{ display: 'block', marginTop: 8, padding: 6, width: '100%' }} />\r
            <a href="#" style={{ display: 'inline-block', marginTop: 8 }}>Background link</a>\r
\r
            {open && (\r
                <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'grid', placeItems: 'center', zIndex: 999 }}>\r
                    <div style={{ padding: 24, background: 'var(--pg-card)', color: 'var(--pg-card-text)', border: '1px solid var(--pg-card-border)', borderRadius: 6, minWidth: 280 }}>\r
                        <h3>Modal</h3>\r
                        <input placeholder="Modal input" style={{ display: 'block', padding: 6, width: '100%', marginBottom: 8 }} />\r
                        <button onClick={() => setOpen(false)}>Close</button>\r
                    </div>\r
                </div>\r
            )}\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 360,\r
    },\r
    {\r
        id: 'focus-trap',\r
        label: 'After — focus trap + initial focus',\r
        description:\r
            'Move focus into the modal on open, trap Tab inside it, restore focus on close. The user can\\'t accidentally interact with the page behind the modal.',\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState, useEffect, useRef } from 'react'\r
\r
function useFocusTrap(active: boolean) {\r
    const ref = useRef<HTMLDivElement>(null)\r
    useEffect(() => {\r
        if (!active || !ref.current) return\r
        const previouslyFocused = document.activeElement as HTMLElement | null\r
        const focusables = ref.current.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')\r
        const first = focusables[0]\r
        const last = focusables[focusables.length - 1]\r
        first?.focus()\r
\r
        function onKey(e: KeyboardEvent) {\r
            if (e.key !== 'Tab') return\r
            if (focusables.length === 0) return e.preventDefault()\r
            if (e.shiftKey && document.activeElement === first) {\r
                last.focus(); e.preventDefault()\r
            } else if (!e.shiftKey && document.activeElement === last) {\r
                first.focus(); e.preventDefault()\r
            }\r
        }\r
        document.addEventListener('keydown', onKey)\r
        return () => {\r
            document.removeEventListener('keydown', onKey)\r
            previouslyFocused?.focus()\r
        }\r
    }, [active])\r
    return ref\r
}\r
\r
export default function App() {\r
    const [open, setOpen] = useState(false)\r
    const trap = useFocusTrap(open)\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <button onClick={() => setOpen(true)}>Open modal</button>\r
            <input placeholder="Background input" style={{ display: 'block', marginTop: 8, padding: 6, width: '100%' }} />\r
            <a href="#" style={{ display: 'inline-block', marginTop: 8 }}>Background link</a>\r
\r
            {open && (\r
                <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'grid', placeItems: 'center', zIndex: 999 }}>\r
                    <div ref={trap} style={{ padding: 24, background: 'var(--pg-card)', color: 'var(--pg-card-text)', border: '1px solid var(--pg-card-border)', borderRadius: 6, minWidth: 280 }}>\r
                        <h3>Modal</h3>\r
                        <input placeholder="Modal input" style={{ display: 'block', padding: 6, width: '100%', marginBottom: 8 }} />\r
                        <button onClick={() => setOpen(false)}>Close</button>\r
                    </div>\r
                </div>\r
            )}\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 360,\r
    },\r
    {\r
        id: 'rich',\r
        label: 'Original demo',\r
        description: "The kata's original keyboard-nav playground.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
            language: 'tsx',\r
            code: \`import { useState, useRef, useEffect } from 'react'\r
\r
const items = ['Home', 'Profile', 'Settings', 'Messages', 'Notifications']\r
\r
export default function App() {\r
    const [activeIndex, setActiveIndex] = useState(0)\r
    const [selected, setSelected] = useState<string | null>(null)\r
    const listRef = useRef<HTMLUListElement>(null)\r
\r
    useEffect(() => {\r
        const items = listRef.current?.querySelectorAll('[role="option"]')\r
        if (items && items[activeIndex]) {\r
            (items[activeIndex] as HTMLElement).focus()\r
        }\r
    }, [activeIndex])\r
\r
    const handleKeyDown = (e: React.KeyboardEvent) => {\r
        switch (e.key) {\r
            case 'ArrowDown':\r
                e.preventDefault()\r
                setActiveIndex(i => (i + 1) % items.length)\r
                break\r
            case 'ArrowUp':\r
                e.preventDefault()\r
                setActiveIndex(i => (i - 1 + items.length) % items.length)\r
                break\r
            case 'Enter':\r
                e.preventDefault()\r
                setSelected(items[activeIndex])\r
                break\r
            case 'Home':\r
                e.preventDefault()\r
                setActiveIndex(0)\r
                break\r
            case 'End':\r
                e.preventDefault()\r
                setActiveIndex(items.length - 1)\r
                break\r
        }\r
    }\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Arrow Key List Navigation</h2>\r
            <p style={{ color: 'var(--pg-muted)', marginBottom: 12 }}>\r
                Use Arrow Up/Down to move, Enter to select, Home/End to jump.\r
            </p>\r
\r
            <ul\r
                ref={listRef}\r
                role="listbox"\r
                aria-label="Navigation menu"\r
                onKeyDown={handleKeyDown}\r
                style={{ listStyle: 'none', padding: 0, margin: 0, border: '1px solid var(--pg-card-border)', borderRadius: 8 }}\r
            >\r
                {items.map((item, index) => (\r
                    <li\r
                        key={item}\r
                        role="option"\r
                        aria-selected={activeIndex === index}\r
                        tabIndex={activeIndex === index ? 0 : -1}\r
                        onClick={() => {\r
                            setActiveIndex(index)\r
                            setSelected(item)\r
                        }}\r
                        style={{\r
                            padding: '10px 16px',\r
                            cursor: 'pointer',\r
                            background: activeIndex === index ? '#e3f2fd' : 'transparent',\r
                            borderBottom: index < items.length - 1 ? '1px solid #eee' : 'none',\r
                            outline: 'none',\r
                            fontWeight: selected === item ? 'bold' : 'normal',\r
                        }}\r
                    >\r
                        {item} {selected === item ? '(selected)' : ''}\r
                    </li>\r
                ))}\r
            </ul>\r
\r
            {selected && (\r
                <div\r
                    aria-live="polite"\r
                    style={{\r
                        marginTop: 16,\r
                        padding: 12,\r
                        background: '#e8f5e9',\r
                        borderRadius: 8,\r
                        border: '1px solid #c8e6c9',\r
                    }}\r
                >\r
                    Selected: <strong>{selected}</strong>\r
                </div>\r
            )}\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 420,\r
    },\r
]\r
\r
export default function KeyboardNavigation() {\r
    return (\r
        <LessonLayout title="Keyboard Navigation" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
            <p>\r
                Ensure your React applications are fully navigable using only a keyboard. Essential for\r
                accessibility and power users!\r
            </p>\r
\r
            {/* Section 1: Why Keyboard Navigation */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Why Keyboard Navigation Matters</h2>\r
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
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Who Benefits:</h3>\r
                    <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Users with motor disabilities\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Screen reader users\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>Power users</li>\r
                        <li style={{ color: 'white' }}>Everyone (keyboard shortcuts are faster!)</li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            {/* Section 2: Tab Index */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Tab Index</h2>\r
                <p>Control which elements can receive keyboard focus.</p>\r
\r
                <pre>\r
                    <code>{\`// tabIndex={0} - Natural tab order\r
<div tabIndex={0}>Focusable div</div>\r
\r
// tabIndex={-1} - Programmatically focusable only\r
<div tabIndex={-1} ref={ref}>\r
  Can be focused with ref.current.focus()\r
</div>\r
\r
// tabIndex={1+} - Custom tab order (avoid!)\r
// Don't use positive tabIndex, it breaks natural order\`}</code>\r
                </pre>\r
            </section>\r
\r
            {/* Section 3: Keyboard Events */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Handling Keyboard Events</h2>\r
\r
                <pre>\r
                    <code>{\`function CustomButton({ onClick, children }) {\r
  const handleKeyDown = (e) => {\r
    // Enter or Space activates button\r
    if (e.key === 'Enter' || e.key === ' ') {\r
      e.preventDefault();\r
      onClick();\r
    }\r
  };\r
\r
  return (\r
    <div\r
      role="button"\r
      tabIndex={0}\r
      onClick={onClick}\r
      onKeyDown={handleKeyDown}\r
    >\r
      {children}\r
    </div>\r
  );\r
}\`}</code>\r
                </pre>\r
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
                    <CustomButton />\r
                </div>\r
            </section>\r
\r
            {/* Section 4: Focus Management */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Focus Management</h2>\r
                <p>Manage focus for modals, dropdowns, and dynamic content.</p>\r
\r
                <pre>\r
                    <code>{\`function Modal({ onClose }) {\r
  const closeButtonRef = useRef(null);\r
\r
  useEffect(() => {\r
    // Focus close button when modal opens\r
    closeButtonRef.current?.focus();\r
\r
    // Trap focus inside modal\r
    const handleKeyDown = (e) => {\r
      if (e.key === 'Escape') {\r
        onClose();\r
      }\r
    };\r
\r
    document.addEventListener('keydown', handleKeyDown);\r
    return () => document.removeEventListener('keydown', handleKeyDown);\r
  }, [onClose]);\r
\r
  return (\r
    <div role="dialog">\r
      <button ref={closeButtonRef} onClick={onClose}>\r
        Close\r
      </button>\r
    </div>\r
  );\r
}\`}</code>\r
                </pre>\r
            </section>\r
\r
            {/* Section 5: Common Keyboard Patterns */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Common Keyboard Patterns</h2>\r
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
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Standard Keys:</h3>\r
                    <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>Tab:</strong> Move focus forward\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>Shift+Tab:</strong> Move focus backward\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>Enter/Space:</strong> Activate buttons\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>Escape:</strong> Close modals/menus\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>Arrow keys:</strong> Navigate lists/menus\r
                        </li>\r
                        <li style={{ color: 'white' }}>\r
                            <strong>Home/End:</strong> Jump to start/end\r
                        </li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            {/* Section 6: Accessible Tabs */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Compound Pattern: Accessible Tabs</h2>\r
                <p>\r
                    A fully accessible Tabs component using the compound pattern and roving tabindex.\r
                    Try navigating with Arrow keys!\r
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
                    <h3>Interactive Tabs Demo:</h3>\r
                    <Tabs defaultValue="account">\r
                        <TabsList>\r
                            <TabsTrigger value="account">Account</TabsTrigger>\r
                            <TabsTrigger value="password">Password</TabsTrigger>\r
                            <TabsTrigger value="settings">Settings</TabsTrigger>\r
                        </TabsList>\r
                        <TabsContent value="account">\r
                            <div style={{ padding: 'var(--space-4)', background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)' }}>\r
                                <h4 style={{ marginBottom: 'var(--space-2)' }}>Account Settings</h4>\r
                                <p>Manage your account details and preferences here.</p>\r
                            </div>\r
                        </TabsContent>\r
                        <TabsContent value="password">\r
                            <div style={{ padding: 'var(--space-4)', background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)' }}>\r
                                <h4 style={{ marginBottom: 'var(--space-2)' }}>Password Change</h4>\r
                                <p>Update your password securely.</p>\r
                            </div>\r
                        </TabsContent>\r
                        <TabsContent value="settings">\r
                            <div style={{ padding: 'var(--space-4)', background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)' }}>\r
                                <h4 style={{ marginBottom: 'var(--space-2)' }}>General Settings</h4>\r
                                <p>Configure application behavior.</p>\r
                            </div>\r
                        </TabsContent>\r
                    </Tabs>\r
\r
                    <pre style={{ marginTop: 'var(--space-4)', background: 'transparent' }}>\r
                        <code>{\`<Tabs defaultValue="account">\r
  <TabsList>\r
    <TabsTrigger value="account">Account</TabsTrigger>\r
    <TabsTrigger value="password">Password</TabsTrigger>\r
  </TabsList>\r
  <TabsContent value="account">...</TabsContent>\r
  <TabsContent value="password">...</TabsContent>\r
</Tabs>\`}</code>\r
                    </pre>\r
\r
                    <h3 style={{ marginTop: 'var(--space-6)', marginBottom: 'var(--space-3)' }}>\r
                        How it Works:\r
                    </h3>\r
                    <p>The magic happens in two places:</p>\r
\r
                    <h4 style={{ marginTop: 'var(--space-4)' }}>1. Keyboard Navigation (TabsList)</h4>\r
                    <pre style={{ background: 'transparent' }}>\r
                        <code>{\`const handleKeyDown = (e) => {\r
  const tabs = containerRef.current.querySelectorAll('[role="tab"]');\r
  const index = Array.from(tabs).indexOf(document.activeElement);\r
\r
  // Calculate next tab index (wrapping around)\r
  if (e.key === 'ArrowRight') {\r
    nextIndex = (index + 1) % tabs.length;\r
  } else if (e.key === 'ArrowLeft') {\r
    nextIndex = (index - 1 + tabs.length) % tabs.length;\r
  } else if (e.key === 'Home') nextIndex = 0;\r
  else if (e.key === 'End') nextIndex = tabs.length - 1;\r
\r
  // Move focus which triggers roving tabindex\r
  tabs[nextIndex].focus();\r
};\`}</code>\r
                    </pre>\r
\r
                    <h4 style={{ marginTop: 'var(--space-4)' }}>2. Roving TabIndex (TabsTrigger)</h4>\r
                    <pre style={{ background: 'transparent' }}>\r
                        <code>{\`<button\r
  role="tab"\r
  // Only the active tab is in the tab order (0)\r
  // Inactive tabs are removed from order (-1)\r
  tabIndex={isActive ? 0 : -1}\r
  aria-selected={isActive}\r
  onClick={() => setActive(value)}\r
  onFocus={() => setActive(value)}\r
>\r
  {children}\r
</button>\`}</code>\r
                    </pre>\r
                </div>\r
            </section>\r
\r
            {/* Key Takeaways */}\r
            <section>\r
                <h2>Key Takeaways</h2>\r
                <ul>\r
                    <li>All interactive elements must be keyboard accessible</li>\r
                    <li>\r
                        Use <code>tabIndex={'{0}'}</code> for custom focusable elements\r
                    </li>\r
                    <li>Handle Enter and Space for custom buttons</li>\r
                    <li>Manage focus for modals and dynamic content</li>\r
                    <li>Support Escape key to close overlays</li>\r
                    <li>Test your app using only keyboard!</li>\r
                </ul>\r
            </section>\r
        </LessonLayout>\r
    )\r
}\r
\r
// Demo component\r
\r
function CustomButton() {\r
    const [count, setCount] = useState(0)\r
\r
    const handleClick = () => {\r
        setCount((c) => c + 1)\r
    }\r
\r
    const handleKeyDown = (e: React.KeyboardEvent) => {\r
        if (e.key === 'Enter' || e.key === ' ') {\r
            e.preventDefault()\r
            handleClick()\r
        }\r
    }\r
\r
    return (\r
        <div>\r
            <div\r
                role="button"\r
                tabIndex={0}\r
                onClick={handleClick}\r
                onKeyDown={handleKeyDown}\r
                style={{\r
                    padding: 'var(--space-3) var(--space-6)',\r
                    background: 'var(--color-primary-500)',\r
                    color: 'white',\r
                    borderRadius: 'var(--radius-md)',\r
                    cursor: 'pointer',\r
                    display: 'inline-block',\r
                    userSelect: 'none',\r
                }}\r
            >\r
                Custom Button (Click or press Enter/Space)\r
            </div>\r
            <p style={{ marginTop: 'var(--space-3)' }}>\r
                <strong>Clicked:</strong> {count} times\r
            </p>\r
            <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>\r
                Tab to focus, then press Enter or Space\r
            </p>\r
        </div>\r
    )\r
}\r
\r
// --- Accessible Tabs Implementation ---\r
\r
const TabsContext = createContext<{\r
    activeTab: string\r
    setActiveTab: (value: string) => void\r
} | null>(null)\r
\r
function Tabs({ defaultValue, children }: { defaultValue: string; children: React.ReactNode }) {\r
    const [activeTab, setActiveTab] = useState(defaultValue)\r
\r
    return <TabsContext.Provider value={{ activeTab, setActiveTab }}>{children}</TabsContext.Provider>\r
}\r
\r
function TabsList({ children }: { children: React.ReactNode }) {\r
    const containerRef = useRef<HTMLDivElement>(null)\r
\r
    const handleKeyDown = (e: KeyboardEvent) => {\r
        const tabs = containerRef.current?.querySelectorAll('[role="tab"]')\r
        if (!tabs) return\r
\r
        const index = Array.from(tabs).indexOf(document.activeElement as Element)\r
        let nextIndex = index\r
\r
        if (e.key === 'ArrowRight') {\r
            nextIndex = (index + 1) % tabs.length\r
        } else if (e.key === 'ArrowLeft') {\r
            nextIndex = (index - 1 + tabs.length) % tabs.length\r
        } else if (e.key === 'Home') {\r
            nextIndex = 0\r
        } else if (e.key === 'End') {\r
            nextIndex = tabs.length - 1\r
        } else {\r
            return\r
        }\r
\r
        e.preventDefault()\r
            ; (tabs[nextIndex] as HTMLElement).focus()\r
    }\r
\r
    return (\r
        <div\r
            ref={containerRef}\r
            role="tablist"\r
            aria-orientation="horizontal"\r
            onKeyDown={handleKeyDown}\r
            style={{\r
                display: 'flex',\r
                borderBottom: '1px solid var(--border-color)',\r
                marginBottom: 'var(--space-4)',\r
            }}\r
        >\r
            {children}\r
        </div>\r
    )\r
}\r
\r
function TabsTrigger({ value, children }: { value: string; children: React.ReactNode }) {\r
    const context = useContext(TabsContext)\r
    if (!context) throw new Error('TabsTrigger must be used within Tabs')\r
\r
    const isActive = context.activeTab === value\r
\r
    return (\r
        <button\r
            role="tab"\r
            aria-selected={isActive}\r
            tabIndex={isActive ? 0 : -1}\r
            onClick={() => context.setActiveTab(value)}\r
            // When focused, automatically select (optional, common in roving tabindex)\r
            onFocus={() => context.setActiveTab(value)}\r
            style={{\r
                padding: 'var(--space-2) var(--space-4)',\r
                background: 'transparent',\r
                border: 'none',\r
                borderBottom: isActive ? '2px solid var(--color-primary-500)' : '2px solid transparent',\r
                color: isActive ? 'var(--color-primary-500)' : 'var(--text-secondary)',\r
                fontWeight: isActive ? 'bold' : 'normal',\r
                cursor: 'pointer',\r
                outline: 'none',\r
            }}\r
        >\r
            {children}\r
        </button>\r
    )\r
}\r
\r
function TabsContent({ value, children }: { value: string; children: React.ReactNode }) {\r
    const context = useContext(TabsContext)\r
    if (!context) throw new Error('TabsContent must be used within Tabs')\r
\r
    if (context.activeTab !== value) return null\r
\r
    return (\r
        <div role="tabpanel" tabIndex={0} style={{ outline: 'none' }}>\r
            {children}\r
        </div>\r
    )\r
}\r
`,g=[{id:"tab-trap-broken",label:"Before — modal leaks focus",description:"Open the modal, then press Tab repeatedly. Focus walks out of the modal back into the page behind it — the user can interact with content they shouldn't reach until the modal closes.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [open, setOpen] = useState(false)
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <button onClick={() => setOpen(true)}>Open modal</button>
            <input placeholder="Background input (should be unreachable when modal is open)" style={{ display: 'block', marginTop: 8, padding: 6, width: '100%' }} />
            <a href="#" style={{ display: 'inline-block', marginTop: 8 }}>Background link</a>

            {open && (
                <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'grid', placeItems: 'center', zIndex: 999 }}>
                    <div style={{ padding: 24, background: 'var(--pg-card)', color: 'var(--pg-card-text)', border: '1px solid var(--pg-card-border)', borderRadius: 6, minWidth: 280 }}>
                        <h3>Modal</h3>
                        <input placeholder="Modal input" style={{ display: 'block', padding: 6, width: '100%', marginBottom: 8 }} />
                        <button onClick={() => setOpen(false)}>Close</button>
                    </div>
                </div>
            )}
        </div>
    )
}
`}],entryFile:"App.tsx",height:360},{id:"focus-trap",label:"After — focus trap + initial focus",description:"Move focus into the modal on open, trap Tab inside it, restore focus on close. The user can't accidentally interact with the page behind the modal.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect, useRef } from 'react'

function useFocusTrap(active: boolean) {
    const ref = useRef<HTMLDivElement>(null)
    useEffect(() => {
        if (!active || !ref.current) return
        const previouslyFocused = document.activeElement as HTMLElement | null
        const focusables = ref.current.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        first?.focus()

        function onKey(e: KeyboardEvent) {
            if (e.key !== 'Tab') return
            if (focusables.length === 0) return e.preventDefault()
            if (e.shiftKey && document.activeElement === first) {
                last.focus(); e.preventDefault()
            } else if (!e.shiftKey && document.activeElement === last) {
                first.focus(); e.preventDefault()
            }
        }
        document.addEventListener('keydown', onKey)
        return () => {
            document.removeEventListener('keydown', onKey)
            previouslyFocused?.focus()
        }
    }, [active])
    return ref
}

export default function App() {
    const [open, setOpen] = useState(false)
    const trap = useFocusTrap(open)
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <button onClick={() => setOpen(true)}>Open modal</button>
            <input placeholder="Background input" style={{ display: 'block', marginTop: 8, padding: 6, width: '100%' }} />
            <a href="#" style={{ display: 'inline-block', marginTop: 8 }}>Background link</a>

            {open && (
                <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'grid', placeItems: 'center', zIndex: 999 }}>
                    <div ref={trap} style={{ padding: 24, background: 'var(--pg-card)', color: 'var(--pg-card-text)', border: '1px solid var(--pg-card-border)', borderRadius: 6, minWidth: 280 }}>
                        <h3>Modal</h3>
                        <input placeholder="Modal input" style={{ display: 'block', padding: 6, width: '100%', marginBottom: 8 }} />
                        <button onClick={() => setOpen(false)}>Close</button>
                    </div>
                </div>
            )}
        </div>
    )
}
`}],entryFile:"App.tsx",height:360},{id:"rich",label:"Original demo",description:"The kata's original keyboard-nav playground.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useRef, useEffect } from 'react'

const items = ['Home', 'Profile', 'Settings', 'Messages', 'Notifications']

export default function App() {
    const [activeIndex, setActiveIndex] = useState(0)
    const [selected, setSelected] = useState<string | null>(null)
    const listRef = useRef<HTMLUListElement>(null)

    useEffect(() => {
        const items = listRef.current?.querySelectorAll('[role="option"]')
        if (items && items[activeIndex]) {
            (items[activeIndex] as HTMLElement).focus()
        }
    }, [activeIndex])

    const handleKeyDown = (e: React.KeyboardEvent) => {
        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault()
                setActiveIndex(i => (i + 1) % items.length)
                break
            case 'ArrowUp':
                e.preventDefault()
                setActiveIndex(i => (i - 1 + items.length) % items.length)
                break
            case 'Enter':
                e.preventDefault()
                setSelected(items[activeIndex])
                break
            case 'Home':
                e.preventDefault()
                setActiveIndex(0)
                break
            case 'End':
                e.preventDefault()
                setActiveIndex(items.length - 1)
                break
        }
    }

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Arrow Key List Navigation</h2>
            <p style={{ color: 'var(--pg-muted)', marginBottom: 12 }}>
                Use Arrow Up/Down to move, Enter to select, Home/End to jump.
            </p>

            <ul
                ref={listRef}
                role="listbox"
                aria-label="Navigation menu"
                onKeyDown={handleKeyDown}
                style={{ listStyle: 'none', padding: 0, margin: 0, border: '1px solid var(--pg-card-border)', borderRadius: 8 }}
            >
                {items.map((item, index) => (
                    <li
                        key={item}
                        role="option"
                        aria-selected={activeIndex === index}
                        tabIndex={activeIndex === index ? 0 : -1}
                        onClick={() => {
                            setActiveIndex(index)
                            setSelected(item)
                        }}
                        style={{
                            padding: '10px 16px',
                            cursor: 'pointer',
                            background: activeIndex === index ? '#e3f2fd' : 'transparent',
                            borderBottom: index < items.length - 1 ? '1px solid #eee' : 'none',
                            outline: 'none',
                            fontWeight: selected === item ? 'bold' : 'normal',
                        }}
                    >
                        {item} {selected === item ? '(selected)' : ''}
                    </li>
                ))}
            </ul>

            {selected && (
                <div
                    aria-live="polite"
                    style={{
                        marginTop: 16,
                        padding: 12,
                        background: '#e8f5e9',
                        borderRadius: 8,
                        border: '1px solid #c8e6c9',
                    }}
                >
                    Selected: <strong>{selected}</strong>
                </div>
            )}
        </div>
    )
}
`}],entryFile:"App.tsx",height:420}];function w(){return e.jsxs(b,{title:"Keyboard Navigation",playgroundVariants:g,sourceCode:v,children:[e.jsx("p",{children:"Ensure your React applications are fully navigable using only a keyboard. Essential for accessibility and power users!"}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Why Keyboard Navigation Matters"}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Who Benefits:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Users with motor disabilities"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Screen reader users"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Power users"}),e.jsx("li",{style:{color:"white"},children:"Everyone (keyboard shortcuts are faster!)"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Tab Index"}),e.jsx("p",{children:"Control which elements can receive keyboard focus."}),e.jsx("pre",{children:e.jsx("code",{children:`// tabIndex={0} - Natural tab order
<div tabIndex={0}>Focusable div</div>

// tabIndex={-1} - Programmatically focusable only
<div tabIndex={-1} ref={ref}>
  Can be focused with ref.current.focus()
</div>

// tabIndex={1+} - Custom tab order (avoid!)
// Don't use positive tabIndex, it breaks natural order`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Handling Keyboard Events"}),e.jsx("pre",{children:e.jsx("code",{children:`function CustomButton({ onClick, children }) {
  const handleKeyDown = (e) => {
    // Enter or Space activates button
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={handleKeyDown}
    >
      {children}
    </div>
  );
}`})}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Try it:"}),e.jsx(m,{})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Focus Management"}),e.jsx("p",{children:"Manage focus for modals, dropdowns, and dynamic content."}),e.jsx("pre",{children:e.jsx("code",{children:`function Modal({ onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    // Focus close button when modal opens
    closeButtonRef.current?.focus();

    // Trap focus inside modal
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div role="dialog">
      <button ref={closeButtonRef} onClick={onClose}>
        Close
      </button>
    </div>
  );
}`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Common Keyboard Patterns"}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Standard Keys:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Tab:"})," Move focus forward"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Shift+Tab:"})," Move focus backward"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Enter/Space:"})," Activate buttons"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Escape:"})," Close modals/menus"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Arrow keys:"})," Navigate lists/menus"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Home/End:"})," Jump to start/end"]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Compound Pattern: Accessible Tabs"}),e.jsx("p",{children:"A fully accessible Tabs component using the compound pattern and roving tabindex. Try navigating with Arrow keys!"}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Tabs Demo:"}),e.jsxs(h,{defaultValue:"account",children:[e.jsxs(y,{children:[e.jsx(c,{value:"account",children:"Account"}),e.jsx(c,{value:"password",children:"Password"}),e.jsx(c,{value:"settings",children:"Settings"})]}),e.jsx(d,{value:"account",children:e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-primary)",borderRadius:"var(--radius-md)"},children:[e.jsx("h4",{style:{marginBottom:"var(--space-2)"},children:"Account Settings"}),e.jsx("p",{children:"Manage your account details and preferences here."})]})}),e.jsx(d,{value:"password",children:e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-primary)",borderRadius:"var(--radius-md)"},children:[e.jsx("h4",{style:{marginBottom:"var(--space-2)"},children:"Password Change"}),e.jsx("p",{children:"Update your password securely."})]})}),e.jsx(d,{value:"settings",children:e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-primary)",borderRadius:"var(--radius-md)"},children:[e.jsx("h4",{style:{marginBottom:"var(--space-2)"},children:"General Settings"}),e.jsx("p",{children:"Configure application behavior."})]})})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)",background:"transparent"},children:e.jsx("code",{children:`<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">...</TabsContent>
  <TabsContent value="password">...</TabsContent>
</Tabs>`})}),e.jsx("h3",{style:{marginTop:"var(--space-6)",marginBottom:"var(--space-3)"},children:"How it Works:"}),e.jsx("p",{children:"The magic happens in two places:"}),e.jsx("h4",{style:{marginTop:"var(--space-4)"},children:"1. Keyboard Navigation (TabsList)"}),e.jsx("pre",{style:{background:"transparent"},children:e.jsx("code",{children:`const handleKeyDown = (e) => {
  const tabs = containerRef.current.querySelectorAll('[role="tab"]');
  const index = Array.from(tabs).indexOf(document.activeElement);

  // Calculate next tab index (wrapping around)
  if (e.key === 'ArrowRight') {
    nextIndex = (index + 1) % tabs.length;
  } else if (e.key === 'ArrowLeft') {
    nextIndex = (index - 1 + tabs.length) % tabs.length;
  } else if (e.key === 'Home') nextIndex = 0;
  else if (e.key === 'End') nextIndex = tabs.length - 1;

  // Move focus which triggers roving tabindex
  tabs[nextIndex].focus();
};`})}),e.jsx("h4",{style:{marginTop:"var(--space-4)"},children:"2. Roving TabIndex (TabsTrigger)"}),e.jsx("pre",{style:{background:"transparent"},children:e.jsx("code",{children:`<button
  role="tab"
  // Only the active tab is in the tab order (0)
  // Inactive tabs are removed from order (-1)
  tabIndex={isActive ? 0 : -1}
  aria-selected={isActive}
  onClick={() => setActive(value)}
  onFocus={() => setActive(value)}
>
  {children}
</button>`})})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"All interactive elements must be keyboard accessible"}),e.jsxs("li",{children:["Use ",e.jsxs("code",{children:["tabIndex=","{0}"]})," for custom focusable elements"]}),e.jsx("li",{children:"Handle Enter and Space for custom buttons"}),e.jsx("li",{children:"Manage focus for modals and dynamic content"}),e.jsx("li",{children:"Support Escape key to close overlays"}),e.jsx("li",{children:"Test your app using only keyboard!"})]})]})]})}function m(){const[a,o]=s.useState(0),t=()=>{o(n=>n+1)},r=n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),t())};return e.jsxs("div",{children:[e.jsx("div",{role:"button",tabIndex:0,onClick:t,onKeyDown:r,style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",borderRadius:"var(--radius-md)",cursor:"pointer",display:"inline-block",userSelect:"none"},children:"Custom Button (Click or press Enter/Space)"}),e.jsxs("p",{style:{marginTop:"var(--space-3)"},children:[e.jsx("strong",{children:"Clicked:"})," ",a," times"]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"Tab to focus, then press Enter or Space"})]})}const u=s.createContext(null);function h({defaultValue:a,children:o}){const[t,r]=s.useState(a);return e.jsx(u.Provider,{value:{activeTab:t,setActiveTab:r},children:o})}function y({children:a}){const o=s.useRef(null),t=r=>{var p;const n=(p=o.current)==null?void 0:p.querySelectorAll('[role="tab"]');if(!n)return;const l=Array.from(n).indexOf(document.activeElement);let i=l;if(r.key==="ArrowRight")i=(l+1)%n.length;else if(r.key==="ArrowLeft")i=(l-1+n.length)%n.length;else if(r.key==="Home")i=0;else if(r.key==="End")i=n.length-1;else return;r.preventDefault(),n[i].focus()};return e.jsx("div",{ref:o,role:"tablist","aria-orientation":"horizontal",onKeyDown:t,style:{display:"flex",borderBottom:"1px solid var(--border-color)",marginBottom:"var(--space-4)"},children:a})}function c({value:a,children:o}){const t=s.useContext(u);if(!t)throw new Error("TabsTrigger must be used within Tabs");const r=t.activeTab===a;return e.jsx("button",{role:"tab","aria-selected":r,tabIndex:r?0:-1,onClick:()=>t.setActiveTab(a),onFocus:()=>t.setActiveTab(a),style:{padding:"var(--space-2) var(--space-4)",background:"transparent",border:"none",borderBottom:r?"2px solid var(--color-primary-500)":"2px solid transparent",color:r?"var(--color-primary-500)":"var(--text-secondary)",fontWeight:r?"bold":"normal",cursor:"pointer",outline:"none"},children:o})}function d({value:a,children:o}){const t=s.useContext(u);if(!t)throw new Error("TabsContent must be used within Tabs");return t.activeTab!==a?null:e.jsx("div",{role:"tabpanel",tabIndex:0,style:{outline:"none"},children:o})}export{w as default,g as playgroundVariants};
//# sourceMappingURL=KeyboardNavigation-24XrCHB-.js.map
