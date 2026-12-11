import{j as r}from"./react-vendor-olMRkPl8.js";import{L as e}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const t=`import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import sourceCode from './ARIAFundamentals.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
    {\r
        id: 'div-buttons',\r
        label: 'Before — <div> as button',\r
        description:\r
            "A styled <div> with onClick. It's not focusable, screen readers don't announce it as a button, Enter/Space don't activate it. Try Tab + Enter — nothing happens.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [count, setCount] = useState(0)\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Inaccessible "buttons"</h2>\r
            <div\r
                onClick={() => setCount(c => c + 1)}\r
                style={{ display: 'inline-block', padding: '8px 16px', background: 'var(--pg-card)', border: '1px solid var(--pg-card-border)', borderRadius: 6, color: 'var(--pg-card-text)', cursor: 'pointer', userSelect: 'none' }}\r
            >\r
                Click me\r
            </div>\r
            <p>Count: {count}</p>\r
            <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>\r
                Tab into the div — no focus ring. Press Enter — nothing. Screen readers announce\r
                it as plain text, not a control.\r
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
        id: 'native-button',\r
        label: 'After — <button>',\r
        description:\r
            "Use the native element. Built-in: focus ring, Enter and Space activation, role=button announced by AT, disabled state, form submission semantics. ARIA can't replicate all of this.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [count, setCount] = useState(0)\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Accessible button</h2>\r
            <button\r
                onClick={() => setCount(c => c + 1)}\r
                style={{ padding: '8px 16px', background: 'var(--pg-card)', border: '1px solid var(--pg-card-border)', borderRadius: 6, color: 'var(--pg-card-text)', cursor: 'pointer' }}\r
            >\r
                Click me\r
            </button>\r
            <p>Count: {count}</p>\r
            <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>\r
                Tab → focus ring. Enter or Space activates. Screen readers announce "Click me, button".\r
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
        id: 'role-fixup',\r
        label: 'When you must use a div',\r
        description:\r
            "If a div is genuinely required (e.g. design system constraint), at minimum: role='button', tabindex='0', and explicit Enter/Space handlers. Still inferior to a native button — but recoverable.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [isOn, setIsOn] = useState(false)\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Accessible Toggle Button</h2>\r
            <p style={{ marginBottom: 16, color: 'var(--pg-muted)' }}>\r
                This toggle uses role="switch", aria-checked, and aria-label\r
                for full screen reader support.\r
            </p>\r
\r
            <button\r
                role="switch"\r
                aria-checked={isOn}\r
                aria-label={\\\`Dark mode is \\\${isOn ? 'on' : 'off'}. Toggle dark mode.\\\`}\r
                onClick={() => setIsOn(prev => !prev)}\r
                style={{\r
                    display: 'inline-flex',\r
                    alignItems: 'center',\r
                    gap: 12,\r
                    padding: '10px 20px',\r
                    fontSize: 16,\r
                    border: '2px solid #ccc',\r
                    borderRadius: 30,\r
                    background: isOn ? '#4caf50' : '#e0e0e0',\r
                    color: isOn ? '#fff' : '#333',\r
                    cursor: 'pointer',\r
                    transition: 'all 0.2s',\r
                }}\r
            >\r
                <span\r
                    style={{\r
                        display: 'inline-block',\r
                        width: 24,\r
                        height: 24,\r
                        borderRadius: '50%',\r
                        background: 'var(--pg-card)',\r
                        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',\r
                        transform: isOn ? 'translateX(8px)' : 'translateX(-8px)',\r
                        transition: 'transform 0.2s',\r
                    }}\r
                    aria-hidden="true"\r
                />\r
                <span>{isOn ? 'ON' : 'OFF'}</span>\r
            </button>\r
\r
            <div\r
                aria-live="polite"\r
                style={{\r
                    marginTop: 16,\r
                    padding: 12,\r
                    background: isOn ? '#e8f5e9' : '#fafafa',\r
                    borderRadius: 8,\r
                    border: '1px solid var(--pg-card-border)',\r
                }}\r
            >\r
                Dark mode is currently <strong>{isOn ? 'enabled' : 'disabled'}</strong>.\r
            </div>\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 350,\r
    },\r
]\r
\r
export default function ARIAFundamentals() {\r
    return (\r
        <LessonLayout title="ARIA Fundamentals" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
            <p>\r
                ARIA (Accessible Rich Internet Applications) attributes help make web applications\r
                accessible to people using assistive technologies. Learn the essentials!\r
            </p>\r
\r
            {/* Section 1: What is ARIA */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>What is ARIA?</h2>\r
                <p>\r
                    ARIA provides semantic meaning to elements that assistive technologies can understand.\r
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
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>ARIA Attributes:</h3>\r
                    <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>Roles:</strong> Define element purpose (button, dialog, navigation)\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>Properties:</strong> Describe characteristics (aria-label, aria-required)\r
                        </li>\r
                        <li style={{ color: 'white' }}>\r
                            <strong>States:</strong> Indicate current state (aria-expanded, aria-checked)\r
                        </li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            {/* Section 2: Common ARIA Attributes */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Common ARIA Attributes</h2>\r
\r
                <pre>\r
                    <code>{\`// aria-label: Provides accessible name\r
<button aria-label="Close dialog">×</button>\r
\r
// aria-labelledby: References another element for label\r
<h2 id="dialog-title">Confirm Action</h2>\r
<div role="dialog" aria-labelledby="dialog-title">...</div>\r
\r
// aria-describedby: Additional description\r
<input\r
  aria-describedby="password-hint"\r
  type="password"\r
/>\r
<span id="password-hint">Must be 8+ characters</span>\r
\r
// aria-hidden: Hide from screen readers\r
<span aria-hidden="true">decorative icon</span>\r
\r
// aria-live: Announce dynamic content\r
<div aria-live="polite">Loading...</div>\`}</code>\r
                </pre>\r
            </section>\r
\r
            {/* Section 3: ARIA Roles */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>ARIA Roles</h2>\r
\r
                <pre>\r
                    <code>{\`// Landmark roles\r
<nav role="navigation">...</nav>\r
<main role="main">...</main>\r
<aside role="complementary">...</aside>\r
\r
// Widget roles\r
<div role="button" tabIndex={0}>Click me</div>\r
<div role="dialog">...</div>\r
<div role="alert">Error occurred!</div>\r
\r
// Document structure roles\r
<div role="article">...</div>\r
<div role="list">\r
  <div role="listitem">Item 1</div>\r
</div>\`}</code>\r
                </pre>\r
            </section>\r
\r
            {/* Section 4: ARIA States */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>ARIA States and Properties</h2>\r
\r
                <pre>\r
                    <code>{\`// Expanded/collapsed state\r
<button\r
  aria-expanded={isOpen}\r
  aria-controls="menu"\r
>\r
  Menu\r
</button>\r
\r
// Checked state\r
<div role="checkbox" aria-checked={isChecked}>\r
  Accept terms\r
</div>\r
\r
// Disabled state\r
<button aria-disabled="true">Submit</button>\r
\r
// Required field\r
<input aria-required="true" />\r
\r
// Invalid input\r
<input aria-invalid={hasError} />\`}</code>\r
                </pre>\r
            </section>\r
\r
            {/* Section 5: Best Practices */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>ARIA Best Practices</h2>\r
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
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Do's:</h3>\r
                    <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Use semantic HTML first (button, nav, main)\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Add ARIA only when HTML isn't enough\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Test with screen readers\r
                        </li>\r
                        <li style={{ color: 'white' }}>Keep ARIA attributes updated</li>\r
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
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Don'ts:</h3>\r
                    <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Don't use ARIA when HTML works\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Don't override semantic HTML\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Don't use role="button" on actual buttons\r
                        </li>\r
                        <li style={{ color: 'white' }}>Don't forget to update dynamic states</li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            {/* Key Takeaways */}\r
            <section>\r
                <h2>Key Takeaways</h2>\r
                <ul>\r
                    <li>ARIA makes web apps accessible to assistive technologies</li>\r
                    <li>Use semantic HTML first, ARIA second</li>\r
                    <li>Common attributes: aria-label, aria-labelledby, aria-describedby</li>\r
                    <li>Roles define purpose, states indicate current condition</li>\r
                    <li>Always test with screen readers</li>\r
                    <li>Keep ARIA attributes in sync with component state</li>\r
                </ul>\r
            </section>\r
        </LessonLayout>\r
    )\r
}\r
`,i=[{id:"div-buttons",label:"Before — <div> as button",description:"A styled <div> with onClick. It's not focusable, screen readers don't announce it as a button, Enter/Space don't activate it. Try Tab + Enter — nothing happens.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [count, setCount] = useState(0)
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Inaccessible "buttons"</h2>
            <div
                onClick={() => setCount(c => c + 1)}
                style={{ display: 'inline-block', padding: '8px 16px', background: 'var(--pg-card)', border: '1px solid var(--pg-card-border)', borderRadius: 6, color: 'var(--pg-card-text)', cursor: 'pointer', userSelect: 'none' }}
            >
                Click me
            </div>
            <p>Count: {count}</p>
            <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>
                Tab into the div — no focus ring. Press Enter — nothing. Screen readers announce
                it as plain text, not a control.
            </p>
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"native-button",label:"After — <button>",description:"Use the native element. Built-in: focus ring, Enter and Space activation, role=button announced by AT, disabled state, form submission semantics. ARIA can't replicate all of this.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [count, setCount] = useState(0)
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Accessible button</h2>
            <button
                onClick={() => setCount(c => c + 1)}
                style={{ padding: '8px 16px', background: 'var(--pg-card)', border: '1px solid var(--pg-card-border)', borderRadius: 6, color: 'var(--pg-card-text)', cursor: 'pointer' }}
            >
                Click me
            </button>
            <p>Count: {count}</p>
            <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>
                Tab → focus ring. Enter or Space activates. Screen readers announce "Click me, button".
            </p>
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"role-fixup",label:"When you must use a div",description:"If a div is genuinely required (e.g. design system constraint), at minimum: role='button', tabindex='0', and explicit Enter/Space handlers. Still inferior to a native button — but recoverable.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [isOn, setIsOn] = useState(false)

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Accessible Toggle Button</h2>
            <p style={{ marginBottom: 16, color: 'var(--pg-muted)' }}>
                This toggle uses role="switch", aria-checked, and aria-label
                for full screen reader support.
            </p>

            <button
                role="switch"
                aria-checked={isOn}
                aria-label={\`Dark mode is \${isOn ? 'on' : 'off'}. Toggle dark mode.\`}
                onClick={() => setIsOn(prev => !prev)}
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '10px 20px',
                    fontSize: 16,
                    border: '2px solid #ccc',
                    borderRadius: 30,
                    background: isOn ? '#4caf50' : '#e0e0e0',
                    color: isOn ? '#fff' : '#333',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                }}
            >
                <span
                    style={{
                        display: 'inline-block',
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        background: 'var(--pg-card)',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
                        transform: isOn ? 'translateX(8px)' : 'translateX(-8px)',
                        transition: 'transform 0.2s',
                    }}
                    aria-hidden="true"
                />
                <span>{isOn ? 'ON' : 'OFF'}</span>
            </button>

            <div
                aria-live="polite"
                style={{
                    marginTop: 16,
                    padding: 12,
                    background: isOn ? '#e8f5e9' : '#fafafa',
                    borderRadius: 8,
                    border: '1px solid var(--pg-card-border)',
                }}
            >
                Dark mode is currently <strong>{isOn ? 'enabled' : 'disabled'}</strong>.
            </div>
        </div>
    )
}
`}],entryFile:"App.tsx",height:350}];function l(){return r.jsxs(e,{title:"ARIA Fundamentals",playgroundVariants:i,sourceCode:t,children:[r.jsx("p",{children:"ARIA (Accessible Rich Internet Applications) attributes help make web applications accessible to people using assistive technologies. Learn the essentials!"}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"What is ARIA?"}),r.jsx("p",{children:"ARIA provides semantic meaning to elements that assistive technologies can understand."}),r.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"ARIA Attributes:"}),r.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Roles:"})," Define element purpose (button, dialog, navigation)"]}),r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Properties:"})," Describe characteristics (aria-label, aria-required)"]}),r.jsxs("li",{style:{color:"white"},children:[r.jsx("strong",{children:"States:"})," Indicate current state (aria-expanded, aria-checked)"]})]})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Common ARIA Attributes"}),r.jsx("pre",{children:r.jsx("code",{children:`// aria-label: Provides accessible name
<button aria-label="Close dialog">×</button>

// aria-labelledby: References another element for label
<h2 id="dialog-title">Confirm Action</h2>
<div role="dialog" aria-labelledby="dialog-title">...</div>

// aria-describedby: Additional description
<input
  aria-describedby="password-hint"
  type="password"
/>
<span id="password-hint">Must be 8+ characters</span>

// aria-hidden: Hide from screen readers
<span aria-hidden="true">decorative icon</span>

// aria-live: Announce dynamic content
<div aria-live="polite">Loading...</div>`})})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"ARIA Roles"}),r.jsx("pre",{children:r.jsx("code",{children:`// Landmark roles
<nav role="navigation">...</nav>
<main role="main">...</main>
<aside role="complementary">...</aside>

// Widget roles
<div role="button" tabIndex={0}>Click me</div>
<div role="dialog">...</div>
<div role="alert">Error occurred!</div>

// Document structure roles
<div role="article">...</div>
<div role="list">
  <div role="listitem">Item 1</div>
</div>`})})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"ARIA States and Properties"}),r.jsx("pre",{children:r.jsx("code",{children:`// Expanded/collapsed state
<button
  aria-expanded={isOpen}
  aria-controls="menu"
>
  Menu
</button>

// Checked state
<div role="checkbox" aria-checked={isChecked}>
  Accept terms
</div>

// Disabled state
<button aria-disabled="true">Submit</button>

// Required field
<input aria-required="true" />

// Invalid input
<input aria-invalid={hasError} />`})})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"ARIA Best Practices"}),r.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Do's:"}),r.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Use semantic HTML first (button, nav, main)"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Add ARIA only when HTML isn't enough"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Test with screen readers"}),r.jsx("li",{style:{color:"white"},children:"Keep ARIA attributes updated"})]})]}),r.jsxs("div",{style:{background:"var(--color-error)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Don'ts:"}),r.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Don't use ARIA when HTML works"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Don't override semantic HTML"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:`Don't use role="button" on actual buttons`}),r.jsx("li",{style:{color:"white"},children:"Don't forget to update dynamic states"})]})]})]}),r.jsxs("section",{children:[r.jsx("h2",{children:"Key Takeaways"}),r.jsxs("ul",{children:[r.jsx("li",{children:"ARIA makes web apps accessible to assistive technologies"}),r.jsx("li",{children:"Use semantic HTML first, ARIA second"}),r.jsx("li",{children:"Common attributes: aria-label, aria-labelledby, aria-describedby"}),r.jsx("li",{children:"Roles define purpose, states indicate current condition"}),r.jsx("li",{children:"Always test with screen readers"}),r.jsx("li",{children:"Keep ARIA attributes in sync with component state"})]})]})]})}export{l as default,i as playgroundVariants};
//# sourceMappingURL=ARIAFundamentals-BMrt1_HK.js.map
