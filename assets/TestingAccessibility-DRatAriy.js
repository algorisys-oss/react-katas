import{j as e}from"./react-vendor-olMRkPl8.js";import{L as r}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const t=`import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundConfig } from '@components/playground'\r
import sourceCode from './TestingAccessibility.tsx?raw'\r
\r
export const playgroundConfig: PlaygroundConfig = {\r
    files: [\r
        {\r
            name: 'App.tsx',\r
            language: 'tsx',\r
            code: \`import { useState } from 'react'\r
\r
interface CheckItem {\r
    id: string\r
    label: string\r
    description: string\r
    passed: boolean\r
}\r
\r
const initialChecks: CheckItem[] = [\r
    {\r
        id: 'color-contrast',\r
        label: 'Color Contrast',\r
        description: 'Text has at least 4.5:1 contrast ratio against background',\r
        passed: false,\r
    },\r
    {\r
        id: 'keyboard-nav',\r
        label: 'Keyboard Navigation',\r
        description: 'All interactive elements are reachable and operable via keyboard',\r
        passed: false,\r
    },\r
    {\r
        id: 'screen-reader',\r
        label: 'Screen Reader',\r
        description: 'Content is announced correctly by screen readers (labels, roles, states)',\r
        passed: false,\r
    },\r
    {\r
        id: 'focus-management',\r
        label: 'Focus Management',\r
        description: 'Focus is visible, logical, and trapped in modals when appropriate',\r
        passed: false,\r
    },\r
]\r
\r
export default function App() {\r
    const [checks, setChecks] = useState<CheckItem[]>(initialChecks)\r
\r
    const toggle = (id: string) => {\r
        setChecks(prev =>\r
            prev.map(c => (c.id === id ? { ...c, passed: !c.passed } : c))\r
        )\r
    }\r
\r
    const passedCount = checks.filter(c => c.passed).length\r
    const total = checks.length\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Accessibility Checklist</h2>\r
            <p style={{ color: 'var(--pg-muted)', marginBottom: 16 }}>\r
                Toggle each check as pass/fail. {passedCount}/{total} passing.\r
            </p>\r
\r
            <div\r
                style={{\r
                    width: '100%',\r
                    height: 8,\r
                    background: '#e0e0e0',\r
                    borderRadius: 4,\r
                    marginBottom: 20,\r
                    overflow: 'hidden',\r
                }}\r
                role="progressbar"\r
                aria-valuenow={passedCount}\r
                aria-valuemin={0}\r
                aria-valuemax={total}\r
                aria-label={\\\`\\\${passedCount} of \\\${total} checks passing\\\`}\r
            >\r
                <div\r
                    style={{\r
                        width: \\\`\\\${(passedCount / total) * 100}%\\\`,\r
                        height: '100%',\r
                        background: passedCount === total ? '#4caf50' : '#2196f3',\r
                        transition: 'width 0.3s, background 0.3s',\r
                        borderRadius: 4,\r
                    }}\r
                />\r
            </div>\r
\r
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>\r
                {checks.map(check => (\r
                    <li\r
                        key={check.id}\r
                        style={{\r
                            display: 'flex',\r
                            alignItems: 'flex-start',\r
                            gap: 12,\r
                            padding: '12px 16px',\r
                            marginBottom: 8,\r
                            background: check.passed ? '#e8f5e9' : '#fff',\r
                            border: \\\`1px solid \\\${check.passed ? '#c8e6c9' : '#e0e0e0'}\\\`,\r
                            borderRadius: 8,\r
                            transition: 'background 0.2s, border-color 0.2s',\r
                        }}\r
                    >\r
                        <button\r
                            role="switch"\r
                            aria-checked={check.passed}\r
                            aria-label={\\\`\\\${check.label}: \\\${check.passed ? 'passing' : 'failing'}\\\`}\r
                            onClick={() => toggle(check.id)}\r
                            style={{\r
                                flexShrink: 0,\r
                                width: 44,\r
                                height: 24,\r
                                borderRadius: 12,\r
                                border: 'none',\r
                                background: check.passed ? '#4caf50' : '#bdbdbd',\r
                                cursor: 'pointer',\r
                                position: 'relative',\r
                                transition: 'background 0.2s',\r
                            }}\r
                        >\r
                            <span\r
                                aria-hidden="true"\r
                                style={{\r
                                    position: 'absolute',\r
                                    top: 2,\r
                                    left: check.passed ? 22 : 2,\r
                                    width: 20,\r
                                    height: 20,\r
                                    borderRadius: '50%',\r
                                    background: 'var(--pg-card)',\r
                                    boxShadow: '0 1px 3px rgba(0,0,0,0.3)',\r
                                    transition: 'left 0.2s',\r
                                }}\r
                            />\r
                        </button>\r
                        <div>\r
                            <div style={{ fontWeight: 'bold', marginBottom: 2 }}>\r
                                {check.label}\r
                                <span\r
                                    style={{\r
                                        marginLeft: 8,\r
                                        fontSize: 12,\r
                                        padding: '2px 8px',\r
                                        borderRadius: 10,\r
                                        background: check.passed ? '#4caf50' : '#f44336',\r
                                        color: '#fff',\r
                                    }}\r
                                >\r
                                    {check.passed ? 'PASS' : 'FAIL'}\r
                                </span>\r
                            </div>\r
                            <div style={{ fontSize: 13, color: 'var(--pg-muted)' }}>{check.description}</div>\r
                        </div>\r
                    </li>\r
                ))}\r
            </ul>\r
\r
            {passedCount === total && (\r
                <div\r
                    role="status"\r
                    aria-live="polite"\r
                    style={{\r
                        marginTop: 16,\r
                        padding: 12,\r
                        background: '#e8f5e9',\r
                        borderRadius: 8,\r
                        border: '1px solid #c8e6c9',\r
                        textAlign: 'center',\r
                        fontWeight: 'bold',\r
                        color: '#2e7d32',\r
                    }}\r
                >\r
                    All accessibility checks passing!\r
                </div>\r
            )}\r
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
export default function TestingAccessibility() {\r
    return (\r
        <LessonLayout title="Testing Accessibility" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>\r
            <p>\r
                Learn how to test your React applications for accessibility issues. Automated tools,\r
                manual testing, and screen reader testing.\r
            </p>\r
\r
            {/* Section 1: Automated Testing */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Automated Testing Tools</h2>\r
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
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Popular Tools:</h3>\r
                    <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>axe-core:</strong> Industry standard accessibility engine\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>jest-axe:</strong> Jest integration for accessibility tests\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>ESLint jsx-a11y:</strong> Catch issues during development\r
                        </li>\r
                        <li style={{ color: 'white' }}>\r
                            <strong>Lighthouse:</strong> Chrome DevTools accessibility audit\r
                        </li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            {/* Section 2: jest-axe */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Testing with jest-axe</h2>\r
\r
                <pre>\r
                    <code>{\`import { render } from '@testing-library/react';\r
import { axe, toHaveNoViolations } from 'jest-axe';\r
\r
expect.extend(toHaveNoViolations);\r
\r
test('Button is accessible', async () => {\r
  const { container } = render(<button>Click me</button>);\r
  const results = await axe(container);\r
  expect(results).toHaveNoViolations();\r
});\r
\r
test('Form has proper labels', async () => {\r
  const { container } = render(\r
    <form>\r
      <label htmlFor="email">Email:</label>\r
      <input id="email" type="email" />\r
    </form>\r
  );\r
  const results = await axe(container);\r
  expect(results).toHaveNoViolations();\r
});\`}</code>\r
                </pre>\r
            </section>\r
\r
            {/* Section 3: Testing Library */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>React Testing Library</h2>\r
                <p>Testing Library encourages accessible queries.</p>\r
\r
                <pre>\r
                    <code>{\`import { render, screen } from '@testing-library/react';\r
\r
test('Find by accessible role', () => {\r
  render(<button>Submit</button>);\r
\r
  // Good: Query by role\r
  const button = screen.getByRole('button', { name: 'Submit' });\r
  expect(button).toBeInTheDocument();\r
});\r
\r
test('Find by label text', () => {\r
  render(\r
    <>\r
      <label htmlFor="email">Email:</label>\r
      <input id="email" type="email" />\r
    </>\r
  );\r
\r
  // Good: Query by label\r
  const input = screen.getByLabelText('Email:');\r
  expect(input).toBeInTheDocument();\r
});\`}</code>\r
                </pre>\r
            </section>\r
\r
            {/* Section 4: Manual Testing */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Manual Testing Checklist</h2>\r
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
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Test These:</h3>\r
                    <ol style={{ paddingLeft: 'var(--space-6)' }}>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>Keyboard navigation:</strong> Tab through entire app\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>Focus indicators:</strong> Visible focus on all elements\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>Color contrast:</strong> Text readable on backgrounds\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>Screen reader:</strong> Test with NVDA, JAWS, or VoiceOver\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>Zoom:</strong> Test at 200% zoom\r
                        </li>\r
                        <li style={{ color: 'white' }}>\r
                            <strong>Forms:</strong> All inputs labeled and errors announced\r
                        </li>\r
                    </ol>\r
                </div>\r
            </section>\r
\r
            {/* Section 5: Screen Reader Testing */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Screen Reader Testing</h2>\r
\r
                <div\r
                    style={{\r
                        background: 'var(--color-warning)',\r
                        color: 'white',\r
                        padding: 'var(--space-4)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                    }}\r
                >\r
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Screen Readers:</h3>\r
                    <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>Windows:</strong> NVDA (free) or JAWS\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>macOS:</strong> VoiceOver (built-in, Cmd+F5)\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            <strong>iOS:</strong> VoiceOver (Settings - Accessibility)\r
                        </li>\r
                        <li style={{ color: 'white' }}>\r
                            <strong>Android:</strong> TalkBack\r
                        </li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            {/* Section 6: CI/CD Integration */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>CI/CD Integration</h2>\r
\r
                <pre>\r
                    <code>{\`// package.json\r
{\r
  "scripts": {\r
    "test:a11y": "jest --testMatch='**/*.a11y.test.js'",\r
    "lint:a11y": "eslint --plugin jsx-a11y"\r
  }\r
}\r
\r
// GitHub Actions\r
- name: Run accessibility tests\r
  run: npm run test:a11y\`}</code>\r
                </pre>\r
            </section>\r
\r
            {/* Key Takeaways */}\r
            <section>\r
                <h2>Key Takeaways</h2>\r
                <ul>\r
                    <li>Use automated tools (jest-axe, ESLint jsx-a11y)</li>\r
                    <li>Test with keyboard navigation</li>\r
                    <li>Use accessible queries in tests</li>\r
                    <li>Manual testing is essential</li>\r
                    <li>Test with real screen readers</li>\r
                    <li>Integrate accessibility tests in CI/CD</li>\r
                    <li>Automated tools catch ~30-40% of issues</li>\r
                </ul>\r
            </section>\r
        </LessonLayout>\r
    )\r
}\r
`,s={files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

interface CheckItem {
    id: string
    label: string
    description: string
    passed: boolean
}

const initialChecks: CheckItem[] = [
    {
        id: 'color-contrast',
        label: 'Color Contrast',
        description: 'Text has at least 4.5:1 contrast ratio against background',
        passed: false,
    },
    {
        id: 'keyboard-nav',
        label: 'Keyboard Navigation',
        description: 'All interactive elements are reachable and operable via keyboard',
        passed: false,
    },
    {
        id: 'screen-reader',
        label: 'Screen Reader',
        description: 'Content is announced correctly by screen readers (labels, roles, states)',
        passed: false,
    },
    {
        id: 'focus-management',
        label: 'Focus Management',
        description: 'Focus is visible, logical, and trapped in modals when appropriate',
        passed: false,
    },
]

export default function App() {
    const [checks, setChecks] = useState<CheckItem[]>(initialChecks)

    const toggle = (id: string) => {
        setChecks(prev =>
            prev.map(c => (c.id === id ? { ...c, passed: !c.passed } : c))
        )
    }

    const passedCount = checks.filter(c => c.passed).length
    const total = checks.length

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Accessibility Checklist</h2>
            <p style={{ color: 'var(--pg-muted)', marginBottom: 16 }}>
                Toggle each check as pass/fail. {passedCount}/{total} passing.
            </p>

            <div
                style={{
                    width: '100%',
                    height: 8,
                    background: '#e0e0e0',
                    borderRadius: 4,
                    marginBottom: 20,
                    overflow: 'hidden',
                }}
                role="progressbar"
                aria-valuenow={passedCount}
                aria-valuemin={0}
                aria-valuemax={total}
                aria-label={\`\${passedCount} of \${total} checks passing\`}
            >
                <div
                    style={{
                        width: \`\${(passedCount / total) * 100}%\`,
                        height: '100%',
                        background: passedCount === total ? '#4caf50' : '#2196f3',
                        transition: 'width 0.3s, background 0.3s',
                        borderRadius: 4,
                    }}
                />
            </div>

            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {checks.map(check => (
                    <li
                        key={check.id}
                        style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 12,
                            padding: '12px 16px',
                            marginBottom: 8,
                            background: check.passed ? '#e8f5e9' : '#fff',
                            border: \`1px solid \${check.passed ? '#c8e6c9' : '#e0e0e0'}\`,
                            borderRadius: 8,
                            transition: 'background 0.2s, border-color 0.2s',
                        }}
                    >
                        <button
                            role="switch"
                            aria-checked={check.passed}
                            aria-label={\`\${check.label}: \${check.passed ? 'passing' : 'failing'}\`}
                            onClick={() => toggle(check.id)}
                            style={{
                                flexShrink: 0,
                                width: 44,
                                height: 24,
                                borderRadius: 12,
                                border: 'none',
                                background: check.passed ? '#4caf50' : '#bdbdbd',
                                cursor: 'pointer',
                                position: 'relative',
                                transition: 'background 0.2s',
                            }}
                        >
                            <span
                                aria-hidden="true"
                                style={{
                                    position: 'absolute',
                                    top: 2,
                                    left: check.passed ? 22 : 2,
                                    width: 20,
                                    height: 20,
                                    borderRadius: '50%',
                                    background: 'var(--pg-card)',
                                    boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
                                    transition: 'left 0.2s',
                                }}
                            />
                        </button>
                        <div>
                            <div style={{ fontWeight: 'bold', marginBottom: 2 }}>
                                {check.label}
                                <span
                                    style={{
                                        marginLeft: 8,
                                        fontSize: 12,
                                        padding: '2px 8px',
                                        borderRadius: 10,
                                        background: check.passed ? '#4caf50' : '#f44336',
                                        color: '#fff',
                                    }}
                                >
                                    {check.passed ? 'PASS' : 'FAIL'}
                                </span>
                            </div>
                            <div style={{ fontSize: 13, color: 'var(--pg-muted)' }}>{check.description}</div>
                        </div>
                    </li>
                ))}
            </ul>

            {passedCount === total && (
                <div
                    role="status"
                    aria-live="polite"
                    style={{
                        marginTop: 16,
                        padding: 12,
                        background: '#e8f5e9',
                        borderRadius: 8,
                        border: '1px solid #c8e6c9',
                        textAlign: 'center',
                        fontWeight: 'bold',
                        color: '#2e7d32',
                    }}
                >
                    All accessibility checks passing!
                </div>
            )}
        </div>
    )
}
`}],entryFile:"App.tsx",height:500};function l(){return e.jsxs(r,{title:"Testing Accessibility",playgroundConfig:s,sourceCode:t,children:[e.jsx("p",{children:"Learn how to test your React applications for accessibility issues. Automated tools, manual testing, and screen reader testing."}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Automated Testing Tools"}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Popular Tools:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"axe-core:"})," Industry standard accessibility engine"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"jest-axe:"})," Jest integration for accessibility tests"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"ESLint jsx-a11y:"})," Catch issues during development"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Lighthouse:"})," Chrome DevTools accessibility audit"]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Testing with jest-axe"}),e.jsx("pre",{children:e.jsx("code",{children:`import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

test('Button is accessible', async () => {
  const { container } = render(<button>Click me</button>);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});

test('Form has proper labels', async () => {
  const { container } = render(
    <form>
      <label htmlFor="email">Email:</label>
      <input id="email" type="email" />
    </form>
  );
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"React Testing Library"}),e.jsx("p",{children:"Testing Library encourages accessible queries."}),e.jsx("pre",{children:e.jsx("code",{children:`import { render, screen } from '@testing-library/react';

test('Find by accessible role', () => {
  render(<button>Submit</button>);

  // Good: Query by role
  const button = screen.getByRole('button', { name: 'Submit' });
  expect(button).toBeInTheDocument();
});

test('Find by label text', () => {
  render(
    <>
      <label htmlFor="email">Email:</label>
      <input id="email" type="email" />
    </>
  );

  // Good: Query by label
  const input = screen.getByLabelText('Email:');
  expect(input).toBeInTheDocument();
});`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Manual Testing Checklist"}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Test These:"}),e.jsxs("ol",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Keyboard navigation:"})," Tab through entire app"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Focus indicators:"})," Visible focus on all elements"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Color contrast:"})," Text readable on backgrounds"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Screen reader:"})," Test with NVDA, JAWS, or VoiceOver"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Zoom:"})," Test at 200% zoom"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Forms:"})," All inputs labeled and errors announced"]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Screen Reader Testing"}),e.jsxs("div",{style:{background:"var(--color-warning)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Screen Readers:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Windows:"})," NVDA (free) or JAWS"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"macOS:"})," VoiceOver (built-in, Cmd+F5)"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"iOS:"})," VoiceOver (Settings - Accessibility)"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Android:"})," TalkBack"]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"CI/CD Integration"}),e.jsx("pre",{children:e.jsx("code",{children:`// package.json
{
  "scripts": {
    "test:a11y": "jest --testMatch='**/*.a11y.test.js'",
    "lint:a11y": "eslint --plugin jsx-a11y"
  }
}

// GitHub Actions
- name: Run accessibility tests
  run: npm run test:a11y`})})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Use automated tools (jest-axe, ESLint jsx-a11y)"}),e.jsx("li",{children:"Test with keyboard navigation"}),e.jsx("li",{children:"Use accessible queries in tests"}),e.jsx("li",{children:"Manual testing is essential"}),e.jsx("li",{children:"Test with real screen readers"}),e.jsx("li",{children:"Integrate accessibility tests in CI/CD"}),e.jsx("li",{children:"Automated tools catch ~30-40% of issues"})]})]})]})}export{l as default,s as playgroundConfig};
//# sourceMappingURL=TestingAccessibility-DRatAriy.js.map
