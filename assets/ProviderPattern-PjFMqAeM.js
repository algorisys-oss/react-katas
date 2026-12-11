import{j as e,r as t}from"./react-vendor-olMRkPl8.js";import{L as a}from"./lesson-layout-NT7USJ6a.js";import{D as d}from"./diagram-k6dL6BqA.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";function c(){return e.jsxs(d,{title:"Split Contexts — subscribe to what you need",caption:"One lumped { theme, setTheme } context forces every consumer to re-render on toggle. Two contexts (value + setter) let the toggle button subscribe only to the setter — its render counter stays at 1.",viewBox:"0 0 720 300",children:[e.jsx("rect",{x:"160",y:"20",width:"200",height:"56",rx:"10",className:"box-accent"}),e.jsx("text",{x:"260",y:"44",textAnchor:"middle",className:"label",children:"<ThemeCtx>"}),e.jsx("text",{x:"260",y:"62",textAnchor:"middle",className:"label-mono",children:"value: theme"}),e.jsx("rect",{x:"380",y:"20",width:"200",height:"56",rx:"10",className:"box-accent"}),e.jsx("text",{x:"480",y:"44",textAnchor:"middle",className:"label",children:"<SetThemeCtx>"}),e.jsx("text",{x:"480",y:"62",textAnchor:"middle",className:"label-mono",children:"value: setTheme"}),e.jsx("rect",{x:"40",y:"170",width:"220",height:"80",rx:"8",className:"box"}),e.jsx("text",{x:"56",y:"194",className:"label",children:"<ThemeDisplay />"}),e.jsx("text",{x:"56",y:"214",className:"label-mono",children:"useContext(ThemeCtx)"}),e.jsx("text",{x:"56",y:"234",className:"label-muted",children:"re-renders on theme change"}),e.jsx("rect",{x:"290",y:"170",width:"220",height:"80",rx:"8",className:"box"}),e.jsx("text",{x:"306",y:"194",className:"label",children:"<ToggleButton />"}),e.jsx("text",{x:"306",y:"214",className:"label-mono",children:"useContext(SetThemeCtx)"}),e.jsx("text",{x:"306",y:"234",className:"label-muted",children:"never re-renders (setter stable)"}),e.jsx("rect",{x:"540",y:"170",width:"160",height:"80",rx:"8",className:"box"}),e.jsx("text",{x:"556",y:"194",className:"label",children:"<ExpensiveTree />"}),e.jsx("text",{x:"556",y:"214",className:"label-mono",children:"no context"}),e.jsx("text",{x:"556",y:"234",className:"label-muted",children:"never re-renders"}),e.jsx("path",{d:"M 250 76 Q 200 130, 150 170",className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"}),e.jsx("path",{d:"M 470 76 Q 420 130, 400 170",className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"}),e.jsx("text",{x:"360",y:"288",textAnchor:"middle",className:"label-muted",children:"Stacked Providers · each consumer reads only the slice it cares about"})]})}const l=`import { createContext, useContext, useState, ReactNode, useRef, Dispatch, SetStateAction } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import { ProviderPatternDiagram } from '@components/diagrams'\r
\r
// Example of an optimized provider\r
const ThemeContext = createContext<{ theme: string } | null>(null)\r
const ThemeUpdateContext = createContext<Dispatch<SetStateAction<string>> | null>(null)\r
\r
import sourceCode from './ProviderPattern.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
  {\r
    id: 'lumped',\r
    label: 'Before — single lumped context',\r
    description:\r
      'One context holds { theme, setTheme }. Toggle the theme: every consumer of the context re-renders, even ToggleButton which only needs the setter and never reads the value.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { createContext, useContext, useState, useRef, ReactNode } from 'react'\r
\r
type Ctx = { theme: string; setTheme: (t: string) => void }\r
const ThemeCtx = createContext<Ctx>({ theme: 'light', setTheme: () => {} })\r
\r
function ThemeProvider({ children }: { children: ReactNode }) {\r
  const [theme, setTheme] = useState('light')\r
  // New object every render -> all consumers see a "changed" value\r
  return (\r
    <ThemeCtx.Provider value={{ theme, setTheme }}>\r
      {children}\r
    </ThemeCtx.Provider>\r
  )\r
}\r
\r
function ThemeDisplay() {\r
  const { theme } = useContext(ThemeCtx)\r
  const renders = useRef(0)\r
  renders.current += 1\r
  return (\r
    <div style={{ padding: 12, background: theme === 'dark' ? '#1f2937' : '#ebf8ff', color: theme === 'dark' ? '#fff' : '#1f2937', borderRadius: 6, marginBottom: 8 }}>\r
      <strong>ThemeDisplay</strong> · theme = {theme}\r
      <div style={{ fontSize: 12, opacity: 0.7 }}>renders: {renders.current}</div>\r
    </div>\r
  )\r
}\r
\r
function ToggleButton() {\r
  const { setTheme } = useContext(ThemeCtx)\r
  const renders = useRef(0)\r
  renders.current += 1\r
  return (\r
    <div style={{ marginBottom: 8 }}>\r
      <button\r
        onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}\r
        style={{ padding: '8px 16px', background: '#7c3aed', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}\r
      >\r
        Toggle theme\r
      </button>\r
      <div style={{ fontSize: 12, opacity: 0.7 }}>\r
        ToggleButton renders: {renders.current} (also climbs even though it only needs the setter)\r
      </div>\r
    </div>\r
  )\r
}\r
\r
export default function App() {\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>Lumped context</h2>\r
      <ThemeProvider>\r
        <ThemeDisplay />\r
        <ToggleButton />\r
      </ThemeProvider>\r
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
    id: 'split',\r
    label: 'After — split contexts',\r
    description:\r
      "Two contexts: one for the value, one for the setter. ToggleButton only subscribes to the setter (which never changes), so its renders stay flat while ThemeDisplay re-renders on toggle.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { createContext, useContext, useState, useRef, ReactNode } from 'react'\r
\r
const ThemeCtx = createContext<string>('light')\r
const SetThemeCtx = createContext<(t: string) => void>(() => {})\r
\r
function ThemeProvider({ children }: { children: ReactNode }) {\r
  const [theme, setTheme] = useState('light')\r
  return (\r
    <ThemeCtx.Provider value={theme}>\r
      <SetThemeCtx.Provider value={setTheme}>\r
        {children}\r
      </SetThemeCtx.Provider>\r
    </ThemeCtx.Provider>\r
  )\r
}\r
\r
function ThemeDisplay() {\r
  const theme = useContext(ThemeCtx)\r
  const renders = useRef(0)\r
  renders.current += 1\r
  return (\r
    <div style={{ padding: 12, background: theme === 'dark' ? '#1f2937' : '#ebf8ff', color: theme === 'dark' ? '#fff' : '#1f2937', borderRadius: 6, marginBottom: 8 }}>\r
      <strong>ThemeDisplay</strong> · theme = {theme}\r
      <div style={{ fontSize: 12, opacity: 0.7 }}>renders: {renders.current}</div>\r
    </div>\r
  )\r
}\r
\r
function ToggleButton() {\r
  const setTheme = useContext(SetThemeCtx)\r
  const renders = useRef(0)\r
  renders.current += 1\r
  return (\r
    <div style={{ marginBottom: 8 }}>\r
      <button\r
        onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}\r
        style={{ padding: '8px 16px', background: '#7c3aed', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}\r
      >\r
        Toggle theme\r
      </button>\r
      <div style={{ fontSize: 12, opacity: 0.7 }}>\r
        ToggleButton renders: {renders.current} (stays flat — setter reference is stable)\r
      </div>\r
    </div>\r
  )\r
}\r
\r
export default function App() {\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>Split contexts</h2>\r
      <ThemeProvider>\r
        <ThemeDisplay />\r
        <ToggleButton />\r
      </ThemeProvider>\r
    </div>\r
  )\r
}\r
\`,\r
      },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 360,\r
  },\r
]\r
\r
export default function ProviderPattern() {\r
  return (\r
    <LessonLayout title="Provider Pattern Optimization" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <p>\r
        Context providers can cause performance issues if not optimized. Learn how to prevent\r
        unnecessary re-renders when using Context API.\r
      </p>\r
\r
      <ProviderPatternDiagram />\r
\r
      {/* Section 1: The Problem */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>The Problem with Context</h2>\r
        <p>\r
          When context value changes, ALL consumers re-render, even if they don't use the changed\r
          value.\r
        </p>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Bad Pattern:</h3>\r
          <pre style={{ background: 'transparent' }}>\r
            <code style={{ color: 'white' }}>{\`function App() {\r
    const [theme, setTheme] = useState('light');\r
    const [user, setUser] = useState(null);\r
\r
    // New object on every render!\r
    const value = { theme, setTheme, user, setUser };\r
\r
    return (\r
        <ThemeContext.Provider value={value}>\r
        <Component /> {/* Re-renders on ANY state change! */}\r
        </ThemeContext.Provider>\r
    );\r
    }\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 2: Solution - Split Contexts */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Solution 1: Split Contexts</h2>\r
        <p>Separate state and updater functions into different contexts.</p>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Good Pattern:</h3>\r
          <pre style={{ background: 'transparent' }}>\r
            <code style={{ color: 'white' }}>{\`// Split into two contexts\r
    const ThemeContext = createContext(null);\r
    const ThemeUpdateContext = createContext(null);\r
\r
    function ThemeProvider({ children }) {\r
    const [theme, setTheme] = useState('light');\r
\r
    return (\r
        <ThemeContext.Provider value={theme}>\r
        <ThemeUpdateContext.Provider value={setTheme}>\r
            {children}\r
        </ThemeUpdateContext.Provider>\r
        </ThemeContext.Provider>\r
    );\r
    }\r
\r
    // Components only re-render if they use the changing value\r
    function Display() {\r
    const theme = useContext(ThemeContext); // Re-renders on theme change\r
    return <div>{theme}</div>;\r
    }\r
\r
    function Toggle() {\r
    const setTheme = useContext(ThemeUpdateContext); // Never re-renders!\r
    return <button onClick={() => setTheme('dark')}>Toggle</button>;\r
    }\`}</code>\r
          </pre>\r
        </div>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Interactive Demo:</h3>\r
          <SplitContextDemo />\r
        </div>\r
      </section>\r
\r
      {/* Section 3: useMemo for Value */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Solution 2: Memoize Context Value</h2>\r
        <p>\r
          Use <code>useMemo</code> to prevent creating new objects on every render.\r
        </p>\r
\r
        <pre>\r
          <code>{\`function Provider({ children }) {\r
    const [state, setState] = useState(initialState);\r
\r
    // Memoize the value object\r
    const value = useMemo(() => ({\r
        state,\r
        setState\r
    }), [state]);\r
\r
    return (\r
        <Context.Provider value={value}>\r
        {children}\r
        </Context.Provider>\r
    );\r
    }\`}</code>\r
        </pre>\r
      </section>\r
\r
      {/* Section 4: Composition */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Solution 3: Use Composition</h2>\r
        <p>\r
          Pass expensive components as <code>children</code> to avoid re-renders.\r
        </p>\r
\r
        <pre>\r
          <code>{\`function App() {\r
    return (\r
        <ThemeProvider>\r
        <ExpensiveComponent /> {/* Doesn't re-render on theme change! */}\r
        </ThemeProvider>\r
    );\r
    }\r
\r
    function ThemeProvider({ children }) {\r
    const [theme, setTheme] = useState('light');\r
\r
    return (\r
        <ThemeContext.Provider value={theme}>\r
        <div className={theme}>\r
            {children} {/* Children don't re-render */}\r
        </div>\r
        </ThemeContext.Provider>\r
    );\r
    }\`}</code>\r
        </pre>\r
      </section>\r
\r
      {/* Section 5: Best Practices */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Best Practices</h2>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Optimization Tips:</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Split state and updaters into separate contexts\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Memoize context values with useMemo\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Use composition to prevent re-renders\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Keep context values small and focused\r
            </li>\r
            <li style={{ color: 'white' }}>\r
              Consider state management libraries for complex state\r
            </li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Key Takeaways */}\r
      <section>\r
        <h2>Key Takeaways</h2>\r
        <ul>\r
          <li>Context updates cause all consumers to re-render</li>\r
          <li>Split state and updaters into separate contexts</li>\r
          <li>\r
            Memoize context values with <code>useMemo</code>\r
          </li>\r
          <li>Use composition to prevent unnecessary re-renders</li>\r
          <li>Keep context values small and focused</li>\r
          <li>Profile before optimizing - context may not be the bottleneck!</li>\r
        </ul>\r
      </section>\r
    </LessonLayout>\r
  )\r
}\r
\r
// Demo component\r
\r
function SplitContextDemo() {\r
  return (\r
    <OptimizedThemeProvider>\r
      <div\r
        style={{\r
          padding: 'var(--space-4)',\r
          background: 'var(--bg-tertiary)',\r
          borderRadius: 'var(--radius-md)',\r
        }}\r
      >\r
        <ThemeDisplay />\r
        <ThemeToggle />\r
        <ExpensiveChild />\r
      </div>\r
    </OptimizedThemeProvider>\r
  )\r
}\r
\r
function OptimizedThemeProvider({ children }: { children: ReactNode }) {\r
  const [theme, setTheme] = useState('light')\r
\r
  return (\r
    <ThemeContext.Provider value={{ theme }}>\r
      <ThemeUpdateContext.Provider value={setTheme}>\r
        {children}\r
      </ThemeUpdateContext.Provider>\r
    </ThemeContext.Provider>\r
  )\r
}\r
\r
function ThemeDisplay() {\r
  const context = useContext(ThemeContext)\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
\r
  if (!context) return null\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-3)',\r
        background: 'var(--surface-primary)',\r
        borderRadius: 'var(--radius-md)',\r
        marginBottom: 'var(--space-3)',\r
      }}\r
    >\r
      <p>\r
        <strong>Current Theme:</strong> {context.theme}\r
      </p>\r
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>\r
        Renders: {renderCount.current} (re-renders on theme change)\r
      </p>\r
    </div>\r
  )\r
}\r
\r
function ThemeToggle() {\r
  const setTheme = useContext(ThemeUpdateContext)\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
\r
  if (!setTheme) return null\r
\r
  return (\r
    <div style={{ marginBottom: 'var(--space-3)' }}>\r
      <button\r
        onClick={() => setTheme((prev: string) => (prev === 'light' ? 'dark' : 'light'))}\r
        style={{\r
          padding: 'var(--space-2) var(--space-4)',\r
          background: 'var(--color-accent-500)',\r
          color: 'white',\r
          border: 'none',\r
          borderRadius: 'var(--radius-md)',\r
          cursor: 'pointer',\r
        }}\r
      >\r
        Toggle Theme\r
      </button>\r
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-2)' }}>\r
        Renders: {renderCount.current} (never re-renders!)\r
      </p>\r
    </div>\r
  )\r
}\r
\r
function ExpensiveChild() {\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-3)',\r
        background: 'var(--color-success)',\r
        color: 'white',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <p style={{ color: 'white', fontWeight: 'bold' }}>Expensive Component</p>\r
      <p style={{ color: 'white' }}>\r
        Renders: {renderCount.current} (doesn't use context, never re-renders!)\r
      </p>\r
    </div>\r
  )\r
}\r
`,s=t.createContext(null),i=t.createContext(null),h=[{id:"lumped",label:"Before — single lumped context",description:"One context holds { theme, setTheme }. Toggle the theme: every consumer of the context re-renders, even ToggleButton which only needs the setter and never reads the value.",files:[{name:"App.tsx",language:"tsx",code:`import { createContext, useContext, useState, useRef, ReactNode } from 'react'

type Ctx = { theme: string; setTheme: (t: string) => void }
const ThemeCtx = createContext<Ctx>({ theme: 'light', setTheme: () => {} })

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState('light')
  // New object every render -> all consumers see a "changed" value
  return (
    <ThemeCtx.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeCtx.Provider>
  )
}

function ThemeDisplay() {
  const { theme } = useContext(ThemeCtx)
  const renders = useRef(0)
  renders.current += 1
  return (
    <div style={{ padding: 12, background: theme === 'dark' ? '#1f2937' : '#ebf8ff', color: theme === 'dark' ? '#fff' : '#1f2937', borderRadius: 6, marginBottom: 8 }}>
      <strong>ThemeDisplay</strong> · theme = {theme}
      <div style={{ fontSize: 12, opacity: 0.7 }}>renders: {renders.current}</div>
    </div>
  )
}

function ToggleButton() {
  const { setTheme } = useContext(ThemeCtx)
  const renders = useRef(0)
  renders.current += 1
  return (
    <div style={{ marginBottom: 8 }}>
      <button
        onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
        style={{ padding: '8px 16px', background: '#7c3aed', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}
      >
        Toggle theme
      </button>
      <div style={{ fontSize: 12, opacity: 0.7 }}>
        ToggleButton renders: {renders.current} (also climbs even though it only needs the setter)
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>Lumped context</h2>
      <ThemeProvider>
        <ThemeDisplay />
        <ToggleButton />
      </ThemeProvider>
    </div>
  )
}
`}],entryFile:"App.tsx",height:360},{id:"split",label:"After — split contexts",description:"Two contexts: one for the value, one for the setter. ToggleButton only subscribes to the setter (which never changes), so its renders stay flat while ThemeDisplay re-renders on toggle.",files:[{name:"App.tsx",language:"tsx",code:`import { createContext, useContext, useState, useRef, ReactNode } from 'react'

const ThemeCtx = createContext<string>('light')
const SetThemeCtx = createContext<(t: string) => void>(() => {})

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState('light')
  return (
    <ThemeCtx.Provider value={theme}>
      <SetThemeCtx.Provider value={setTheme}>
        {children}
      </SetThemeCtx.Provider>
    </ThemeCtx.Provider>
  )
}

function ThemeDisplay() {
  const theme = useContext(ThemeCtx)
  const renders = useRef(0)
  renders.current += 1
  return (
    <div style={{ padding: 12, background: theme === 'dark' ? '#1f2937' : '#ebf8ff', color: theme === 'dark' ? '#fff' : '#1f2937', borderRadius: 6, marginBottom: 8 }}>
      <strong>ThemeDisplay</strong> · theme = {theme}
      <div style={{ fontSize: 12, opacity: 0.7 }}>renders: {renders.current}</div>
    </div>
  )
}

function ToggleButton() {
  const setTheme = useContext(SetThemeCtx)
  const renders = useRef(0)
  renders.current += 1
  return (
    <div style={{ marginBottom: 8 }}>
      <button
        onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
        style={{ padding: '8px 16px', background: '#7c3aed', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}
      >
        Toggle theme
      </button>
      <div style={{ fontSize: 12, opacity: 0.7 }}>
        ToggleButton renders: {renders.current} (stays flat — setter reference is stable)
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>Split contexts</h2>
      <ThemeProvider>
        <ThemeDisplay />
        <ToggleButton />
      </ThemeProvider>
    </div>
  )
}
`}],entryFile:"App.tsx",height:360}];function b(){return e.jsxs(a,{title:"Provider Pattern Optimization",playgroundVariants:h,sourceCode:l,children:[e.jsx("p",{children:"Context providers can cause performance issues if not optimized. Learn how to prevent unnecessary re-renders when using Context API."}),e.jsx(c,{}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"The Problem with Context"}),e.jsx("p",{children:"When context value changes, ALL consumers re-render, even if they don't use the changed value."}),e.jsxs("div",{style:{background:"var(--color-error)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Bad Pattern:"}),e.jsx("pre",{style:{background:"transparent"},children:e.jsx("code",{style:{color:"white"},children:`function App() {
    const [theme, setTheme] = useState('light');
    const [user, setUser] = useState(null);

    // New object on every render!
    const value = { theme, setTheme, user, setUser };

    return (
        <ThemeContext.Provider value={value}>
        <Component /> {/* Re-renders on ANY state change! */}
        </ThemeContext.Provider>
    );
    }`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Solution 1: Split Contexts"}),e.jsx("p",{children:"Separate state and updater functions into different contexts."}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Good Pattern:"}),e.jsx("pre",{style:{background:"transparent"},children:e.jsx("code",{style:{color:"white"},children:`// Split into two contexts
    const ThemeContext = createContext(null);
    const ThemeUpdateContext = createContext(null);

    function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('light');

    return (
        <ThemeContext.Provider value={theme}>
        <ThemeUpdateContext.Provider value={setTheme}>
            {children}
        </ThemeUpdateContext.Provider>
        </ThemeContext.Provider>
    );
    }

    // Components only re-render if they use the changing value
    function Display() {
    const theme = useContext(ThemeContext); // Re-renders on theme change
    return <div>{theme}</div>;
    }

    function Toggle() {
    const setTheme = useContext(ThemeUpdateContext); // Never re-renders!
    return <button onClick={() => setTheme('dark')}>Toggle</button>;
    }`})})]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Demo:"}),e.jsx(m,{})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Solution 2: Memoize Context Value"}),e.jsxs("p",{children:["Use ",e.jsx("code",{children:"useMemo"})," to prevent creating new objects on every render."]}),e.jsx("pre",{children:e.jsx("code",{children:`function Provider({ children }) {
    const [state, setState] = useState(initialState);

    // Memoize the value object
    const value = useMemo(() => ({
        state,
        setState
    }), [state]);

    return (
        <Context.Provider value={value}>
        {children}
        </Context.Provider>
    );
    }`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Solution 3: Use Composition"}),e.jsxs("p",{children:["Pass expensive components as ",e.jsx("code",{children:"children"})," to avoid re-renders."]}),e.jsx("pre",{children:e.jsx("code",{children:`function App() {
    return (
        <ThemeProvider>
        <ExpensiveComponent /> {/* Doesn't re-render on theme change! */}
        </ThemeProvider>
    );
    }

    function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('light');

    return (
        <ThemeContext.Provider value={theme}>
        <div className={theme}>
            {children} {/* Children don't re-render */}
        </div>
        </ThemeContext.Provider>
    );
    }`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Best Practices"}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Optimization Tips:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Split state and updaters into separate contexts"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Memoize context values with useMemo"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Use composition to prevent re-renders"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Keep context values small and focused"}),e.jsx("li",{style:{color:"white"},children:"Consider state management libraries for complex state"})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Context updates cause all consumers to re-render"}),e.jsx("li",{children:"Split state and updaters into separate contexts"}),e.jsxs("li",{children:["Memoize context values with ",e.jsx("code",{children:"useMemo"})]}),e.jsx("li",{children:"Use composition to prevent unnecessary re-renders"}),e.jsx("li",{children:"Keep context values small and focused"}),e.jsx("li",{children:"Profile before optimizing - context may not be the bottleneck!"})]})]})]})}function m(){return e.jsx(u,{children:e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsx(p,{}),e.jsx(x,{}),e.jsx(v,{})]})})}function u({children:r}){const[n,o]=t.useState("light");return e.jsx(s.Provider,{value:{theme:n},children:e.jsx(i.Provider,{value:o,children:r})})}function p(){const r=t.useContext(s),n=t.useRef(0);return n.current+=1,r?e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--surface-primary)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-3)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Current Theme:"})," ",r.theme]}),e.jsxs("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:["Renders: ",n.current," (re-renders on theme change)"]})]}):null}function x(){const r=t.useContext(i),n=t.useRef(0);return n.current+=1,r?e.jsxs("div",{style:{marginBottom:"var(--space-3)"},children:[e.jsx("button",{onClick:()=>r(o=>o==="light"?"dark":"light"),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Toggle Theme"}),e.jsxs("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-2)"},children:["Renders: ",n.current," (never re-renders!)"]})]}):null}function v(){const r=t.useRef(0);return r.current+=1,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{color:"white",fontWeight:"bold"},children:"Expensive Component"}),e.jsxs("p",{style:{color:"white"},children:["Renders: ",r.current," (doesn't use context, never re-renders!)"]})]})}export{b as default,h as playgroundVariants};
//# sourceMappingURL=ProviderPattern-PjFMqAeM.js.map
