const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/HeavyComponent-Dd8CTUXH.js","assets/react-vendor-olMRkPl8.js","assets/playground-runtime-BRBIY9uN.js","assets/AnotherComponent-Duro-SaB.js"])))=>i.map(i=>d[i]);
import{_ as a}from"./index-e-jS9FlQ.js";import{r as n,j as e}from"./react-vendor-olMRkPl8.js";import{L as l}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";const d=`import { lazy, Suspense, useState } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundConfig } from '@components/playground'\r
\r
// Lazy load components\r
const HeavyComponent = lazy(() => import('./HeavyComponent'))\r
const AnotherComponent = lazy(() => import('./AnotherComponent'))\r
\r
import sourceCode from './CodeSplitting.tsx?raw'\r
\r
export const playgroundConfig: PlaygroundConfig = {\r
  files: [\r
    {\r
      name: 'App.tsx',\r
      language: 'tsx',\r
      code: \`import { useState, lazy, Suspense } from 'react'\r
\r
// Simulate a delayed component load\r
function createDelayedComponent(name: string, color: string, delayMs: number) {\r
  let loadPromise: Promise<{ default: React.ComponentType }> | null = null\r
\r
  return lazy(() => {\r
    if (!loadPromise) {\r
      loadPromise = new Promise((resolve) => {\r
        setTimeout(() => {\r
          resolve({\r
            default: () => (\r
              <div style={{\r
                padding: 16,\r
                background: color,\r
                borderRadius: 8,\r
                color: 'white',\r
                marginTop: 8,\r
              }}>\r
                <strong>{name}</strong>\r
                <p style={{ color: 'white' }}>\r
                  This component was lazy-loaded after {delayMs}ms!\r
                </p>\r
              </div>\r
            ),\r
          })\r
        }, delayMs)\r
      })\r
    }\r
    return loadPromise\r
  })\r
}\r
\r
const HeavyComponent = createDelayedComponent('Heavy Component', '#3182ce', 1500)\r
const AnotherComponent = createDelayedComponent('Another Component', '#805ad5', 1000)\r
\r
function LoadingFallback() {\r
  return (\r
    <div style={{\r
      padding: 16,\r
      background: '#bee3f8',\r
      borderRadius: 8,\r
      textAlign: 'center',\r
    }}>\r
      Loading component...\r
    </div>\r
  )\r
}\r
\r
export default function App() {\r
  const [showHeavy, setShowHeavy] = useState(false)\r
  const [showAnother, setShowAnother] = useState(false)\r
\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>Code Splitting with React.lazy</h2>\r
      <p>Click buttons to lazy-load components (simulated network delay).</p>\r
\r
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>\r
        <button onClick={() => setShowHeavy(!showHeavy)} style={btnStyle}>\r
          {showHeavy ? 'Hide' : 'Load'} Heavy Component\r
        </button>\r
        <button onClick={() => setShowAnother(!showAnother)} style={{ ...btnStyle, background: '#805ad5' }}>\r
          {showAnother ? 'Hide' : 'Load'} Another Component\r
        </button>\r
      </div>\r
\r
      {showHeavy && (\r
        <Suspense fallback={<LoadingFallback />}>\r
          <HeavyComponent />\r
        </Suspense>\r
      )}\r
\r
      {showAnother && (\r
        <Suspense fallback={<LoadingFallback />}>\r
          <AnotherComponent />\r
        </Suspense>\r
      )}\r
    </div>\r
  )\r
}\r
\r
const btnStyle = { padding: '8px 16px', background: '#3182ce', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }\r
\`,\r
    },\r
  ],\r
  entryFile: 'App.tsx',\r
  height: 400,\r
}\r
\r
export default function CodeSplitting() {\r
  const [showHeavy, setShowHeavy] = useState(false)\r
  const [showAnother, setShowAnother] = useState(false)\r
\r
  return (\r
    <LessonLayout title="Code Splitting" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>\r
      <p>\r
        Code splitting breaks your bundle into smaller chunks that load on demand. This reduces\r
        initial load time and improves performance.\r
      </p>\r
\r
      {/* Section 1: Why Code Split */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Why Code Splitting?</h2>\r
        <p>Without code splitting, users download your entire app upfront, even code they may never use.</p>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Benefits:</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Faster initial page load\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Load code only when needed\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Better caching (unchanged chunks stay cached)\r
            </li>\r
            <li style={{ color: 'white' }}>Improved user experience</li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Section 2: React.lazy */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>React.lazy() - Component Lazy Loading</h2>\r
        <p>\r
          Use <code>React.lazy()</code> to dynamically import components.\r
        </p>\r
\r
        <pre>\r
          <code>{\`import { lazy, Suspense } from 'react';\r
\r
    // Lazy load the component\r
    const HeavyComponent = lazy(() => import('./HeavyComponent'));\r
\r
    function App() {\r
    return (\r
        <Suspense fallback={<div>Loading...</div>}>\r
        <HeavyComponent />\r
        </Suspense>\r
    );\r
    }\`}</code>\r
        </pre>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Try it:</h3>\r
          <button\r
            onClick={() => setShowHeavy(!showHeavy)}\r
            style={{\r
              padding: 'var(--space-3) var(--space-6)',\r
              background: 'var(--color-primary-500)',\r
              color: 'white',\r
              border: 'none',\r
              borderRadius: 'var(--radius-md)',\r
              cursor: 'pointer',\r
              marginBottom: 'var(--space-4)',\r
            }}\r
          >\r
            {showHeavy ? 'Hide' : 'Load'} Heavy Component\r
          </button>\r
\r
          {showHeavy && (\r
            <Suspense fallback={<LoadingFallback />}>\r
              <HeavyComponent />\r
            </Suspense>\r
          )}\r
        </div>\r
      </section>\r
\r
      {/* Section 3: Route-based Splitting */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Route-Based Code Splitting</h2>\r
        <p>Split code by routes - the most common pattern.</p>\r
\r
        <pre>\r
          <code>{\`import { lazy, Suspense } from 'react';\r
    import { BrowserRouter, Routes, Route } from 'react-router-dom';\r
\r
    // Lazy load route components\r
    const Home = lazy(() => import('./pages/Home'));\r
    const About = lazy(() => import('./pages/About'));\r
    const Dashboard = lazy(() => import('./pages/Dashboard'));\r
\r
    function App() {\r
    return (\r
        <BrowserRouter>\r
        <Suspense fallback={<PageLoader />}>\r
            <Routes>\r
            <Route path="/" element={<Home />} />\r
            <Route path="/about" element={<About />} />\r
            <Route path="/dashboard" element={<Dashboard />} />\r
            </Routes>\r
        </Suspense>\r
        </BrowserRouter>\r
    );\r
    }\`}</code>\r
        </pre>\r
      </section>\r
\r
      {/* Section 4: Suspense */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Suspense - Loading States</h2>\r
        <p>\r
          <code>Suspense</code> shows a fallback while lazy components load.\r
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
          <h3>Multiple Lazy Components:</h3>\r
          <button\r
            onClick={() => setShowAnother(!showAnother)}\r
            style={{\r
              padding: 'var(--space-3) var(--space-6)',\r
              background: 'var(--color-accent-500)',\r
              color: 'white',\r
              border: 'none',\r
              borderRadius: 'var(--radius-md)',\r
              cursor: 'pointer',\r
              marginBottom: 'var(--space-4)',\r
            }}\r
          >\r
            {showAnother ? 'Hide' : 'Load'} Another Component\r
          </button>\r
\r
          {showAnother && (\r
            <Suspense fallback={<LoadingFallback />}>\r
              <AnotherComponent />\r
            </Suspense>\r
          )}\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`// Nested Suspense boundaries\r
    <Suspense fallback={<PageLoader />}>\r
    <Header />\r
    <Suspense fallback={<SidebarLoader />}>\r
        <Sidebar />\r
    </Suspense>\r
    <Suspense fallback={<ContentLoader />}>\r
        <Content />\r
    </Suspense>\r
    </Suspense>\`}</code>\r
          </pre>\r
        </div>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>When to Split:</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Routes</strong> - Different pages\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Modals/Dialogs</strong> - Shown conditionally\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Tabs</strong> - Content not immediately visible\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Heavy libraries</strong> - Charts, editors, etc.\r
            </li>\r
            <li style={{ color: 'white' }}>\r
              <strong>Admin features</strong> - Used by few users\r
            </li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Key Takeaways */}\r
      <section>\r
        <h2>Key Takeaways</h2>\r
        <ul>\r
          <li>\r
            Code splitting reduces initial bundle size\r
          </li>\r
          <li>\r
            Use <code>React.lazy()</code> for dynamic imports\r
          </li>\r
          <li>\r
            Wrap lazy components in <code>Suspense</code>\r
          </li>\r
          <li>Route-based splitting is the most common pattern</li>\r
          <li>Split code for modals, tabs, and heavy features</li>\r
          <li>Provide good loading states with Suspense fallbacks</li>\r
          <li>Vite automatically code-splits lazy imports</li>\r
        </ul>\r
      </section>\r
    </LessonLayout>\r
  )\r
}\r
\r
function LoadingFallback() {\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--color-info)',\r
        color: 'white',\r
        borderRadius: 'var(--radius-md)',\r
        textAlign: 'center',\r
      }}\r
    >\r
      <p style={{ color: 'white' }}>Loading component...</p>\r
    </div>\r
  )\r
}\r
`,c=n.lazy(()=>a(()=>import("./HeavyComponent-Dd8CTUXH.js"),__vite__mapDeps([0,1,2]))),p=n.lazy(()=>a(()=>import("./AnotherComponent-Duro-SaB.js"),__vite__mapDeps([3,1,2]))),u={files:[{name:"App.tsx",language:"tsx",code:`import { useState, lazy, Suspense } from 'react'

// Simulate a delayed component load
function createDelayedComponent(name: string, color: string, delayMs: number) {
  let loadPromise: Promise<{ default: React.ComponentType }> | null = null

  return lazy(() => {
    if (!loadPromise) {
      loadPromise = new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            default: () => (
              <div style={{
                padding: 16,
                background: color,
                borderRadius: 8,
                color: 'white',
                marginTop: 8,
              }}>
                <strong>{name}</strong>
                <p style={{ color: 'white' }}>
                  This component was lazy-loaded after {delayMs}ms!
                </p>
              </div>
            ),
          })
        }, delayMs)
      })
    }
    return loadPromise
  })
}

const HeavyComponent = createDelayedComponent('Heavy Component', '#3182ce', 1500)
const AnotherComponent = createDelayedComponent('Another Component', '#805ad5', 1000)

function LoadingFallback() {
  return (
    <div style={{
      padding: 16,
      background: '#bee3f8',
      borderRadius: 8,
      textAlign: 'center',
    }}>
      Loading component...
    </div>
  )
}

export default function App() {
  const [showHeavy, setShowHeavy] = useState(false)
  const [showAnother, setShowAnother] = useState(false)

  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>Code Splitting with React.lazy</h2>
      <p>Click buttons to lazy-load components (simulated network delay).</p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button onClick={() => setShowHeavy(!showHeavy)} style={btnStyle}>
          {showHeavy ? 'Hide' : 'Load'} Heavy Component
        </button>
        <button onClick={() => setShowAnother(!showAnother)} style={{ ...btnStyle, background: '#805ad5' }}>
          {showAnother ? 'Hide' : 'Load'} Another Component
        </button>
      </div>

      {showHeavy && (
        <Suspense fallback={<LoadingFallback />}>
          <HeavyComponent />
        </Suspense>
      )}

      {showAnother && (
        <Suspense fallback={<LoadingFallback />}>
          <AnotherComponent />
        </Suspense>
      )}
    </div>
  )
}

const btnStyle = { padding: '8px 16px', background: '#3182ce', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }
`}],entryFile:"App.tsx",height:400};function v(){const[r,s]=n.useState(!1),[o,i]=n.useState(!1);return e.jsxs(l,{title:"Code Splitting",playgroundConfig:u,sourceCode:d,children:[e.jsx("p",{children:"Code splitting breaks your bundle into smaller chunks that load on demand. This reduces initial load time and improves performance."}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Why Code Splitting?"}),e.jsx("p",{children:"Without code splitting, users download your entire app upfront, even code they may never use."}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Benefits:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Faster initial page load"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Load code only when needed"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Better caching (unchanged chunks stay cached)"}),e.jsx("li",{style:{color:"white"},children:"Improved user experience"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"React.lazy() - Component Lazy Loading"}),e.jsxs("p",{children:["Use ",e.jsx("code",{children:"React.lazy()"})," to dynamically import components."]}),e.jsx("pre",{children:e.jsx("code",{children:`import { lazy, Suspense } from 'react';

    // Lazy load the component
    const HeavyComponent = lazy(() => import('./HeavyComponent'));

    function App() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
        <HeavyComponent />
        </Suspense>
    );
    }`})}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Try it:"}),e.jsxs("button",{onClick:()=>s(!r),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:[r?"Hide":"Load"," Heavy Component"]}),r&&e.jsx(n.Suspense,{fallback:e.jsx(t,{}),children:e.jsx(c,{})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Route-Based Code Splitting"}),e.jsx("p",{children:"Split code by routes - the most common pattern."}),e.jsx("pre",{children:e.jsx("code",{children:`import { lazy, Suspense } from 'react';
    import { BrowserRouter, Routes, Route } from 'react-router-dom';

    // Lazy load route components
    const Home = lazy(() => import('./pages/Home'));
    const About = lazy(() => import('./pages/About'));
    const Dashboard = lazy(() => import('./pages/Dashboard'));

    function App() {
    return (
        <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
            <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
        </Suspense>
        </BrowserRouter>
    );
    }`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Suspense - Loading States"}),e.jsxs("p",{children:[e.jsx("code",{children:"Suspense"})," shows a fallback while lazy components load."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Multiple Lazy Components:"}),e.jsxs("button",{onClick:()=>i(!o),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:[o?"Hide":"Load"," Another Component"]}),o&&e.jsx(n.Suspense,{fallback:e.jsx(t,{}),children:e.jsx(p,{})}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`// Nested Suspense boundaries
    <Suspense fallback={<PageLoader />}>
    <Header />
    <Suspense fallback={<SidebarLoader />}>
        <Sidebar />
    </Suspense>
    <Suspense fallback={<ContentLoader />}>
        <Content />
    </Suspense>
    </Suspense>`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Best Practices"}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"When to Split:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Routes"})," - Different pages"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Modals/Dialogs"})," - Shown conditionally"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Tabs"})," - Content not immediately visible"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Heavy libraries"})," - Charts, editors, etc."]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Admin features"})," - Used by few users"]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Code splitting reduces initial bundle size"}),e.jsxs("li",{children:["Use ",e.jsx("code",{children:"React.lazy()"})," for dynamic imports"]}),e.jsxs("li",{children:["Wrap lazy components in ",e.jsx("code",{children:"Suspense"})]}),e.jsx("li",{children:"Route-based splitting is the most common pattern"}),e.jsx("li",{children:"Split code for modals, tabs, and heavy features"}),e.jsx("li",{children:"Provide good loading states with Suspense fallbacks"}),e.jsx("li",{children:"Vite automatically code-splits lazy imports"})]})]})]})}function t(){return e.jsx("div",{style:{padding:"var(--space-4)",background:"var(--color-info)",color:"white",borderRadius:"var(--radius-md)",textAlign:"center"},children:e.jsx("p",{style:{color:"white"},children:"Loading component..."})})}export{v as default,u as playgroundConfig};
//# sourceMappingURL=CodeSplitting-D2ZRQr2z.js.map
