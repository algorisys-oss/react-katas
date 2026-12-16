const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/HeavyComponent-Dd8CTUXH.js","assets/react-vendor-olMRkPl8.js","assets/playground-runtime-BRBIY9uN.js","assets/AnotherComponent-Duro-SaB.js"])))=>i.map(i=>d[i]);
import{_ as s}from"./index-8HihAo3n.js";import{r as n,j as e}from"./react-vendor-olMRkPl8.js";import{L as l}from"./lesson-layout-C1b7roRx.js";import"./playground-runtime-BRBIY9uN.js";const d=`import { lazy, Suspense, useState } from 'react'
import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundConfig } from '@components/playground'

// Lazy load components
const HeavyComponent = lazy(() => import('./HeavyComponent'))
const AnotherComponent = lazy(() => import('./AnotherComponent'))

import sourceCode from './CodeSplitting.tsx?raw'

export const playgroundConfig: PlaygroundConfig = {
  files: [
    {
      name: 'App.tsx',
      language: 'tsx',
      code: \`import { useState, lazy, Suspense } from 'react'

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
\`,
    },
  ],
  entryFile: 'App.tsx',
  height: 400,
}

export default function CodeSplitting() {
  const [showHeavy, setShowHeavy] = useState(false)
  const [showAnother, setShowAnother] = useState(false)

  return (
    <LessonLayout title="Code Splitting" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>
      <p>
        Code splitting breaks your bundle into smaller chunks that load on demand. This reduces
        initial load time and improves performance.
      </p>

      {/* Section 1: Why Code Split */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Why Code Splitting?</h2>
        <p>Without code splitting, users download your entire app upfront, even code they may never use.</p>

        <div
          style={{
            background: 'var(--color-success)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Benefits:</h3>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Faster initial page load
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Load code only when needed
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Better caching (unchanged chunks stay cached)
            </li>
            <li style={{ color: 'white' }}>Improved user experience</li>
          </ul>
        </div>
      </section>

      {/* Section 2: React.lazy */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>React.lazy() - Component Lazy Loading</h2>
        <p>
          Use <code>React.lazy()</code> to dynamically import components.
        </p>

        <pre>
          <code>{\`import { lazy, Suspense } from 'react';

    // Lazy load the component
    const HeavyComponent = lazy(() => import('./HeavyComponent'));

    function App() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
        <HeavyComponent />
        </Suspense>
    );
    }\`}</code>
        </pre>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Try it:</h3>
          <button
            onClick={() => setShowHeavy(!showHeavy)}
            style={{
              padding: 'var(--space-3) var(--space-6)',
              background: 'var(--color-primary-500)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              marginBottom: 'var(--space-4)',
            }}
          >
            {showHeavy ? 'Hide' : 'Load'} Heavy Component
          </button>

          {showHeavy && (
            <Suspense fallback={<LoadingFallback />}>
              <HeavyComponent />
            </Suspense>
          )}
        </div>
      </section>

      {/* Section 3: Route-based Splitting */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Route-Based Code Splitting</h2>
        <p>Split code by routes - the most common pattern.</p>

        <pre>
          <code>{\`import { lazy, Suspense } from 'react';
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
    }\`}</code>
        </pre>
      </section>

      {/* Section 4: Suspense */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Suspense - Loading States</h2>
        <p>
          <code>Suspense</code> shows a fallback while lazy components load.
        </p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Multiple Lazy Components:</h3>
          <button
            onClick={() => setShowAnother(!showAnother)}
            style={{
              padding: 'var(--space-3) var(--space-6)',
              background: 'var(--color-accent-500)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              marginBottom: 'var(--space-4)',
            }}
          >
            {showAnother ? 'Hide' : 'Load'} Another Component
          </button>

          {showAnother && (
            <Suspense fallback={<LoadingFallback />}>
              <AnotherComponent />
            </Suspense>
          )}

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`// Nested Suspense boundaries
    <Suspense fallback={<PageLoader />}>
    <Header />
    <Suspense fallback={<SidebarLoader />}>
        <Sidebar />
    </Suspense>
    <Suspense fallback={<ContentLoader />}>
        <Content />
    </Suspense>
    </Suspense>\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 5: Best Practices */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Best Practices</h2>

        <div
          style={{
            background: 'var(--color-info)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>When to Split:</h3>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              <strong>Routes</strong> - Different pages
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              <strong>Modals/Dialogs</strong> - Shown conditionally
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              <strong>Tabs</strong> - Content not immediately visible
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              <strong>Heavy libraries</strong> - Charts, editors, etc.
            </li>
            <li style={{ color: 'white' }}>
              <strong>Admin features</strong> - Used by few users
            </li>
          </ul>
        </div>
      </section>

      {/* Key Takeaways */}
      <section>
        <h2>Key Takeaways</h2>
        <ul>
          <li>
            Code splitting reduces initial bundle size
          </li>
          <li>
            Use <code>React.lazy()</code> for dynamic imports
          </li>
          <li>
            Wrap lazy components in <code>Suspense</code>
          </li>
          <li>Route-based splitting is the most common pattern</li>
          <li>Split code for modals, tabs, and heavy features</li>
          <li>Provide good loading states with Suspense fallbacks</li>
          <li>Vite automatically code-splits lazy imports</li>
        </ul>
      </section>
    </LessonLayout>
  )
}

function LoadingFallback() {
  return (
    <div
      style={{
        padding: 'var(--space-4)',
        background: 'var(--color-info)',
        color: 'white',
        borderRadius: 'var(--radius-md)',
        textAlign: 'center',
      }}
    >
      <p style={{ color: 'white' }}>Loading component...</p>
    </div>
  )
}
`,c=n.lazy(()=>s(()=>import("./HeavyComponent-Dd8CTUXH.js"),__vite__mapDeps([0,1,2]))),p=n.lazy(()=>s(()=>import("./AnotherComponent-Duro-SaB.js"),__vite__mapDeps([3,1,2]))),u={files:[{name:"App.tsx",language:"tsx",code:`import { useState, lazy, Suspense } from 'react'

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
`}],entryFile:"App.tsx",height:400};function v(){const[o,r]=n.useState(!1),[t,i]=n.useState(!1);return e.jsxs(l,{title:"Code Splitting",playgroundConfig:u,sourceCode:d,children:[e.jsx("p",{children:"Code splitting breaks your bundle into smaller chunks that load on demand. This reduces initial load time and improves performance."}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Why Code Splitting?"}),e.jsx("p",{children:"Without code splitting, users download your entire app upfront, even code they may never use."}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Benefits:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Faster initial page load"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Load code only when needed"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Better caching (unchanged chunks stay cached)"}),e.jsx("li",{style:{color:"white"},children:"Improved user experience"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"React.lazy() - Component Lazy Loading"}),e.jsxs("p",{children:["Use ",e.jsx("code",{children:"React.lazy()"})," to dynamically import components."]}),e.jsx("pre",{children:e.jsx("code",{children:`import { lazy, Suspense } from 'react';

    // Lazy load the component
    const HeavyComponent = lazy(() => import('./HeavyComponent'));

    function App() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
        <HeavyComponent />
        </Suspense>
    );
    }`})}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Try it:"}),e.jsxs("button",{onClick:()=>r(!o),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:[o?"Hide":"Load"," Heavy Component"]}),o&&e.jsx(n.Suspense,{fallback:e.jsx(a,{}),children:e.jsx(c,{})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Route-Based Code Splitting"}),e.jsx("p",{children:"Split code by routes - the most common pattern."}),e.jsx("pre",{children:e.jsx("code",{children:`import { lazy, Suspense } from 'react';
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
    }`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Suspense - Loading States"}),e.jsxs("p",{children:[e.jsx("code",{children:"Suspense"})," shows a fallback while lazy components load."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Multiple Lazy Components:"}),e.jsxs("button",{onClick:()=>i(!t),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:[t?"Hide":"Load"," Another Component"]}),t&&e.jsx(n.Suspense,{fallback:e.jsx(a,{}),children:e.jsx(p,{})}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`// Nested Suspense boundaries
    <Suspense fallback={<PageLoader />}>
    <Header />
    <Suspense fallback={<SidebarLoader />}>
        <Sidebar />
    </Suspense>
    <Suspense fallback={<ContentLoader />}>
        <Content />
    </Suspense>
    </Suspense>`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Best Practices"}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"When to Split:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Routes"})," - Different pages"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Modals/Dialogs"})," - Shown conditionally"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Tabs"})," - Content not immediately visible"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Heavy libraries"})," - Charts, editors, etc."]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Admin features"})," - Used by few users"]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Code splitting reduces initial bundle size"}),e.jsxs("li",{children:["Use ",e.jsx("code",{children:"React.lazy()"})," for dynamic imports"]}),e.jsxs("li",{children:["Wrap lazy components in ",e.jsx("code",{children:"Suspense"})]}),e.jsx("li",{children:"Route-based splitting is the most common pattern"}),e.jsx("li",{children:"Split code for modals, tabs, and heavy features"}),e.jsx("li",{children:"Provide good loading states with Suspense fallbacks"}),e.jsx("li",{children:"Vite automatically code-splits lazy imports"})]})]})]})}function a(){return e.jsx("div",{style:{padding:"var(--space-4)",background:"var(--color-info)",color:"white",borderRadius:"var(--radius-md)",textAlign:"center"},children:e.jsx("p",{style:{color:"white"},children:"Loading component..."})})}export{v as default,u as playgroundConfig};
//# sourceMappingURL=CodeSplitting-Dd-0TVDr.js.map
