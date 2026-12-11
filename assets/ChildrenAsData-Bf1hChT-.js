import{r as s,j as e}from"./react-vendor-olMRkPl8.js";import{L as p}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const h=`import { useState, ReactNode, Children, isValidElement } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundConfig } from '@components/playground'\r
import sourceCode from './ChildrenAsData.tsx?raw'\r
\r
export const playgroundConfig: PlaygroundConfig = {\r
    files: [\r
        {\r
            name: 'App.tsx',\r
            language: 'tsx',\r
            code: \`import { useState, ReactNode, Children, isValidElement } from 'react'\r
\r
// --- Tab.Panel: a "data" component ---\r
// This component never renders itself directly.\r
// The parent (Tabs) reads its props to build the UI.\r
\r
interface TabPanelProps {\r
    label: string\r
    children: ReactNode\r
}\r
\r
function TabPanel({ children }: TabPanelProps) {\r
    // This component's render output is used by the parent.\r
    // It only renders when the parent decides to show it.\r
    return <>{children}</>\r
}\r
\r
// --- Tabs: parent that reads children as data ---\r
\r
interface TabsProps {\r
    children: ReactNode\r
    defaultIndex?: number\r
}\r
\r
function Tabs({ children, defaultIndex = 0 }: TabsProps) {\r
    const [activeIndex, setActiveIndex] = useState(defaultIndex)\r
\r
    // Extract tab data from children's props\r
    const tabs: { label: string; content: ReactNode }[] = []\r
\r
    Children.forEach(children, (child) => {\r
        if (isValidElement(child) && child.type === TabPanel) {\r
            const props = child.props as TabPanelProps\r
            tabs.push({\r
                label: props.label,\r
                content: props.children,\r
            })\r
        }\r
    })\r
\r
    return (\r
        <div style={{ fontFamily: 'sans-serif' }}>\r
            {/* Tab headers - built from children's "label" props */}\r
            <div style={{ display: 'flex', borderBottom: '2px solid #eee' }}>\r
                {tabs.map((tab, index) => (\r
                    <button\r
                        key={index}\r
                        onClick={() => setActiveIndex(index)}\r
                        style={{\r
                            padding: '10px 20px',\r
                            background: 'transparent',\r
                            border: 'none',\r
                            borderBottom: activeIndex === index\r
                                ? '2px solid #4361ee'\r
                                : '2px solid transparent',\r
                            marginBottom: -2,\r
                            cursor: 'pointer',\r
                            fontWeight: activeIndex === index ? 700 : 400,\r
                            color: activeIndex === index ? '#4361ee' : '#666',\r
                            fontSize: 14,\r
                        }}\r
                    >\r
                        {tab.label}\r
                    </button>\r
                ))}\r
            </div>\r
\r
            {/* Tab content - rendered based on active index */}\r
            <div style={{ padding: 20 }}>\r
                {tabs[activeIndex]?.content}\r
            </div>\r
        </div>\r
    )\r
}\r
\r
// --- Demo App ---\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Children as Data: Tabs</h2>\r
\r
            <Tabs defaultIndex={0}>\r
                <TabPanel label="Profile">\r
                    <h3>User Profile</h3>\r
                    <p>Name: Jane Doe</p>\r
                    <p>Role: Software Engineer</p>\r
                    <p>Location: San Francisco, CA</p>\r
                </TabPanel>\r
                <TabPanel label="Settings">\r
                    <h3>Account Settings</h3>\r
                    <label style={{ display: 'block', marginBottom: 12 }}>\r
                        <input type="checkbox" defaultChecked /> Email notifications\r
                    </label>\r
                    <label style={{ display: 'block', marginBottom: 12 }}>\r
                        <input type="checkbox" /> Dark mode\r
                    </label>\r
                    <label style={{ display: 'block' }}>\r
                        <input type="checkbox" defaultChecked /> Two-factor authentication\r
                    </label>\r
                </TabPanel>\r
                <TabPanel label="Activity">\r
                    <h3>Recent Activity</h3>\r
                    <ul>\r
                        <li>Pushed 3 commits to main (2h ago)</li>\r
                        <li>Opened PR #142 (5h ago)</li>\r
                        <li>Reviewed PR #139 (1d ago)</li>\r
                        <li>Created issue #201 (2d ago)</li>\r
                    </ul>\r
                </TabPanel>\r
            </Tabs>\r
        </div>\r
    )\r
}\r
\`,\r
        },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 400,\r
}\r
\r
// --- Tab.Panel component for lesson demo ---\r
\r
interface TabPanelProps {\r
    label: string\r
    children: ReactNode\r
}\r
\r
function TabPanel({ children }: TabPanelProps) {\r
    return <>{children}</>\r
}\r
\r
// --- Tabs component that reads children as data ---\r
\r
interface TabsProps {\r
    children: ReactNode\r
    defaultIndex?: number\r
}\r
\r
function DemoTabs({ children, defaultIndex = 0 }: TabsProps) {\r
    const [activeIndex, setActiveIndex] = useState(defaultIndex)\r
\r
    const tabs: { label: string; content: ReactNode }[] = []\r
\r
    Children.forEach(children, (child) => {\r
        if (isValidElement(child) && child.type === TabPanel) {\r
            const props = child.props as TabPanelProps\r
            tabs.push({\r
                label: props.label,\r
                content: props.children,\r
            })\r
        }\r
    })\r
\r
    return (\r
        <div>\r
            <div style={{ display: 'flex', borderBottom: '2px solid var(--border-color)' }}>\r
                {tabs.map((tab, index) => (\r
                    <button\r
                        key={index}\r
                        onClick={() => setActiveIndex(index)}\r
                        style={{\r
                            padding: 'var(--space-3) var(--space-5)',\r
                            background: 'transparent',\r
                            border: 'none',\r
                            borderBottom: activeIndex === index\r
                                ? '2px solid var(--color-primary-500)'\r
                                : '2px solid transparent',\r
                            marginBottom: -2,\r
                            cursor: 'pointer',\r
                            fontWeight: activeIndex === index ? 700 : 400,\r
                            color: activeIndex === index ? 'var(--color-primary-600)' : 'var(--text-secondary)',\r
                            fontSize: 'var(--font-size-base)',\r
                        }}\r
                    >\r
                        {tab.label}\r
                    </button>\r
                ))}\r
            </div>\r
            <div style={{ padding: 'var(--space-5)' }}>\r
                {tabs[activeIndex]?.content}\r
            </div>\r
        </div>\r
    )\r
}\r
\r
export default function ChildrenAsData() {\r
    const [showCode, setShowCode] = useState(false)\r
\r
    return (\r
        <LessonLayout title="Children as Data" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>\r
            <div>\r
            <p>\r
                In most React components, <code>children</code> is rendered directly into the DOM.\r
                But in the "Children as Data" pattern, the parent component <em>inspects</em> its\r
                children to extract metadata (like labels or titles), then uses that data to build\r
                its own UI. The children serve as a declarative configuration rather than direct\r
                render output.\r
            </p>\r
\r
            {/* Section 1: What is Children as Data? */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>What is Children as Data?</h2>\r
                <p>\r
                    Instead of rendering children directly, the parent reads each child's props\r
                    to understand <em>what</em> the children represent. The parent then decides\r
                    how and where to render the information.\r
                </p>\r
\r
                <pre>\r
                    <code>{\`// The consumer writes this declarative API:\r
<Tabs>\r
    <Tab.Panel label="Profile">\r
        <ProfileContent />\r
    </Tab.Panel>\r
    <Tab.Panel label="Settings">\r
        <SettingsContent />\r
    </Tab.Panel>\r
</Tabs>\r
\r
// But the Tabs parent reads the "label" prop from each child\r
// and renders tab headers itself — children are data, not output.\`}</code>\r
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
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>The Core Idea</h3>\r
                    <p style={{ color: 'white' }}>\r
                        Children define <strong>what</strong> exists (a tab with a label and content).\r
                        The parent decides <strong>how</strong> to present it (render tab buttons in a\r
                        header bar, show only the active panel). This creates a clean, declarative API\r
                        where the markup structure matches the mental model.\r
                    </p>\r
                </div>\r
            </section>\r
\r
            {/* Section 2: Use Case - Tab Component */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Use Case: Tab Component</h2>\r
                <p>\r
                    The most common example is a Tabs component. Each <code>Tab.Panel</code> child\r
                    carries a <code>label</code> prop. The parent reads these labels to render tab\r
                    headers, then conditionally shows only the active panel's content.\r
                </p>\r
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
                            background: 'var(--surface-primary)',\r
                            borderRadius: 'var(--radius-lg)',\r
                        }}\r
                    >\r
                        <h3 style={{ color: 'var(--on-surface-primary)' }}>Consumer API</h3>\r
                        <pre style={{ background: 'transparent', fontSize: 'var(--font-size-sm)' }}>\r
                            <code>{\`<Tabs>\r
  <Tab.Panel label="Profile">\r
    <ProfilePage />\r
  </Tab.Panel>\r
  <Tab.Panel label="Settings">\r
    <SettingsPage />\r
  </Tab.Panel>\r
</Tabs>\`}</code>\r
                        </pre>\r
                        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>\r
                            Clean and declarative. Each panel declares its own label.\r
                        </p>\r
                    </div>\r
                    <div\r
                        style={{\r
                            padding: 'var(--space-4)',\r
                            background: 'var(--surface-accent)',\r
                            borderRadius: 'var(--radius-lg)',\r
                        }}\r
                    >\r
                        <h3 style={{ color: 'var(--on-surface-accent)' }}>Alternative (Config Array)</h3>\r
                        <pre style={{ background: 'transparent', fontSize: 'var(--font-size-sm)' }}>\r
                            <code>{\`<Tabs tabs={[\r
  {\r
    label: "Profile",\r
    content: <ProfilePage />\r
  },\r
  {\r
    label: "Settings",\r
    content: <SettingsPage />\r
  },\r
]} />\`}</code>\r
                        </pre>\r
                        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>\r
                            Also valid, but less "React-like" and harder to compose.\r
                        </p>\r
                    </div>\r
                </div>\r
            </section>\r
\r
            {/* Section 3: Interactive Demo */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Interactive Demo</h2>\r
                <p>\r
                    This tab component is built using the Children as Data pattern. Click the tabs\r
                    to switch panels. The tab headers are generated by reading each child's <code>label</code> prop.\r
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
                    <DemoTabs defaultIndex={0}>\r
                        <TabPanel label="Profile">\r
                            <h3 style={{ marginTop: 0 }}>User Profile</h3>\r
                            <p><strong>Name:</strong> Jane Doe</p>\r
                            <p><strong>Role:</strong> Software Engineer</p>\r
                            <p><strong>Location:</strong> San Francisco, CA</p>\r
                        </TabPanel>\r
                        <TabPanel label="Settings">\r
                            <h3 style={{ marginTop: 0 }}>Account Settings</h3>\r
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>\r
                                <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer' }}>\r
                                    <input type="checkbox" defaultChecked /> Email notifications\r
                                </label>\r
                                <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer' }}>\r
                                    <input type="checkbox" /> Dark mode\r
                                </label>\r
                                <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer' }}>\r
                                    <input type="checkbox" defaultChecked /> Two-factor authentication\r
                                </label>\r
                            </div>\r
                        </TabPanel>\r
                        <TabPanel label="Activity">\r
                            <h3 style={{ marginTop: 0 }}>Recent Activity</h3>\r
                            <ul>\r
                                <li>Pushed 3 commits to main (2h ago)</li>\r
                                <li>Opened PR #142 (5h ago)</li>\r
                                <li>Reviewed PR #139 (1d ago)</li>\r
                                <li>Created issue #201 (2d ago)</li>\r
                            </ul>\r
                        </TabPanel>\r
                    </DemoTabs>\r
\r
                    <pre style={{ marginTop: 'var(--space-4)', background: 'transparent' }}>\r
                        <code>{\`// The parent reads each child's "label" prop\r
// to generate these tab headers automatically.\r
<Tabs>\r
    <TabPanel label="Profile">...</TabPanel>\r
    <TabPanel label="Settings">...</TabPanel>\r
    <TabPanel label="Activity">...</TabPanel>\r
</Tabs>\`}</code>\r
                    </pre>\r
                </div>\r
            </section>\r
\r
            {/* Section 4: Implementation */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Implementation</h2>\r
                <p>\r
                    The parent uses <code>React.Children.forEach</code> and <code>React.isValidElement</code> to\r
                    iterate over children and extract their props. It checks that each child is the\r
                    expected component type before reading its props.\r
                </p>\r
\r
                <button\r
                    onClick={() => setShowCode(!showCode)}\r
                    style={{\r
                        padding: 'var(--space-2) var(--space-4)',\r
                        background: 'var(--color-primary-500)',\r
                        color: 'white',\r
                        border: 'none',\r
                        borderRadius: 'var(--radius-md)',\r
                        cursor: 'pointer',\r
                        marginBottom: 'var(--space-4)',\r
                    }}\r
                >\r
                    {showCode ? 'Hide' : 'Show'} Full Implementation\r
                </button>\r
\r
                {showCode && (\r
                    <pre>\r
                        <code>{\`// Step 1: Define the "data" component\r
interface TabPanelProps {\r
    label: string       // Metadata the parent will read\r
    children: ReactNode // Content the parent will render\r
}\r
\r
function TabPanel({ children }: TabPanelProps) {\r
    // This component just passes through its children.\r
    // Its props (especially "label") are read by the parent.\r
    return <>{children}</>\r
}\r
\r
// Step 2: The parent reads children's props as data\r
function Tabs({ children, defaultIndex = 0 }) {\r
    const [activeIndex, setActiveIndex] = useState(defaultIndex)\r
\r
    // Extract structured data from children\r
    const tabs = []\r
\r
    Children.forEach(children, (child) => {\r
        // Type-check: only process TabPanel children\r
        if (isValidElement(child) && child.type === TabPanel) {\r
            tabs.push({\r
                label: child.props.label,     // Read metadata\r
                content: child.props.children, // Read content\r
            })\r
        }\r
    })\r
\r
    return (\r
        <div>\r
            {/* Render tab headers from extracted labels */}\r
            <div className="tab-bar">\r
                {tabs.map((tab, i) => (\r
                    <button\r
                        key={i}\r
                        onClick={() => setActiveIndex(i)}\r
                        className={i === activeIndex ? 'active' : ''}\r
                    >\r
                        {tab.label}\r
                    </button>\r
                ))}\r
            </div>\r
\r
            {/* Render only the active tab's content */}\r
            <div className="tab-content">\r
                {tabs[activeIndex]?.content}\r
            </div>\r
        </div>\r
    )\r
}\`}</code>\r
                    </pre>\r
                )}\r
\r
                <div\r
                    style={{\r
                        background: 'var(--bg-tertiary)',\r
                        padding: 'var(--space-4)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                    }}\r
                >\r
                    <h3 style={{ marginBottom: 'var(--space-3)' }}>Key API Methods</h3>\r
\r
                    <h4 style={{ marginTop: 'var(--space-3)' }}>React.Children.forEach / React.Children.map</h4>\r
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>\r
                        Safely iterates over children, handling edge cases like <code>null</code>,\r
                        <code>undefined</code>, and fragments that <code>Array.forEach</code> cannot handle.\r
                    </p>\r
\r
                    <h4 style={{ marginTop: 'var(--space-3)' }}>React.isValidElement(child)</h4>\r
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>\r
                        Type guard that confirms a child is a React element (not a string, number, or null)\r
                        before accessing its <code>props</code> and <code>type</code>.\r
                    </p>\r
\r
                    <h4 style={{ marginTop: 'var(--space-3)' }}>child.type === TabPanel</h4>\r
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>\r
                        Compares the child's component reference to ensure you only process\r
                        the expected children. This filtering step is essential for robustness.\r
                    </p>\r
                </div>\r
            </section>\r
\r
            {/* Section 5: Caveats and Alternatives */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Caveats and Alternatives</h2>\r
\r
                <div\r
                    style={{\r
                        background: 'var(--surface-accent)',\r
                        padding: 'var(--space-4)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                    }}\r
                >\r
                    <h3 style={{ marginBottom: 'var(--space-3)' }}>Legacy API Warning</h3>\r
                    <p>\r
                        The <code>React.Children</code> API is considered a legacy pattern by the React team.\r
                        It works, but it has limitations:\r
                    </p>\r
                    <ul style={{ marginTop: 'var(--space-2)' }}>\r
                        <li style={{ marginBottom: 'var(--space-2)' }}>\r
                            <strong>Fragile to wrapping</strong> - If a child is wrapped in a fragment or\r
                            higher-order component, the parent cannot see through the wrapper\r
                        </li>\r
                        <li style={{ marginBottom: 'var(--space-2)' }}>\r
                            <strong>Tight coupling</strong> - The parent must know the exact child component\r
                            type, creating an implicit contract\r
                        </li>\r
                        <li>\r
                            <strong>Not composable</strong> - Adding a wrapper around a TabPanel breaks\r
                            the parent's ability to read its props\r
                        </li>\r
                    </ul>\r
                </div>\r
\r
                <div\r
                    style={{\r
                        background: 'var(--surface-primary)',\r
                        padding: 'var(--space-4)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                    }}\r
                >\r
                    <h3 style={{ marginBottom: 'var(--space-3)' }}>Alternatives</h3>\r
\r
                    <h4>1. Array of Objects (Data-Driven)</h4>\r
                    <pre style={{ background: 'transparent' }}>\r
                        <code>{\`const tabs = [\r
    { label: "Profile", content: <Profile /> },\r
    { label: "Settings", content: <Settings /> },\r
]\r
<Tabs tabs={tabs} />\`}</code>\r
                    </pre>\r
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>\r
                        More explicit, easier to type-check, and no need for <code>React.Children</code>.\r
                    </p>\r
\r
                    <h4 style={{ marginTop: 'var(--space-3)' }}>2. Compound Components with Context</h4>\r
                    <pre style={{ background: 'transparent' }}>\r
                        <code>{\`<Tabs>\r
    <Tabs.List>\r
        <Tabs.Trigger>Profile</Tabs.Trigger>\r
        <Tabs.Trigger>Settings</Tabs.Trigger>\r
    </Tabs.List>\r
    <Tabs.Panel>...</Tabs.Panel>\r
    <Tabs.Panel>...</Tabs.Panel>\r
</Tabs>\`}</code>\r
                    </pre>\r
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>\r
                        Used by Radix UI. More verbose but fully composable and extensible.\r
                    </p>\r
                </div>\r
            </section>\r
\r
            {/* Key Takeaways */}\r
            <section>\r
                <h2>Key Takeaways</h2>\r
                <ul>\r
                    <li>\r
                        Children as Data means the parent inspects children's props to extract\r
                        metadata instead of rendering children directly\r
                    </li>\r
                    <li>\r
                        Use <code>React.Children.forEach</code> and <code>isValidElement</code> to\r
                        safely iterate and type-check children\r
                    </li>\r
                    <li>\r
                        Common use case: Tabs where children define panels with labels that the\r
                        parent renders as tab headers\r
                    </li>\r
                    <li>\r
                        The <code>React.Children</code> API is considered legacy; consider using\r
                        arrays of objects or compound components as alternatives\r
                    </li>\r
                    <li>\r
                        This pattern creates a declarative API that matches the developer's mental\r
                        model but is fragile to wrapping and composition\r
                    </li>\r
                    <li>\r
                        Best for internal components where you control the consumer; use compound\r
                        components for public APIs\r
                    </li>\r
                </ul>\r
            </section>\r
            </div>\r
        </LessonLayout>\r
    )\r
}\r
`,b={files:[{name:"App.tsx",language:"tsx",code:`import { useState, ReactNode, Children, isValidElement } from 'react'

// --- Tab.Panel: a "data" component ---
// This component never renders itself directly.
// The parent (Tabs) reads its props to build the UI.

interface TabPanelProps {
    label: string
    children: ReactNode
}

function TabPanel({ children }: TabPanelProps) {
    // This component's render output is used by the parent.
    // It only renders when the parent decides to show it.
    return <>{children}</>
}

// --- Tabs: parent that reads children as data ---

interface TabsProps {
    children: ReactNode
    defaultIndex?: number
}

function Tabs({ children, defaultIndex = 0 }: TabsProps) {
    const [activeIndex, setActiveIndex] = useState(defaultIndex)

    // Extract tab data from children's props
    const tabs: { label: string; content: ReactNode }[] = []

    Children.forEach(children, (child) => {
        if (isValidElement(child) && child.type === TabPanel) {
            const props = child.props as TabPanelProps
            tabs.push({
                label: props.label,
                content: props.children,
            })
        }
    })

    return (
        <div style={{ fontFamily: 'sans-serif' }}>
            {/* Tab headers - built from children's "label" props */}
            <div style={{ display: 'flex', borderBottom: '2px solid #eee' }}>
                {tabs.map((tab, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        style={{
                            padding: '10px 20px',
                            background: 'transparent',
                            border: 'none',
                            borderBottom: activeIndex === index
                                ? '2px solid #4361ee'
                                : '2px solid transparent',
                            marginBottom: -2,
                            cursor: 'pointer',
                            fontWeight: activeIndex === index ? 700 : 400,
                            color: activeIndex === index ? '#4361ee' : '#666',
                            fontSize: 14,
                        }}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab content - rendered based on active index */}
            <div style={{ padding: 20 }}>
                {tabs[activeIndex]?.content}
            </div>
        </div>
    )
}

// --- Demo App ---

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Children as Data: Tabs</h2>

            <Tabs defaultIndex={0}>
                <TabPanel label="Profile">
                    <h3>User Profile</h3>
                    <p>Name: Jane Doe</p>
                    <p>Role: Software Engineer</p>
                    <p>Location: San Francisco, CA</p>
                </TabPanel>
                <TabPanel label="Settings">
                    <h3>Account Settings</h3>
                    <label style={{ display: 'block', marginBottom: 12 }}>
                        <input type="checkbox" defaultChecked /> Email notifications
                    </label>
                    <label style={{ display: 'block', marginBottom: 12 }}>
                        <input type="checkbox" /> Dark mode
                    </label>
                    <label style={{ display: 'block' }}>
                        <input type="checkbox" defaultChecked /> Two-factor authentication
                    </label>
                </TabPanel>
                <TabPanel label="Activity">
                    <h3>Recent Activity</h3>
                    <ul>
                        <li>Pushed 3 commits to main (2h ago)</li>
                        <li>Opened PR #142 (5h ago)</li>
                        <li>Reviewed PR #139 (1d ago)</li>
                        <li>Created issue #201 (2d ago)</li>
                    </ul>
                </TabPanel>
            </Tabs>
        </div>
    )
}
`}],entryFile:"App.tsx",height:400};function i({children:a}){return e.jsx(e.Fragment,{children:a})}function m({children:a,defaultIndex:o=0}){var d;const[n,c]=s.useState(o),l=[];return s.Children.forEach(a,t=>{if(s.isValidElement(t)&&t.type===i){const r=t.props;l.push({label:r.label,content:r.children})}}),e.jsxs("div",{children:[e.jsx("div",{style:{display:"flex",borderBottom:"2px solid var(--border-color)"},children:l.map((t,r)=>e.jsx("button",{onClick:()=>c(r),style:{padding:"var(--space-3) var(--space-5)",background:"transparent",border:"none",borderBottom:n===r?"2px solid var(--color-primary-500)":"2px solid transparent",marginBottom:-2,cursor:"pointer",fontWeight:n===r?700:400,color:n===r?"var(--color-primary-600)":"var(--text-secondary)",fontSize:"var(--font-size-base)"},children:t.label},r))}),e.jsx("div",{style:{padding:"var(--space-5)"},children:(d=l[n])==null?void 0:d.content})]})}function x(){const[a,o]=s.useState(!1);return e.jsx(p,{title:"Children as Data",playgroundConfig:b,sourceCode:h,children:e.jsxs("div",{children:[e.jsxs("p",{children:["In most React components, ",e.jsx("code",{children:"children"}),' is rendered directly into the DOM. But in the "Children as Data" pattern, the parent component ',e.jsx("em",{children:"inspects"})," its children to extract metadata (like labels or titles), then uses that data to build its own UI. The children serve as a declarative configuration rather than direct render output."]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What is Children as Data?"}),e.jsxs("p",{children:["Instead of rendering children directly, the parent reads each child's props to understand ",e.jsx("em",{children:"what"})," the children represent. The parent then decides how and where to render the information."]}),e.jsx("pre",{children:e.jsx("code",{children:`// The consumer writes this declarative API:
<Tabs>
    <Tab.Panel label="Profile">
        <ProfileContent />
    </Tab.Panel>
    <Tab.Panel label="Settings">
        <SettingsContent />
    </Tab.Panel>
</Tabs>

// But the Tabs parent reads the "label" prop from each child
// and renders tab headers itself — children are data, not output.`})}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"The Core Idea"}),e.jsxs("p",{style:{color:"white"},children:["Children define ",e.jsx("strong",{children:"what"})," exists (a tab with a label and content). The parent decides ",e.jsx("strong",{children:"how"})," to present it (render tab buttons in a header bar, show only the active panel). This creates a clean, declarative API where the markup structure matches the mental model."]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Use Case: Tab Component"}),e.jsxs("p",{children:["The most common example is a Tabs component. Each ",e.jsx("code",{children:"Tab.Panel"})," child carries a ",e.jsx("code",{children:"label"})," prop. The parent reads these labels to render tab headers, then conditionally shows only the active panel's content."]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{style:{color:"var(--on-surface-primary)"},children:"Consumer API"}),e.jsx("pre",{style:{background:"transparent",fontSize:"var(--font-size-sm)"},children:e.jsx("code",{children:`<Tabs>
  <Tab.Panel label="Profile">
    <ProfilePage />
  </Tab.Panel>
  <Tab.Panel label="Settings">
    <SettingsPage />
  </Tab.Panel>
</Tabs>`})}),e.jsx("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--text-secondary)"},children:"Clean and declarative. Each panel declares its own label."})]}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{style:{color:"var(--on-surface-accent)"},children:"Alternative (Config Array)"}),e.jsx("pre",{style:{background:"transparent",fontSize:"var(--font-size-sm)"},children:e.jsx("code",{children:`<Tabs tabs={[
  {
    label: "Profile",
    content: <ProfilePage />
  },
  {
    label: "Settings",
    content: <SettingsPage />
  },
]} />`})}),e.jsx("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--text-secondary)"},children:'Also valid, but less "React-like" and harder to compose.'})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Interactive Demo"}),e.jsxs("p",{children:["This tab component is built using the Children as Data pattern. Click the tabs to switch panels. The tab headers are generated by reading each child's ",e.jsx("code",{children:"label"})," prop."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsxs(m,{defaultIndex:0,children:[e.jsxs(i,{label:"Profile",children:[e.jsx("h3",{style:{marginTop:0},children:"User Profile"}),e.jsxs("p",{children:[e.jsx("strong",{children:"Name:"})," Jane Doe"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Role:"})," Software Engineer"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Location:"})," San Francisco, CA"]})]}),e.jsxs(i,{label:"Settings",children:[e.jsx("h3",{style:{marginTop:0},children:"Account Settings"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-3)"},children:[e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"var(--space-2)",cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",defaultChecked:!0})," Email notifications"]}),e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"var(--space-2)",cursor:"pointer"},children:[e.jsx("input",{type:"checkbox"})," Dark mode"]}),e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"var(--space-2)",cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",defaultChecked:!0})," Two-factor authentication"]})]})]}),e.jsxs(i,{label:"Activity",children:[e.jsx("h3",{style:{marginTop:0},children:"Recent Activity"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Pushed 3 commits to main (2h ago)"}),e.jsx("li",{children:"Opened PR #142 (5h ago)"}),e.jsx("li",{children:"Reviewed PR #139 (1d ago)"}),e.jsx("li",{children:"Created issue #201 (2d ago)"})]})]})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)",background:"transparent"},children:e.jsx("code",{children:`// The parent reads each child's "label" prop
// to generate these tab headers automatically.
<Tabs>
    <TabPanel label="Profile">...</TabPanel>
    <TabPanel label="Settings">...</TabPanel>
    <TabPanel label="Activity">...</TabPanel>
</Tabs>`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Implementation"}),e.jsxs("p",{children:["The parent uses ",e.jsx("code",{children:"React.Children.forEach"})," and ",e.jsx("code",{children:"React.isValidElement"})," to iterate over children and extract their props. It checks that each child is the expected component type before reading its props."]}),e.jsxs("button",{onClick:()=>o(!a),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:[a?"Hide":"Show"," Full Implementation"]}),a&&e.jsx("pre",{children:e.jsx("code",{children:`// Step 1: Define the "data" component
interface TabPanelProps {
    label: string       // Metadata the parent will read
    children: ReactNode // Content the parent will render
}

function TabPanel({ children }: TabPanelProps) {
    // This component just passes through its children.
    // Its props (especially "label") are read by the parent.
    return <>{children}</>
}

// Step 2: The parent reads children's props as data
function Tabs({ children, defaultIndex = 0 }) {
    const [activeIndex, setActiveIndex] = useState(defaultIndex)

    // Extract structured data from children
    const tabs = []

    Children.forEach(children, (child) => {
        // Type-check: only process TabPanel children
        if (isValidElement(child) && child.type === TabPanel) {
            tabs.push({
                label: child.props.label,     // Read metadata
                content: child.props.children, // Read content
            })
        }
    })

    return (
        <div>
            {/* Render tab headers from extracted labels */}
            <div className="tab-bar">
                {tabs.map((tab, i) => (
                    <button
                        key={i}
                        onClick={() => setActiveIndex(i)}
                        className={i === activeIndex ? 'active' : ''}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Render only the active tab's content */}
            <div className="tab-content">
                {tabs[activeIndex]?.content}
            </div>
        </div>
    )
}`})}),e.jsxs("div",{style:{background:"var(--bg-tertiary)",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{marginBottom:"var(--space-3)"},children:"Key API Methods"}),e.jsx("h4",{style:{marginTop:"var(--space-3)"},children:"React.Children.forEach / React.Children.map"}),e.jsxs("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--text-secondary)"},children:["Safely iterates over children, handling edge cases like ",e.jsx("code",{children:"null"}),",",e.jsx("code",{children:"undefined"}),", and fragments that ",e.jsx("code",{children:"Array.forEach"})," cannot handle."]}),e.jsx("h4",{style:{marginTop:"var(--space-3)"},children:"React.isValidElement(child)"}),e.jsxs("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--text-secondary)"},children:["Type guard that confirms a child is a React element (not a string, number, or null) before accessing its ",e.jsx("code",{children:"props"})," and ",e.jsx("code",{children:"type"}),"."]}),e.jsx("h4",{style:{marginTop:"var(--space-3)"},children:"child.type === TabPanel"}),e.jsx("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--text-secondary)"},children:"Compares the child's component reference to ensure you only process the expected children. This filtering step is essential for robustness."})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Caveats and Alternatives"}),e.jsxs("div",{style:{background:"var(--surface-accent)",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{marginBottom:"var(--space-3)"},children:"Legacy API Warning"}),e.jsxs("p",{children:["The ",e.jsx("code",{children:"React.Children"})," API is considered a legacy pattern by the React team. It works, but it has limitations:"]}),e.jsxs("ul",{style:{marginTop:"var(--space-2)"},children:[e.jsxs("li",{style:{marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Fragile to wrapping"})," - If a child is wrapped in a fragment or higher-order component, the parent cannot see through the wrapper"]}),e.jsxs("li",{style:{marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Tight coupling"})," - The parent must know the exact child component type, creating an implicit contract"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not composable"})," - Adding a wrapper around a TabPanel breaks the parent's ability to read its props"]})]})]}),e.jsxs("div",{style:{background:"var(--surface-primary)",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{marginBottom:"var(--space-3)"},children:"Alternatives"}),e.jsx("h4",{children:"1. Array of Objects (Data-Driven)"}),e.jsx("pre",{style:{background:"transparent"},children:e.jsx("code",{children:`const tabs = [
    { label: "Profile", content: <Profile /> },
    { label: "Settings", content: <Settings /> },
]
<Tabs tabs={tabs} />`})}),e.jsxs("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--text-secondary)"},children:["More explicit, easier to type-check, and no need for ",e.jsx("code",{children:"React.Children"}),"."]}),e.jsx("h4",{style:{marginTop:"var(--space-3)"},children:"2. Compound Components with Context"}),e.jsx("pre",{style:{background:"transparent"},children:e.jsx("code",{children:`<Tabs>
    <Tabs.List>
        <Tabs.Trigger>Profile</Tabs.Trigger>
        <Tabs.Trigger>Settings</Tabs.Trigger>
    </Tabs.List>
    <Tabs.Panel>...</Tabs.Panel>
    <Tabs.Panel>...</Tabs.Panel>
</Tabs>`})}),e.jsx("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--text-secondary)"},children:"Used by Radix UI. More verbose but fully composable and extensible."})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Children as Data means the parent inspects children's props to extract metadata instead of rendering children directly"}),e.jsxs("li",{children:["Use ",e.jsx("code",{children:"React.Children.forEach"})," and ",e.jsx("code",{children:"isValidElement"})," to safely iterate and type-check children"]}),e.jsx("li",{children:"Common use case: Tabs where children define panels with labels that the parent renders as tab headers"}),e.jsxs("li",{children:["The ",e.jsx("code",{children:"React.Children"})," API is considered legacy; consider using arrays of objects or compound components as alternatives"]}),e.jsx("li",{children:"This pattern creates a declarative API that matches the developer's mental model but is fragile to wrapping and composition"}),e.jsx("li",{children:"Best for internal components where you control the consumer; use compound components for public APIs"})]})]})]})})}export{x as default,b as playgroundConfig};
//# sourceMappingURL=ChildrenAsData-Bf1hChT-.js.map
