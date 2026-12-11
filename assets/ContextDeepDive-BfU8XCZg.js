import{j as e,r as o}from"./react-vendor-olMRkPl8.js";import{L as a}from"./lesson-layout-NT7USJ6a.js";import{D as c}from"./diagram-k6dL6BqA.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";function l(){return e.jsxs(c,{title:"Context — value travels past intermediate components",caption:"Without Context, every layer between Provider and Consumer has to forward the prop. With Context, intermediate components don't need to know the value exists; consumers read it directly.",viewBox:"0 0 720 320",children:[e.jsx("rect",{x:"240",y:"20",width:"240",height:"58",rx:"10",className:"box-accent"}),e.jsx("text",{x:"360",y:"46",textAnchor:"middle",className:"label",children:"<ThemeProvider value={...}>"}),e.jsx("text",{x:"360",y:"64",textAnchor:"middle",className:"label-accent",children:"CONTEXT.PROVIDER"}),e.jsx("rect",{x:"280",y:"110",width:"160",height:"40",rx:"6",className:"box-muted"}),e.jsx("text",{x:"360",y:"135",textAnchor:"middle",className:"label-mono",children:"<Page>"}),e.jsx("rect",{x:"280",y:"170",width:"160",height:"40",rx:"6",className:"box-muted"}),e.jsx("text",{x:"360",y:"195",textAnchor:"middle",className:"label-mono",children:"<Sidebar>"}),e.jsx("line",{x1:"360",y1:"78",x2:"360",y2:"110",className:"arrow"}),e.jsx("line",{x1:"360",y1:"150",x2:"360",y2:"170",className:"arrow"}),e.jsx("line",{x1:"360",y1:"210",x2:"360",y2:"240",className:"arrow"}),e.jsx("rect",{x:"170",y:"240",width:"170",height:"60",rx:"8",className:"box"}),e.jsx("text",{x:"255",y:"266",textAnchor:"middle",className:"label",children:"<ThemeBadge />"}),e.jsx("text",{x:"255",y:"284",textAnchor:"middle",className:"label-mono",children:"useContext(Theme)"}),e.jsx("rect",{x:"380",y:"240",width:"170",height:"60",rx:"8",className:"box"}),e.jsx("text",{x:"465",y:"266",textAnchor:"middle",className:"label",children:"<ThemeToggle />"}),e.jsx("text",{x:"465",y:"284",textAnchor:"middle",className:"label-mono",children:"useContext(Theme)"}),e.jsx("path",{d:"M 280 50 C 120 50, 120 270, 170 270",className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"}),e.jsx("path",{d:"M 440 50 C 600 50, 600 270, 550 270",className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"}),e.jsx("text",{x:"360",y:"316",textAnchor:"middle",className:"label-muted",children:"Consumers read the Provider's value directly — intermediates know nothing"})]})}const d=`import { createContext, useContext, useState, ReactNode, useMemo } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundConfig } from '@components/playground'\r
import { ContextDiagram } from '@components/diagrams'\r
import sourceCode from './ContextDeepDive.tsx?raw'\r
\r
// Example context\r
interface ThemeContextType {\r
  theme: string\r
  colors: {\r
    primary: string\r
    secondary: string\r
  }\r
  setTheme: (theme: string) => void\r
}\r
\r
const ThemeContext = createContext<ThemeContextType | null>(null)\r
\r
export const playgroundConfig: PlaygroundConfig = {\r
    files: [\r
        {\r
            name: 'App.tsx',\r
            language: 'tsx',\r
            code: \`import { createContext, useContext, useState, useMemo, ReactNode } from 'react'\r
\r
interface ThemeContextType {\r
    theme: string\r
    colors: { primary: string; secondary: string }\r
    setTheme: (theme: string) => void\r
}\r
\r
const ThemeContext = createContext<ThemeContextType | null>(null)\r
\r
function ThemeProvider({ children }: { children: ReactNode }) {\r
    const [theme, setTheme] = useState('light')\r
\r
    const value = useMemo(\r
        () => ({\r
            theme,\r
            colors: {\r
                primary: theme === 'light' ? '#0066cc' : '#66b3ff',\r
                secondary: theme === 'light' ? '#6c757d' : '#adb5bd',\r
            },\r
            setTheme,\r
        }),\r
        [theme]\r
    )\r
\r
    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>\r
}\r
\r
function useTheme() {\r
    const context = useContext(ThemeContext)\r
    if (!context) throw new Error('useTheme must be used within ThemeProvider')\r
    return context\r
}\r
\r
function ThemeConsumer() {\r
    const { theme, colors, setTheme } = useTheme()\r
\r
    return (\r
        <div>\r
            <div\r
                style={{\r
                    padding: 16,\r
                    background: theme === 'light' ? '#f8f9fa' : '#212529',\r
                    color: theme === 'light' ? '#212529' : '#f8f9fa',\r
                    borderRadius: 8,\r
                    marginBottom: 16,\r
                }}\r
            >\r
                <p><strong>Current Theme:</strong> {theme}</p>\r
                <p><strong>Primary Color:</strong> <span style={{ color: colors.primary }}>{colors.primary}</span></p>\r
                <p><strong>Secondary Color:</strong> <span style={{ color: colors.secondary }}>{colors.secondary}</span></p>\r
            </div>\r
            <button\r
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}\r
                style={{\r
                    padding: '8px 24px',\r
                    background: colors.primary,\r
                    color: 'white',\r
                    border: 'none',\r
                    borderRadius: 6,\r
                    cursor: 'pointer',\r
                    fontSize: 14,\r
                }}\r
            >\r
                Toggle Theme\r
            </button>\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Theme Context Demo</h2>\r
            <p>Click the button to toggle between light and dark themes. The context propagates the theme value to all consumers.</p>\r
            <ThemeProvider>\r
                <ThemeConsumer />\r
            </ThemeProvider>\r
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
export default function ContextDeepDive() {\r
  return (\r
    <LessonLayout title="Context API Deep Dive" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>\r
      <div>\r
      <p>\r
        Master the Context API for sharing data across your component tree without prop drilling.\r
        Learn advanced patterns and best practices.\r
      </p>\r
\r
      <ContextDiagram />\r
\r
      {/* Section 1: Context Basics */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Context API Basics</h2>\r
        <p>Context provides a way to pass data through the component tree without manually passing props at every level.</p>\r
\r
        <pre>\r
          <code>{\`// 1. Create context\r
const ThemeContext = createContext(null);\r
\r
// 2. Provide value\r
function App() {\r
const [theme, setTheme] = useState('light');\r
\r
return (\r
    <ThemeContext.Provider value={{ theme, setTheme }}>\r
    <Component />\r
    </ThemeContext.Provider>\r
);\r
}\r
\r
// 3. Consume value\r
function Component() {\r
const { theme } = useContext(ThemeContext);\r
return <div className={theme}>...</div>;\r
}\`}</code>\r
        </pre>\r
      </section>\r
\r
      {/* Section 2: Multiple Contexts */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Multiple Contexts</h2>\r
        <p>You can use multiple contexts in the same app for different concerns.</p>\r
\r
        <pre>\r
          <code>{\`function App() {\r
return (\r
    <AuthProvider>\r
    <ThemeProvider>\r
        <LanguageProvider>\r
        <App />\r
        </LanguageProvider>\r
    </ThemeProvider>\r
    </AuthProvider>\r
);\r
}\`}</code>\r
        </pre>\r
      </section>\r
\r
      {/* Section 3: Context with useReducer */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Context + useReducer Pattern</h2>\r
        <p>Combine Context with useReducer for complex state management.</p>\r
\r
        <pre>\r
          <code>{\`function AppProvider({ children }) {\r
const [state, dispatch] = useReducer(reducer, initialState);\r
\r
const value = useMemo(() => ({ state, dispatch }), [state]);\r
\r
return (\r
    <AppContext.Provider value={value}>\r
    {children}\r
    </AppContext.Provider>\r
);\r
}\r
\r
// Custom hook for easy access\r
function useApp() {\r
const context = useContext(AppContext);\r
if (!context) throw new Error('useApp must be within AppProvider');\r
return context;\r
}\`}</code>\r
        </pre>\r
      </section>\r
\r
      {/* Section 4: Performance Tips */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Performance Optimization</h2>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Best Practices:</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Split state and updaters into separate contexts\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Memoize context values with useMemo\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Keep context values small and focused\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Use composition to prevent re-renders\r
            </li>\r
            <li style={{ color: 'white' }}>Create custom hooks for context access</li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Section 5: Demo */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Interactive Demo</h2>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <ThemeProvider>\r
            <ThemeConsumer />\r
          </ThemeProvider>\r
        </div>\r
      </section>\r
\r
      {/* Key Takeaways */}\r
      <section>\r
        <h2>Key Takeaways</h2>\r
        <ul>\r
          <li>Context avoids prop drilling for global state</li>\r
          <li>Create context with createContext, provide with Provider</li>\r
          <li>Consume with useContext hook</li>\r
          <li>Combine with useReducer for complex state</li>\r
          <li>Split contexts for better performance</li>\r
          <li>Memoize values to prevent unnecessary re-renders</li>\r
          <li>Create custom hooks for cleaner API</li>\r
        </ul>\r
      </section>\r
      </div>\r
    </LessonLayout>\r
  )\r
}\r
\r
// Demo components\r
\r
function ThemeProvider({ children }: { children: ReactNode }) {\r
  const [theme, setTheme] = useState('light')\r
\r
  const value = useMemo(\r
    () => ({\r
      theme,\r
      colors: {\r
        primary: theme === 'light' ? '#0066cc' : '#66b3ff',\r
        secondary: theme === 'light' ? '#6c757d' : '#adb5bd',\r
      },\r
      setTheme,\r
    }),\r
    [theme]\r
  )\r
\r
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>\r
}\r
\r
function ThemeConsumer() {\r
  const context = useContext(ThemeContext)\r
  if (!context) return null\r
\r
  const { theme, colors, setTheme } = context\r
\r
  return (\r
    <div>\r
      <div\r
        style={{\r
          padding: 'var(--space-4)',\r
          background: theme === 'light' ? '#f8f9fa' : '#212529',\r
          color: theme === 'light' ? '#212529' : '#f8f9fa',\r
          borderRadius: 'var(--radius-md)',\r
          marginBottom: 'var(--space-4)',\r
        }}\r
      >\r
        <p>\r
          <strong>Current Theme:</strong> {theme}\r
        </p>\r
        <p>\r
          <strong>Primary Color:</strong> {colors.primary}\r
        </p>\r
        <p>\r
          <strong>Secondary Color:</strong> {colors.secondary}\r
        </p>\r
      </div>\r
\r
      <button\r
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}\r
        style={{\r
          padding: 'var(--space-3) var(--space-6)',\r
          background: colors.primary,\r
          color: 'white',\r
          border: 'none',\r
          borderRadius: 'var(--radius-md)',\r
          cursor: 'pointer',\r
        }}\r
      >\r
        Toggle Theme\r
      </button>\r
    </div>\r
  )\r
}\r
`,i=o.createContext(null),h={files:[{name:"App.tsx",language:"tsx",code:`import { createContext, useContext, useState, useMemo, ReactNode } from 'react'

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
}`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Performance Optimization"}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Best Practices:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Split state and updaters into separate contexts"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Memoize context values with useMemo"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Keep context values small and focused"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Use composition to prevent re-renders"}),e.jsx("li",{style:{color:"white"},children:"Create custom hooks for context access"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Interactive Demo"}),e.jsx("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:e.jsx(m,{children:e.jsx(p,{})})})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Context avoids prop drilling for global state"}),e.jsx("li",{children:"Create context with createContext, provide with Provider"}),e.jsx("li",{children:"Consume with useContext hook"}),e.jsx("li",{children:"Combine with useReducer for complex state"}),e.jsx("li",{children:"Split contexts for better performance"}),e.jsx("li",{children:"Memoize values to prevent unnecessary re-renders"}),e.jsx("li",{children:"Create custom hooks for cleaner API"})]})]})]})})}function m({children:t}){const[r,n]=o.useState("light"),s=o.useMemo(()=>({theme:r,colors:{primary:r==="light"?"#0066cc":"#66b3ff",secondary:r==="light"?"#6c757d":"#adb5bd"},setTheme:n}),[r]);return e.jsx(i.Provider,{value:s,children:t})}function p(){const t=o.useContext(i);if(!t)return null;const{theme:r,colors:n,setTheme:s}=t;return e.jsxs("div",{children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:r==="light"?"#f8f9fa":"#212529",color:r==="light"?"#212529":"#f8f9fa",borderRadius:"var(--radius-md)",marginBottom:"var(--space-4)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Current Theme:"})," ",r]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Primary Color:"})," ",n.primary]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Secondary Color:"})," ",n.secondary]})]}),e.jsx("button",{onClick:()=>s(r==="light"?"dark":"light"),style:{padding:"var(--space-3) var(--space-6)",background:n.primary,color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Toggle Theme"})]})}export{y as default,h as playgroundConfig};
//# sourceMappingURL=ContextDeepDive-BfU8XCZg.js.map
