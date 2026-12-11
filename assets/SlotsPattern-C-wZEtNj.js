import{j as r,r as a}from"./react-vendor-olMRkPl8.js";import{L as n}from"./lesson-layout-NT7USJ6a.js";import{D as i}from"./diagram-k6dL6BqA.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";function s(){return r.jsxs(i,{title:"Slots — named regions instead of a children blob",caption:"The consumer fills each named slot with content. The component owns the layout — header on top, footer pinned at bottom — without losing the consumer's freedom to put any JSX in each region.",viewBox:"0 0 720 280",children:[r.jsx("rect",{x:"30",y:"30",width:"280",height:"220",rx:"10",className:"box"}),r.jsx("text",{x:"50",y:"56",className:"label-muted",children:"CONSUMER CALL SITE"}),r.jsx("text",{x:"50",y:"84",className:"label-mono",children:"<Card"}),r.jsx("text",{x:"70",y:"104",className:"label-mono",children:"header={<UserName />}"}),r.jsx("text",{x:"70",y:"124",className:"label-mono",children:"footer={<SaveBtn />}"}),r.jsx("text",{x:"50",y:"144",className:"label-mono",children:">"}),r.jsx("text",{x:"70",y:"166",className:"label-mono",children:"<p>Body content...</p>"}),r.jsx("text",{x:"50",y:"186",className:"label-mono",children:"</Card>"}),r.jsx("path",{d:"M 312 140 L 380 140",className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"}),r.jsx("rect",{x:"400",y:"30",width:"280",height:"220",rx:"10",className:"box-accent"}),r.jsx("text",{x:"420",y:"56",className:"label-muted",children:"RENDERED CARD"}),r.jsx("rect",{x:"420",y:"74",width:"240",height:"46",rx:"6",className:"box"}),r.jsx("text",{x:"440",y:"92",className:"label-accent",children:"HEADER SLOT"}),r.jsx("text",{x:"440",y:"112",className:"label",children:"<UserName />"}),r.jsx("rect",{x:"420",y:"130",width:"240",height:"58",rx:"6",className:"box"}),r.jsx("text",{x:"440",y:"148",className:"label-accent",children:"CHILDREN (BODY)"}),r.jsx("text",{x:"440",y:"170",className:"label",children:"Body content..."}),r.jsx("rect",{x:"420",y:"198",width:"240",height:"40",rx:"6",className:"box"}),r.jsx("text",{x:"440",y:"216",className:"label-accent",children:"FOOTER SLOT"}),r.jsx("text",{x:"440",y:"232",className:"label",children:"<SaveBtn />"})]})}const l=`import { useState, ReactNode } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import { SlotsDiagram } from '@components/diagrams'\r
import sourceCode from './SlotsPattern.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
    {\r
        id: 'children-blob',\r
        label: 'Before — children as blob',\r
        description:\r
            "Card takes children and renders them in one slot. The consumer can't customize structure (e.g. 'header on the right, body left') — every Card looks the same. Adding a footer means a new prop, then another, then another.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { ReactNode } from 'react'\r
\r
function Card({ children }: { children: ReactNode }) {\r
    return (\r
        <div style={{ padding: 16, border: '1px solid var(--pg-card-border)', borderRadius: 8, background: 'var(--pg-card)', color: 'var(--pg-card-text)' }}>\r
            {children}\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>One slot, no structure</h2>\r
            <Card>\r
                <h3 style={{ marginTop: 0 }}>Title</h3>\r
                <p>Body text. The card has no idea which part is the header vs body vs footer — just a blob.</p>\r
                <button>Action</button>\r
            </Card>\r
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
        id: 'named-slots',\r
        label: 'After — named slots',\r
        description:\r
            "Expose header, body, and footer as separate ReactNode props. Card now controls layout (e.g. footer pinned to the bottom) but consumers still own each region's content.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { ReactNode } from 'react'\r
\r
function Card({ header, footer, children }: { header?: ReactNode; footer?: ReactNode; children: ReactNode }) {\r
    return (\r
        <div style={{ display: 'flex', flexDirection: 'column', border: '1px solid var(--pg-card-border)', borderRadius: 8, background: 'var(--pg-card)', color: 'var(--pg-card-text)', overflow: 'hidden' }}>\r
            {header && <div style={{ padding: 12, borderBottom: '1px solid var(--pg-card-border)' }}>{header}</div>}\r
            <div style={{ padding: 16, flex: 1 }}>{children}</div>\r
            {footer && <div style={{ padding: 12, borderTop: '1px solid var(--pg-card-border)', background: 'rgba(127,127,127,0.05)' }}>{footer}</div>}\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Three named slots</h2>\r
            <Card\r
                header={<strong>User profile</strong>}\r
                footer={<button>Save changes</button>}\r
            >\r
                <p>Card body. Each region is its own slot — Card handles the layout, consumers fill in content.</p>\r
            </Card>\r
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
        id: 'rich',\r
        label: 'Original demo',\r
        description: "The kata's original Card playground.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
            language: 'tsx',\r
            code: \`import { useState, ReactNode } from 'react'\r
\r
// --- Slot-based Card Component ---\r
\r
interface CardProps {\r
    header?: ReactNode\r
    body?: ReactNode\r
    footer?: ReactNode\r
}\r
\r
function Card({ header, body, footer }: CardProps) {\r
    return (\r
        <div style={{\r
            border: '1px solid var(--pg-card-border)',\r
            borderRadius: 12,\r
            overflow: 'hidden',\r
            fontFamily: 'sans-serif',\r
        }}>\r
            {header && (\r
                <div style={{\r
                    padding: '16px 20px',\r
                    background: '#f0f4ff',\r
                    borderBottom: '1px solid var(--pg-card-border)',\r
                    fontWeight: 600,\r
                    fontSize: 16,\r
                }}>\r
                    {header}\r
                </div>\r
            )}\r
            {body && (\r
                <div style={{ padding: '20px' }}>\r
                    {body}\r
                </div>\r
            )}\r
            {footer && (\r
                <div style={{\r
                    padding: '12px 20px',\r
                    background: 'var(--pg-card)',\r
                    borderTop: '1px solid #ddd',\r
                    display: 'flex',\r
                    justifyContent: 'flex-end',\r
                    gap: 8,\r
                }}>\r
                    {footer}\r
                </div>\r
            )}\r
        </div>\r
    )\r
}\r
\r
// --- Layout Component with Named Slots ---\r
\r
interface PageLayoutProps {\r
    sidebar?: ReactNode\r
    content: ReactNode\r
    topBar?: ReactNode\r
}\r
\r
function PageLayout({ sidebar, content, topBar }: PageLayoutProps) {\r
    return (\r
        <div style={{ fontFamily: 'sans-serif' }}>\r
            {topBar && (\r
                <div style={{\r
                    padding: '12px 16px',\r
                    background: '#1a1a2e',\r
                    color: 'white',\r
                    fontSize: 14,\r
                }}>\r
                    {topBar}\r
                </div>\r
            )}\r
            <div style={{ display: 'flex', minHeight: 200 }}>\r
                {sidebar && (\r
                    <div style={{\r
                        width: 180,\r
                        padding: 16,\r
                        background: '#f5f5f5',\r
                        borderRight: '1px solid #ddd',\r
                    }}>\r
                        {sidebar}\r
                    </div>\r
                )}\r
                <div style={{ flex: 1, padding: 16 }}>\r
                    {content}\r
                </div>\r
            </div>\r
        </div>\r
    )\r
}\r
\r
// --- Demo App ---\r
\r
export default function App() {\r
    const [cardVariant, setCardVariant] = useState<'full' | 'no-footer' | 'minimal'>('full')\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Slots Pattern Demo</h2>\r
\r
            <div style={{ marginBottom: 16 }}>\r
                <strong>Card variant: </strong>\r
                {(['full', 'no-footer', 'minimal'] as const).map(v => (\r
                    <button\r
                        key={v}\r
                        onClick={() => setCardVariant(v)}\r
                        style={{\r
                            padding: '6px 12px',\r
                            marginRight: 8,\r
                            background: cardVariant === v ? '#4361ee' : '#eee',\r
                            color: cardVariant === v ? 'white' : '#333',\r
                            border: 'none',\r
                            borderRadius: 6,\r
                            cursor: 'pointer',\r
                        }}\r
                    >\r
                        {v}\r
                    </button>\r
                ))}\r
            </div>\r
\r
            <Card\r
                header={cardVariant !== 'minimal' ? (\r
                    <span>User Profile</span>\r
                ) : undefined}\r
                body={\r
                    <div>\r
                        <p style={{ margin: '0 0 8px' }}><strong>Jane Doe</strong></p>\r
                        <p style={{ margin: 0, color: 'var(--pg-muted)' }}>Software Engineer at Acme Corp</p>\r
                    </div>\r
                }\r
                footer={cardVariant === 'full' ? (\r
                    <>\r
                        <button style={{\r
                            padding: '8px 16px', background: '#eee',\r
                            border: 'none', borderRadius: 6, cursor: 'pointer',\r
                        }}>Cancel</button>\r
                        <button style={{\r
                            padding: '8px 16px', background: '#4361ee',\r
                            color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer',\r
                        }}>Save</button>\r
                    </>\r
                ) : undefined}\r
            />\r
\r
            <h3 style={{ marginTop: 24 }}>Page Layout with Slots</h3>\r
            <PageLayout\r
                topBar={<span>My Application</span>}\r
                sidebar={\r
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>\r
                        <li style={{ padding: '8px 0', fontWeight: 600 }}>Dashboard</li>\r
                        <li style={{ padding: '8px 0', color: 'var(--pg-muted)' }}>Settings</li>\r
                        <li style={{ padding: '8px 0', color: 'var(--pg-muted)' }}>Profile</li>\r
                    </ul>\r
                }\r
                content={\r
                    <div>\r
                        <h3 style={{ marginTop: 0 }}>Welcome back!</h3>\r
                        <p>This is the main content area, passed as the "content" slot.</p>\r
                    </div>\r
                }\r
            />\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 500,\r
    },\r
]\r
\r
// --- Slot-based Card Component for lesson demo ---\r
\r
interface SlotCardProps {\r
    header?: ReactNode\r
    body?: ReactNode\r
    footer?: ReactNode\r
}\r
\r
function SlotCard({ header, body, footer }: SlotCardProps) {\r
    return (\r
        <div\r
            style={{\r
                border: '1px solid var(--border-color)',\r
                borderRadius: 'var(--radius-lg)',\r
                overflow: 'hidden',\r
            }}\r
        >\r
            {header && (\r
                <div\r
                    style={{\r
                        padding: 'var(--space-4) var(--space-5)',\r
                        background: 'var(--surface-primary)',\r
                        borderBottom: '1px solid var(--border-color)',\r
                        fontWeight: 600,\r
                    }}\r
                >\r
                    {header}\r
                </div>\r
            )}\r
            {body && (\r
                <div style={{ padding: 'var(--space-5)' }}>\r
                    {body}\r
                </div>\r
            )}\r
            {footer && (\r
                <div\r
                    style={{\r
                        padding: 'var(--space-3) var(--space-5)',\r
                        background: 'var(--bg-tertiary)',\r
                        borderTop: '1px solid var(--border-color)',\r
                        display: 'flex',\r
                        justifyContent: 'flex-end',\r
                        gap: 'var(--space-2)',\r
                    }}\r
                >\r
                    {footer}\r
                </div>\r
            )}\r
        </div>\r
    )\r
}\r
\r
export default function SlotsPattern() {\r
    const [showHeader, setShowHeader] = useState(true)\r
    const [showFooter, setShowFooter] = useState(true)\r
\r
    return (\r
        <LessonLayout title="Slots Pattern" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
            <div>\r
            <p>\r
                The Slots pattern gives a component multiple named insertion points for content. Instead\r
                of a single <code>children</code> prop, you pass distinct pieces of content through\r
                named props like <code>header</code>, <code>body</code>, and <code>footer</code>.\r
                This approach is inspired by how libraries like Radix UI and many design systems\r
                structure their component APIs.\r
            </p>\r
\r
            <SlotsDiagram />\r
\r
            {/* Section 1: What are Slots? */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>What are Slots?</h2>\r
                <p>\r
                    Slots are named props that accept <code>ReactNode</code> values. Each slot\r
                    represents a distinct content area within the component. The component itself\r
                    decides <em>where</em> each slot renders, while the consumer decides <em>what</em> goes\r
                    in each slot.\r
                </p>\r
\r
                <pre>\r
                    <code>{\`interface CardProps {\r
    header?: ReactNode   // Slot for the card header\r
    body?: ReactNode     // Slot for the card body\r
    footer?: ReactNode   // Slot for the card footer\r
}\r
\r
function Card({ header, body, footer }: CardProps) {\r
    return (\r
        <div className="card">\r
            {header && <div className="card-header">{header}</div>}\r
            {body && <div className="card-body">{body}</div>}\r
            {footer && <div className="card-footer">{footer}</div>}\r
        </div>\r
    )\r
}\`}</code>\r
                </pre>\r
            </section>\r
\r
            {/* Section 2: Why not just children? */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Why Not Just Children?</h2>\r
                <p>\r
                    The <code>children</code> prop is a single, unstructured blob of content. When you\r
                    need multiple distinct content areas, children alone cannot express that structure.\r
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
                            background: 'var(--surface-accent)',\r
                            borderRadius: 'var(--radius-lg)',\r
                        }}\r
                    >\r
                        <h3>Children Only</h3>\r
                        <pre style={{ background: 'transparent' }}>\r
                            <code>{\`// Ambiguous: Which part\r
// is the header? Footer?\r
<Card>\r
  <h2>Title</h2>\r
  <p>Body text</p>\r
  <button>Action</button>\r
</Card>\`}</code>\r
                        </pre>\r
                        <p style={{ marginTop: 'var(--space-3)', color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>\r
                            The component has no way to distinguish between header, body, and footer content.\r
                        </p>\r
                    </div>\r
\r
                    <div\r
                        style={{\r
                            padding: 'var(--space-4)',\r
                            background: 'var(--surface-primary)',\r
                            borderRadius: 'var(--radius-lg)',\r
                        }}\r
                    >\r
                        <h3>Named Slots</h3>\r
                        <pre style={{ background: 'transparent' }}>\r
                            <code>{\`// Clear and explicit\r
<Card\r
  header={<h2>Title</h2>}\r
  body={<p>Body text</p>}\r
  footer={\r
    <button>Action</button>\r
  }\r
/>\`}</code>\r
                        </pre>\r
                        <p style={{ marginTop: 'var(--space-3)', color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>\r
                            Each piece of content goes to its designated area. The intent is unambiguous.\r
                        </p>\r
                    </div>\r
                </div>\r
            </section>\r
\r
            {/* Section 3: Interactive Demo */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Interactive Demo: Card with Slots</h2>\r
                <p>\r
                    Toggle the header and footer slots on and off to see how the Card component\r
                    adapts. The body slot is always present.\r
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
                    <div style={{ display: 'flex', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>\r
                        <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer' }}>\r
                            <input\r
                                type="checkbox"\r
                                checked={showHeader}\r
                                onChange={() => setShowHeader(!showHeader)}\r
                            />\r
                            Show header slot\r
                        </label>\r
                        <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer' }}>\r
                            <input\r
                                type="checkbox"\r
                                checked={showFooter}\r
                                onChange={() => setShowFooter(!showFooter)}\r
                            />\r
                            Show footer slot\r
                        </label>\r
                    </div>\r
\r
                    <SlotCard\r
                        header={showHeader ? (\r
                            <span>User Profile</span>\r
                        ) : undefined}\r
                        body={\r
                            <div>\r
                                <p style={{ margin: '0 0 var(--space-2)' }}><strong>Jane Doe</strong></p>\r
                                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>\r
                                    Software Engineer at Acme Corp. This content always appears\r
                                    because the body slot is always provided.\r
                                </p>\r
                            </div>\r
                        }\r
                        footer={showFooter ? (\r
                            <>\r
                                <button\r
                                    style={{\r
                                        padding: 'var(--space-2) var(--space-4)',\r
                                        background: 'var(--color-gray-500)',\r
                                        color: 'white',\r
                                        border: 'none',\r
                                        borderRadius: 'var(--radius-md)',\r
                                        cursor: 'pointer',\r
                                    }}\r
                                >\r
                                    Cancel\r
                                </button>\r
                                <button\r
                                    style={{\r
                                        padding: 'var(--space-2) var(--space-4)',\r
                                        background: 'var(--color-primary-500)',\r
                                        color: 'white',\r
                                        border: 'none',\r
                                        borderRadius: 'var(--radius-md)',\r
                                        cursor: 'pointer',\r
                                    }}\r
                                >\r
                                    Save\r
                                </button>\r
                            </>\r
                        ) : undefined}\r
                    />\r
\r
                    <pre style={{ marginTop: 'var(--space-4)', background: 'transparent' }}>\r
                        <code>{\`<Card\r
    header={\${showHeader ? '<span>User Profile</span>' : 'undefined'}}\r
    body={<UserInfo />}\r
    footer={\${showFooter ? '<><CancelBtn /><SaveBtn /></>' : 'undefined'}}\r
/>\`}</code>\r
                    </pre>\r
                </div>\r
            </section>\r
\r
            {/* Section 4: Implementation Details */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Implementation Details</h2>\r
                <p>\r
                    The key to the slots pattern is simple: accept <code>ReactNode</code> props and\r
                    conditionally render them. Each slot gets its own wrapper with appropriate styling.\r
                </p>\r
\r
                <pre>\r
                    <code>{\`interface CardProps {\r
    header?: ReactNode\r
    body?: ReactNode\r
    footer?: ReactNode\r
}\r
\r
function Card({ header, body, footer }: CardProps) {\r
    return (\r
        <div className="card">\r
            {/* Conditionally render each slot */}\r
            {header && (\r
                <div className="card-header">\r
                    {header}\r
                </div>\r
            )}\r
            {body && (\r
                <div className="card-body">\r
                    {body}\r
                </div>\r
            )}\r
            {footer && (\r
                <div className="card-footer">\r
                    {footer}\r
                </div>\r
            )}\r
        </div>\r
    )\r
}\r
\r
// Usage: each slot is independent\r
<Card\r
    header={<h2>Settings</h2>}\r
    body={<SettingsForm />}\r
    footer={\r
        <div>\r
            <button>Cancel</button>\r
            <button>Save</button>\r
        </div>\r
    }\r
/>\`}</code>\r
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
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Design Tips</h3>\r
                    <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Make slots optional with <code>?</code> so consumers only provide what they need\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Use <code>ReactNode</code> as the type for maximum flexibility\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Wrap each slot in a container div for consistent spacing and styling\r
                        </li>\r
                        <li style={{ color: 'white' }}>\r
                            Guard rendering with <code>{'{slot && <div>...'}</code> to avoid empty wrappers\r
                        </li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            {/* Section 5: Slots vs Children vs Compound Components */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Comparison: Slots vs Children vs Compound Components</h2>\r
\r
                <div\r
                    style={{\r
                        display: 'grid',\r
                        gridTemplateColumns: '1fr 1fr 1fr',\r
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
                        <h3 style={{ color: 'var(--on-surface-primary)' }}>Slots (Named Props)</h3>\r
                        <pre style={{ background: 'transparent', fontSize: 'var(--font-size-sm)' }}>\r
                            <code>{\`<Card\r
  header={...}\r
  body={...}\r
  footer={...}\r
/>\`}</code>\r
                        </pre>\r
                        <ul style={{ fontSize: 'var(--font-size-sm)' }}>\r
                            <li>Explicit named areas</li>\r
                            <li>Simple implementation</li>\r
                            <li>Good for fixed layouts</li>\r
                        </ul>\r
                    </div>\r
\r
                    <div\r
                        style={{\r
                            padding: 'var(--space-4)',\r
                            background: 'var(--surface-accent)',\r
                            borderRadius: 'var(--radius-lg)',\r
                        }}\r
                    >\r
                        <h3 style={{ color: 'var(--on-surface-accent)' }}>Children</h3>\r
                        <pre style={{ background: 'transparent', fontSize: 'var(--font-size-sm)' }}>\r
                            <code>{\`<Card>\r
  <p>All content\r
     goes here</p>\r
</Card>\`}</code>\r
                        </pre>\r
                        <ul style={{ fontSize: 'var(--font-size-sm)' }}>\r
                            <li>Single content area</li>\r
                            <li>Simplest API</li>\r
                            <li>Best for wrappers</li>\r
                        </ul>\r
                    </div>\r
\r
                    <div\r
                        style={{\r
                            padding: 'var(--space-4)',\r
                            background: 'var(--bg-tertiary)',\r
                            borderRadius: 'var(--radius-lg)',\r
                        }}\r
                    >\r
                        <h3>Compound Components</h3>\r
                        <pre style={{ background: 'transparent', fontSize: 'var(--font-size-sm)' }}>\r
                            <code>{\`<Card>\r
  <Card.Header>\r
    ...\r
  </Card.Header>\r
  <Card.Body>\r
    ...\r
  </Card.Body>\r
</Card>\`}</code>\r
                        </pre>\r
                        <ul style={{ fontSize: 'var(--font-size-sm)' }}>\r
                            <li>Most flexible</li>\r
                            <li>Complex implementation</li>\r
                            <li>Shared implicit state</li>\r
                        </ul>\r
                    </div>\r
                </div>\r
            </section>\r
\r
            {/* Section 6: Real-World Example */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Real-World Example: Dialog Component</h2>\r
                <p>\r
                    The slots pattern is commonly used in dialog/modal components where you need a title,\r
                    body content, and action buttons in specific positions.\r
                </p>\r
\r
                <pre>\r
                    <code>{\`interface DialogProps {\r
    trigger: ReactNode       // What opens the dialog\r
    title: ReactNode         // Dialog header\r
    description?: ReactNode  // Optional description\r
    content: ReactNode       // Main dialog body\r
    actions: ReactNode       // Footer buttons\r
}\r
\r
// Radix-inspired dialog usage:\r
<Dialog\r
    trigger={<button>Edit Profile</button>}\r
    title={<h2>Edit Profile</h2>}\r
    description={<p>Make changes to your profile.</p>}\r
    content={<ProfileForm />}\r
    actions={\r
        <>\r
            <button onClick={close}>Cancel</button>\r
            <button onClick={save}>Save changes</button>\r
        </>\r
    }\r
/>\`}</code>\r
                </pre>\r
            </section>\r
\r
            {/* Key Takeaways */}\r
            <section>\r
                <h2>Key Takeaways</h2>\r
                <ul>\r
                    <li>Slots are named <code>ReactNode</code> props that define distinct content areas</li>\r
                    <li>Use slots when a component has multiple distinct content regions (header, body, footer)</li>\r
                    <li>Slots are simpler than compound components but more structured than plain children</li>\r
                    <li>Make slots optional so consumers only provide what they need</li>\r
                    <li>Guard rendering with conditional checks to avoid empty wrapper elements</li>\r
                    <li>Common in design system components: cards, dialogs, page layouts, and list items</li>\r
                </ul>\r
            </section>\r
            </div>\r
        </LessonLayout>\r
    )\r
}\r
`,c=[{id:"children-blob",label:"Before — children as blob",description:"Card takes children and renders them in one slot. The consumer can't customize structure (e.g. 'header on the right, body left') — every Card looks the same. Adding a footer means a new prop, then another, then another.",files:[{name:"App.tsx",language:"tsx",code:`import { ReactNode } from 'react'

function Card({ children }: { children: ReactNode }) {
    return (
        <div style={{ padding: 16, border: '1px solid var(--pg-card-border)', borderRadius: 8, background: 'var(--pg-card)', color: 'var(--pg-card-text)' }}>
            {children}
        </div>
    )
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>One slot, no structure</h2>
            <Card>
                <h3 style={{ marginTop: 0 }}>Title</h3>
                <p>Body text. The card has no idea which part is the header vs body vs footer — just a blob.</p>
                <button>Action</button>
            </Card>
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"named-slots",label:"After — named slots",description:"Expose header, body, and footer as separate ReactNode props. Card now controls layout (e.g. footer pinned to the bottom) but consumers still own each region's content.",files:[{name:"App.tsx",language:"tsx",code:`import { ReactNode } from 'react'

function Card({ header, footer, children }: { header?: ReactNode; footer?: ReactNode; children: ReactNode }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', border: '1px solid var(--pg-card-border)', borderRadius: 8, background: 'var(--pg-card)', color: 'var(--pg-card-text)', overflow: 'hidden' }}>
            {header && <div style={{ padding: 12, borderBottom: '1px solid var(--pg-card-border)' }}>{header}</div>}
            <div style={{ padding: 16, flex: 1 }}>{children}</div>
            {footer && <div style={{ padding: 12, borderTop: '1px solid var(--pg-card-border)', background: 'rgba(127,127,127,0.05)' }}>{footer}</div>}
        </div>
    )
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Three named slots</h2>
            <Card
                header={<strong>User profile</strong>}
                footer={<button>Save changes</button>}
            >
                <p>Card body. Each region is its own slot — Card handles the layout, consumers fill in content.</p>
            </Card>
        </div>
    )
}
`}],entryFile:"App.tsx",height:320},{id:"rich",label:"Original demo",description:"The kata's original Card playground.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, ReactNode } from 'react'

// --- Slot-based Card Component ---

interface CardProps {
    header?: ReactNode
    body?: ReactNode
    footer?: ReactNode
}

function Card({ header, body, footer }: CardProps) {
    return (
        <div style={{
            border: '1px solid var(--pg-card-border)',
            borderRadius: 12,
            overflow: 'hidden',
            fontFamily: 'sans-serif',
        }}>
            {header && (
                <div style={{
                    padding: '16px 20px',
                    background: '#f0f4ff',
                    borderBottom: '1px solid var(--pg-card-border)',
                    fontWeight: 600,
                    fontSize: 16,
                }}>
                    {header}
                </div>
            )}
            {body && (
                <div style={{ padding: '20px' }}>
                    {body}
                </div>
            )}
            {footer && (
                <div style={{
                    padding: '12px 20px',
                    background: 'var(--pg-card)',
                    borderTop: '1px solid #ddd',
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: 8,
                }}>
                    {footer}
                </div>
            )}
        </div>
    )
}

// --- Layout Component with Named Slots ---

interface PageLayoutProps {
    sidebar?: ReactNode
    content: ReactNode
    topBar?: ReactNode
}

function PageLayout({ sidebar, content, topBar }: PageLayoutProps) {
    return (
        <div style={{ fontFamily: 'sans-serif' }}>
            {topBar && (
                <div style={{
                    padding: '12px 16px',
                    background: '#1a1a2e',
                    color: 'white',
                    fontSize: 14,
                }}>
                    {topBar}
                </div>
            )}
            <div style={{ display: 'flex', minHeight: 200 }}>
                {sidebar && (
                    <div style={{
                        width: 180,
                        padding: 16,
                        background: '#f5f5f5',
                        borderRight: '1px solid #ddd',
                    }}>
                        {sidebar}
                    </div>
                )}
                <div style={{ flex: 1, padding: 16 }}>
                    {content}
                </div>
            </div>
        </div>
    )
}

// --- Demo App ---

export default function App() {
    const [cardVariant, setCardVariant] = useState<'full' | 'no-footer' | 'minimal'>('full')

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Slots Pattern Demo</h2>

            <div style={{ marginBottom: 16 }}>
                <strong>Card variant: </strong>
                {(['full', 'no-footer', 'minimal'] as const).map(v => (
                    <button
                        key={v}
                        onClick={() => setCardVariant(v)}
                        style={{
                            padding: '6px 12px',
                            marginRight: 8,
                            background: cardVariant === v ? '#4361ee' : '#eee',
                            color: cardVariant === v ? 'white' : '#333',
                            border: 'none',
                            borderRadius: 6,
                            cursor: 'pointer',
                        }}
                    >
                        {v}
                    </button>
                ))}
            </div>

            <Card
                header={cardVariant !== 'minimal' ? (
                    <span>User Profile</span>
                ) : undefined}
                body={
                    <div>
                        <p style={{ margin: '0 0 8px' }}><strong>Jane Doe</strong></p>
                        <p style={{ margin: 0, color: 'var(--pg-muted)' }}>Software Engineer at Acme Corp</p>
                    </div>
                }
                footer={cardVariant === 'full' ? (
                    <>
                        <button style={{
                            padding: '8px 16px', background: '#eee',
                            border: 'none', borderRadius: 6, cursor: 'pointer',
                        }}>Cancel</button>
                        <button style={{
                            padding: '8px 16px', background: '#4361ee',
                            color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer',
                        }}>Save</button>
                    </>
                ) : undefined}
            />

            <h3 style={{ marginTop: 24 }}>Page Layout with Slots</h3>
            <PageLayout
                topBar={<span>My Application</span>}
                sidebar={
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        <li style={{ padding: '8px 0', fontWeight: 600 }}>Dashboard</li>
                        <li style={{ padding: '8px 0', color: 'var(--pg-muted)' }}>Settings</li>
                        <li style={{ padding: '8px 0', color: 'var(--pg-muted)' }}>Profile</li>
                    </ul>
                }
                content={
                    <div>
                        <h3 style={{ marginTop: 0 }}>Welcome back!</h3>
                        <p>This is the main content area, passed as the "content" slot.</p>
                    </div>
                }
            />
        </div>
    )
}
`}],entryFile:"App.tsx",height:500}];function p({header:e,body:t,footer:o}){return r.jsxs("div",{style:{border:"1px solid var(--border-color)",borderRadius:"var(--radius-lg)",overflow:"hidden"},children:[e&&r.jsx("div",{style:{padding:"var(--space-4) var(--space-5)",background:"var(--surface-primary)",borderBottom:"1px solid var(--border-color)",fontWeight:600},children:e}),t&&r.jsx("div",{style:{padding:"var(--space-5)"},children:t}),o&&r.jsx("div",{style:{padding:"var(--space-3) var(--space-5)",background:"var(--bg-tertiary)",borderTop:"1px solid var(--border-color)",display:"flex",justifyContent:"flex-end",gap:"var(--space-2)"},children:o})]})}function y(){const[e,t]=a.useState(!0),[o,d]=a.useState(!0);return r.jsx(n,{title:"Slots Pattern",playgroundVariants:c,sourceCode:l,children:r.jsxs("div",{children:[r.jsxs("p",{children:["The Slots pattern gives a component multiple named insertion points for content. Instead of a single ",r.jsx("code",{children:"children"})," prop, you pass distinct pieces of content through named props like ",r.jsx("code",{children:"header"}),", ",r.jsx("code",{children:"body"}),", and ",r.jsx("code",{children:"footer"}),". This approach is inspired by how libraries like Radix UI and many design systems structure their component APIs."]}),r.jsx(s,{}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"What are Slots?"}),r.jsxs("p",{children:["Slots are named props that accept ",r.jsx("code",{children:"ReactNode"})," values. Each slot represents a distinct content area within the component. The component itself decides ",r.jsx("em",{children:"where"})," each slot renders, while the consumer decides ",r.jsx("em",{children:"what"})," goes in each slot."]}),r.jsx("pre",{children:r.jsx("code",{children:`interface CardProps {
    header?: ReactNode   // Slot for the card header
    body?: ReactNode     // Slot for the card body
    footer?: ReactNode   // Slot for the card footer
}

function Card({ header, body, footer }: CardProps) {
    return (
        <div className="card">
            {header && <div className="card-header">{header}</div>}
            {body && <div className="card-body">{body}</div>}
            {footer && <div className="card-footer">{footer}</div>}
        </div>
    )
}`})})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Why Not Just Children?"}),r.jsxs("p",{children:["The ",r.jsx("code",{children:"children"})," prop is a single, unstructured blob of content. When you need multiple distinct content areas, children alone cannot express that structure."]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-lg)"},children:[r.jsx("h3",{children:"Children Only"}),r.jsx("pre",{style:{background:"transparent"},children:r.jsx("code",{children:`// Ambiguous: Which part
// is the header? Footer?
<Card>
  <h2>Title</h2>
  <p>Body text</p>
  <button>Action</button>
</Card>`})}),r.jsx("p",{style:{marginTop:"var(--space-3)",color:"var(--text-secondary)",fontSize:"var(--font-size-sm)"},children:"The component has no way to distinguish between header, body, and footer content."})]}),r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-lg)"},children:[r.jsx("h3",{children:"Named Slots"}),r.jsx("pre",{style:{background:"transparent"},children:r.jsx("code",{children:`// Clear and explicit
<Card
  header={<h2>Title</h2>}
  body={<p>Body text</p>}
  footer={
    <button>Action</button>
  }
/>`})}),r.jsx("p",{style:{marginTop:"var(--space-3)",color:"var(--text-secondary)",fontSize:"var(--font-size-sm)"},children:"Each piece of content goes to its designated area. The intent is unambiguous."})]})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Interactive Demo: Card with Slots"}),r.jsx("p",{children:"Toggle the header and footer slots on and off to see how the Card component adapts. The body slot is always present."}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsxs("div",{style:{display:"flex",gap:"var(--space-4)",marginBottom:"var(--space-4)"},children:[r.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"var(--space-2)",cursor:"pointer"},children:[r.jsx("input",{type:"checkbox",checked:e,onChange:()=>t(!e)}),"Show header slot"]}),r.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"var(--space-2)",cursor:"pointer"},children:[r.jsx("input",{type:"checkbox",checked:o,onChange:()=>d(!o)}),"Show footer slot"]})]}),r.jsx(p,{header:e?r.jsx("span",{children:"User Profile"}):void 0,body:r.jsxs("div",{children:[r.jsx("p",{style:{margin:"0 0 var(--space-2)"},children:r.jsx("strong",{children:"Jane Doe"})}),r.jsx("p",{style:{margin:0,color:"var(--text-secondary)"},children:"Software Engineer at Acme Corp. This content always appears because the body slot is always provided."})]}),footer:o?r.jsxs(r.Fragment,{children:[r.jsx("button",{style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-gray-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Cancel"}),r.jsx("button",{style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Save"})]}):void 0}),r.jsx("pre",{style:{marginTop:"var(--space-4)",background:"transparent"},children:r.jsx("code",{children:`<Card
    header={${e?"<span>User Profile</span>":"undefined"}}
    body={<UserInfo />}
    footer={${o?"<><CancelBtn /><SaveBtn /></>":"undefined"}}
/>`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Implementation Details"}),r.jsxs("p",{children:["The key to the slots pattern is simple: accept ",r.jsx("code",{children:"ReactNode"})," props and conditionally render them. Each slot gets its own wrapper with appropriate styling."]}),r.jsx("pre",{children:r.jsx("code",{children:`interface CardProps {
    header?: ReactNode
    body?: ReactNode
    footer?: ReactNode
}

function Card({ header, body, footer }: CardProps) {
    return (
        <div className="card">
            {/* Conditionally render each slot */}
            {header && (
                <div className="card-header">
                    {header}
                </div>
            )}
            {body && (
                <div className="card-body">
                    {body}
                </div>
            )}
            {footer && (
                <div className="card-footer">
                    {footer}
                </div>
            )}
        </div>
    )
}

// Usage: each slot is independent
<Card
    header={<h2>Settings</h2>}
    body={<SettingsForm />}
    footer={
        <div>
            <button>Cancel</button>
            <button>Save</button>
        </div>
    }
/>`})}),r.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Design Tips"}),r.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:["Make slots optional with ",r.jsx("code",{children:"?"})," so consumers only provide what they need"]}),r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:["Use ",r.jsx("code",{children:"ReactNode"})," as the type for maximum flexibility"]}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Wrap each slot in a container div for consistent spacing and styling"}),r.jsxs("li",{style:{color:"white"},children:["Guard rendering with ",r.jsx("code",{children:"{slot && <div>..."})," to avoid empty wrappers"]})]})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Comparison: Slots vs Children vs Compound Components"}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-lg)"},children:[r.jsx("h3",{style:{color:"var(--on-surface-primary)"},children:"Slots (Named Props)"}),r.jsx("pre",{style:{background:"transparent",fontSize:"var(--font-size-sm)"},children:r.jsx("code",{children:`<Card
  header={...}
  body={...}
  footer={...}
/>`})}),r.jsxs("ul",{style:{fontSize:"var(--font-size-sm)"},children:[r.jsx("li",{children:"Explicit named areas"}),r.jsx("li",{children:"Simple implementation"}),r.jsx("li",{children:"Good for fixed layouts"})]})]}),r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-lg)"},children:[r.jsx("h3",{style:{color:"var(--on-surface-accent)"},children:"Children"}),r.jsx("pre",{style:{background:"transparent",fontSize:"var(--font-size-sm)"},children:r.jsx("code",{children:`<Card>
  <p>All content
     goes here</p>
</Card>`})}),r.jsxs("ul",{style:{fontSize:"var(--font-size-sm)"},children:[r.jsx("li",{children:"Single content area"}),r.jsx("li",{children:"Simplest API"}),r.jsx("li",{children:"Best for wrappers"})]})]}),r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-lg)"},children:[r.jsx("h3",{children:"Compound Components"}),r.jsx("pre",{style:{background:"transparent",fontSize:"var(--font-size-sm)"},children:r.jsx("code",{children:`<Card>
  <Card.Header>
    ...
  </Card.Header>
  <Card.Body>
    ...
  </Card.Body>
</Card>`})}),r.jsxs("ul",{style:{fontSize:"var(--font-size-sm)"},children:[r.jsx("li",{children:"Most flexible"}),r.jsx("li",{children:"Complex implementation"}),r.jsx("li",{children:"Shared implicit state"})]})]})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Real-World Example: Dialog Component"}),r.jsx("p",{children:"The slots pattern is commonly used in dialog/modal components where you need a title, body content, and action buttons in specific positions."}),r.jsx("pre",{children:r.jsx("code",{children:`interface DialogProps {
    trigger: ReactNode       // What opens the dialog
    title: ReactNode         // Dialog header
    description?: ReactNode  // Optional description
    content: ReactNode       // Main dialog body
    actions: ReactNode       // Footer buttons
}

// Radix-inspired dialog usage:
<Dialog
    trigger={<button>Edit Profile</button>}
    title={<h2>Edit Profile</h2>}
    description={<p>Make changes to your profile.</p>}
    content={<ProfileForm />}
    actions={
        <>
            <button onClick={close}>Cancel</button>
            <button onClick={save}>Save changes</button>
        </>
    }
/>`})})]}),r.jsxs("section",{children:[r.jsx("h2",{children:"Key Takeaways"}),r.jsxs("ul",{children:[r.jsxs("li",{children:["Slots are named ",r.jsx("code",{children:"ReactNode"})," props that define distinct content areas"]}),r.jsx("li",{children:"Use slots when a component has multiple distinct content regions (header, body, footer)"}),r.jsx("li",{children:"Slots are simpler than compound components but more structured than plain children"}),r.jsx("li",{children:"Make slots optional so consumers only provide what they need"}),r.jsx("li",{children:"Guard rendering with conditional checks to avoid empty wrapper elements"}),r.jsx("li",{children:"Common in design system components: cards, dialogs, page layouts, and list items"})]})]})]})})}export{y as default,c as playgroundVariants};
//# sourceMappingURL=SlotsPattern-C-wZEtNj.js.map
