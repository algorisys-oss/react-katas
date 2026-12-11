import{j as e,r as o}from"./react-vendor-olMRkPl8.js";import{L as R}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const w=`import { createContext, useContext, useState, useRef, useCallback, useId, type ReactNode, type KeyboardEvent } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundConfig } from '@components/playground'\r
import sourceCode from './CompoundComponentsTabs.tsx?raw'\r
\r
// ============================================================\r
// Playground config\r
// ============================================================\r
\r
export const playgroundConfig: PlaygroundConfig = {\r
    files: [\r
        {\r
            name: 'App.tsx',\r
            language: 'tsx',\r
            code: \`import { useState } from 'react'\r
import { Tabs, TabList, Tab, TabPanels, TabPanel } from './Tabs'\r
\r
export default function App() {\r
    const [controlledIndex, setControlledIndex] = useState(0)\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h3>Uncontrolled Tabs</h3>\r
            <Tabs defaultIndex={0}>\r
                <TabList>\r
                    <Tab>Profile</Tab>\r
                    <Tab>Settings</Tab>\r
                    <Tab>Billing</Tab>\r
                </TabList>\r
                <TabPanels>\r
                    <TabPanel>\r
                        <h4>Profile</h4>\r
                        <p>Name: Jane Doe</p>\r
                        <p>Role: Engineer</p>\r
                    </TabPanel>\r
                    <TabPanel>\r
                        <h4>Settings</h4>\r
                        <label style={{ display: 'block', marginBottom: 8 }}>\r
                            <input type="checkbox" defaultChecked /> Email notifications\r
                        </label>\r
                        <label style={{ display: 'block' }}>\r
                            <input type="checkbox" /> SMS notifications\r
                        </label>\r
                    </TabPanel>\r
                    <TabPanel>\r
                        <h4>Billing</h4>\r
                        <p>Plan: Pro ($29/mo)</p>\r
                        <p>Next payment: March 1, 2026</p>\r
                    </TabPanel>\r
                </TabPanels>\r
            </Tabs>\r
\r
            <h3 style={{ marginTop: 24 }}>Controlled Tabs</h3>\r
            <p style={{ fontSize: 13, color: 'var(--pg-muted)', marginBottom: 8 }}>\r
                External buttons control which tab is active:\r
            </p>\r
            <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>\r
                <button onClick={() => setControlledIndex(0)}>Go to Profile</button>\r
                <button onClick={() => setControlledIndex(1)}>Go to Settings</button>\r
            </div>\r
            <Tabs index={controlledIndex} onChange={setControlledIndex}>\r
                <TabList>\r
                    <Tab>Profile</Tab>\r
                    <Tab>Settings</Tab>\r
                </TabList>\r
                <TabPanels>\r
                    <TabPanel><p>Controlled: Profile content</p></TabPanel>\r
                    <TabPanel><p>Controlled: Settings content</p></TabPanel>\r
                </TabPanels>\r
            </Tabs>\r
        </div>\r
    )\r
}\r
\`,\r
        },\r
        {\r
            name: 'Tabs.tsx',\r
            language: 'tsx',\r
            code: \`import { createContext, useContext, useState, useRef, useCallback, useId, type ReactNode, type KeyboardEvent } from 'react'\r
\r
// ---- Contexts ----\r
\r
interface TabsContextValue {\r
    activeIndex: number\r
    setActiveIndex: (index: number) => void\r
    tabsId: string\r
}\r
\r
interface RegistryContextValue {\r
    register: () => number\r
}\r
\r
const TabsContext = createContext<TabsContextValue | null>(null)\r
const TabListRegistryContext = createContext<RegistryContextValue | null>(null)\r
const TabPanelsRegistryContext = createContext<RegistryContextValue | null>(null)\r
\r
function useTabsContext() {\r
    const ctx = useContext(TabsContext)\r
    if (!ctx) throw new Error('Tabs compound components must be used within <Tabs>')\r
    return ctx\r
}\r
\r
// ---- Tabs (root) ----\r
\r
interface TabsProps {\r
    children: ReactNode\r
    defaultIndex?: number\r
    index?: number\r
    onChange?: (index: number) => void\r
}\r
\r
export function Tabs({ children, defaultIndex = 0, index, onChange }: TabsProps) {\r
    const [internalIndex, setInternalIndex] = useState(defaultIndex)\r
    const isControlled = index !== undefined\r
    const activeIndex = isControlled ? index : internalIndex\r
    const tabsId = useId()\r
\r
    const setActiveIndex = useCallback((newIndex: number) => {\r
        if (!isControlled) setInternalIndex(newIndex)\r
        onChange?.(newIndex)\r
    }, [isControlled, onChange])\r
\r
    return (\r
        <TabsContext.Provider value={{ activeIndex, setActiveIndex, tabsId }}>\r
            <div>{children}</div>\r
        </TabsContext.Provider>\r
    )\r
}\r
\r
// ---- TabList ----\r
\r
export function TabList({ children }: { children: ReactNode }) {\r
    useTabsContext()\r
    const counterRef = useRef(0)\r
    counterRef.current = 0\r
    const register = useCallback(() => counterRef.current++, [])\r
\r
    const { activeIndex, setActiveIndex, tabsId } = useTabsContext()\r
    const listRef = useRef<HTMLDivElement>(null)\r
\r
    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {\r
        const tabs = listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')\r
        if (!tabs?.length) return\r
        const count = tabs.length\r
        let next = activeIndex\r
\r
        switch (e.key) {\r
            case 'ArrowRight': next = (activeIndex + 1) % count; break\r
            case 'ArrowLeft': next = (activeIndex - 1 + count) % count; break\r
            case 'Home': next = 0; break\r
            case 'End': next = count - 1; break\r
            default: return\r
        }\r
        e.preventDefault()\r
        setActiveIndex(next)\r
        tabs[next]?.focus()\r
    }\r
\r
    return (\r
        <TabListRegistryContext.Provider value={{ register }}>\r
            <div\r
                ref={listRef}\r
                role="tablist"\r
                onKeyDown={handleKeyDown}\r
                style={{ display: 'flex', borderBottom: '2px solid #e2e8f0' }}\r
            >\r
                {children}\r
            </div>\r
        </TabListRegistryContext.Provider>\r
    )\r
}\r
\r
// ---- Tab ----\r
\r
export function Tab({ children }: { children: ReactNode }) {\r
    const { activeIndex, setActiveIndex, tabsId } = useTabsContext()\r
    const registry = useContext(TabListRegistryContext)\r
    if (!registry) throw new Error('<Tab> must be used within <TabList>')\r
\r
    const indexRef = useRef<number>(-1)\r
    if (indexRef.current === -1) indexRef.current = registry.register()\r
    const index = indexRef.current\r
\r
    const isActive = index === activeIndex\r
\r
    return (\r
        <button\r
            role="tab"\r
            id={\\\`\\\${tabsId}-tab-\\\${index}\\\`}\r
            aria-selected={isActive}\r
            aria-controls={\\\`\\\${tabsId}-panel-\\\${index}\\\`}\r
            tabIndex={isActive ? 0 : -1}\r
            onClick={() => setActiveIndex(index)}\r
            style={{\r
                padding: '8px 16px',\r
                border: 'none',\r
                borderBottom: isActive ? '2px solid #3b82f6' : '2px solid transparent',\r
                background: 'transparent',\r
                color: isActive ? '#3b82f6' : '#64748b',\r
                fontWeight: isActive ? 600 : 400,\r
                cursor: 'pointer',\r
                marginBottom: -2,\r
                transition: 'color 0.15s, border-color 0.15s',\r
            }}\r
        >\r
            {children}\r
        </button>\r
    )\r
}\r
\r
// ---- TabPanels ----\r
\r
export function TabPanels({ children }: { children: ReactNode }) {\r
    useTabsContext()\r
    const counterRef = useRef(0)\r
    counterRef.current = 0\r
    const register = useCallback(() => counterRef.current++, [])\r
\r
    return (\r
        <TabPanelsRegistryContext.Provider value={{ register }}>\r
            {children}\r
        </TabPanelsRegistryContext.Provider>\r
    )\r
}\r
\r
// ---- TabPanel ----\r
\r
export function TabPanel({ children }: { children: ReactNode }) {\r
    const { activeIndex, tabsId } = useTabsContext()\r
    const registry = useContext(TabPanelsRegistryContext)\r
    if (!registry) throw new Error('<TabPanel> must be used within <TabPanels>')\r
\r
    const indexRef = useRef<number>(-1)\r
    if (indexRef.current === -1) indexRef.current = registry.register()\r
    const index = indexRef.current\r
\r
    if (index !== activeIndex) return null\r
\r
    return (\r
        <div\r
            role="tabpanel"\r
            id={\\\`\\\${tabsId}-panel-\\\${index}\\\`}\r
            aria-labelledby={\\\`\\\${tabsId}-tab-\\\${index}\\\`}\r
            style={{ padding: '12px 0' }}\r
        >\r
            {children}\r
        </div>\r
    )\r
}\r
\`,\r
        },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 500,\r
}\r
\r
// ============================================================\r
// Inline demo components for Lesson tab\r
// ============================================================\r
\r
// --- Problem Demo: Config-driven tabs ---\r
\r
interface NaiveTabConfig {\r
    label: string\r
    content: ReactNode\r
}\r
\r
function NaiveTabs({ tabs }: { tabs: NaiveTabConfig[] }) {\r
    const [active, setActive] = useState(0)\r
    return (\r
        <div>\r
            <div style={{ display: 'flex', borderBottom: '2px solid var(--border-color)' }}>\r
                {tabs.map((tab, i) => (\r
                    <button\r
                        key={i}\r
                        onClick={() => setActive(i)}\r
                        style={{\r
                            padding: 'var(--space-2) var(--space-4)',\r
                            border: 'none',\r
                            borderBottom: i === active ? '2px solid var(--color-primary-500)' : '2px solid transparent',\r
                            background: 'transparent',\r
                            color: i === active ? 'var(--color-primary-500)' : 'var(--text-secondary)',\r
                            fontWeight: i === active ? 600 : 400,\r
                            cursor: 'pointer',\r
                            marginBottom: -2,\r
                        }}\r
                    >\r
                        {tab.label}\r
                    </button>\r
                ))}\r
            </div>\r
            <div style={{ padding: 'var(--space-4) 0' }}>\r
                {tabs[active]?.content}\r
            </div>\r
        </div>\r
    )\r
}\r
\r
function ProblemDemo() {\r
    return (\r
        <NaiveTabs\r
            tabs={[\r
                { label: 'Profile', content: <div><strong>Jane Doe</strong><p>Engineer at Acme Corp</p></div> },\r
                { label: 'Settings', content: <div><label><input type="checkbox" defaultChecked /> Notifications</label></div> },\r
                { label: 'Billing', content: <div><p>Plan: Pro ($29/mo)</p></div> },\r
            ]}\r
        />\r
    )\r
}\r
\r
// --- Solution Demo: Compound Tabs ---\r
\r
interface TabsCtx {\r
    activeIndex: number\r
    setActiveIndex: (index: number) => void\r
    tabsId: string\r
}\r
\r
interface RegistryCtx {\r
    register: () => number\r
}\r
\r
const TabsContext = createContext<TabsCtx | null>(null)\r
const TabListRegistry = createContext<RegistryCtx | null>(null)\r
const TabPanelsRegistry = createContext<RegistryCtx | null>(null)\r
\r
function useTabsCtx() {\r
    const ctx = useContext(TabsContext)\r
    if (!ctx) throw new Error('Must be used within <Tabs>')\r
    return ctx\r
}\r
\r
interface TabsProps {\r
    children: ReactNode\r
    defaultIndex?: number\r
    index?: number\r
    onChange?: (index: number) => void\r
}\r
\r
function Tabs({ children, defaultIndex = 0, index, onChange }: TabsProps) {\r
    const [internalIndex, setInternalIndex] = useState(defaultIndex)\r
    const isControlled = index !== undefined\r
    const activeIndex = isControlled ? index : internalIndex\r
    const tabsId = useId()\r
\r
    const setActiveIndex = useCallback((newIndex: number) => {\r
        if (!isControlled) setInternalIndex(newIndex)\r
        onChange?.(newIndex)\r
    }, [isControlled, onChange])\r
\r
    return (\r
        <TabsContext.Provider value={{ activeIndex, setActiveIndex, tabsId }}>\r
            <div>{children}</div>\r
        </TabsContext.Provider>\r
    )\r
}\r
\r
function TabList({ children }: { children: ReactNode }) {\r
    const { activeIndex, setActiveIndex } = useTabsCtx()\r
    const counterRef = useRef(0)\r
    counterRef.current = 0\r
    const register = useCallback(() => counterRef.current++, [])\r
    const listRef = useRef<HTMLDivElement>(null)\r
\r
    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {\r
        const tabs = listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')\r
        if (!tabs?.length) return\r
        const count = tabs.length\r
        let next = activeIndex\r
\r
        switch (e.key) {\r
            case 'ArrowRight': next = (activeIndex + 1) % count; break\r
            case 'ArrowLeft': next = (activeIndex - 1 + count) % count; break\r
            case 'Home': next = 0; break\r
            case 'End': next = count - 1; break\r
            default: return\r
        }\r
        e.preventDefault()\r
        setActiveIndex(next)\r
        tabs[next]?.focus()\r
    }\r
\r
    return (\r
        <TabListRegistry.Provider value={{ register }}>\r
            <div\r
                ref={listRef}\r
                role="tablist"\r
                onKeyDown={handleKeyDown}\r
                style={{ display: 'flex', borderBottom: '2px solid var(--border-color)' }}\r
            >\r
                {children}\r
            </div>\r
        </TabListRegistry.Provider>\r
    )\r
}\r
\r
function Tab({ children }: { children: ReactNode }) {\r
    const { activeIndex, setActiveIndex, tabsId } = useTabsCtx()\r
    const registry = useContext(TabListRegistry)\r
    if (!registry) throw new Error('<Tab> must be within <TabList>')\r
\r
    const indexRef = useRef<number>(-1)\r
    if (indexRef.current === -1) indexRef.current = registry.register()\r
    const index = indexRef.current\r
    const isActive = index === activeIndex\r
\r
    return (\r
        <button\r
            role="tab"\r
            id={\`\${tabsId}-tab-\${index}\`}\r
            aria-selected={isActive}\r
            aria-controls={\`\${tabsId}-panel-\${index}\`}\r
            tabIndex={isActive ? 0 : -1}\r
            onClick={() => setActiveIndex(index)}\r
            style={{\r
                padding: 'var(--space-2) var(--space-4)',\r
                border: 'none',\r
                borderBottom: isActive ? '2px solid var(--color-primary-500)' : '2px solid transparent',\r
                background: 'transparent',\r
                color: isActive ? 'var(--color-primary-500)' : 'var(--text-secondary)',\r
                fontWeight: isActive ? 600 : 400,\r
                cursor: 'pointer',\r
                marginBottom: -2,\r
                transition: 'color 0.15s, border-color 0.15s',\r
            }}\r
        >\r
            {children}\r
        </button>\r
    )\r
}\r
\r
function TabPanels({ children }: { children: ReactNode }) {\r
    useTabsCtx()\r
    const counterRef = useRef(0)\r
    counterRef.current = 0\r
    const register = useCallback(() => counterRef.current++, [])\r
\r
    return (\r
        <TabPanelsRegistry.Provider value={{ register }}>\r
            {children}\r
        </TabPanelsRegistry.Provider>\r
    )\r
}\r
\r
function TabPanel({ children }: { children: ReactNode }) {\r
    const { activeIndex, tabsId } = useTabsCtx()\r
    const registry = useContext(TabPanelsRegistry)\r
    if (!registry) throw new Error('<TabPanel> must be within <TabPanels>')\r
\r
    const indexRef = useRef<number>(-1)\r
    if (indexRef.current === -1) indexRef.current = registry.register()\r
    const index = indexRef.current\r
\r
    if (index !== activeIndex) return null\r
\r
    return (\r
        <div\r
            role="tabpanel"\r
            id={\`\${tabsId}-panel-\${index}\`}\r
            aria-labelledby={\`\${tabsId}-tab-\${index}\`}\r
            style={{ padding: 'var(--space-4) 0' }}\r
        >\r
            {children}\r
        </div>\r
    )\r
}\r
\r
function SolutionDemo() {\r
    return (\r
        <Tabs defaultIndex={0}>\r
            <TabList>\r
                <Tab>Profile</Tab>\r
                <Tab>Settings</Tab>\r
                <Tab>Billing</Tab>\r
            </TabList>\r
            <TabPanels>\r
                <TabPanel>\r
                    <div><strong>Jane Doe</strong><p>Engineer at Acme Corp</p></div>\r
                </TabPanel>\r
                <TabPanel>\r
                    <div><label><input type="checkbox" defaultChecked /> Notifications</label></div>\r
                </TabPanel>\r
                <TabPanel>\r
                    <div><p>Plan: Pro ($29/mo)</p></div>\r
                </TabPanel>\r
            </TabPanels>\r
        </Tabs>\r
    )\r
}\r
\r
function ControlledDemo() {\r
    const [idx, setIdx] = useState(0)\r
    return (\r
        <div>\r
            <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>\r
                <button\r
                    onClick={() => setIdx(0)}\r
                    style={{\r
                        padding: 'var(--space-2) var(--space-4)',\r
                        background: idx === 0 ? 'var(--color-primary-500)' : 'var(--bg-tertiary)',\r
                        color: idx === 0 ? 'white' : 'var(--text-primary)',\r
                        border: 'none',\r
                        borderRadius: 'var(--radius-md)',\r
                        cursor: 'pointer',\r
                    }}\r
                >\r
                    Go to Profile\r
                </button>\r
                <button\r
                    onClick={() => setIdx(1)}\r
                    style={{\r
                        padding: 'var(--space-2) var(--space-4)',\r
                        background: idx === 1 ? 'var(--color-primary-500)' : 'var(--bg-tertiary)',\r
                        color: idx === 1 ? 'white' : 'var(--text-primary)',\r
                        border: 'none',\r
                        borderRadius: 'var(--radius-md)',\r
                        cursor: 'pointer',\r
                    }}\r
                >\r
                    Go to Settings\r
                </button>\r
                <button\r
                    onClick={() => setIdx(2)}\r
                    style={{\r
                        padding: 'var(--space-2) var(--space-4)',\r
                        background: idx === 2 ? 'var(--color-primary-500)' : 'var(--bg-tertiary)',\r
                        color: idx === 2 ? 'white' : 'var(--text-primary)',\r
                        border: 'none',\r
                        borderRadius: 'var(--radius-md)',\r
                        cursor: 'pointer',\r
                    }}\r
                >\r
                    Go to Billing\r
                </button>\r
            </div>\r
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-3)' }}>\r
                Active index: <strong>{idx}</strong> (controlled by external state)\r
            </p>\r
            <Tabs index={idx} onChange={setIdx}>\r
                <TabList>\r
                    <Tab>Profile</Tab>\r
                    <Tab>Settings</Tab>\r
                    <Tab>Billing</Tab>\r
                </TabList>\r
                <TabPanels>\r
                    <TabPanel><p>Controlled: Profile content</p></TabPanel>\r
                    <TabPanel><p>Controlled: Settings content</p></TabPanel>\r
                    <TabPanel><p>Controlled: Billing content</p></TabPanel>\r
                </TabPanels>\r
            </Tabs>\r
        </div>\r
    )\r
}\r
\r
// ============================================================\r
// Main Lesson Component\r
// ============================================================\r
\r
export default function CompoundComponentsTabs() {\r
    return (\r
        <LessonLayout title="Compound Components: Tabs" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>\r
            <div>\r
                <p>\r
                    The Tabs pattern is the canonical compound component example — popularized by\r
                    {' '}<strong>Ryan Florence</strong> in his React training. It demonstrates how to split a UI\r
                    into composable subtrees that share state through Context, giving consumers full control\r
                    over layout and styling without prop drilling.\r
                </p>\r
\r
                {/* Section 1: The Problem */}\r
                <section style={{ marginBottom: 'var(--space-8)' }}>\r
                    <h2>The Problem: Config-Driven Tabs</h2>\r
                    <p>\r
                        The instinctive way to build tabs is with a config object:\r
                    </p>\r
\r
                    <pre><code>{\`// Config-driven: pass an array of tab definitions\r
<Tabs tabs={[\r
  { label: 'Profile', content: <ProfilePage /> },\r
  { label: 'Settings', content: <SettingsPage /> },\r
  { label: 'Billing', content: <BillingPage />, icon: '💳', disabled: false },\r
]} />\r
\r
// Problem: every new feature = new config field\r
// Want an icon? Add "icon" field.\r
// Want disabled state? Add "disabled" field.\r
// Want a badge? Add "badge" field.\r
// The config object keeps growing...\`}</code></pre>\r
\r
                    <div style={{\r
                        background: 'var(--bg-secondary)',\r
                        padding: 'var(--space-6)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                        border: '2px solid var(--color-error)',\r
                    }}>\r
                        <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--color-error)' }}>Config-Driven Demo</h3>\r
                        <ProblemDemo />\r
                        <p style={{ color: 'var(--color-error)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>\r
                            This works, but try adding a badge, icon, or tooltip to one tab — you can't without\r
                            modifying the Tabs component's internals.\r
                        </p>\r
                    </div>\r
                </section>\r
\r
                {/* Section 2: The Insight */}\r
                <section style={{ marginBottom: 'var(--space-8)' }}>\r
                    <h2>The Insight: Separated Subtrees</h2>\r
                    <p>\r
                        Ryan Florence's key insight: split <strong>navigation</strong> and <strong>content</strong> into\r
                        separate subtrees that share state through Context. The consumer owns the JSX — you own the behavior:\r
                    </p>\r
\r
                    <pre><code>{\`<Tabs>\r
  <TabList>           {/* Navigation subtree */}\r
    <Tab>Profile</Tab>\r
    <Tab>Settings</Tab>\r
  </TabList>\r
  <TabPanels>         {/* Content subtree */}\r
    <TabPanel>Profile content...</TabPanel>\r
    <TabPanel>Settings content...</TabPanel>\r
  </TabPanels>\r
</Tabs>\r
\r
// Now adding an icon is just JSX:\r
<Tab>💳 Billing</Tab>\r
\r
// Wrapping a tab in a tooltip? Just wrap it:\r
<Tooltip text="Account settings">\r
  <Tab>Settings</Tab>\r
</Tooltip>\`}</code></pre>\r
\r
                    <div style={{\r
                        marginTop: 'var(--space-4)',\r
                        padding: 'var(--space-4)',\r
                        background: 'var(--color-info)',\r
                        color: 'white',\r
                        borderRadius: 'var(--radius-lg)',\r
                    }}>\r
                        <strong>How is this different from the Accordion (kata #22)?</strong>\r
                        <ul style={{ marginTop: 'var(--space-2)', paddingLeft: 'var(--space-5)' }}>\r
                            <li><strong>Accordion:</strong> nested structure — each <code>{'<AccordionItem>'}</code> wraps its header + panel together</li>\r
                            <li><strong>Tabs:</strong> separated subtrees — <code>{'<TabList>'}</code> and <code>{'<TabPanels>'}</code> are siblings, not parent-child</li>\r
                            <li><strong>Accordion:</strong> explicit <code>{'index={0}'}</code> prop on each item</li>\r
                            <li><strong>Tabs:</strong> implicit indexing — children auto-register based on render order</li>\r
                        </ul>\r
                    </div>\r
\r
                    <div style={{\r
                        marginTop: 'var(--space-4)',\r
                        padding: 'var(--space-4)',\r
                        background: 'var(--bg-secondary)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        border: '1px solid var(--border-color)',\r
                    }}>\r
                        <strong>How is this different from Children as Data (kata #28)?</strong>\r
                        <p style={{ marginTop: 'var(--space-2)', fontSize: 'var(--font-size-sm)' }}>\r
                            The Children as Data approach uses <code>React.Children.forEach</code> to read children's props.\r
                            That's fragile — wrapping a child in a Fragment, HOC, or conditional breaks it. The compound\r
                            component approach uses Context, which works through any number of wrapper layers.\r
                        </p>\r
                    </div>\r
                </section>\r
\r
                {/* Section 3: Step by Step */}\r
                <section style={{ marginBottom: 'var(--space-8)' }}>\r
                    <h2>Building It Step by Step</h2>\r
\r
                    <h3 style={{ marginTop: 'var(--space-6)' }}>Step 1: TabsContext</h3>\r
                    <p>\r
                        The root context holds the active tab index and a setter. Every descendant can read which tab\r
                        is active and switch tabs:\r
                    </p>\r
                    <pre><code>{\`interface TabsContextValue {\r
  activeIndex: number\r
  setActiveIndex: (index: number) => void\r
  tabsId: string   // for ARIA id generation\r
}\r
\r
const TabsContext = createContext<TabsContextValue | null>(null)\`}</code></pre>\r
\r
                    <h3 style={{ marginTop: 'var(--space-6)' }}>Step 2: Tabs root (controlled + uncontrolled)</h3>\r
                    <p>\r
                        The <code>Tabs</code> component supports both modes — if <code>index</code> is provided,\r
                        it's controlled; otherwise it manages its own state with <code>defaultIndex</code>:\r
                    </p>\r
                    <pre><code>{\`function Tabs({ children, defaultIndex = 0, index, onChange }) {\r
  const [internalIndex, setInternalIndex] = useState(defaultIndex)\r
  const isControlled = index !== undefined\r
  const activeIndex = isControlled ? index : internalIndex\r
\r
  const setActiveIndex = (newIndex: number) => {\r
    if (!isControlled) setInternalIndex(newIndex)\r
    onChange?.(newIndex)\r
  }\r
\r
  return (\r
    <TabsContext.Provider value={{ activeIndex, setActiveIndex, tabsId }}>\r
      {children}\r
    </TabsContext.Provider>\r
  )\r
}\`}</code></pre>\r
\r
                    <h3 style={{ marginTop: 'var(--space-6)' }}>Step 3: Implicit index registration</h3>\r
                    <p>\r
                        This is the key technique. <code>TabList</code> provides a <code>register()</code> function\r
                        via a separate context. Each <code>Tab</code> calls <code>register()</code> during render to\r
                        get its index. A ref-based counter ensures sequential assignment:\r
                    </p>\r
                    <pre><code>{\`function TabList({ children }) {\r
  const counterRef = useRef(0)\r
  counterRef.current = 0   // reset every render\r
  const register = useCallback(() => counterRef.current++, [])\r
\r
  return (\r
    <TabListRegistry.Provider value={{ register }}>\r
      <div role="tablist">{children}</div>\r
    </TabListRegistry.Provider>\r
  )\r
}\r
\r
function Tab({ children }) {\r
  const { activeIndex, setActiveIndex } = useTabsContext()\r
  const registry = useContext(TabListRegistry)\r
\r
  // Register once — get a stable index based on render order\r
  const indexRef = useRef(-1)\r
  if (indexRef.current === -1) indexRef.current = registry.register()\r
  const index = indexRef.current\r
\r
  const isActive = index === activeIndex\r
  return (\r
    <button role="tab" onClick={() => setActiveIndex(index)}>\r
      {children}\r
    </button>\r
  )\r
}\`}</code></pre>\r
\r
                    <p style={{ marginTop: 'var(--space-3)', fontSize: 'var(--font-size-sm)', color: 'var(--text-tertiary)' }}>\r
                        <strong>Why does this work?</strong> React renders children in order. The first <code>{'<Tab>'}</code> calls\r
                        {' '}<code>register()</code> first and gets index 0, the second gets 1, etc. <code>TabPanels</code> uses the\r
                        same pattern so panel indices match tab indices.\r
                    </p>\r
\r
                    <div style={{\r
                        background: 'var(--bg-secondary)',\r
                        padding: 'var(--space-6)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-6)',\r
                        border: '2px solid var(--color-success)',\r
                    }}>\r
                        <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--color-success)' }}>Compound Tabs Demo</h3>\r
                        <SolutionDemo />\r
                        <p style={{ color: 'var(--color-success)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>\r
                            No <code>index</code> props anywhere — tabs register themselves automatically!\r
                        </p>\r
                    </div>\r
                </section>\r
\r
                {/* Section 4: Controlled vs Uncontrolled */}\r
                <section style={{ marginBottom: 'var(--space-8)' }}>\r
                    <h2>Controlled vs Uncontrolled Mode</h2>\r
                    <p>\r
                        The same pattern used by native <code>{'<input>'}</code> elements (<code>value</code> vs\r
                        {' '}<code>defaultValue</code>). The component detects which mode based on whether <code>index</code> is provided:\r
                    </p>\r
\r
                    <pre><code>{\`// Uncontrolled — component manages its own state\r
<Tabs defaultIndex={0}>\r
  ...\r
</Tabs>\r
\r
// Controlled — parent owns the state\r
const [activeTab, setActiveTab] = useState(0)\r
<Tabs index={activeTab} onChange={setActiveTab}>\r
  ...\r
</Tabs>\r
\r
// Internal detection:\r
const isControlled = index !== undefined\r
const activeIndex = isControlled ? index : internalIndex\`}</code></pre>\r
\r
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-tertiary)', marginTop: 'var(--space-3)' }}>\r
                        See kata #25 (Controlled vs Uncontrolled) for the general pattern.\r
                    </p>\r
\r
                    <div style={{\r
                        background: 'var(--bg-secondary)',\r
                        padding: 'var(--space-6)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                        border: '2px solid var(--color-primary-500)',\r
                    }}>\r
                        <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--color-primary-500)' }}>Controlled Demo</h3>\r
                        <ControlledDemo />\r
                    </div>\r
                </section>\r
\r
                {/* Section 5: Accessibility */}\r
                <section style={{ marginBottom: 'var(--space-8)' }}>\r
                    <h2>Accessibility: WAI-ARIA Tabs Pattern</h2>\r
                    <p>\r
                        The WAI-ARIA <a href="https://www.w3.org/WAI/ARIA/apg/patterns/tabs/" target="_blank" rel="noopener noreferrer">\r
                        Tabs pattern</a> defines specific roles and keyboard behavior. Here's what each component adds:\r
                    </p>\r
\r
                    <pre><code>{\`// TabList → role="tablist"\r
<div role="tablist" onKeyDown={handleKeyDown}>\r
\r
// Tab → role="tab" + ARIA attributes\r
<button\r
  role="tab"\r
  id={\\\`tabs-\\\${tabsId}-tab-\\\${index}\\\`}\r
  aria-selected={isActive}\r
  aria-controls={\\\`tabs-\\\${tabsId}-panel-\\\${index}\\\`}\r
  tabIndex={isActive ? 0 : -1}   // roving tabindex\r
>\r
\r
// TabPanel → role="tabpanel" + ARIA attributes\r
<div\r
  role="tabpanel"\r
  id={\\\`tabs-\\\${tabsId}-panel-\\\${index}\\\`}\r
  aria-labelledby={\\\`tabs-\\\${tabsId}-tab-\\\${index}\\\`}\r
>\`}</code></pre>\r
\r
                    <h3 style={{ marginTop: 'var(--space-6)' }}>Keyboard Navigation</h3>\r
                    <p>\r
                        Arrow keys move between tabs, Home/End jump to first/last. Focus follows the active tab\r
                        (roving <code>tabIndex</code>):\r
                    </p>\r
\r
                    <pre><code>{\`const handleKeyDown = (e: KeyboardEvent) => {\r
  const count = tabs.length\r
  switch (e.key) {\r
    case 'ArrowRight':\r
      setActiveIndex((activeIndex + 1) % count)    // wrap around\r
      break\r
    case 'ArrowLeft':\r
      setActiveIndex((activeIndex - 1 + count) % count)\r
      break\r
    case 'Home':\r
      setActiveIndex(0)\r
      break\r
    case 'End':\r
      setActiveIndex(count - 1)\r
      break\r
  }\r
  tabs[nextIndex]?.focus()  // move focus to the new active tab\r
}\`}</code></pre>\r
\r
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-tertiary)', marginTop: 'var(--space-3)' }}>\r
                        Try it in the demo above — click a tab, then use Arrow keys.\r
                        See katas #34 (ARIA Fundamentals) and #35 (Keyboard Navigation) for deeper coverage.\r
                    </p>\r
                </section>\r
\r
                {/* Section 6: When NOT to use */}\r
                <section style={{ marginBottom: 'var(--space-8)' }}>\r
                    <h2>When NOT to Use Compound Components</h2>\r
                    <p>\r
                        Compound components are powerful but not always the right choice:\r
                    </p>\r
\r
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginTop: 'var(--space-4)' }}>\r
                        <div style={{\r
                            padding: 'var(--space-4)',\r
                            background: 'var(--bg-secondary)',\r
                            borderRadius: 'var(--radius-lg)',\r
                            border: '2px solid var(--color-success)',\r
                        }}>\r
                            <h3 style={{ color: 'var(--color-success)' }}>Use compound components when:</h3>\r
                            <ul style={{ fontSize: 'var(--font-size-sm)', paddingLeft: 'var(--space-5)' }}>\r
                                <li>The component is reused in multiple places</li>\r
                                <li>Consumers need to customize individual sub-parts</li>\r
                                <li>The API surface would otherwise explode with config props</li>\r
                                <li>Layout flexibility matters (tabs could be vertical, bottom-aligned, etc.)</li>\r
                            </ul>\r
                        </div>\r
                        <div style={{\r
                            padding: 'var(--space-4)',\r
                            background: 'var(--bg-secondary)',\r
                            borderRadius: 'var(--radius-lg)',\r
                            border: '2px solid var(--color-error)',\r
                        }}>\r
                            <h3 style={{ color: 'var(--color-error)' }}>Skip it when:</h3>\r
                            <ul style={{ fontSize: 'var(--font-size-sm)', paddingLeft: 'var(--space-5)' }}>\r
                                <li>Tabs are a fixed set that never changes — just use a simple config array</li>\r
                                <li>Tabs are added/removed dynamically (implicit indexing shifts!) — use explicit IDs</li>\r
                                <li>It's a one-off component that won't be reused — over-engineering</li>\r
                                <li>The component only has 2-3 props — no API explosion to solve</li>\r
                            </ul>\r
                        </div>\r
                    </div>\r
\r
                    <div style={{\r
                        marginTop: 'var(--space-4)',\r
                        padding: 'var(--space-4)',\r
                        background: 'var(--color-warning, #f59e0b)',\r
                        color: 'white',\r
                        borderRadius: 'var(--radius-lg)',\r
                    }}>\r
                        <strong>Implicit indexing caveat:</strong> The render-order registration relies on children\r
                        rendering in a stable order. If you conditionally render tabs (<code>{'show && <Tab>...</Tab>'}</code>),\r
                        the indices shift and tabs/panels get mismatched. For dynamic tabs, use explicit string IDs\r
                        instead of auto-incrementing indices.\r
                    </div>\r
                </section>\r
\r
                {/* Key Takeaways */}\r
                <section>\r
                    <h2>Key Takeaways</h2>\r
                    <ul>\r
                        <li><strong>Separated subtrees:</strong> TabList (navigation) and TabPanels (content) are siblings that share state via Context — not nested like Accordion</li>\r
                        <li><strong>Implicit indexing:</strong> Children auto-register via a ref-based counter during render — no <code>index</code> props needed</li>\r
                        <li><strong>Composable JSX:</strong> Consumers can add icons, badges, tooltips, or any wrapper around individual tabs without modifying the component</li>\r
                        <li><strong>Controlled + uncontrolled:</strong> Support both <code>defaultIndex</code> (internal state) and <code>index</code> + <code>onChange</code> (parent-controlled)</li>\r
                        <li><strong>Accessibility built in:</strong> ARIA roles (<code>tablist</code>, <code>tab</code>, <code>tabpanel</code>), <code>aria-selected</code>, and keyboard navigation are part of the component, not an afterthought</li>\r
                        <li><strong>Not always the answer:</strong> Simple config-driven tabs are fine for fixed, non-reusable UIs. Use compound components when flexibility matters</li>\r
                        <li><strong>This is how libraries work:</strong> Radix UI, Reach UI, and Headless UI all use this exact pattern for their Tab components</li>\r
                    </ul>\r
                </section>\r
            </div>\r
        </LessonLayout>\r
    )\r
}\r
`,j={files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'
import { Tabs, TabList, Tab, TabPanels, TabPanel } from './Tabs'

export default function App() {
    const [controlledIndex, setControlledIndex] = useState(0)

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h3>Uncontrolled Tabs</h3>
            <Tabs defaultIndex={0}>
                <TabList>
                    <Tab>Profile</Tab>
                    <Tab>Settings</Tab>
                    <Tab>Billing</Tab>
                </TabList>
                <TabPanels>
                    <TabPanel>
                        <h4>Profile</h4>
                        <p>Name: Jane Doe</p>
                        <p>Role: Engineer</p>
                    </TabPanel>
                    <TabPanel>
                        <h4>Settings</h4>
                        <label style={{ display: 'block', marginBottom: 8 }}>
                            <input type="checkbox" defaultChecked /> Email notifications
                        </label>
                        <label style={{ display: 'block' }}>
                            <input type="checkbox" /> SMS notifications
                        </label>
                    </TabPanel>
                    <TabPanel>
                        <h4>Billing</h4>
                        <p>Plan: Pro ($29/mo)</p>
                        <p>Next payment: March 1, 2026</p>
                    </TabPanel>
                </TabPanels>
            </Tabs>

            <h3 style={{ marginTop: 24 }}>Controlled Tabs</h3>
            <p style={{ fontSize: 13, color: 'var(--pg-muted)', marginBottom: 8 }}>
                External buttons control which tab is active:
            </p>
            <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
                <button onClick={() => setControlledIndex(0)}>Go to Profile</button>
                <button onClick={() => setControlledIndex(1)}>Go to Settings</button>
            </div>
            <Tabs index={controlledIndex} onChange={setControlledIndex}>
                <TabList>
                    <Tab>Profile</Tab>
                    <Tab>Settings</Tab>
                </TabList>
                <TabPanels>
                    <TabPanel><p>Controlled: Profile content</p></TabPanel>
                    <TabPanel><p>Controlled: Settings content</p></TabPanel>
                </TabPanels>
            </Tabs>
        </div>
    )
}
`},{name:"Tabs.tsx",language:"tsx",code:`import { createContext, useContext, useState, useRef, useCallback, useId, type ReactNode, type KeyboardEvent } from 'react'

// ---- Contexts ----

interface TabsContextValue {
    activeIndex: number
    setActiveIndex: (index: number) => void
    tabsId: string
}

interface RegistryContextValue {
    register: () => number
}

const TabsContext = createContext<TabsContextValue | null>(null)
const TabListRegistryContext = createContext<RegistryContextValue | null>(null)
const TabPanelsRegistryContext = createContext<RegistryContextValue | null>(null)

function useTabsContext() {
    const ctx = useContext(TabsContext)
    if (!ctx) throw new Error('Tabs compound components must be used within <Tabs>')
    return ctx
}

// ---- Tabs (root) ----

interface TabsProps {
    children: ReactNode
    defaultIndex?: number
    index?: number
    onChange?: (index: number) => void
}

export function Tabs({ children, defaultIndex = 0, index, onChange }: TabsProps) {
    const [internalIndex, setInternalIndex] = useState(defaultIndex)
    const isControlled = index !== undefined
    const activeIndex = isControlled ? index : internalIndex
    const tabsId = useId()

    const setActiveIndex = useCallback((newIndex: number) => {
        if (!isControlled) setInternalIndex(newIndex)
        onChange?.(newIndex)
    }, [isControlled, onChange])

    return (
        <TabsContext.Provider value={{ activeIndex, setActiveIndex, tabsId }}>
            <div>{children}</div>
        </TabsContext.Provider>
    )
}

// ---- TabList ----

export function TabList({ children }: { children: ReactNode }) {
    useTabsContext()
    const counterRef = useRef(0)
    counterRef.current = 0
    const register = useCallback(() => counterRef.current++, [])

    const { activeIndex, setActiveIndex, tabsId } = useTabsContext()
    const listRef = useRef<HTMLDivElement>(null)

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        const tabs = listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
        if (!tabs?.length) return
        const count = tabs.length
        let next = activeIndex

        switch (e.key) {
            case 'ArrowRight': next = (activeIndex + 1) % count; break
            case 'ArrowLeft': next = (activeIndex - 1 + count) % count; break
            case 'Home': next = 0; break
            case 'End': next = count - 1; break
            default: return
        }
        e.preventDefault()
        setActiveIndex(next)
        tabs[next]?.focus()
    }

    return (
        <TabListRegistryContext.Provider value={{ register }}>
            <div
                ref={listRef}
                role="tablist"
                onKeyDown={handleKeyDown}
                style={{ display: 'flex', borderBottom: '2px solid #e2e8f0' }}
            >
                {children}
            </div>
        </TabListRegistryContext.Provider>
    )
}

// ---- Tab ----

export function Tab({ children }: { children: ReactNode }) {
    const { activeIndex, setActiveIndex, tabsId } = useTabsContext()
    const registry = useContext(TabListRegistryContext)
    if (!registry) throw new Error('<Tab> must be used within <TabList>')

    const indexRef = useRef<number>(-1)
    if (indexRef.current === -1) indexRef.current = registry.register()
    const index = indexRef.current

    const isActive = index === activeIndex

    return (
        <button
            role="tab"
            id={\`\${tabsId}-tab-\${index}\`}
            aria-selected={isActive}
            aria-controls={\`\${tabsId}-panel-\${index}\`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            style={{
                padding: '8px 16px',
                border: 'none',
                borderBottom: isActive ? '2px solid #3b82f6' : '2px solid transparent',
                background: 'transparent',
                color: isActive ? '#3b82f6' : '#64748b',
                fontWeight: isActive ? 600 : 400,
                cursor: 'pointer',
                marginBottom: -2,
                transition: 'color 0.15s, border-color 0.15s',
            }}
        >
            {children}
        </button>
    )
}

// ---- TabPanels ----

export function TabPanels({ children }: { children: ReactNode }) {
    useTabsContext()
    const counterRef = useRef(0)
    counterRef.current = 0
    const register = useCallback(() => counterRef.current++, [])

    return (
        <TabPanelsRegistryContext.Provider value={{ register }}>
            {children}
        </TabPanelsRegistryContext.Provider>
    )
}

// ---- TabPanel ----

export function TabPanel({ children }: { children: ReactNode }) {
    const { activeIndex, tabsId } = useTabsContext()
    const registry = useContext(TabPanelsRegistryContext)
    if (!registry) throw new Error('<TabPanel> must be used within <TabPanels>')

    const indexRef = useRef<number>(-1)
    if (indexRef.current === -1) indexRef.current = registry.register()
    const index = indexRef.current

    if (index !== activeIndex) return null

    return (
        <div
            role="tabpanel"
            id={\`\${tabsId}-panel-\${index}\`}
            aria-labelledby={\`\${tabsId}-tab-\${index}\`}
            style={{ padding: '12px 0' }}
        >
            {children}
        </div>
    )
}
`}],entryFile:"App.tsx",height:500};function P({tabs:n}){var a;const[r,i]=o.useState(0);return e.jsxs("div",{children:[e.jsx("div",{style:{display:"flex",borderBottom:"2px solid var(--border-color)"},children:n.map((s,t)=>e.jsx("button",{onClick:()=>i(t),style:{padding:"var(--space-2) var(--space-4)",border:"none",borderBottom:t===r?"2px solid var(--color-primary-500)":"2px solid transparent",background:"transparent",color:t===r?"var(--color-primary-500)":"var(--text-secondary)",fontWeight:t===r?600:400,cursor:"pointer",marginBottom:-2},children:s.label},t))}),e.jsx("div",{style:{padding:"var(--space-4) 0"},children:(a=n[r])==null?void 0:a.content})]})}function A(){return e.jsx(P,{tabs:[{label:"Profile",content:e.jsxs("div",{children:[e.jsx("strong",{children:"Jane Doe"}),e.jsx("p",{children:"Engineer at Acme Corp"})]})},{label:"Settings",content:e.jsx("div",{children:e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",defaultChecked:!0})," Notifications"]})})},{label:"Billing",content:e.jsx("div",{children:e.jsx("p",{children:"Plan: Pro ($29/mo)"})})}]})}const f=o.createContext(null),T=o.createContext(null),m=o.createContext(null);function h(){const n=o.useContext(f);if(!n)throw new Error("Must be used within <Tabs>");return n}function y({children:n,defaultIndex:r=0,index:i,onChange:a}){const[s,t]=o.useState(r),d=i!==void 0,c=d?i:s,b=o.useId(),u=o.useCallback(l=>{d||t(l),a==null||a(l)},[d,a]);return e.jsx(f.Provider,{value:{activeIndex:c,setActiveIndex:u,tabsId:b},children:e.jsx("div",{children:n})})}function I({children:n}){const{activeIndex:r,setActiveIndex:i}=h(),a=o.useRef(0);a.current=0;const s=o.useCallback(()=>a.current++,[]),t=o.useRef(null),d=c=>{var g,v;const b=(g=t.current)==null?void 0:g.querySelectorAll('[role="tab"]');if(!(b!=null&&b.length))return;const u=b.length;let l=r;switch(c.key){case"ArrowRight":l=(r+1)%u;break;case"ArrowLeft":l=(r-1+u)%u;break;case"Home":l=0;break;case"End":l=u-1;break;default:return}c.preventDefault(),i(l),(v=b[l])==null||v.focus()};return e.jsx(T.Provider,{value:{register:s},children:e.jsx("div",{ref:t,role:"tablist",onKeyDown:d,style:{display:"flex",borderBottom:"2px solid var(--border-color)"},children:n})})}function x({children:n}){const{activeIndex:r,setActiveIndex:i,tabsId:a}=h(),s=o.useContext(T);if(!s)throw new Error("<Tab> must be within <TabList>");const t=o.useRef(-1);t.current===-1&&(t.current=s.register());const d=t.current,c=d===r;return e.jsx("button",{role:"tab",id:`${a}-tab-${d}`,"aria-selected":c,"aria-controls":`${a}-panel-${d}`,tabIndex:c?0:-1,onClick:()=>i(d),style:{padding:"var(--space-2) var(--space-4)",border:"none",borderBottom:c?"2px solid var(--color-primary-500)":"2px solid transparent",background:"transparent",color:c?"var(--color-primary-500)":"var(--text-secondary)",fontWeight:c?600:400,cursor:"pointer",marginBottom:-2,transition:"color 0.15s, border-color 0.15s"},children:n})}function C({children:n}){h();const r=o.useRef(0);r.current=0;const i=o.useCallback(()=>r.current++,[]);return e.jsx(m.Provider,{value:{register:i},children:n})}function p({children:n}){const{activeIndex:r,tabsId:i}=h(),a=o.useContext(m);if(!a)throw new Error("<TabPanel> must be within <TabPanels>");const s=o.useRef(-1);s.current===-1&&(s.current=a.register());const t=s.current;return t!==r?null:e.jsx("div",{role:"tabpanel",id:`${i}-panel-${t}`,"aria-labelledby":`${i}-tab-${t}`,style:{padding:"var(--space-4) 0"},children:n})}function k(){return e.jsxs(y,{defaultIndex:0,children:[e.jsxs(I,{children:[e.jsx(x,{children:"Profile"}),e.jsx(x,{children:"Settings"}),e.jsx(x,{children:"Billing"})]}),e.jsxs(C,{children:[e.jsx(p,{children:e.jsxs("div",{children:[e.jsx("strong",{children:"Jane Doe"}),e.jsx("p",{children:"Engineer at Acme Corp"})]})}),e.jsx(p,{children:e.jsx("div",{children:e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",defaultChecked:!0})," Notifications"]})})}),e.jsx(p,{children:e.jsx("div",{children:e.jsx("p",{children:"Plan: Pro ($29/mo)"})})})]})]})}function S(){const[n,r]=o.useState(0);return e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-3)"},children:[e.jsx("button",{onClick:()=>r(0),style:{padding:"var(--space-2) var(--space-4)",background:n===0?"var(--color-primary-500)":"var(--bg-tertiary)",color:n===0?"white":"var(--text-primary)",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Go to Profile"}),e.jsx("button",{onClick:()=>r(1),style:{padding:"var(--space-2) var(--space-4)",background:n===1?"var(--color-primary-500)":"var(--bg-tertiary)",color:n===1?"white":"var(--text-primary)",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Go to Settings"}),e.jsx("button",{onClick:()=>r(2),style:{padding:"var(--space-2) var(--space-4)",background:n===2?"var(--color-primary-500)":"var(--bg-tertiary)",color:n===2?"white":"var(--text-primary)",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Go to Billing"})]}),e.jsxs("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--text-tertiary)",marginBottom:"var(--space-3)"},children:["Active index: ",e.jsx("strong",{children:n})," (controlled by external state)"]}),e.jsxs(y,{index:n,onChange:r,children:[e.jsxs(I,{children:[e.jsx(x,{children:"Profile"}),e.jsx(x,{children:"Settings"}),e.jsx(x,{children:"Billing"})]}),e.jsxs(C,{children:[e.jsx(p,{children:e.jsx("p",{children:"Controlled: Profile content"})}),e.jsx(p,{children:e.jsx("p",{children:"Controlled: Settings content"})}),e.jsx(p,{children:e.jsx("p",{children:"Controlled: Billing content"})})]})]})]})}function $(){return e.jsx(R,{title:"Compound Components: Tabs",playgroundConfig:j,sourceCode:w,children:e.jsxs("div",{children:[e.jsxs("p",{children:["The Tabs pattern is the canonical compound component example — popularized by"," ",e.jsx("strong",{children:"Ryan Florence"})," in his React training. It demonstrates how to split a UI into composable subtrees that share state through Context, giving consumers full control over layout and styling without prop drilling."]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"The Problem: Config-Driven Tabs"}),e.jsx("p",{children:"The instinctive way to build tabs is with a config object:"}),e.jsx("pre",{children:e.jsx("code",{children:`// Config-driven: pass an array of tab definitions
<Tabs tabs={[
  { label: 'Profile', content: <ProfilePage /> },
  { label: 'Settings', content: <SettingsPage /> },
  { label: 'Billing', content: <BillingPage />, icon: '💳', disabled: false },
]} />

// Problem: every new feature = new config field
// Want an icon? Add "icon" field.
// Want disabled state? Add "disabled" field.
// Want a badge? Add "badge" field.
// The config object keeps growing...`})}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)",border:"2px solid var(--color-error)"},children:[e.jsx("h3",{style:{marginBottom:"var(--space-4)",color:"var(--color-error)"},children:"Config-Driven Demo"}),e.jsx(A,{}),e.jsx("p",{style:{color:"var(--color-error)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:"This works, but try adding a badge, icon, or tooltip to one tab — you can't without modifying the Tabs component's internals."})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"The Insight: Separated Subtrees"}),e.jsxs("p",{children:["Ryan Florence's key insight: split ",e.jsx("strong",{children:"navigation"})," and ",e.jsx("strong",{children:"content"})," into separate subtrees that share state through Context. The consumer owns the JSX — you own the behavior:"]}),e.jsx("pre",{children:e.jsx("code",{children:`<Tabs>
  <TabList>           {/* Navigation subtree */}
    <Tab>Profile</Tab>
    <Tab>Settings</Tab>
  </TabList>
  <TabPanels>         {/* Content subtree */}
    <TabPanel>Profile content...</TabPanel>
    <TabPanel>Settings content...</TabPanel>
  </TabPanels>
</Tabs>

// Now adding an icon is just JSX:
<Tab>💳 Billing</Tab>

// Wrapping a tab in a tooltip? Just wrap it:
<Tooltip text="Account settings">
  <Tab>Settings</Tab>
</Tooltip>`})}),e.jsxs("div",{style:{marginTop:"var(--space-4)",padding:"var(--space-4)",background:"var(--color-info)",color:"white",borderRadius:"var(--radius-lg)"},children:[e.jsx("strong",{children:"How is this different from the Accordion (kata #22)?"}),e.jsxs("ul",{style:{marginTop:"var(--space-2)",paddingLeft:"var(--space-5)"},children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Accordion:"})," nested structure — each ",e.jsx("code",{children:"<AccordionItem>"})," wraps its header + panel together"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Tabs:"})," separated subtrees — ",e.jsx("code",{children:"<TabList>"})," and ",e.jsx("code",{children:"<TabPanels>"})," are siblings, not parent-child"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Accordion:"})," explicit ",e.jsx("code",{children:"index={0}"})," prop on each item"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Tabs:"})," implicit indexing — children auto-register based on render order"]})]})]}),e.jsxs("div",{style:{marginTop:"var(--space-4)",padding:"var(--space-4)",background:"var(--bg-secondary)",borderRadius:"var(--radius-lg)",border:"1px solid var(--border-color)"},children:[e.jsx("strong",{children:"How is this different from Children as Data (kata #28)?"}),e.jsxs("p",{style:{marginTop:"var(--space-2)",fontSize:"var(--font-size-sm)"},children:["The Children as Data approach uses ",e.jsx("code",{children:"React.Children.forEach"})," to read children's props. That's fragile — wrapping a child in a Fragment, HOC, or conditional breaks it. The compound component approach uses Context, which works through any number of wrapper layers."]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Building It Step by Step"}),e.jsx("h3",{style:{marginTop:"var(--space-6)"},children:"Step 1: TabsContext"}),e.jsx("p",{children:"The root context holds the active tab index and a setter. Every descendant can read which tab is active and switch tabs:"}),e.jsx("pre",{children:e.jsx("code",{children:`interface TabsContextValue {
  activeIndex: number
  setActiveIndex: (index: number) => void
  tabsId: string   // for ARIA id generation
}

const TabsContext = createContext<TabsContextValue | null>(null)`})}),e.jsx("h3",{style:{marginTop:"var(--space-6)"},children:"Step 2: Tabs root (controlled + uncontrolled)"}),e.jsxs("p",{children:["The ",e.jsx("code",{children:"Tabs"})," component supports both modes — if ",e.jsx("code",{children:"index"})," is provided, it's controlled; otherwise it manages its own state with ",e.jsx("code",{children:"defaultIndex"}),":"]}),e.jsx("pre",{children:e.jsx("code",{children:`function Tabs({ children, defaultIndex = 0, index, onChange }) {
  const [internalIndex, setInternalIndex] = useState(defaultIndex)
  const isControlled = index !== undefined
  const activeIndex = isControlled ? index : internalIndex

  const setActiveIndex = (newIndex: number) => {
    if (!isControlled) setInternalIndex(newIndex)
    onChange?.(newIndex)
  }

  return (
    <TabsContext.Provider value={{ activeIndex, setActiveIndex, tabsId }}>
      {children}
    </TabsContext.Provider>
  )
}`})}),e.jsx("h3",{style:{marginTop:"var(--space-6)"},children:"Step 3: Implicit index registration"}),e.jsxs("p",{children:["This is the key technique. ",e.jsx("code",{children:"TabList"})," provides a ",e.jsx("code",{children:"register()"})," function via a separate context. Each ",e.jsx("code",{children:"Tab"})," calls ",e.jsx("code",{children:"register()"})," during render to get its index. A ref-based counter ensures sequential assignment:"]}),e.jsx("pre",{children:e.jsx("code",{children:`function TabList({ children }) {
  const counterRef = useRef(0)
  counterRef.current = 0   // reset every render
  const register = useCallback(() => counterRef.current++, [])

  return (
    <TabListRegistry.Provider value={{ register }}>
      <div role="tablist">{children}</div>
    </TabListRegistry.Provider>
  )
}

function Tab({ children }) {
  const { activeIndex, setActiveIndex } = useTabsContext()
  const registry = useContext(TabListRegistry)

  // Register once — get a stable index based on render order
  const indexRef = useRef(-1)
  if (indexRef.current === -1) indexRef.current = registry.register()
  const index = indexRef.current

  const isActive = index === activeIndex
  return (
    <button role="tab" onClick={() => setActiveIndex(index)}>
      {children}
    </button>
  )
}`})}),e.jsxs("p",{style:{marginTop:"var(--space-3)",fontSize:"var(--font-size-sm)",color:"var(--text-tertiary)"},children:[e.jsx("strong",{children:"Why does this work?"})," React renders children in order. The first ",e.jsx("code",{children:"<Tab>"})," calls"," ",e.jsx("code",{children:"register()"})," first and gets index 0, the second gets 1, etc. ",e.jsx("code",{children:"TabPanels"})," uses the same pattern so panel indices match tab indices."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-6)",border:"2px solid var(--color-success)"},children:[e.jsx("h3",{style:{marginBottom:"var(--space-4)",color:"var(--color-success)"},children:"Compound Tabs Demo"}),e.jsx(k,{}),e.jsxs("p",{style:{color:"var(--color-success)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:["No ",e.jsx("code",{children:"index"})," props anywhere — tabs register themselves automatically!"]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Controlled vs Uncontrolled Mode"}),e.jsxs("p",{children:["The same pattern used by native ",e.jsx("code",{children:"<input>"})," elements (",e.jsx("code",{children:"value"})," vs"," ",e.jsx("code",{children:"defaultValue"}),"). The component detects which mode based on whether ",e.jsx("code",{children:"index"})," is provided:"]}),e.jsx("pre",{children:e.jsx("code",{children:`// Uncontrolled — component manages its own state
<Tabs defaultIndex={0}>
  ...
</Tabs>

// Controlled — parent owns the state
const [activeTab, setActiveTab] = useState(0)
<Tabs index={activeTab} onChange={setActiveTab}>
  ...
</Tabs>

// Internal detection:
const isControlled = index !== undefined
const activeIndex = isControlled ? index : internalIndex`})}),e.jsx("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--text-tertiary)",marginTop:"var(--space-3)"},children:"See kata #25 (Controlled vs Uncontrolled) for the general pattern."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)",border:"2px solid var(--color-primary-500)"},children:[e.jsx("h3",{style:{marginBottom:"var(--space-4)",color:"var(--color-primary-500)"},children:"Controlled Demo"}),e.jsx(S,{})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Accessibility: WAI-ARIA Tabs Pattern"}),e.jsxs("p",{children:["The WAI-ARIA ",e.jsx("a",{href:"https://www.w3.org/WAI/ARIA/apg/patterns/tabs/",target:"_blank",rel:"noopener noreferrer",children:"Tabs pattern"})," defines specific roles and keyboard behavior. Here's what each component adds:"]}),e.jsx("pre",{children:e.jsx("code",{children:`// TabList → role="tablist"
<div role="tablist" onKeyDown={handleKeyDown}>

// Tab → role="tab" + ARIA attributes
<button
  role="tab"
  id={\`tabs-\${tabsId}-tab-\${index}\`}
  aria-selected={isActive}
  aria-controls={\`tabs-\${tabsId}-panel-\${index}\`}
  tabIndex={isActive ? 0 : -1}   // roving tabindex
>

// TabPanel → role="tabpanel" + ARIA attributes
<div
  role="tabpanel"
  id={\`tabs-\${tabsId}-panel-\${index}\`}
  aria-labelledby={\`tabs-\${tabsId}-tab-\${index}\`}
>`})}),e.jsx("h3",{style:{marginTop:"var(--space-6)"},children:"Keyboard Navigation"}),e.jsxs("p",{children:["Arrow keys move between tabs, Home/End jump to first/last. Focus follows the active tab (roving ",e.jsx("code",{children:"tabIndex"}),"):"]}),e.jsx("pre",{children:e.jsx("code",{children:`const handleKeyDown = (e: KeyboardEvent) => {
  const count = tabs.length
  switch (e.key) {
    case 'ArrowRight':
      setActiveIndex((activeIndex + 1) % count)    // wrap around
      break
    case 'ArrowLeft':
      setActiveIndex((activeIndex - 1 + count) % count)
      break
    case 'Home':
      setActiveIndex(0)
      break
    case 'End':
      setActiveIndex(count - 1)
      break
  }
  tabs[nextIndex]?.focus()  // move focus to the new active tab
}`})}),e.jsx("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--text-tertiary)",marginTop:"var(--space-3)"},children:"Try it in the demo above — click a tab, then use Arrow keys. See katas #34 (ARIA Fundamentals) and #35 (Keyboard Navigation) for deeper coverage."})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"When NOT to Use Compound Components"}),e.jsx("p",{children:"Compound components are powerful but not always the right choice:"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-secondary)",borderRadius:"var(--radius-lg)",border:"2px solid var(--color-success)"},children:[e.jsx("h3",{style:{color:"var(--color-success)"},children:"Use compound components when:"}),e.jsxs("ul",{style:{fontSize:"var(--font-size-sm)",paddingLeft:"var(--space-5)"},children:[e.jsx("li",{children:"The component is reused in multiple places"}),e.jsx("li",{children:"Consumers need to customize individual sub-parts"}),e.jsx("li",{children:"The API surface would otherwise explode with config props"}),e.jsx("li",{children:"Layout flexibility matters (tabs could be vertical, bottom-aligned, etc.)"})]})]}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-secondary)",borderRadius:"var(--radius-lg)",border:"2px solid var(--color-error)"},children:[e.jsx("h3",{style:{color:"var(--color-error)"},children:"Skip it when:"}),e.jsxs("ul",{style:{fontSize:"var(--font-size-sm)",paddingLeft:"var(--space-5)"},children:[e.jsx("li",{children:"Tabs are a fixed set that never changes — just use a simple config array"}),e.jsx("li",{children:"Tabs are added/removed dynamically (implicit indexing shifts!) — use explicit IDs"}),e.jsx("li",{children:"It's a one-off component that won't be reused — over-engineering"}),e.jsx("li",{children:"The component only has 2-3 props — no API explosion to solve"})]})]})]}),e.jsxs("div",{style:{marginTop:"var(--space-4)",padding:"var(--space-4)",background:"var(--color-warning, #f59e0b)",color:"white",borderRadius:"var(--radius-lg)"},children:[e.jsx("strong",{children:"Implicit indexing caveat:"})," The render-order registration relies on children rendering in a stable order. If you conditionally render tabs (",e.jsx("code",{children:"show && <Tab>...</Tab>"}),"), the indices shift and tabs/panels get mismatched. For dynamic tabs, use explicit string IDs instead of auto-incrementing indices."]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Separated subtrees:"})," TabList (navigation) and TabPanels (content) are siblings that share state via Context — not nested like Accordion"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Implicit indexing:"})," Children auto-register via a ref-based counter during render — no ",e.jsx("code",{children:"index"})," props needed"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Composable JSX:"})," Consumers can add icons, badges, tooltips, or any wrapper around individual tabs without modifying the component"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Controlled + uncontrolled:"})," Support both ",e.jsx("code",{children:"defaultIndex"})," (internal state) and ",e.jsx("code",{children:"index"})," + ",e.jsx("code",{children:"onChange"})," (parent-controlled)"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Accessibility built in:"})," ARIA roles (",e.jsx("code",{children:"tablist"}),", ",e.jsx("code",{children:"tab"}),", ",e.jsx("code",{children:"tabpanel"}),"), ",e.jsx("code",{children:"aria-selected"}),", and keyboard navigation are part of the component, not an afterthought"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not always the answer:"})," Simple config-driven tabs are fine for fixed, non-reusable UIs. Use compound components when flexibility matters"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"This is how libraries work:"})," Radix UI, Reach UI, and Headless UI all use this exact pattern for their Tab components"]})]})]})]})})}export{$ as default,j as playgroundConfig};
//# sourceMappingURL=CompoundComponentsTabs-DkUkS_PN.js.map
