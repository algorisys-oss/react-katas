import{j as e,r as a}from"./react-vendor-olMRkPl8.js";import{L as l}from"./lesson-layout-NT7USJ6a.js";import{D as c}from"./diagram-k6dL6BqA.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";function d(){return e.jsxs(c,{title:"asChild — merge props onto the child instead of wrapping it",caption:"Wrapping <a> in <button> is invalid HTML and breaks right-click / keyboard semantics. asChild uses Slot to clone the child element with Button's props applied — the <a> stays the rendered element.",viewBox:"0 0 720 290",children:[e.jsx("text",{x:"180",y:"36",textAnchor:"middle",className:"label-muted",children:"WITHOUT asChild"}),e.jsx("rect",{x:"40",y:"50",width:"280",height:"200",rx:"10",className:"box-muted"}),e.jsx("text",{x:"60",y:"78",className:"label",children:"<Button>"}),e.jsx("rect",{x:"60",y:"92",width:"240",height:"140",rx:"6",className:"box"}),e.jsx("text",{x:"76",y:"116",className:"label-mono",children:"<button>     ← extra wrapper"}),e.jsx("rect",{x:"80",y:"128",width:"200",height:"80",rx:"6",className:"box"}),e.jsx("text",{x:"100",y:"152",className:"label-mono",children:'<a href="...">'}),e.jsx("text",{x:"100",y:"172",className:"label",children:"     Open docs"}),e.jsx("text",{x:"100",y:"192",className:"label-mono",children:"</a>"}),e.jsx("text",{x:"76",y:"222",className:"label-mono",children:"</button>"}),e.jsx("text",{x:"540",y:"36",textAnchor:"middle",className:"label-muted",children:"WITH asChild"}),e.jsx("rect",{x:"400",y:"50",width:"280",height:"200",rx:"10",className:"box-accent"}),e.jsx("text",{x:"420",y:"78",className:"label",children:"<Button asChild>"}),e.jsx("rect",{x:"420",y:"92",width:"240",height:"140",rx:"6",className:"box-accent"}),e.jsx("text",{x:"436",y:"116",className:"label-accent",children:"SLOT MERGES PROPS"}),e.jsx("rect",{x:"440",y:"128",width:"200",height:"80",rx:"6",className:"box"}),e.jsx("text",{x:"460",y:"152",className:"label-mono",children:'<a href="..." style={btn}>'}),e.jsx("text",{x:"460",y:"172",className:"label",children:"     Open docs"}),e.jsx("text",{x:"460",y:"192",className:"label-mono",children:"</a>"}),e.jsx("text",{x:"436",y:"222",className:"label-mono",children:"</Button>"}),e.jsx("text",{x:"360",y:"276",textAnchor:"middle",className:"label-muted",children:"Same Button styles, but the consumer's element semantics survive"})]})}const p=`import { useState, ReactNode, ReactElement, cloneElement, isValidElement } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import { AsChildDiagram } from '@components/diagrams'\r
import sourceCode from './AsChildPattern.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
    {\r
        id: 'wrapper-bloat',\r
        label: 'Before — wrapper bloat',\r
        description:\r
            'A "Button" component renders a <button> wrapper around its children. Putting an <a> inside makes a <button><a/></button>, which is invalid HTML, breaks keyboard semantics, and double-styles.',\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`function Button({ children, ...rest }: any) {\r
    return (\r
        <button {...rest} style={{ padding: '8px 16px', borderRadius: 6, border: '1px solid var(--pg-card-border)', background: 'var(--pg-card)', color: 'var(--pg-card-text)', cursor: 'pointer' }}>\r
            {children}\r
        </button>\r
    )\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>button-inside-link disaster</h2>\r
            <Button onClick={() => alert('Button clicked')}>Plain button</Button>\r
            {' '}\r
            <Button>\r
                <a href="https://example.com" target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>\r
                    Open docs\r
                </a>\r
            </Button>\r
            <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 12 }}>\r
                Inspect the DOM: invalid &lt;button&gt; wrapping &lt;a&gt;. Right-click + open-in-new-tab is broken.\r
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
        id: 'as-child',\r
        label: 'After — asChild via Slot',\r
        description:\r
            "asChild={true} tells Button to merge its styles and event handlers onto the child element instead of wrapping it. The <a> stays the root — preserving keyboard semantics, focus, right-click, and HTML validity.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { ReactNode, isValidElement, cloneElement } from 'react'\r
\r
function Slot({ children, ...slotProps }: any) {\r
    if (isValidElement(children)) {\r
        return cloneElement(children, {\r
            ...slotProps,\r
            ...(children.props as any),\r
            style: { ...(slotProps.style || {}), ...((children.props as any)?.style || {}) },\r
        })\r
    }\r
    return null\r
}\r
\r
function Button({ asChild, children, ...rest }: { asChild?: boolean; children: ReactNode; [k: string]: any }) {\r
    const buttonProps = {\r
        ...rest,\r
        style: { padding: '8px 16px', borderRadius: 6, border: '1px solid var(--pg-card-border)', background: 'var(--pg-card)', color: 'var(--pg-card-text)', cursor: 'pointer', display: 'inline-block', textDecoration: 'none' },\r
    }\r
    if (asChild) return <Slot {...buttonProps}>{children}</Slot>\r
    return <button {...buttonProps}>{children}</button>\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Button preserves the consumer's element</h2>\r
            <Button onClick={() => alert('Button clicked')}>Plain button</Button>\r
            {' '}\r
            <Button asChild>\r
                <a href="https://example.com" target="_blank" rel="noreferrer">\r
                    Open docs (real anchor)\r
                </a>\r
            </Button>\r
            <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 12 }}>\r
                Right-click → "Open link in new tab" works. The DOM is just &lt;a&gt; with Button's styles.\r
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
        id: 'rich',\r
        label: 'Original demo',\r
        description: "The kata's original asChild demo.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
            language: 'tsx',\r
            code: \`import { useState, ReactNode, ReactElement, cloneElement, isValidElement, forwardRef } from 'react'\r
\r
// --- Slot: the core primitive for asChild ---\r
\r
interface SlotProps {\r
    children: ReactNode\r
    [key: string]: unknown\r
}\r
\r
function Slot({ children, ...slotProps }: SlotProps) {\r
    if (isValidElement(children)) {\r
        // Merge slotProps onto the child element\r
        const childProps = children.props as Record<string, unknown>\r
        const mergedStyle = {\r
            ...(slotProps.style as object || {}),\r
            ...(childProps.style as object || {}),\r
        }\r
        return cloneElement(children as ReactElement<Record<string, unknown>>, {\r
            ...slotProps,\r
            ...childProps,\r
            style: mergedStyle,\r
        })\r
    }\r
    // If children is just text or fragment, wrap in span\r
    return <span {...slotProps}>{children}</span>\r
}\r
\r
// --- Button with asChild support ---\r
\r
interface ButtonProps {\r
    asChild?: boolean\r
    variant?: 'primary' | 'outline' | 'ghost'\r
    size?: 'sm' | 'md' | 'lg'\r
    children: ReactNode\r
    onClick?: () => void\r
}\r
\r
function Button({ asChild, variant = 'primary', size = 'md', children, onClick }: ButtonProps) {\r
    const baseStyle: React.CSSProperties = {\r
        display: 'inline-flex',\r
        alignItems: 'center',\r
        justifyContent: 'center',\r
        gap: 8,\r
        fontWeight: 600,\r
        borderRadius: 8,\r
        cursor: 'pointer',\r
        textDecoration: 'none',\r
        border: 'none',\r
        transition: 'opacity 0.15s',\r
        fontSize: size === 'sm' ? 13 : size === 'lg' ? 16 : 14,\r
        padding: size === 'sm' ? '6px 12px' : size === 'lg' ? '12px 24px' : '8px 16px',\r
        ...(variant === 'primary' && { background: '#4361ee', color: 'white' }),\r
        ...(variant === 'outline' && { background: 'transparent', border: '2px solid #4361ee', color: '#4361ee' }),\r
        ...(variant === 'ghost' && { background: 'transparent', color: '#4361ee' }),\r
    }\r
\r
    if (asChild) {\r
        return <Slot style={baseStyle} onClick={onClick}>{children}</Slot>\r
    }\r
\r
    return (\r
        <button style={baseStyle} onClick={onClick}>\r
            {children}\r
        </button>\r
    )\r
}\r
\r
// --- Demo App ---\r
\r
export default function App() {\r
    const [useAsChild, setUseAsChild] = useState(false)\r
    const [variant, setVariant] = useState<'primary' | 'outline' | 'ghost'>('primary')\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>asChild Pattern Demo</h2>\r
\r
            <div style={{ marginBottom: 16 }}>\r
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, cursor: 'pointer' }}>\r
                    <input\r
                        type="checkbox"\r
                        checked={useAsChild}\r
                        onChange={() => setUseAsChild(!useAsChild)}\r
                    />\r
                    <strong>Enable asChild</strong> (renders as {'<a>'} instead of {'<button>'})\r
                </label>\r
\r
                <div style={{ display: 'flex', gap: 8 }}>\r
                    {(['primary', 'outline', 'ghost'] as const).map(v => (\r
                        <button\r
                            key={v}\r
                            onClick={() => setVariant(v)}\r
                            style={{\r
                                padding: '4px 12px',\r
                                background: variant === v ? '#4361ee' : '#eee',\r
                                color: variant === v ? 'white' : '#333',\r
                                border: 'none',\r
                                borderRadius: 6,\r
                                cursor: 'pointer',\r
                            }}\r
                        >\r
                            {v}\r
                        </button>\r
                    ))}\r
                </div>\r
            </div>\r
\r
            <div style={{ padding: 24, background: '#f5f5f5', borderRadius: 12 }}>\r
                {useAsChild ? (\r
                    <Button asChild variant={variant}>\r
                        <a href="https://react.dev" target="_blank" rel="noopener noreferrer">\r
                            Visit React Docs\r
                        </a>\r
                    </Button>\r
                ) : (\r
                    <Button variant={variant} onClick={() => alert('Button clicked!')}>\r
                        Click Me\r
                    </Button>\r
                )}\r
\r
                <p style={{ marginTop: 16, fontSize: 13, color: 'var(--pg-muted)' }}>\r
                    Rendered as: <code>{useAsChild ? '<a>' : '<button>'}</code>\r
                    {' '}| Inspect the DOM to verify!\r
                </p>\r
            </div>\r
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
// --- Slot component for merging props onto child ---\r
\r
interface SlotProps {\r
    children: ReactNode\r
    [key: string]: unknown\r
}\r
\r
function Slot({ children, ...slotProps }: SlotProps) {\r
    if (isValidElement(children)) {\r
        const childProps = children.props as Record<string, unknown>\r
        const mergedStyle = {\r
            ...(slotProps.style as object || {}),\r
            ...(childProps.style as object || {}),\r
        }\r
        return cloneElement(children as ReactElement<Record<string, unknown>>, {\r
            ...slotProps,\r
            ...childProps,\r
            style: mergedStyle,\r
        })\r
    }\r
    return <span {...slotProps}>{children}</span>\r
}\r
\r
// --- Button with asChild support ---\r
\r
interface DemoButtonProps {\r
    asChild?: boolean\r
    variant?: 'primary' | 'outline'\r
    children: ReactNode\r
    onClick?: () => void\r
}\r
\r
function DemoButton({ asChild, variant = 'primary', children, onClick }: DemoButtonProps) {\r
    const baseStyle: React.CSSProperties = {\r
        display: 'inline-flex',\r
        alignItems: 'center',\r
        justifyContent: 'center',\r
        gap: 'var(--space-2)',\r
        fontWeight: 600,\r
        borderRadius: 'var(--radius-md)',\r
        cursor: 'pointer',\r
        textDecoration: 'none',\r
        border: 'none',\r
        padding: 'var(--space-3) var(--space-5)',\r
        fontSize: 'var(--font-size-base)',\r
        ...(variant === 'primary' && { background: 'var(--color-primary-500)', color: 'white' }),\r
        ...(variant === 'outline' && { background: 'transparent', border: '2px solid var(--color-primary-500)', color: 'var(--color-primary-500)' }),\r
    }\r
\r
    if (asChild) {\r
        return <Slot style={baseStyle} onClick={onClick}>{children}</Slot>\r
    }\r
\r
    return (\r
        <button style={baseStyle} onClick={onClick}>\r
            {children}\r
        </button>\r
    )\r
}\r
\r
export default function AsChildPattern() {\r
    const [useAsChild, setUseAsChild] = useState(false)\r
    const [clickCount, setClickCount] = useState(0)\r
\r
    return (\r
        <LessonLayout title="asChild Pattern" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
            <div>\r
            <p>\r
                The <code>asChild</code> pattern lets a component delegate its rendering to its\r
                child element while merging its own behavior and styles onto that child. Instead\r
                of rendering its default element (e.g., a <code>&lt;button&gt;</code>), the\r
                component passes its props down to whatever child you provide. This pattern was\r
                popularized by Radix UI.\r
            </p>\r
\r
            <AsChildDiagram />\r
\r
            {/* Section 1: The Problem */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>The Problem</h2>\r
                <p>\r
                    You build a <code>&lt;Button&gt;</code> component with specific styles and behavior.\r
                    But sometimes you need that same button to render as an <code>&lt;a&gt;</code> tag\r
                    for navigation, or as a <code>&lt;Link&gt;</code> from your router. How do you\r
                    handle this without duplicating styles?\r
                </p>\r
\r
                <pre>\r
                    <code>{\`// You want a Button that looks the same but renders as a link:\r
<Button>Click me</Button>          // renders <button>\r
<Button as="a" href="/home">Home</Button>  // renders <a>\r
\r
// But what about a router Link?\r
<Button as={Link} to="/dashboard">Dashboard</Button>\r
\r
// TypeScript gets confused: which props are valid?\`}</code>\r
                </pre>\r
            </section>\r
\r
            {/* Section 2: Solution 1 - the "as" prop */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Solution 1: The "as" Prop (Polymorphic Components)</h2>\r
                <p>\r
                    The traditional approach uses an <code>as</code> prop to specify which element to render.\r
                    Libraries like Styled Components and Chakra UI use this pattern.\r
                </p>\r
\r
                <pre>\r
                    <code>{\`interface ButtonProps<T extends React.ElementType = 'button'> {\r
    as?: T\r
    children: ReactNode\r
}\r
\r
// The component renders whatever element "as" specifies\r
function Button<T extends React.ElementType = 'button'>({\r
    as,\r
    children,\r
    ...props\r
}: ButtonProps<T> & React.ComponentPropsWithoutRef<T>) {\r
    const Component = as || 'button'\r
    return <Component className="btn" {...props}>{children}</Component>\r
}\r
\r
// Usage\r
<Button>Click me</Button>\r
<Button as="a" href="/home">Home</Button>\`}</code>\r
                </pre>\r
\r
                <div\r
                    style={{\r
                        background: 'var(--surface-accent)',\r
                        padding: 'var(--space-4)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                    }}\r
                >\r
                    <h3 style={{ marginBottom: 'var(--space-3)' }}>Problems with "as"</h3>\r
                    <ul>\r
                        <li style={{ marginBottom: 'var(--space-2)' }}>\r
                            <strong>TypeScript complexity</strong> - Generic types become deeply nested and hard to maintain\r
                        </li>\r
                        <li style={{ marginBottom: 'var(--space-2)' }}>\r
                            <strong>Prop conflicts</strong> - Hard to know which props belong to the button vs the underlying element\r
                        </li>\r
                        <li style={{ marginBottom: 'var(--space-2)' }}>\r
                            <strong>Ref forwarding</strong> - Forwarding refs correctly through generic types is painful\r
                        </li>\r
                        <li>\r
                            <strong>Bundle size</strong> - TypeScript inference for polymorphic types can slow down IDEs\r
                        </li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            {/* Section 3: Solution 2 - asChild */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Solution 2: The "asChild" Prop (Radix UI Approach)</h2>\r
                <p>\r
                    Instead of telling the component <em>what</em> to render via a type, you give it a\r
                    child element and tell it to merge its props onto that child. The consumer has full\r
                    control over the rendered element.\r
                </p>\r
\r
                <pre>\r
                    <code>{\`// When asChild is false (default):\r
// Button renders its own <button> element\r
<Button>Click me</Button>\r
// Output: <button class="btn">Click me</button>\r
\r
// When asChild is true:\r
// Button renders the child element with Button's props merged in\r
<Button asChild>\r
    <a href="/home">Home</a>\r
</Button>\r
// Output: <a href="/home" class="btn">Home</a>\`}</code>\r
                </pre>\r
\r
                <div\r
                    style={{\r
                        background: 'var(--surface-primary)',\r
                        padding: 'var(--space-4)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                    }}\r
                >\r
                    <h3 style={{ marginBottom: 'var(--space-3)' }}>Advantages of asChild</h3>\r
                    <ul>\r
                        <li style={{ marginBottom: 'var(--space-2)' }}>\r
                            <strong>Simple types</strong> - No complex generics needed; children is just <code>ReactNode</code>\r
                        </li>\r
                        <li style={{ marginBottom: 'var(--space-2)' }}>\r
                            <strong>Full control</strong> - Consumer provides the exact element with its own props\r
                        </li>\r
                        <li style={{ marginBottom: 'var(--space-2)' }}>\r
                            <strong>Composable</strong> - Works with any element or component, including router Links\r
                        </li>\r
                        <li>\r
                            <strong>Clean separation</strong> - Behavior/style props stay on the parent; element props stay on the child\r
                        </li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            {/* Section 4: Interactive Demo */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Interactive Demo</h2>\r
                <p>\r
                    Toggle <code>asChild</code> to see the Button render as either a native\r
                    <code>&lt;button&gt;</code> or an <code>&lt;a&gt;</code> tag, while keeping the same\r
                    styles.\r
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
                    <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)', cursor: 'pointer' }}>\r
                        <input\r
                            type="checkbox"\r
                            checked={useAsChild}\r
                            onChange={() => setUseAsChild(!useAsChild)}\r
                        />\r
                        <strong>Enable asChild</strong> (renders as <code>&lt;a&gt;</code> instead of <code>&lt;button&gt;</code>)\r
                    </label>\r
\r
                    <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center' }}>\r
                        {useAsChild ? (\r
                            <DemoButton asChild variant="primary">\r
                                <a href="https://react.dev" target="_blank" rel="noopener noreferrer">\r
                                    Visit React Docs\r
                                </a>\r
                            </DemoButton>\r
                        ) : (\r
                            <DemoButton\r
                                variant="primary"\r
                                onClick={() => setClickCount(c => c + 1)}\r
                            >\r
                                Click Me ({clickCount})\r
                            </DemoButton>\r
                        )}\r
\r
                        {useAsChild ? (\r
                            <DemoButton asChild variant="outline">\r
                                <a href="https://github.com" target="_blank" rel="noopener noreferrer">\r
                                    GitHub\r
                                </a>\r
                            </DemoButton>\r
                        ) : (\r
                            <DemoButton variant="outline" onClick={() => setClickCount(c => c + 1)}>\r
                                Outline ({clickCount})\r
                            </DemoButton>\r
                        )}\r
                    </div>\r
\r
                    <div\r
                        style={{\r
                            marginTop: 'var(--space-4)',\r
                            padding: 'var(--space-3)',\r
                            background: 'var(--bg-tertiary)',\r
                            borderRadius: 'var(--radius-md)',\r
                            fontSize: 'var(--font-size-sm)',\r
                        }}\r
                    >\r
                        <strong>Rendered element:</strong>{' '}\r
                        <code>{useAsChild ? '<a>' : '<button>'}</code>\r
                        {!useAsChild && <span> | Click count: {clickCount}</span>}\r
                    </div>\r
\r
                    <pre style={{ marginTop: 'var(--space-4)', background: 'transparent' }}>\r
                        <code>{useAsChild\r
? \`<Button asChild variant="primary">\r
    <a href="https://react.dev" target="_blank">\r
        Visit React Docs\r
    </a>\r
</Button>\`\r
: \`<Button variant="primary" onClick={handleClick}>\r
    Click Me\r
</Button>\`}</code>\r
                    </pre>\r
                </div>\r
            </section>\r
\r
            {/* Section 5: Implementation */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Implementation: The Slot Component</h2>\r
                <p>\r
                    The core of the <code>asChild</code> pattern is a <code>Slot</code> component\r
                    that uses <code>React.cloneElement</code> to merge the parent's props onto the child element.\r
                </p>\r
\r
                <pre>\r
                    <code>{\`function Slot({ children, ...slotProps }) {\r
    if (React.isValidElement(children)) {\r
        // Merge parent props onto the child element\r
        return React.cloneElement(children, {\r
            ...slotProps,           // Parent's props (styles, handlers)\r
            ...children.props,      // Child's own props (href, target)\r
            style: {\r
                ...slotProps.style,       // Parent styles (button look)\r
                ...children.props.style,  // Child styles (overrides)\r
            },\r
        })\r
    }\r
    return <span {...slotProps}>{children}</span>\r
}\r
\r
// The Button component uses Slot when asChild is true:\r
function Button({ asChild, variant, children, ...props }) {\r
    const style = getVariantStyle(variant)\r
\r
    if (asChild) {\r
        // Delegate rendering to the child via Slot\r
        return <Slot style={style} {...props}>{children}</Slot>\r
    }\r
\r
    // Default: render a <button>\r
    return <button style={style} {...props}>{children}</button>\r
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
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>How Prop Merging Works</h3>\r
                    <ol style={{ paddingLeft: 'var(--space-6)' }}>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Parent provides style and behavior props (className, onClick, style)\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Child provides element-specific props (href, target, type)\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <code>cloneElement</code> merges both sets of props onto the child\r
                        </li>\r
                        <li style={{ color: 'white' }}>\r
                            Styles are shallow-merged; child's style properties can override parent's\r
                        </li>\r
                    </ol>\r
                </div>\r
            </section>\r
\r
            {/* Section 6: When to use which */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>When to Use asChild vs "as" Prop</h2>\r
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
                        <h3 style={{ color: 'var(--on-surface-primary)' }}>Use asChild When</h3>\r
                        <ul>\r
                            <li>Building a design system or component library</li>\r
                            <li>TypeScript strictness matters</li>\r
                            <li>You need to compose with third-party components (router Links)</li>\r
                            <li>You want clean, simple component types</li>\r
                        </ul>\r
                    </div>\r
                    <div\r
                        style={{\r
                            padding: 'var(--space-4)',\r
                            background: 'var(--surface-accent)',\r
                            borderRadius: 'var(--radius-lg)',\r
                        }}\r
                    >\r
                        <h3 style={{ color: 'var(--on-surface-accent)' }}>Use "as" Prop When</h3>\r
                        <ul>\r
                            <li>You only switch between a few known elements</li>\r
                            <li>Your team is familiar with the polymorphic pattern</li>\r
                            <li>You use a library that already provides it (Chakra, Styled Components)</li>\r
                            <li>Simplicity of usage outweighs type safety</li>\r
                        </ul>\r
                    </div>\r
                </div>\r
            </section>\r
\r
            {/* Key Takeaways */}\r
            <section>\r
                <h2>Key Takeaways</h2>\r
                <ul>\r
                    <li>\r
                        <code>asChild</code> lets a component delegate rendering to its child while\r
                        merging its own styles and behavior\r
                    </li>\r
                    <li>\r
                        It solves the polymorphic rendering problem without complex TypeScript generics\r
                    </li>\r
                    <li>\r
                        The core mechanism is a <code>Slot</code> component that uses <code>cloneElement</code> to\r
                        merge props\r
                    </li>\r
                    <li>\r
                        The consumer has full control over the rendered element and its native props\r
                    </li>\r
                    <li>\r
                        Popularized by Radix UI, now widely adopted in modern component libraries\r
                    </li>\r
                    <li>\r
                        Prefer <code>asChild</code> for design systems; the <code>as</code> prop is fine for simpler use cases\r
                    </li>\r
                </ul>\r
            </section>\r
            </div>\r
        </LessonLayout>\r
    )\r
}\r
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
`}],entryFile:"App.tsx",height:400}];function u({children:r,...n}){if(a.isValidElement(r)){const t=r.props,o={...n.style||{},...t.style||{}};return a.cloneElement(r,{...n,...t,style:o})}return e.jsx("span",{...n,children:r})}function i({asChild:r,variant:n="primary",children:t,onClick:o}){const s={display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"var(--space-2)",fontWeight:600,borderRadius:"var(--radius-md)",cursor:"pointer",textDecoration:"none",border:"none",padding:"var(--space-3) var(--space-5)",fontSize:"var(--font-size-base)",...n==="primary"&&{background:"var(--color-primary-500)",color:"white"},...n==="outline"&&{background:"transparent",border:"2px solid var(--color-primary-500)",color:"var(--color-primary-500)"}};return r?e.jsx(u,{style:s,onClick:o,children:t}):e.jsx("button",{style:s,onClick:o,children:t})}function x(){const[r,n]=a.useState(!1),[t,o]=a.useState(0);return e.jsx(l,{title:"asChild Pattern",playgroundVariants:h,sourceCode:p,children:e.jsxs("div",{children:[e.jsxs("p",{children:["The ",e.jsx("code",{children:"asChild"})," pattern lets a component delegate its rendering to its child element while merging its own behavior and styles onto that child. Instead of rendering its default element (e.g., a ",e.jsx("code",{children:"<button>"}),"), the component passes its props down to whatever child you provide. This pattern was popularized by Radix UI."]}),e.jsx(d,{}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"The Problem"}),e.jsxs("p",{children:["You build a ",e.jsx("code",{children:"<Button>"})," component with specific styles and behavior. But sometimes you need that same button to render as an ",e.jsx("code",{children:"<a>"})," tag for navigation, or as a ",e.jsx("code",{children:"<Link>"})," from your router. How do you handle this without duplicating styles?"]}),e.jsx("pre",{children:e.jsx("code",{children:`// You want a Button that looks the same but renders as a link:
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
// Output: <a href="/home" class="btn">Home</a>`})}),e.jsxs("div",{style:{background:"var(--surface-primary)",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{marginBottom:"var(--space-3)"},children:"Advantages of asChild"}),e.jsxs("ul",{children:[e.jsxs("li",{style:{marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Simple types"})," - No complex generics needed; children is just ",e.jsx("code",{children:"ReactNode"})]}),e.jsxs("li",{style:{marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Full control"})," - Consumer provides the exact element with its own props"]}),e.jsxs("li",{style:{marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Composable"})," - Works with any element or component, including router Links"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Clean separation"})," - Behavior/style props stay on the parent; element props stay on the child"]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Interactive Demo"}),e.jsxs("p",{children:["Toggle ",e.jsx("code",{children:"asChild"})," to see the Button render as either a native",e.jsx("code",{children:"<button>"})," or an ",e.jsx("code",{children:"<a>"})," tag, while keeping the same styles."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"var(--space-2)",marginBottom:"var(--space-4)",cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:r,onChange:()=>n(!r)}),e.jsx("strong",{children:"Enable asChild"})," (renders as ",e.jsx("code",{children:"<a>"})," instead of ",e.jsx("code",{children:"<button>"}),")"]}),e.jsxs("div",{style:{display:"flex",gap:"var(--space-4)",alignItems:"center"},children:[r?e.jsx(i,{asChild:!0,variant:"primary",children:e.jsx("a",{href:"https://react.dev",target:"_blank",rel:"noopener noreferrer",children:"Visit React Docs"})}):e.jsxs(i,{variant:"primary",onClick:()=>o(s=>s+1),children:["Click Me (",t,")"]}),r?e.jsx(i,{asChild:!0,variant:"outline",children:e.jsx("a",{href:"https://github.com",target:"_blank",rel:"noopener noreferrer",children:"GitHub"})}):e.jsxs(i,{variant:"outline",onClick:()=>o(s=>s+1),children:["Outline (",t,")"]})]}),e.jsxs("div",{style:{marginTop:"var(--space-4)",padding:"var(--space-3)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-sm)"},children:[e.jsx("strong",{children:"Rendered element:"})," ",e.jsx("code",{children:r?"<a>":"<button>"}),!r&&e.jsxs("span",{children:[" | Click count: ",t]})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)",background:"transparent"},children:e.jsx("code",{children:r?`<Button asChild variant="primary">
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
//# sourceMappingURL=AsChildPattern-wmXCwcXp.js.map
