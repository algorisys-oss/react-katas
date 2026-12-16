import{j as e,r as a}from"./react-vendor-olMRkPl8.js";import{L as l}from"./lesson-layout-C1b7roRx.js";import{D as c}from"./diagram-D0Z9zeCF.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";function d(){return e.jsxs(c,{title:"asChild — merge props onto the child instead of wrapping it",caption:"Wrapping <a> in <button> is invalid HTML and breaks right-click / keyboard semantics. asChild uses Slot to clone the child element with Button's props applied — the <a> stays the rendered element.",viewBox:"0 0 720 290",children:[e.jsx("text",{x:"180",y:"36",textAnchor:"middle",className:"label-muted",children:"WITHOUT asChild"}),e.jsx("rect",{x:"40",y:"50",width:"280",height:"200",rx:"10",className:"box-muted"}),e.jsx("text",{x:"60",y:"78",className:"label",children:"<Button>"}),e.jsx("rect",{x:"60",y:"92",width:"240",height:"140",rx:"6",className:"box"}),e.jsx("text",{x:"76",y:"116",className:"label-mono",children:"<button>     ← extra wrapper"}),e.jsx("rect",{x:"80",y:"128",width:"200",height:"80",rx:"6",className:"box"}),e.jsx("text",{x:"100",y:"152",className:"label-mono",children:'<a href="...">'}),e.jsx("text",{x:"100",y:"172",className:"label",children:"     Open docs"}),e.jsx("text",{x:"100",y:"192",className:"label-mono",children:"</a>"}),e.jsx("text",{x:"76",y:"222",className:"label-mono",children:"</button>"}),e.jsx("text",{x:"540",y:"36",textAnchor:"middle",className:"label-muted",children:"WITH asChild"}),e.jsx("rect",{x:"400",y:"50",width:"280",height:"200",rx:"10",className:"box-accent"}),e.jsx("text",{x:"420",y:"78",className:"label",children:"<Button asChild>"}),e.jsx("rect",{x:"420",y:"92",width:"240",height:"140",rx:"6",className:"box-accent"}),e.jsx("text",{x:"436",y:"116",className:"label-accent",children:"SLOT MERGES PROPS"}),e.jsx("rect",{x:"440",y:"128",width:"200",height:"80",rx:"6",className:"box"}),e.jsx("text",{x:"460",y:"152",className:"label-mono",children:'<a href="..." style={btn}>'}),e.jsx("text",{x:"460",y:"172",className:"label",children:"     Open docs"}),e.jsx("text",{x:"460",y:"192",className:"label-mono",children:"</a>"}),e.jsx("text",{x:"436",y:"222",className:"label-mono",children:"</Button>"}),e.jsx("text",{x:"360",y:"276",textAnchor:"middle",className:"label-muted",children:"Same Button styles, but the consumer's element semantics survive"})]})}const p=`import { useState, ReactNode, ReactElement, cloneElement, isValidElement } from 'react'
import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundVariant } from '@components/playground'
import { AsChildDiagram } from '@components/diagrams'
import sourceCode from './AsChildPattern.tsx?raw'

export const playgroundVariants: PlaygroundVariant[] = [
    {
        id: 'wrapper-bloat',
        label: 'Before — wrapper bloat',
        description:
            'A "Button" component renders a <button> wrapper around its children. Putting an <a> inside makes a <button><a/></button>, which is invalid HTML, breaks keyboard semantics, and double-styles.',
        files: [
            {
                name: 'App.tsx',
                language: 'tsx',
                code: \`function Button({ children, ...rest }: any) {
    return (
        <button {...rest} style={{ padding: '8px 16px', borderRadius: 6, border: '1px solid var(--pg-card-border)', background: 'var(--pg-card)', color: 'var(--pg-card-text)', cursor: 'pointer' }}>
            {children}
        </button>
    )
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>button-inside-link disaster</h2>
            <Button onClick={() => alert('Button clicked')}>Plain button</Button>
            {' '}
            <Button>
                <a href="https://example.com" target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>
                    Open docs
                </a>
            </Button>
            <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 12 }}>
                Inspect the DOM: invalid &lt;button&gt; wrapping &lt;a&gt;. Right-click + open-in-new-tab is broken.
            </p>
        </div>
    )
}
\`,
            },
        ],
        entryFile: 'App.tsx',
        height: 320,
    },
    {
        id: 'as-child',
        label: 'After — asChild via Slot',
        description:
            "asChild={true} tells Button to merge its styles and event handlers onto the child element instead of wrapping it. The <a> stays the root — preserving keyboard semantics, focus, right-click, and HTML validity.",
        files: [
            {
                name: 'App.tsx',
                language: 'tsx',
                code: \`import { ReactNode, isValidElement, cloneElement } from 'react'

function Slot({ children, ...slotProps }: any) {
    if (isValidElement(children)) {
        return cloneElement(children, {
            ...slotProps,
            ...(children.props as any),
            style: { ...(slotProps.style || {}), ...((children.props as any)?.style || {}) },
        })
    }
    return null
}

function Button({ asChild, children, ...rest }: { asChild?: boolean; children: ReactNode; [k: string]: any }) {
    const buttonProps = {
        ...rest,
        style: { padding: '8px 16px', borderRadius: 6, border: '1px solid var(--pg-card-border)', background: 'var(--pg-card)', color: 'var(--pg-card-text)', cursor: 'pointer', display: 'inline-block', textDecoration: 'none' },
    }
    if (asChild) return <Slot {...buttonProps}>{children}</Slot>
    return <button {...buttonProps}>{children}</button>
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Button preserves the consumer's element</h2>
            <Button onClick={() => alert('Button clicked')}>Plain button</Button>
            {' '}
            <Button asChild>
                <a href="https://example.com" target="_blank" rel="noreferrer">
                    Open docs (real anchor)
                </a>
            </Button>
            <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 12 }}>
                Right-click → "Open link in new tab" works. The DOM is just &lt;a&gt; with Button's styles.
            </p>
        </div>
    )
}
\`,
            },
        ],
        entryFile: 'App.tsx',
        height: 320,
    },
    {
        id: 'rich',
        label: 'Original demo',
        description: "The kata's original asChild demo.",
        files: [
            {
                name: 'App.tsx',
            language: 'tsx',
            code: \`import { useState, ReactNode, ReactElement, cloneElement, isValidElement, forwardRef } from 'react'

// --- Slot: the core primitive for asChild ---

interface SlotProps {
    children: ReactNode
    [key: string]: unknown
}

function Slot({ children, ...slotProps }: SlotProps) {
    if (isValidElement(children)) {
        // Merge slotProps onto the child element
        const childProps = children.props as Record<string, unknown>
        const mergedStyle = {
            ...(slotProps.style as object || {}),
            ...(childProps.style as object || {}),
        }
        return cloneElement(children as ReactElement<Record<string, unknown>>, {
            ...slotProps,
            ...childProps,
            style: mergedStyle,
        })
    }
    // If children is just text or fragment, wrap in span
    return <span {...slotProps}>{children}</span>
}

// --- Button with asChild support ---

interface ButtonProps {
    asChild?: boolean
    variant?: 'primary' | 'outline' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    children: ReactNode
    onClick?: () => void
}

function Button({ asChild, variant = 'primary', size = 'md', children, onClick }: ButtonProps) {
    const baseStyle: React.CSSProperties = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        fontWeight: 600,
        borderRadius: 8,
        cursor: 'pointer',
        textDecoration: 'none',
        border: 'none',
        transition: 'opacity 0.15s',
        fontSize: size === 'sm' ? 13 : size === 'lg' ? 16 : 14,
        padding: size === 'sm' ? '6px 12px' : size === 'lg' ? '12px 24px' : '8px 16px',
        ...(variant === 'primary' && { background: '#4361ee', color: 'white' }),
        ...(variant === 'outline' && { background: 'transparent', border: '2px solid #4361ee', color: '#4361ee' }),
        ...(variant === 'ghost' && { background: 'transparent', color: '#4361ee' }),
    }

    if (asChild) {
        return <Slot style={baseStyle} onClick={onClick}>{children}</Slot>
    }

    return (
        <button style={baseStyle} onClick={onClick}>
            {children}
        </button>
    )
}

// --- Demo App ---

export default function App() {
    const [useAsChild, setUseAsChild] = useState(false)
    const [variant, setVariant] = useState<'primary' | 'outline' | 'ghost'>('primary')

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>asChild Pattern Demo</h2>

            <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, cursor: 'pointer' }}>
                    <input
                        type="checkbox"
                        checked={useAsChild}
                        onChange={() => setUseAsChild(!useAsChild)}
                    />
                    <strong>Enable asChild</strong> (renders as {'<a>'} instead of {'<button>'})
                </label>

                <div style={{ display: 'flex', gap: 8 }}>
                    {(['primary', 'outline', 'ghost'] as const).map(v => (
                        <button
                            key={v}
                            onClick={() => setVariant(v)}
                            style={{
                                padding: '4px 12px',
                                background: variant === v ? '#4361ee' : '#eee',
                                color: variant === v ? 'white' : '#333',
                                border: 'none',
                                borderRadius: 6,
                                cursor: 'pointer',
                            }}
                        >
                            {v}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ padding: 24, background: '#f5f5f5', borderRadius: 12 }}>
                {useAsChild ? (
                    <Button asChild variant={variant}>
                        <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
                            Visit React Docs
                        </a>
                    </Button>
                ) : (
                    <Button variant={variant} onClick={() => alert('Button clicked!')}>
                        Click Me
                    </Button>
                )}

                <p style={{ marginTop: 16, fontSize: 13, color: 'var(--pg-muted)' }}>
                    Rendered as: <code>{useAsChild ? '<a>' : '<button>'}</code>
                    {' '}| Inspect the DOM to verify!
                </p>
            </div>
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

// --- Slot component for merging props onto child ---

interface SlotProps {
    children: ReactNode
    [key: string]: unknown
}

function Slot({ children, ...slotProps }: SlotProps) {
    if (isValidElement(children)) {
        const childProps = children.props as Record<string, unknown>
        const mergedStyle = {
            ...(slotProps.style as object || {}),
            ...(childProps.style as object || {}),
        }
        return cloneElement(children as ReactElement<Record<string, unknown>>, {
            ...slotProps,
            ...childProps,
            style: mergedStyle,
        })
    }
    return <span {...slotProps}>{children}</span>
}

// --- Button with asChild support ---

interface DemoButtonProps {
    asChild?: boolean
    variant?: 'primary' | 'outline'
    children: ReactNode
    onClick?: () => void
}

function DemoButton({ asChild, variant = 'primary', children, onClick }: DemoButtonProps) {
    const baseStyle: React.CSSProperties = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-2)',
        fontWeight: 600,
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        textDecoration: 'none',
        border: 'none',
        padding: 'var(--space-3) var(--space-5)',
        fontSize: 'var(--font-size-base)',
        ...(variant === 'primary' && { background: 'var(--color-primary-500)', color: 'white' }),
        ...(variant === 'outline' && { background: 'transparent', border: '2px solid var(--color-primary-500)', color: 'var(--color-primary-500)' }),
    }

    if (asChild) {
        return <Slot style={baseStyle} onClick={onClick}>{children}</Slot>
    }

    return (
        <button style={baseStyle} onClick={onClick}>
            {children}
        </button>
    )
}

export default function AsChildPattern() {
    const [useAsChild, setUseAsChild] = useState(false)
    const [clickCount, setClickCount] = useState(0)

    return (
        <LessonLayout title="asChild Pattern" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>
            <div>
            <p>
                The <code>asChild</code> pattern lets a component delegate its rendering to its
                child element while merging its own behavior and styles onto that child. Instead
                of rendering its default element (e.g., a <code>&lt;button&gt;</code>), the
                component passes its props down to whatever child you provide. This pattern was
                popularized by Radix UI.
            </p>

            <AsChildDiagram />

            {/* Section 1: The Problem */}
            <section style={{ marginBottom: 'var(--space-8)' }}>
                <h2>The Problem</h2>
                <p>
                    You build a <code>&lt;Button&gt;</code> component with specific styles and behavior.
                    But sometimes you need that same button to render as an <code>&lt;a&gt;</code> tag
                    for navigation, or as a <code>&lt;Link&gt;</code> from your router. How do you
                    handle this without duplicating styles?
                </p>

                <pre>
                    <code>{\`// You want a Button that looks the same but renders as a link:
<Button>Click me</Button>          // renders <button>
<Button as="a" href="/home">Home</Button>  // renders <a>

// But what about a router Link?
<Button as={Link} to="/dashboard">Dashboard</Button>

// TypeScript gets confused: which props are valid?\`}</code>
                </pre>
            </section>

            {/* Section 2: Solution 1 - the "as" prop */}
            <section style={{ marginBottom: 'var(--space-8)' }}>
                <h2>Solution 1: The "as" Prop (Polymorphic Components)</h2>
                <p>
                    The traditional approach uses an <code>as</code> prop to specify which element to render.
                    Libraries like Styled Components and Chakra UI use this pattern.
                </p>

                <pre>
                    <code>{\`interface ButtonProps<T extends React.ElementType = 'button'> {
    as?: T
    children: ReactNode
}

// The component renders whatever element "as" specifies
function Button<T extends React.ElementType = 'button'>({
    as,
    children,
    ...props
}: ButtonProps<T> & React.ComponentPropsWithoutRef<T>) {
    const Component = as || 'button'
    return <Component className="btn" {...props}>{children}</Component>
}

// Usage
<Button>Click me</Button>
<Button as="a" href="/home">Home</Button>\`}</code>
                </pre>

                <div
                    style={{
                        background: 'var(--surface-accent)',
                        padding: 'var(--space-4)',
                        borderRadius: 'var(--radius-lg)',
                        marginTop: 'var(--space-4)',
                    }}
                >
                    <h3 style={{ marginBottom: 'var(--space-3)' }}>Problems with "as"</h3>
                    <ul>
                        <li style={{ marginBottom: 'var(--space-2)' }}>
                            <strong>TypeScript complexity</strong> - Generic types become deeply nested and hard to maintain
                        </li>
                        <li style={{ marginBottom: 'var(--space-2)' }}>
                            <strong>Prop conflicts</strong> - Hard to know which props belong to the button vs the underlying element
                        </li>
                        <li style={{ marginBottom: 'var(--space-2)' }}>
                            <strong>Ref forwarding</strong> - Forwarding refs correctly through generic types is painful
                        </li>
                        <li>
                            <strong>Bundle size</strong> - TypeScript inference for polymorphic types can slow down IDEs
                        </li>
                    </ul>
                </div>
            </section>

            {/* Section 3: Solution 2 - asChild */}
            <section style={{ marginBottom: 'var(--space-8)' }}>
                <h2>Solution 2: The "asChild" Prop (Radix UI Approach)</h2>
                <p>
                    Instead of telling the component <em>what</em> to render via a type, you give it a
                    child element and tell it to merge its props onto that child. The consumer has full
                    control over the rendered element.
                </p>

                <pre>
                    <code>{\`// When asChild is false (default):
// Button renders its own <button> element
<Button>Click me</Button>
// Output: <button class="btn">Click me</button>

// When asChild is true:
// Button renders the child element with Button's props merged in
<Button asChild>
    <a href="/home">Home</a>
</Button>
// Output: <a href="/home" class="btn">Home</a>\`}</code>
                </pre>

                <div
                    style={{
                        background: 'var(--surface-primary)',
                        padding: 'var(--space-4)',
                        borderRadius: 'var(--radius-lg)',
                        marginTop: 'var(--space-4)',
                    }}
                >
                    <h3 style={{ marginBottom: 'var(--space-3)' }}>Advantages of asChild</h3>
                    <ul>
                        <li style={{ marginBottom: 'var(--space-2)' }}>
                            <strong>Simple types</strong> - No complex generics needed; children is just <code>ReactNode</code>
                        </li>
                        <li style={{ marginBottom: 'var(--space-2)' }}>
                            <strong>Full control</strong> - Consumer provides the exact element with its own props
                        </li>
                        <li style={{ marginBottom: 'var(--space-2)' }}>
                            <strong>Composable</strong> - Works with any element or component, including router Links
                        </li>
                        <li>
                            <strong>Clean separation</strong> - Behavior/style props stay on the parent; element props stay on the child
                        </li>
                    </ul>
                </div>
            </section>

            {/* Section 4: Interactive Demo */}
            <section style={{ marginBottom: 'var(--space-8)' }}>
                <h2>Interactive Demo</h2>
                <p>
                    Toggle <code>asChild</code> to see the Button render as either a native
                    <code>&lt;button&gt;</code> or an <code>&lt;a&gt;</code> tag, while keeping the same
                    styles.
                </p>

                <div
                    style={{
                        background: 'var(--bg-secondary)',
                        padding: 'var(--space-6)',
                        borderRadius: 'var(--radius-lg)',
                        marginTop: 'var(--space-4)',
                    }}
                >
                    <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)', cursor: 'pointer' }}>
                        <input
                            type="checkbox"
                            checked={useAsChild}
                            onChange={() => setUseAsChild(!useAsChild)}
                        />
                        <strong>Enable asChild</strong> (renders as <code>&lt;a&gt;</code> instead of <code>&lt;button&gt;</code>)
                    </label>

                    <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center' }}>
                        {useAsChild ? (
                            <DemoButton asChild variant="primary">
                                <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
                                    Visit React Docs
                                </a>
                            </DemoButton>
                        ) : (
                            <DemoButton
                                variant="primary"
                                onClick={() => setClickCount(c => c + 1)}
                            >
                                Click Me ({clickCount})
                            </DemoButton>
                        )}

                        {useAsChild ? (
                            <DemoButton asChild variant="outline">
                                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                                    GitHub
                                </a>
                            </DemoButton>
                        ) : (
                            <DemoButton variant="outline" onClick={() => setClickCount(c => c + 1)}>
                                Outline ({clickCount})
                            </DemoButton>
                        )}
                    </div>

                    <div
                        style={{
                            marginTop: 'var(--space-4)',
                            padding: 'var(--space-3)',
                            background: 'var(--bg-tertiary)',
                            borderRadius: 'var(--radius-md)',
                            fontSize: 'var(--font-size-sm)',
                        }}
                    >
                        <strong>Rendered element:</strong>{' '}
                        <code>{useAsChild ? '<a>' : '<button>'}</code>
                        {!useAsChild && <span> | Click count: {clickCount}</span>}
                    </div>

                    <pre style={{ marginTop: 'var(--space-4)', background: 'transparent' }}>
                        <code>{useAsChild
? \`<Button asChild variant="primary">
    <a href="https://react.dev" target="_blank">
        Visit React Docs
    </a>
</Button>\`
: \`<Button variant="primary" onClick={handleClick}>
    Click Me
</Button>\`}</code>
                    </pre>
                </div>
            </section>

            {/* Section 5: Implementation */}
            <section style={{ marginBottom: 'var(--space-8)' }}>
                <h2>Implementation: The Slot Component</h2>
                <p>
                    The core of the <code>asChild</code> pattern is a <code>Slot</code> component
                    that uses <code>React.cloneElement</code> to merge the parent's props onto the child element.
                </p>

                <pre>
                    <code>{\`function Slot({ children, ...slotProps }) {
    if (React.isValidElement(children)) {
        // Merge parent props onto the child element
        return React.cloneElement(children, {
            ...slotProps,           // Parent's props (styles, handlers)
            ...children.props,      // Child's own props (href, target)
            style: {
                ...slotProps.style,       // Parent styles (button look)
                ...children.props.style,  // Child styles (overrides)
            },
        })
    }
    return <span {...slotProps}>{children}</span>
}

// The Button component uses Slot when asChild is true:
function Button({ asChild, variant, children, ...props }) {
    const style = getVariantStyle(variant)

    if (asChild) {
        // Delegate rendering to the child via Slot
        return <Slot style={style} {...props}>{children}</Slot>
    }

    // Default: render a <button>
    return <button style={style} {...props}>{children}</button>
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
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>How Prop Merging Works</h3>
                    <ol style={{ paddingLeft: 'var(--space-6)' }}>
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                            Parent provides style and behavior props (className, onClick, style)
                        </li>
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                            Child provides element-specific props (href, target, type)
                        </li>
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                            <code>cloneElement</code> merges both sets of props onto the child
                        </li>
                        <li style={{ color: 'white' }}>
                            Styles are shallow-merged; child's style properties can override parent's
                        </li>
                    </ol>
                </div>
            </section>

            {/* Section 6: When to use which */}
            <section style={{ marginBottom: 'var(--space-8)' }}>
                <h2>When to Use asChild vs "as" Prop</h2>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: 'var(--space-4)',
                        marginTop: 'var(--space-4)',
                    }}
                >
                    <div
                        style={{
                            padding: 'var(--space-4)',
                            background: 'var(--surface-primary)',
                            borderRadius: 'var(--radius-lg)',
                        }}
                    >
                        <h3 style={{ color: 'var(--on-surface-primary)' }}>Use asChild When</h3>
                        <ul>
                            <li>Building a design system or component library</li>
                            <li>TypeScript strictness matters</li>
                            <li>You need to compose with third-party components (router Links)</li>
                            <li>You want clean, simple component types</li>
                        </ul>
                    </div>
                    <div
                        style={{
                            padding: 'var(--space-4)',
                            background: 'var(--surface-accent)',
                            borderRadius: 'var(--radius-lg)',
                        }}
                    >
                        <h3 style={{ color: 'var(--on-surface-accent)' }}>Use "as" Prop When</h3>
                        <ul>
                            <li>You only switch between a few known elements</li>
                            <li>Your team is familiar with the polymorphic pattern</li>
                            <li>You use a library that already provides it (Chakra, Styled Components)</li>
                            <li>Simplicity of usage outweighs type safety</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Key Takeaways */}
            <section>
                <h2>Key Takeaways</h2>
                <ul>
                    <li>
                        <code>asChild</code> lets a component delegate rendering to its child while
                        merging its own styles and behavior
                    </li>
                    <li>
                        It solves the polymorphic rendering problem without complex TypeScript generics
                    </li>
                    <li>
                        The core mechanism is a <code>Slot</code> component that uses <code>cloneElement</code> to
                        merge props
                    </li>
                    <li>
                        The consumer has full control over the rendered element and its native props
                    </li>
                    <li>
                        Popularized by Radix UI, now widely adopted in modern component libraries
                    </li>
                    <li>
                        Prefer <code>asChild</code> for design systems; the <code>as</code> prop is fine for simpler use cases
                    </li>
                </ul>
            </section>
            </div>
        </LessonLayout>
    )
}
`,h=[{id:"wrapper-bloat",label:"Before — wrapper bloat",description:'A "Button" component renders a <button> wrapper around its children. Putting an <a> inside makes a <button><a/></button>, which is invalid HTML, breaks keyboard semantics, and double-styles.',files:[{name:"App.tsx",language:"tsx",code:`function Button({ children, ...rest }: any) {
    return (
        <button {...rest} style={{ padding: '8px 16px', borderRadius: 6, border: '1px solid var(--pg-card-border)', background: 'var(--pg-card)', color: 'var(--pg-card-text)', cursor: 'pointer' }}>
            {children}
        </button>
    )
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>button-inside-link disaster</h2>
            <Button onClick={() => alert('Button clicked')}>Plain button</Button>
            {' '}
            <Button>
                <a href="https://example.com" target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>
                    Open docs
                </a>
            </Button>
            <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 12 }}>
                Inspect the DOM: invalid &lt;button&gt; wrapping &lt;a&gt;. Right-click + open-in-new-tab is broken.
            </p>
        </div>
    )
}
`}],entryFile:"App.tsx",height:320},{id:"as-child",label:"After — asChild via Slot",description:"asChild={true} tells Button to merge its styles and event handlers onto the child element instead of wrapping it. The <a> stays the root — preserving keyboard semantics, focus, right-click, and HTML validity.",files:[{name:"App.tsx",language:"tsx",code:`import { ReactNode, isValidElement, cloneElement } from 'react'

function Slot({ children, ...slotProps }: any) {
    if (isValidElement(children)) {
        return cloneElement(children, {
            ...slotProps,
            ...(children.props as any),
            style: { ...(slotProps.style || {}), ...((children.props as any)?.style || {}) },
        })
    }
    return null
}

function Button({ asChild, children, ...rest }: { asChild?: boolean; children: ReactNode; [k: string]: any }) {
    const buttonProps = {
        ...rest,
        style: { padding: '8px 16px', borderRadius: 6, border: '1px solid var(--pg-card-border)', background: 'var(--pg-card)', color: 'var(--pg-card-text)', cursor: 'pointer', display: 'inline-block', textDecoration: 'none' },
    }
    if (asChild) return <Slot {...buttonProps}>{children}</Slot>
    return <button {...buttonProps}>{children}</button>
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Button preserves the consumer's element</h2>
            <Button onClick={() => alert('Button clicked')}>Plain button</Button>
            {' '}
            <Button asChild>
                <a href="https://example.com" target="_blank" rel="noreferrer">
                    Open docs (real anchor)
                </a>
            </Button>
            <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 12 }}>
                Right-click → "Open link in new tab" works. The DOM is just &lt;a&gt; with Button's styles.
            </p>
        </div>
    )
}
`}],entryFile:"App.tsx",height:320},{id:"rich",label:"Original demo",description:"The kata's original asChild demo.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, ReactNode, ReactElement, cloneElement, isValidElement, forwardRef } from 'react'

// --- Slot: the core primitive for asChild ---

interface SlotProps {
    children: ReactNode
    [key: string]: unknown
}

function Slot({ children, ...slotProps }: SlotProps) {
    if (isValidElement(children)) {
        // Merge slotProps onto the child element
        const childProps = children.props as Record<string, unknown>
        const mergedStyle = {
            ...(slotProps.style as object || {}),
            ...(childProps.style as object || {}),
        }
        return cloneElement(children as ReactElement<Record<string, unknown>>, {
            ...slotProps,
            ...childProps,
            style: mergedStyle,
        })
    }
    // If children is just text or fragment, wrap in span
    return <span {...slotProps}>{children}</span>
}

// --- Button with asChild support ---

interface ButtonProps {
    asChild?: boolean
    variant?: 'primary' | 'outline' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    children: ReactNode
    onClick?: () => void
}

function Button({ asChild, variant = 'primary', size = 'md', children, onClick }: ButtonProps) {
    const baseStyle: React.CSSProperties = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        fontWeight: 600,
        borderRadius: 8,
        cursor: 'pointer',
        textDecoration: 'none',
        border: 'none',
        transition: 'opacity 0.15s',
        fontSize: size === 'sm' ? 13 : size === 'lg' ? 16 : 14,
        padding: size === 'sm' ? '6px 12px' : size === 'lg' ? '12px 24px' : '8px 16px',
        ...(variant === 'primary' && { background: '#4361ee', color: 'white' }),
        ...(variant === 'outline' && { background: 'transparent', border: '2px solid #4361ee', color: '#4361ee' }),
        ...(variant === 'ghost' && { background: 'transparent', color: '#4361ee' }),
    }

    if (asChild) {
        return <Slot style={baseStyle} onClick={onClick}>{children}</Slot>
    }

    return (
        <button style={baseStyle} onClick={onClick}>
            {children}
        </button>
    )
}

// --- Demo App ---

export default function App() {
    const [useAsChild, setUseAsChild] = useState(false)
    const [variant, setVariant] = useState<'primary' | 'outline' | 'ghost'>('primary')

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>asChild Pattern Demo</h2>

            <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, cursor: 'pointer' }}>
                    <input
                        type="checkbox"
                        checked={useAsChild}
                        onChange={() => setUseAsChild(!useAsChild)}
                    />
                    <strong>Enable asChild</strong> (renders as {'<a>'} instead of {'<button>'})
                </label>

                <div style={{ display: 'flex', gap: 8 }}>
                    {(['primary', 'outline', 'ghost'] as const).map(v => (
                        <button
                            key={v}
                            onClick={() => setVariant(v)}
                            style={{
                                padding: '4px 12px',
                                background: variant === v ? '#4361ee' : '#eee',
                                color: variant === v ? 'white' : '#333',
                                border: 'none',
                                borderRadius: 6,
                                cursor: 'pointer',
                            }}
                        >
                            {v}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ padding: 24, background: '#f5f5f5', borderRadius: 12 }}>
                {useAsChild ? (
                    <Button asChild variant={variant}>
                        <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
                            Visit React Docs
                        </a>
                    </Button>
                ) : (
                    <Button variant={variant} onClick={() => alert('Button clicked!')}>
                        Click Me
                    </Button>
                )}

                <p style={{ marginTop: 16, fontSize: 13, color: 'var(--pg-muted)' }}>
                    Rendered as: <code>{useAsChild ? '<a>' : '<button>'}</code>
                    {' '}| Inspect the DOM to verify!
                </p>
            </div>
        </div>
    )
}
`}],entryFile:"App.tsx",height:400}];function u({children:t,...n}){if(a.isValidElement(t)){const r=t.props,o={...n.style||{},...r.style||{}};return a.cloneElement(t,{...n,...r,style:o})}return e.jsx("span",{...n,children:t})}function i({asChild:t,variant:n="primary",children:r,onClick:o}){const s={display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"var(--space-2)",fontWeight:600,borderRadius:"var(--radius-md)",cursor:"pointer",textDecoration:"none",border:"none",padding:"var(--space-3) var(--space-5)",fontSize:"var(--font-size-base)",...n==="primary"&&{background:"var(--color-primary-500)",color:"white"},...n==="outline"&&{background:"transparent",border:"2px solid var(--color-primary-500)",color:"var(--color-primary-500)"}};return t?e.jsx(u,{style:s,onClick:o,children:r}):e.jsx("button",{style:s,onClick:o,children:r})}function x(){const[t,n]=a.useState(!1),[r,o]=a.useState(0);return e.jsx(l,{title:"asChild Pattern",playgroundVariants:h,sourceCode:p,children:e.jsxs("div",{children:[e.jsxs("p",{children:["The ",e.jsx("code",{children:"asChild"})," pattern lets a component delegate its rendering to its child element while merging its own behavior and styles onto that child. Instead of rendering its default element (e.g., a ",e.jsx("code",{children:"<button>"}),"), the component passes its props down to whatever child you provide. This pattern was popularized by Radix UI."]}),e.jsx(d,{}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"The Problem"}),e.jsxs("p",{children:["You build a ",e.jsx("code",{children:"<Button>"})," component with specific styles and behavior. But sometimes you need that same button to render as an ",e.jsx("code",{children:"<a>"})," tag for navigation, or as a ",e.jsx("code",{children:"<Link>"})," from your router. How do you handle this without duplicating styles?"]}),e.jsx("pre",{children:e.jsx("code",{children:`// You want a Button that looks the same but renders as a link:
<Button>Click me</Button>          // renders <button>
<Button as="a" href="/home">Home</Button>  // renders <a>

// But what about a router Link?
<Button as={Link} to="/dashboard">Dashboard</Button>

// TypeScript gets confused: which props are valid?`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:'Solution 1: The "as" Prop (Polymorphic Components)'}),e.jsxs("p",{children:["The traditional approach uses an ",e.jsx("code",{children:"as"})," prop to specify which element to render. Libraries like Styled Components and Chakra UI use this pattern."]}),e.jsx("pre",{children:e.jsx("code",{children:`interface ButtonProps<T extends React.ElementType = 'button'> {
    as?: T
    children: ReactNode
}

// The component renders whatever element "as" specifies
function Button<T extends React.ElementType = 'button'>({
    as,
    children,
    ...props
}: ButtonProps<T> & React.ComponentPropsWithoutRef<T>) {
    const Component = as || 'button'
    return <Component className="btn" {...props}>{children}</Component>
}

// Usage
<Button>Click me</Button>
<Button as="a" href="/home">Home</Button>`})}),e.jsxs("div",{style:{background:"var(--surface-accent)",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{marginBottom:"var(--space-3)"},children:'Problems with "as"'}),e.jsxs("ul",{children:[e.jsxs("li",{style:{marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"TypeScript complexity"})," - Generic types become deeply nested and hard to maintain"]}),e.jsxs("li",{style:{marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Prop conflicts"})," - Hard to know which props belong to the button vs the underlying element"]}),e.jsxs("li",{style:{marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Ref forwarding"})," - Forwarding refs correctly through generic types is painful"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Bundle size"})," - TypeScript inference for polymorphic types can slow down IDEs"]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:'Solution 2: The "asChild" Prop (Radix UI Approach)'}),e.jsxs("p",{children:["Instead of telling the component ",e.jsx("em",{children:"what"})," to render via a type, you give it a child element and tell it to merge its props onto that child. The consumer has full control over the rendered element."]}),e.jsx("pre",{children:e.jsx("code",{children:`// When asChild is false (default):
// Button renders its own <button> element
<Button>Click me</Button>
// Output: <button class="btn">Click me</button>

// When asChild is true:
// Button renders the child element with Button's props merged in
<Button asChild>
    <a href="/home">Home</a>
</Button>
// Output: <a href="/home" class="btn">Home</a>`})}),e.jsxs("div",{style:{background:"var(--surface-primary)",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{marginBottom:"var(--space-3)"},children:"Advantages of asChild"}),e.jsxs("ul",{children:[e.jsxs("li",{style:{marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Simple types"})," - No complex generics needed; children is just ",e.jsx("code",{children:"ReactNode"})]}),e.jsxs("li",{style:{marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Full control"})," - Consumer provides the exact element with its own props"]}),e.jsxs("li",{style:{marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Composable"})," - Works with any element or component, including router Links"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Clean separation"})," - Behavior/style props stay on the parent; element props stay on the child"]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Interactive Demo"}),e.jsxs("p",{children:["Toggle ",e.jsx("code",{children:"asChild"})," to see the Button render as either a native",e.jsx("code",{children:"<button>"})," or an ",e.jsx("code",{children:"<a>"})," tag, while keeping the same styles."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"var(--space-2)",marginBottom:"var(--space-4)",cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:t,onChange:()=>n(!t)}),e.jsx("strong",{children:"Enable asChild"})," (renders as ",e.jsx("code",{children:"<a>"})," instead of ",e.jsx("code",{children:"<button>"}),")"]}),e.jsxs("div",{style:{display:"flex",gap:"var(--space-4)",alignItems:"center"},children:[t?e.jsx(i,{asChild:!0,variant:"primary",children:e.jsx("a",{href:"https://react.dev",target:"_blank",rel:"noopener noreferrer",children:"Visit React Docs"})}):e.jsxs(i,{variant:"primary",onClick:()=>o(s=>s+1),children:["Click Me (",r,")"]}),t?e.jsx(i,{asChild:!0,variant:"outline",children:e.jsx("a",{href:"https://github.com",target:"_blank",rel:"noopener noreferrer",children:"GitHub"})}):e.jsxs(i,{variant:"outline",onClick:()=>o(s=>s+1),children:["Outline (",r,")"]})]}),e.jsxs("div",{style:{marginTop:"var(--space-4)",padding:"var(--space-3)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-sm)"},children:[e.jsx("strong",{children:"Rendered element:"})," ",e.jsx("code",{children:t?"<a>":"<button>"}),!t&&e.jsxs("span",{children:[" | Click count: ",r]})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)",background:"transparent"},children:e.jsx("code",{children:t?`<Button asChild variant="primary">
    <a href="https://react.dev" target="_blank">
        Visit React Docs
    </a>
</Button>`:`<Button variant="primary" onClick={handleClick}>
    Click Me
</Button>`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Implementation: The Slot Component"}),e.jsxs("p",{children:["The core of the ",e.jsx("code",{children:"asChild"})," pattern is a ",e.jsx("code",{children:"Slot"})," component that uses ",e.jsx("code",{children:"React.cloneElement"})," to merge the parent's props onto the child element."]}),e.jsx("pre",{children:e.jsx("code",{children:`function Slot({ children, ...slotProps }) {
    if (React.isValidElement(children)) {
        // Merge parent props onto the child element
        return React.cloneElement(children, {
            ...slotProps,           // Parent's props (styles, handlers)
            ...children.props,      // Child's own props (href, target)
            style: {
                ...slotProps.style,       // Parent styles (button look)
                ...children.props.style,  // Child styles (overrides)
            },
        })
    }
    return <span {...slotProps}>{children}</span>
}

// The Button component uses Slot when asChild is true:
function Button({ asChild, variant, children, ...props }) {
    const style = getVariantStyle(variant)

    if (asChild) {
        // Delegate rendering to the child via Slot
        return <Slot style={style} {...props}>{children}</Slot>
    }

    // Default: render a <button>
    return <button style={style} {...props}>{children}</button>
}`})}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"How Prop Merging Works"}),e.jsxs("ol",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Parent provides style and behavior props (className, onClick, style)"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Child provides element-specific props (href, target, type)"}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("code",{children:"cloneElement"})," merges both sets of props onto the child"]}),e.jsx("li",{style:{color:"white"},children:"Styles are shallow-merged; child's style properties can override parent's"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:'When to Use asChild vs "as" Prop'}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{style:{color:"var(--on-surface-primary)"},children:"Use asChild When"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Building a design system or component library"}),e.jsx("li",{children:"TypeScript strictness matters"}),e.jsx("li",{children:"You need to compose with third-party components (router Links)"}),e.jsx("li",{children:"You want clean, simple component types"})]})]}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{style:{color:"var(--on-surface-accent)"},children:'Use "as" Prop When'}),e.jsxs("ul",{children:[e.jsx("li",{children:"You only switch between a few known elements"}),e.jsx("li",{children:"Your team is familiar with the polymorphic pattern"}),e.jsx("li",{children:"You use a library that already provides it (Chakra, Styled Components)"}),e.jsx("li",{children:"Simplicity of usage outweighs type safety"})]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("code",{children:"asChild"})," lets a component delegate rendering to its child while merging its own styles and behavior"]}),e.jsx("li",{children:"It solves the polymorphic rendering problem without complex TypeScript generics"}),e.jsxs("li",{children:["The core mechanism is a ",e.jsx("code",{children:"Slot"})," component that uses ",e.jsx("code",{children:"cloneElement"})," to merge props"]}),e.jsx("li",{children:"The consumer has full control over the rendered element and its native props"}),e.jsx("li",{children:"Popularized by Radix UI, now widely adopted in modern component libraries"}),e.jsxs("li",{children:["Prefer ",e.jsx("code",{children:"asChild"})," for design systems; the ",e.jsx("code",{children:"as"})," prop is fine for simpler use cases"]})]})]})]})})}export{x as default,h as playgroundVariants};
//# sourceMappingURL=AsChildPattern-Cmodfi46.js.map
