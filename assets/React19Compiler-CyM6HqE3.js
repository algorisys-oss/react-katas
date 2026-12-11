import{j as e}from"./react-vendor-olMRkPl8.js";import{L as r}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const n=`import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundConfig } from '@components/playground'\r
\r
import sourceCode from './React19Compiler.tsx?raw'\r
\r
export const playgroundConfig: PlaygroundConfig = {\r
  files: [\r
    {\r
      name: 'App.tsx',\r
      language: 'tsx',\r
      code: \`import { useState, useMemo, useCallback, memo, useRef } from 'react'\r
\r
// --- Before React 19 Compiler: Manual memoization needed ---\r
function BeforeCompiler() {\r
  const [count, setCount] = useState(0)\r
  const [text, setText] = useState('')\r
\r
  // Without useMemo, this creates a new array every render\r
  const expensiveList = useMemo(\r
    () => Array.from({ length: 5 }, (_, i) => \\\`Item \\\${i + 1} (count: \\\${count})\\\`),\r
    [count]\r
  )\r
\r
  // Without useCallback, this creates a new function every render\r
  const handleClick = useCallback(() => {\r
    setCount((c) => c + 1)\r
  }, [])\r
\r
  return (\r
    <div style={{ padding: 12, border: '2px solid #e2e8f0', borderRadius: 8, marginBottom: 16 }}>\r
      <h3>Before: Manual Memoization</h3>\r
      <p style={{ fontSize: 13, color: 'var(--pg-muted)' }}>Requires useMemo, useCallback, memo</p>\r
      <input\r
        value={text}\r
        onChange={(e) => setText(e.target.value)}\r
        placeholder="Type here..."\r
        style={{ padding: 8, borderRadius: 6, border: '1px solid var(--pg-card-border)', width: '100%', marginBottom: 8 }}\r
      />\r
      <MemoizedChild items={expensiveList} onClick={handleClick} label="Memoized Child" />\r
      <div style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 4 }}>Count: {count}</div>\r
    </div>\r
  )\r
}\r
\r
// --- After React 19 Compiler: Just write clean code ---\r
function AfterCompiler() {\r
  const [count, setCount] = useState(0)\r
  const [text, setText] = useState('')\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
\r
  // Compiler auto-memoizes this\r
  const items = Array.from({ length: 5 }, (_, i) => \\\`Item \\\${i + 1} (count: \\\${count})\\\`)\r
\r
  // Compiler auto-stabilizes this reference\r
  const handleClick = () => setCount((c) => c + 1)\r
\r
  return (\r
    <div style={{ padding: 12, border: '2px solid #48bb78', borderRadius: 8 }}>\r
      <h3 style={{ color: '#276749' }}>After: Clean Code, Compiler Optimizes</h3>\r
      <p style={{ fontSize: 13, color: 'var(--pg-muted)' }}>No manual memoization needed!</p>\r
      <input\r
        value={text}\r
        onChange={(e) => setText(e.target.value)}\r
        placeholder="Type here..."\r
        style={{ padding: 8, borderRadius: 6, border: '1px solid var(--pg-card-border)', width: '100%', marginBottom: 8 }}\r
      />\r
      <div style={{ padding: 8, background: '#f0fff4', borderRadius: 6, marginBottom: 4 }}>\r
        {items.map((item, i) => (\r
          <div key={i} style={{ fontSize: 13 }}>{item}</div>\r
        ))}\r
      </div>\r
      <button onClick={handleClick} style={btnStyle}>Increment</button>\r
      <div style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 4 }}>\r
        Count: {count} | Parent renders: {renderCount.current}\r
      </div>\r
    </div>\r
  )\r
}\r
\r
const MemoizedChild = memo(function MemoizedChild({\r
  items,\r
  onClick,\r
  label,\r
}: {\r
  items: string[]\r
  onClick: () => void\r
  label: string\r
}) {\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
\r
  return (\r
    <div style={{ padding: 8, background: '#ebf8ff', borderRadius: 6, marginBottom: 4 }}>\r
      {items.map((item, i) => (\r
        <div key={i} style={{ fontSize: 13 }}>{item}</div>\r
      ))}\r
      <button onClick={onClick} style={btnStyle}>Increment</button>\r
      <span style={{ fontSize: 12, color: 'var(--pg-muted)', marginLeft: 8 }}>\r
        {label} renders: {renderCount.current}\r
      </span>\r
    </div>\r
  )\r
})\r
\r
export default function App() {\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>React 19 Compiler: Before vs After</h2>\r
      <p style={{ marginBottom: 16 }}>\r
        Type in each input and compare. Both work the same, but the "After"\r
        version requires no manual memoization.\r
      </p>\r
      <BeforeCompiler />\r
      <AfterCompiler />\r
    </div>\r
  )\r
}\r
\r
const btnStyle = { padding: '6px 12px', background: '#3182ce', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }\r
\`,\r
    },\r
  ],\r
  entryFile: 'App.tsx',\r
  height: 550,\r
}\r
\r
export default function React19Compiler() {\r
  return (\r
    <LessonLayout title="React 19 Compiler" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>\r
      <p>\r
        The React 19 Compiler automatically optimizes your components, reducing the need for manual\r
        memoization. This is a game-changer for React performance!\r
      </p>\r
\r
      {/* Section 1: What is the Compiler */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>What is the React Compiler?</h2>\r
        <p>\r
          The React Compiler is a build-time optimization tool that automatically memoizes\r
          components and values, making your app faster without manual optimization.\r
        </p>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>What It Does:</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Automatically memoizes components\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Optimizes value calculations\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Stabilizes object and array references\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Reduces unnecessary re-renders\r
            </li>\r
            <li style={{ color: 'white' }}>Works at build time - no runtime overhead!</li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Section 2: How It Works */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>How the Compiler Works</h2>\r
        <p>\r
          The compiler analyzes your code and automatically inserts optimizations where beneficial.\r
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
              background: 'var(--bg-secondary)',\r
              borderRadius: 'var(--radius-lg)',\r
            }}\r
          >\r
            <h3>Your Code:</h3>\r
            <pre>\r
              <code>{\`function Component({ items }) {\r
    const filtered = items.filter(\r
        item => item.active\r
    );\r
\r
    return (\r
        <List items={filtered} />\r
    );\r
    }\`}</code>\r
            </pre>\r
          </div>\r
\r
          <div\r
            style={{\r
              padding: 'var(--space-4)',\r
              background: 'var(--surface-primary)',\r
              borderRadius: 'var(--radius-lg)',\r
            }}\r
          >\r
            <h3>Compiler Output:</h3>\r
            <pre>\r
              <code>{\`function Component({ items }) {\r
    // Compiler adds memoization\r
    const filtered = useMemo(\r
        () => items.filter(\r
        item => item.active\r
        ),\r
        [items]\r
    );\r
\r
    return (\r
        <List items={filtered} />\r
    );\r
    }\`}</code>\r
            </pre>\r
          </div>\r
        </div>\r
      </section>\r
\r
      {/* Section 3: What You Don't Need Anymore */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>What You Don't Need Anymore</h2>\r
        <p>\r
          With the compiler, many manual optimizations become unnecessary.\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>\r
            Often Unnecessary:\r
          </h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <code>useMemo</code> for simple calculations\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <code>useCallback</code> for event handlers\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <code>React.memo</code> for most components\r
            </li>\r
            <li style={{ color: 'white' }}>Manual dependency arrays (compiler handles it!)</li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Section 4: When Manual Optimization Still Helps */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>When to Still Use Manual Optimization</h2>\r
        <p>\r
          The compiler is smart, but some cases still benefit from manual optimization.\r
        </p>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>\r
            Still Useful:\r
          </h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Very expensive calculations</strong> - Heavy data processing\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>External dependencies</strong> - Refs, DOM, third-party libraries\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Custom equality checks</strong> - Deep object comparisons\r
            </li>\r
            <li style={{ color: 'white' }}>\r
              <strong>Profiled bottlenecks</strong> - When profiling shows specific issues\r
            </li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Section 5: Enabling the Compiler */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Enabling the React Compiler</h2>\r
        <p>The compiler is opt-in and can be enabled in your build configuration.</p>\r
\r
        <pre>\r
          <code>{\`// vite.config.ts\r
    import { defineConfig } from 'vite';\r
    import react from '@vitejs/plugin-react';\r
\r
    export default defineConfig({\r
    plugins: [\r
        react({\r
        babel: {\r
            plugins: [\r
            ['babel-plugin-react-compiler', {\r
                // Compiler options\r
                runtimeModule: 'react-compiler-runtime'\r
            }]\r
            ]\r
        }\r
        })\r
    ]\r
    });\`}</code>\r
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
          <p style={{ color: 'white', fontWeight: 'bold' }}>Note:</p>\r
          <p style={{ color: 'white' }}>\r
            The React Compiler is still experimental in React 19. Check the official React\r
            documentation for the latest setup instructions and compatibility.\r
          </p>\r
        </div>\r
      </section>\r
\r
      {/* Section 6: The New Mental Model */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>The New React 19 Mental Model</h2>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>\r
            Modern Approach:\r
          </h3>\r
          <ol style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Write clean code</strong> - Focus on readability\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Use composition</strong> - Primary optimization technique\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Let compiler optimize</strong> - Trust automatic optimizations\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Profile if slow</strong> - Measure actual performance\r
            </li>\r
            <li style={{ color: 'white' }}>\r
              <strong>Optimize selectively</strong> - Only when profiling shows need\r
            </li>\r
          </ol>\r
        </div>\r
      </section>\r
\r
      {/* Key Takeaways */}\r
      <section>\r
        <h2>Key Takeaways</h2>\r
        <ul>\r
          <li>React 19 Compiler automatically optimizes components</li>\r
          <li>Reduces need for manual useMemo, useCallback, React.memo</li>\r
          <li>Works at build time with no runtime overhead</li>\r
          <li>Still use manual optimization for expensive operations</li>\r
          <li>Focus on composition and clean code first</li>\r
          <li>Profile before optimizing - compiler handles most cases</li>\r
          <li>The future of React is automatic optimization!</li>\r
        </ul>\r
      </section>\r
    </LessonLayout>\r
  )\r
}\r
`,t={files:[{name:"App.tsx",language:"tsx",code:`import { useState, useMemo, useCallback, memo, useRef } from 'react'

// --- Before React 19 Compiler: Manual memoization needed ---
function BeforeCompiler() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('')

  // Without useMemo, this creates a new array every render
  const expensiveList = useMemo(
    () => Array.from({ length: 5 }, (_, i) => \`Item \${i + 1} (count: \${count})\`),
    [count]
  )

  // Without useCallback, this creates a new function every render
  const handleClick = useCallback(() => {
    setCount((c) => c + 1)
  }, [])

  return (
    <div style={{ padding: 12, border: '2px solid #e2e8f0', borderRadius: 8, marginBottom: 16 }}>
      <h3>Before: Manual Memoization</h3>
      <p style={{ fontSize: 13, color: 'var(--pg-muted)' }}>Requires useMemo, useCallback, memo</p>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here..."
        style={{ padding: 8, borderRadius: 6, border: '1px solid var(--pg-card-border)', width: '100%', marginBottom: 8 }}
      />
      <MemoizedChild items={expensiveList} onClick={handleClick} label="Memoized Child" />
      <div style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 4 }}>Count: {count}</div>
    </div>
  )
}

// --- After React 19 Compiler: Just write clean code ---
function AfterCompiler() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('')
  const renderCount = useRef(0)
  renderCount.current += 1

  // Compiler auto-memoizes this
  const items = Array.from({ length: 5 }, (_, i) => \`Item \${i + 1} (count: \${count})\`)

  // Compiler auto-stabilizes this reference
  const handleClick = () => setCount((c) => c + 1)

  return (
    <div style={{ padding: 12, border: '2px solid #48bb78', borderRadius: 8 }}>
      <h3 style={{ color: '#276749' }}>After: Clean Code, Compiler Optimizes</h3>
      <p style={{ fontSize: 13, color: 'var(--pg-muted)' }}>No manual memoization needed!</p>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here..."
        style={{ padding: 8, borderRadius: 6, border: '1px solid var(--pg-card-border)', width: '100%', marginBottom: 8 }}
      />
      <div style={{ padding: 8, background: '#f0fff4', borderRadius: 6, marginBottom: 4 }}>
        {items.map((item, i) => (
          <div key={i} style={{ fontSize: 13 }}>{item}</div>
        ))}
      </div>
      <button onClick={handleClick} style={btnStyle}>Increment</button>
      <div style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 4 }}>
        Count: {count} | Parent renders: {renderCount.current}
      </div>
    </div>
  )
}

const MemoizedChild = memo(function MemoizedChild({
  items,
  onClick,
  label,
}: {
  items: string[]
  onClick: () => void
  label: string
}) {
  const renderCount = useRef(0)
  renderCount.current += 1

  return (
    <div style={{ padding: 8, background: '#ebf8ff', borderRadius: 6, marginBottom: 4 }}>
      {items.map((item, i) => (
        <div key={i} style={{ fontSize: 13 }}>{item}</div>
      ))}
      <button onClick={onClick} style={btnStyle}>Increment</button>
      <span style={{ fontSize: 12, color: 'var(--pg-muted)', marginLeft: 8 }}>
        {label} renders: {renderCount.current}
      </span>
    </div>
  )
})

export default function App() {
  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>React 19 Compiler: Before vs After</h2>
      <p style={{ marginBottom: 16 }}>
        Type in each input and compare. Both work the same, but the "After"
        version requires no manual memoization.
      </p>
      <BeforeCompiler />
      <AfterCompiler />
    </div>
  )
}

const btnStyle = { padding: '6px 12px', background: '#3182ce', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }
`}],entryFile:"App.tsx",height:550};function l(){return e.jsxs(r,{title:"React 19 Compiler",playgroundConfig:t,sourceCode:n,children:[e.jsx("p",{children:"The React 19 Compiler automatically optimizes your components, reducing the need for manual memoization. This is a game-changer for React performance!"}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What is the React Compiler?"}),e.jsx("p",{children:"The React Compiler is a build-time optimization tool that automatically memoizes components and values, making your app faster without manual optimization."}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"What It Does:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Automatically memoizes components"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Optimizes value calculations"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Stabilizes object and array references"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Reduces unnecessary re-renders"}),e.jsx("li",{style:{color:"white"},children:"Works at build time - no runtime overhead!"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"How the Compiler Works"}),e.jsx("p",{children:"The compiler analyzes your code and automatically inserts optimizations where beneficial."}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-secondary)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{children:"Your Code:"}),e.jsx("pre",{children:e.jsx("code",{children:`function Component({ items }) {
    const filtered = items.filter(
        item => item.active
    );

    return (
        <List items={filtered} />
    );
    }`})})]}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{children:"Compiler Output:"}),e.jsx("pre",{children:e.jsx("code",{children:`function Component({ items }) {
    // Compiler adds memoization
    const filtered = useMemo(
        () => items.filter(
        item => item.active
        ),
        [items]
    );

    return (
        <List items={filtered} />
    );
    }`})})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What You Don't Need Anymore"}),e.jsx("p",{children:"With the compiler, many manual optimizations become unnecessary."}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Often Unnecessary:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("code",{children:"useMemo"})," for simple calculations"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("code",{children:"useCallback"})," for event handlers"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("code",{children:"React.memo"})," for most components"]}),e.jsx("li",{style:{color:"white"},children:"Manual dependency arrays (compiler handles it!)"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"When to Still Use Manual Optimization"}),e.jsx("p",{children:"The compiler is smart, but some cases still benefit from manual optimization."}),e.jsxs("div",{style:{background:"var(--color-warning)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Still Useful:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Very expensive calculations"})," - Heavy data processing"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"External dependencies"})," - Refs, DOM, third-party libraries"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Custom equality checks"})," - Deep object comparisons"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Profiled bottlenecks"})," - When profiling shows specific issues"]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Enabling the React Compiler"}),e.jsx("p",{children:"The compiler is opt-in and can be enabled in your build configuration."}),e.jsx("pre",{children:e.jsx("code",{children:`// vite.config.ts
    import { defineConfig } from 'vite';
    import react from '@vitejs/plugin-react';

    export default defineConfig({
    plugins: [
        react({
        babel: {
            plugins: [
            ['babel-plugin-react-compiler', {
                // Compiler options
                runtimeModule: 'react-compiler-runtime'
            }]
            ]
        }
        })
    ]
    });`})}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("p",{style:{color:"white",fontWeight:"bold"},children:"Note:"}),e.jsx("p",{style:{color:"white"},children:"The React Compiler is still experimental in React 19. Check the official React documentation for the latest setup instructions and compatibility."})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"The New React 19 Mental Model"}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Modern Approach:"}),e.jsxs("ol",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Write clean code"})," - Focus on readability"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Use composition"})," - Primary optimization technique"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Let compiler optimize"})," - Trust automatic optimizations"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Profile if slow"})," - Measure actual performance"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Optimize selectively"})," - Only when profiling shows need"]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"React 19 Compiler automatically optimizes components"}),e.jsx("li",{children:"Reduces need for manual useMemo, useCallback, React.memo"}),e.jsx("li",{children:"Works at build time with no runtime overhead"}),e.jsx("li",{children:"Still use manual optimization for expensive operations"}),e.jsx("li",{children:"Focus on composition and clean code first"}),e.jsx("li",{children:"Profile before optimizing - compiler handles most cases"}),e.jsx("li",{children:"The future of React is automatic optimization!"})]})]})]})}export{l as default,t as playgroundConfig};
//# sourceMappingURL=React19Compiler-CyM6HqE3.js.map
