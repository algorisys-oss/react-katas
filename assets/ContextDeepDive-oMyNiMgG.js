import{j as e,r}from"./react-vendor-olMRkPl8.js";import{L as a}from"./lesson-layout-C1b7roRx.js";import{D as c}from"./diagram-D0Z9zeCF.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";function l(){return e.jsxs(c,{title:"Context — value travels past intermediate components",caption:"Without Context, every layer between Provider and Consumer has to forward the prop. With Context, intermediate components don't need to know the value exists; consumers read it directly.",viewBox:"0 0 720 320",children:[e.jsx("rect",{x:"240",y:"20",width:"240",height:"58",rx:"10",className:"box-accent"}),e.jsx("text",{x:"360",y:"46",textAnchor:"middle",className:"label",children:"<ThemeProvider value={...}>"}),e.jsx("text",{x:"360",y:"64",textAnchor:"middle",className:"label-accent",children:"CONTEXT.PROVIDER"}),e.jsx("rect",{x:"280",y:"110",width:"160",height:"40",rx:"6",className:"box-muted"}),e.jsx("text",{x:"360",y:"135",textAnchor:"middle",className:"label-mono",children:"<Page>"}),e.jsx("rect",{x:"280",y:"170",width:"160",height:"40",rx:"6",className:"box-muted"}),e.jsx("text",{x:"360",y:"195",textAnchor:"middle",className:"label-mono",children:"<Sidebar>"}),e.jsx("line",{x1:"360",y1:"78",x2:"360",y2:"110",className:"arrow"}),e.jsx("line",{x1:"360",y1:"150",x2:"360",y2:"170",className:"arrow"}),e.jsx("line",{x1:"360",y1:"210",x2:"360",y2:"240",className:"arrow"}),e.jsx("rect",{x:"170",y:"240",width:"170",height:"60",rx:"8",className:"box"}),e.jsx("text",{x:"255",y:"266",textAnchor:"middle",className:"label",children:"<ThemeBadge />"}),e.jsx("text",{x:"255",y:"284",textAnchor:"middle",className:"label-mono",children:"useContext(Theme)"}),e.jsx("rect",{x:"380",y:"240",width:"170",height:"60",rx:"8",className:"box"}),e.jsx("text",{x:"465",y:"266",textAnchor:"middle",className:"label",children:"<ThemeToggle />"}),e.jsx("text",{x:"465",y:"284",textAnchor:"middle",className:"label-mono",children:"useContext(Theme)"}),e.jsx("path",{d:"M 280 50 C 120 50, 120 270, 170 270",className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"}),e.jsx("path",{d:"M 440 50 C 600 50, 600 270, 550 270",className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"}),e.jsx("text",{x:"360",y:"316",textAnchor:"middle",className:"label-muted",children:"Consumers read the Provider's value directly — intermediates know nothing"})]})}const d=`import { createContext, useContext, useState, ReactNode, useMemo } from 'react'
import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundConfig } from '@components/playground'
import { ContextDiagram } from '@components/diagrams'
import sourceCode from './ContextDeepDive.tsx?raw'

// Example context
interface ThemeContextType {
  theme: string
  colors: {
    primary: string
    secondary: string
  }
  setTheme: (theme: string) => void
}

const ThemeContext = createContext<ThemeContextType | null>(null)

export const playgroundConfig: PlaygroundConfig = {
    files: [
        {
            name: 'App.tsx',
            language: 'tsx',
            code: \`import { createContext, useContext, useState, useMemo, ReactNode } from 'react'

interface ThemeContextType {
    theme: string
    colors: { primary: string; secondary: string }
    setTheme: (theme: string) => void
}

const ThemeContext = createContext<ThemeContextType | null>(null)

function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState('light')

    const value = useMemo(
        () => ({
            theme,
            colors: {
                primary: theme === 'light' ? '#0066cc' : '#66b3ff',
                secondary: theme === 'light' ? '#6c757d' : '#adb5bd',
            },
            setTheme,
        }),
        [theme]
    )

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

function useTheme() {
    const context = useContext(ThemeContext)
    if (!context) throw new Error('useTheme must be used within ThemeProvider')
    return context
}

function ThemeConsumer() {
    const { theme, colors, setTheme } = useTheme()

    return (
        <div>
            <div
                style={{
                    padding: 16,
                    background: theme === 'light' ? '#f8f9fa' : '#212529',
                    color: theme === 'light' ? '#212529' : '#f8f9fa',
                    borderRadius: 8,
                    marginBottom: 16,
                }}
            >
                <p><strong>Current Theme:</strong> {theme}</p>
                <p><strong>Primary Color:</strong> <span style={{ color: colors.primary }}>{colors.primary}</span></p>
                <p><strong>Secondary Color:</strong> <span style={{ color: colors.secondary }}>{colors.secondary}</span></p>
            </div>
            <button
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                style={{
                    padding: '8px 24px',
                    background: colors.primary,
                    color: 'white',
                    border: 'none',
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontSize: 14,
                }}
            >
                Toggle Theme
            </button>
        </div>
    )
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Theme Context Demo</h2>
            <p>Click the button to toggle between light and dark themes. The context propagates the theme value to all consumers.</p>
            <ThemeProvider>
                <ThemeConsumer />
            </ThemeProvider>
        </div>
    )
}
\`,
        },
    ],
    entryFile: 'App.tsx',
    height: 400,
}

export default function ContextDeepDive() {
  return (
    <LessonLayout title="Context API Deep Dive" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>
      <div>
      <p>
        Master the Context API for sharing data across your component tree without prop drilling.
        Learn advanced patterns and best practices.
      </p>

      <ContextDiagram />

      {/* Section 1: Context Basics */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Context API Basics</h2>
        <p>Context provides a way to pass data through the component tree without manually passing props at every level.</p>

        <pre>
          <code>{\`// 1. Create context
const ThemeContext = createContext(null);

// 2. Provide value
function App() {
const [theme, setTheme] = useState('light');

return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
    <Component />
    </ThemeContext.Provider>
);
}

// 3. Consume value
function Component() {
const { theme } = useContext(ThemeContext);
return <div className={theme}>...</div>;
}\`}</code>
        </pre>
      </section>

      {/* Section 2: Multiple Contexts */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Multiple Contexts</h2>
        <p>You can use multiple contexts in the same app for different concerns.</p>

        <pre>
          <code>{\`function App() {
return (
    <AuthProvider>
    <ThemeProvider>
        <LanguageProvider>
        <App />
        </LanguageProvider>
    </ThemeProvider>
    </AuthProvider>
);
}\`}</code>
        </pre>
      </section>

      {/* Section 3: Context with useReducer */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Context + useReducer Pattern</h2>
        <p>Combine Context with useReducer for complex state management.</p>

        <pre>
          <code>{\`function AppProvider({ children }) {
const [state, dispatch] = useReducer(reducer, initialState);

const value = useMemo(() => ({ state, dispatch }), [state]);

return (
    <AppContext.Provider value={value}>
    {children}
    </AppContext.Provider>
);
}

// Custom hook for easy access
function useApp() {
const context = useContext(AppContext);
if (!context) throw new Error('useApp must be within AppProvider');
return context;
}\`}</code>
        </pre>
      </section>

      {/* Section 4: Performance Tips */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Performance Optimization</h2>

        <div
          style={{
            background: 'var(--color-success)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Best Practices:</h3>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Split state and updaters into separate contexts
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Memoize context values with useMemo
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Keep context values small and focused
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Use composition to prevent re-renders
            </li>
            <li style={{ color: 'white' }}>Create custom hooks for context access</li>
          </ul>
        </div>
      </section>

      {/* Section 5: Demo */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Interactive Demo</h2>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <ThemeProvider>
            <ThemeConsumer />
          </ThemeProvider>
        </div>
      </section>

      {/* Key Takeaways */}
      <section>
        <h2>Key Takeaways</h2>
        <ul>
          <li>Context avoids prop drilling for global state</li>
          <li>Create context with createContext, provide with Provider</li>
          <li>Consume with useContext hook</li>
          <li>Combine with useReducer for complex state</li>
          <li>Split contexts for better performance</li>
          <li>Memoize values to prevent unnecessary re-renders</li>
          <li>Create custom hooks for cleaner API</li>
        </ul>
      </section>
      </div>
    </LessonLayout>
  )
}

// Demo components

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState('light')

  const value = useMemo(
    () => ({
      theme,
      colors: {
        primary: theme === 'light' ? '#0066cc' : '#66b3ff',
        secondary: theme === 'light' ? '#6c757d' : '#adb5bd',
      },
      setTheme,
    }),
    [theme]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

function ThemeConsumer() {
  const context = useContext(ThemeContext)
  if (!context) return null

  const { theme, colors, setTheme } = context

  return (
    <div>
      <div
        style={{
          padding: 'var(--space-4)',
          background: theme === 'light' ? '#f8f9fa' : '#212529',
          color: theme === 'light' ? '#212529' : '#f8f9fa',
          borderRadius: 'var(--radius-md)',
          marginBottom: 'var(--space-4)',
        }}
      >
        <p>
          <strong>Current Theme:</strong> {theme}
        </p>
        <p>
          <strong>Primary Color:</strong> {colors.primary}
        </p>
        <p>
          <strong>Secondary Color:</strong> {colors.secondary}
        </p>
      </div>

      <button
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        style={{
          padding: 'var(--space-3) var(--space-6)',
          background: colors.primary,
          color: 'white',
          border: 'none',
          borderRadius: 'var(--radius-md)',
          cursor: 'pointer',
        }}
      >
        Toggle Theme
      </button>
    </div>
  )
}
`,i=r.createContext(null),h={files:[{name:"App.tsx",language:"tsx",code:`import { createContext, useContext, useState, useMemo, ReactNode } from 'react'

interface ThemeContextType {
    theme: string
    colors: { primary: string; secondary: string }
    setTheme: (theme: string) => void
}

const ThemeContext = createContext<ThemeContextType | null>(null)

function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState('light')

    const value = useMemo(
        () => ({
            theme,
            colors: {
                primary: theme === 'light' ? '#0066cc' : '#66b3ff',
                secondary: theme === 'light' ? '#6c757d' : '#adb5bd',
            },
            setTheme,
        }),
        [theme]
    )

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

function useTheme() {
    const context = useContext(ThemeContext)
    if (!context) throw new Error('useTheme must be used within ThemeProvider')
    return context
}

function ThemeConsumer() {
    const { theme, colors, setTheme } = useTheme()

    return (
        <div>
            <div
                style={{
                    padding: 16,
                    background: theme === 'light' ? '#f8f9fa' : '#212529',
                    color: theme === 'light' ? '#212529' : '#f8f9fa',
                    borderRadius: 8,
                    marginBottom: 16,
                }}
            >
                <p><strong>Current Theme:</strong> {theme}</p>
                <p><strong>Primary Color:</strong> <span style={{ color: colors.primary }}>{colors.primary}</span></p>
                <p><strong>Secondary Color:</strong> <span style={{ color: colors.secondary }}>{colors.secondary}</span></p>
            </div>
            <button
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                style={{
                    padding: '8px 24px',
                    background: colors.primary,
                    color: 'white',
                    border: 'none',
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontSize: 14,
                }}
            >
                Toggle Theme
            </button>
        </div>
    )
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Theme Context Demo</h2>
            <p>Click the button to toggle between light and dark themes. The context propagates the theme value to all consumers.</p>
            <ThemeProvider>
                <ThemeConsumer />
            </ThemeProvider>
        </div>
    )
}
`}],entryFile:"App.tsx",height:400};function y(){return e.jsx(a,{title:"Context API Deep Dive",playgroundConfig:h,sourceCode:d,children:e.jsxs("div",{children:[e.jsx("p",{children:"Master the Context API for sharing data across your component tree without prop drilling. Learn advanced patterns and best practices."}),e.jsx(l,{}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Context API Basics"}),e.jsx("p",{children:"Context provides a way to pass data through the component tree without manually passing props at every level."}),e.jsx("pre",{children:e.jsx("code",{children:`// 1. Create context
const ThemeContext = createContext(null);

// 2. Provide value
function App() {
const [theme, setTheme] = useState('light');

return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
    <Component />
    </ThemeContext.Provider>
);
}

// 3. Consume value
function Component() {
const { theme } = useContext(ThemeContext);
return <div className={theme}>...</div>;
}`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Multiple Contexts"}),e.jsx("p",{children:"You can use multiple contexts in the same app for different concerns."}),e.jsx("pre",{children:e.jsx("code",{children:`function App() {
return (
    <AuthProvider>
    <ThemeProvider>
        <LanguageProvider>
        <App />
        </LanguageProvider>
    </ThemeProvider>
    </AuthProvider>
);
}`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Context + useReducer Pattern"}),e.jsx("p",{children:"Combine Context with useReducer for complex state management."}),e.jsx("pre",{children:e.jsx("code",{children:`function AppProvider({ children }) {
const [state, dispatch] = useReducer(reducer, initialState);

const value = useMemo(() => ({ state, dispatch }), [state]);

return (
    <AppContext.Provider value={value}>
    {children}
    </AppContext.Provider>
);
}

// Custom hook for easy access
function useApp() {
const context = useContext(AppContext);
if (!context) throw new Error('useApp must be within AppProvider');
return context;
}`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Performance Optimization"}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Best Practices:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Split state and updaters into separate contexts"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Memoize context values with useMemo"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Keep context values small and focused"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Use composition to prevent re-renders"}),e.jsx("li",{style:{color:"white"},children:"Create custom hooks for context access"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Interactive Demo"}),e.jsx("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:e.jsx(m,{children:e.jsx(p,{})})})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Context avoids prop drilling for global state"}),e.jsx("li",{children:"Create context with createContext, provide with Provider"}),e.jsx("li",{children:"Consume with useContext hook"}),e.jsx("li",{children:"Combine with useReducer for complex state"}),e.jsx("li",{children:"Split contexts for better performance"}),e.jsx("li",{children:"Memoize values to prevent unnecessary re-renders"}),e.jsx("li",{children:"Create custom hooks for cleaner API"})]})]})]})})}function m({children:o}){const[n,t]=r.useState("light"),s=r.useMemo(()=>({theme:n,colors:{primary:n==="light"?"#0066cc":"#66b3ff",secondary:n==="light"?"#6c757d":"#adb5bd"},setTheme:t}),[n]);return e.jsx(i.Provider,{value:s,children:o})}function p(){const o=r.useContext(i);if(!o)return null;const{theme:n,colors:t,setTheme:s}=o;return e.jsxs("div",{children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:n==="light"?"#f8f9fa":"#212529",color:n==="light"?"#212529":"#f8f9fa",borderRadius:"var(--radius-md)",marginBottom:"var(--space-4)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Current Theme:"})," ",n]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Primary Color:"})," ",t.primary]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Secondary Color:"})," ",t.secondary]})]}),e.jsx("button",{onClick:()=>s(n==="light"?"dark":"light"),style:{padding:"var(--space-3) var(--space-6)",background:t.primary,color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Toggle Theme"})]})}export{y as default,h as playgroundConfig};
//# sourceMappingURL=ContextDeepDive-oMyNiMgG.js.map
