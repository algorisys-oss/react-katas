import{j as e,r as i}from"./react-vendor-olMRkPl8.js";import{L as a}from"./lesson-layout-NT7USJ6a.js";import{D as d}from"./diagram-k6dL6BqA.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";function c(){return e.jsxs(d,{title:"Render Props — one source, many UIs",caption:"<Mouse> tracks the position once and hands it to whatever the children function returns. Same logic powers any number of differently-shaped consumers.",viewBox:"0 0 720 300",children:[e.jsx("rect",{x:"30",y:"100",width:"180",height:"100",rx:"10",className:"box-accent"}),e.jsx("text",{x:"48",y:"130",className:"label",children:"<Mouse>"}),e.jsx("text",{x:"48",y:"152",className:"label-mono",children:"useState(pos)"}),e.jsx("text",{x:"48",y:"170",className:"label-mono",children:"useEffect(...)"}),e.jsx("text",{x:"48",y:"190",className:"label-accent",children:"CHILDREN(pos)"}),[{y:50,label:"Crosshair"},{y:130,label:"Badge"},{y:210,label:"Quadrant"}].map(({y:r,label:n},o)=>e.jsxs("g",{children:[e.jsx("rect",{x:"500",y:r,width:"190",height:"60",rx:"8",className:"box"}),e.jsx("text",{x:"514",y:r+26,className:"label",children:`(pos) => <${n} />`}),e.jsx("text",{x:"514",y:r+46,className:"label-mono",children:"renders its own UI"}),e.jsx("path",{d:`M 210 150 Q 350 ${r+30}, 500 ${r+30}`,className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"})]},o)),e.jsx("text",{x:"350",y:"290",textAnchor:"middle",className:"label-muted",children:"children(pos) — pos flows from one source to many shapes"})]})}const p=`import { useState } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import { RenderPropsDiagram } from '@components/diagrams'\r
\r
import sourceCode from './RenderProps.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
  {\r
    id: 'duplicated',\r
    label: 'Before — duplicated tracking logic',\r
    description:\r
      "Two components both need the mouse position. Each tracks pointer events itself. Adding a third consumer means copying the same effect a third time.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useEffect } from 'react'\r
\r
function Crosshair() {\r
    const [pos, setPos] = useState({ x: 0, y: 0 })\r
    useEffect(() => {\r
        const fn = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })\r
        window.addEventListener('mousemove', fn)\r
        return () => window.removeEventListener('mousemove', fn)\r
    }, [])\r
    return <div>Crosshair: ({pos.x}, {pos.y})</div>\r
}\r
\r
function CoordinatesBadge() {\r
    // Same logic, copy-pasted.\r
    const [pos, setPos] = useState({ x: 0, y: 0 })\r
    useEffect(() => {\r
        const fn = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })\r
        window.addEventListener('mousemove', fn)\r
        return () => window.removeEventListener('mousemove', fn)\r
    }, [])\r
    return <div>Badge: ({pos.x}, {pos.y})</div>\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Two consumers, two copies of the logic</h2>\r
            <Crosshair />\r
            <CoordinatesBadge />\r
        </div>\r
    )\r
}\r
\`,\r
      },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 240,\r
  },\r
  {\r
    id: 'render-prop',\r
    label: 'After — render prop',\r
    description:\r
      "<Mouse> tracks the position once and lets each consumer render whatever they want via children-as-function. Same logic, multiple UIs.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useEffect, ReactNode } from 'react'\r
\r
function Mouse({ children }: { children: (pos: { x: number; y: number }) => ReactNode }) {\r
    const [pos, setPos] = useState({ x: 0, y: 0 })\r
    useEffect(() => {\r
        const fn = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })\r
        window.addEventListener('mousemove', fn)\r
        return () => window.removeEventListener('mousemove', fn)\r
    }, [])\r
    return <>{children(pos)}</>\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>One Mouse, many consumers</h2>\r
            <Mouse>{pos => <div>Crosshair: ({pos.x}, {pos.y})</div>}</Mouse>\r
            <Mouse>{pos => <div>Badge: ({pos.x}, {pos.y})</div>}</Mouse>\r
            <Mouse>{pos => (\r
                <div style={{ marginTop: 8, padding: 8, background: 'var(--pg-card)', border: '1px solid var(--pg-card-border)', borderRadius: 6 }}>\r
                    Quadrant: {pos.x > window.innerWidth/2 ? 'right' : 'left'}-{pos.y > window.innerHeight/2 ? 'bottom' : 'top'}\r
                </div>\r
            )}</Mouse>\r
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
    id: 'data-driven',\r
    label: 'Data-driven render prop',\r
    description:\r
      'A larger demo: a List that exposes search-filter state via render prop, letting consumers customize how each row is drawn.',\r
    files: [\r
      {\r
      name: 'App.tsx',\r
      language: 'tsx',\r
      code: \`import { useState } from 'react'\r
\r
function MouseTracker({ render }: { render: (x: number, y: number) => React.ReactNode }) {\r
    const [position, setPosition] = useState({ x: 0, y: 0 })\r
\r
    const handleMouseMove = (e: React.MouseEvent) => {\r
        setPosition({ x: e.clientX, y: e.clientY })\r
    }\r
\r
    return (\r
        <div\r
            onMouseMove={handleMouseMove}\r
            style={{\r
                height: 200,\r
                border: '2px dashed #ccc',\r
                borderRadius: 8,\r
                display: 'flex',\r
                alignItems: 'center',\r
                justifyContent: 'center',\r
                cursor: 'crosshair',\r
            }}\r
        >\r
            {render(position.x, position.y)}\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Render Props: Mouse Tracker</h2>\r
            <p>Move your mouse over the dashed area below:</p>\r
            <MouseTracker\r
                render={(x, y) => (\r
                    <div style={{ padding: 16, background: '#e0f2fe', borderRadius: 6 }}>\r
                        <p><strong>Mouse Position:</strong> X: {x}, Y: {y}</p>\r
                    </div>\r
                )}\r
            />\r
            <h3 style={{ marginTop: 16 }}>Different render prop usage:</h3>\r
            <MouseTracker\r
                render={(x, y) => (\r
                    <div\r
                        style={{\r
                            width: 30,\r
                            height: 30,\r
                            borderRadius: '50%',\r
                            background: '#3b82f6',\r
                            transform: \\\`translate(\\\${(x % 200) - 100}px, \\\${(y % 200) - 100}px)\\\`,\r
                            transition: 'transform 0.1s',\r
                        }}\r
                    />\r
                )}\r
            />\r
        </div>\r
    )\r
}\r
\`,\r
      },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 450,\r
  },\r
]\r
\r
export default function RenderProps() {\r
  return (\r
    <LessonLayout title="Render Props" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <div>\r
        <p>\r
          Render props is a pattern where a component takes a function as a prop and calls it to\r
          render content. It's a powerful way to share code between components.\r
        </p>\r
\r
        <RenderPropsDiagram />\r
\r
        {/* Section 1: What are Render Props */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>What are Render Props?</h2>\r
          <p>\r
            A component with a render prop takes a function that returns a React element and calls it\r
            instead of implementing its own render logic.\r
          </p>\r
\r
          <pre>\r
            <code>{\`<DataFetcher\r
      url="/api/users"\r
      render={(data, loading) => (\r
          loading ? <Spinner /> : <UserList users={data} />\r
      )}\r
      />\`}</code>\r
          </pre>\r
        </section>\r
\r
        {/* Section 2: Example - Mouse Tracker */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Example: Mouse Position Tracker</h2>\r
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
            <MouseTracker\r
              render={(x, y) => (\r
                <div\r
                  style={{\r
                    padding: 'var(--space-4)',\r
                    background: 'var(--surface-primary)',\r
                    borderRadius: 'var(--radius-md)',\r
                  }}\r
                >\r
                  <p>\r
                    <strong>Mouse Position:</strong> X: {x}, Y: {y}\r
                  </p>\r
                </div>\r
              )}\r
            />\r
\r
            <pre style={{ marginTop: 'var(--space-4)' }}>\r
              <code>{\`function MouseTracker({ render }) {\r
      const [position, setPosition] = useState({ x: 0, y: 0 });\r
\r
      const handleMouseMove = (e) => {\r
          setPosition({ x: e.clientX, y: e.clientY });\r
      };\r
\r
      return (\r
          <div onMouseMove={handleMouseMove}>\r
          {render(position.x, position.y)}\r
          </div>\r
      );\r
      }\r
\r
      // Usage\r
      <MouseTracker\r
      render={(x, y) => (\r
          <div>Mouse: {x}, {y}</div>\r
      )}\r
      />\`}</code>\r
            </pre>\r
          </div>\r
        </section>\r
\r
        {/* Section 3: Children as Function */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Children as a Function</h2>\r
          <p>\r
            The <code>children</code> prop can also be a function - this is a common variation of the\r
            render props pattern.\r
          </p>\r
\r
          <pre>\r
            <code>{\`<Toggle>\r
      {(on, toggle) => (\r
          <button onClick={toggle}>\r
          {on ? 'ON' : 'OFF'}\r
          </button>\r
      )}\r
      </Toggle>\`}</code>\r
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
            <h3>Toggle Example:</h3>\r
            <Toggle>\r
              {(on, toggle) => (\r
                <button\r
                  onClick={toggle}\r
                  style={{\r
                    padding: 'var(--space-3) var(--space-6)',\r
                    background: on ? 'var(--color-success)' : 'var(--color-gray-500)',\r
                    color: 'white',\r
                    border: 'none',\r
                    borderRadius: 'var(--radius-md)',\r
                    cursor: 'pointer',\r
                  }}\r
                >\r
                  {on ? 'ON' : 'OFF'}\r
                </button>\r
              )}\r
            </Toggle>\r
          </div>\r
        </section>\r
\r
        {/* Section 4: Render Props vs Hooks */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Render Props vs Custom Hooks</h2>\r
          <p>\r
            In modern React, custom hooks often replace render props for sharing logic. However,\r
            render props are still useful for UI composition.\r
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
                background: 'var(--surface-accent)',\r
                borderRadius: 'var(--radius-lg)',\r
              }}\r
            >\r
              <h3>Render Props</h3>\r
              <pre>\r
                <code>{\`<MouseTracker\r
      render={(x, y) => (\r
          <div>{x}, {y}</div>\r
      )}\r
      />\`}</code>\r
              </pre>\r
              <p style={{ marginTop: 'var(--space-3)' }}>Good for UI composition</p>\r
            </div>\r
\r
            <div\r
              style={{\r
                padding: 'var(--space-4)',\r
                background: 'var(--surface-primary)',\r
                borderRadius: 'var(--radius-lg)',\r
              }}\r
            >\r
              <h3>Custom Hook</h3>\r
              <pre>\r
                <code>{\`const { x, y } = useMousePosition();\r
\r
      return <div>{x}, {y}</div>;\`}</code>\r
              </pre>\r
              <p style={{ marginTop: 'var(--space-3)' }}>Good for logic reuse</p>\r
            </div>\r
          </div>\r
        </section>\r
\r
        {/* When render props beat hooks */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>When Render Props Beat Hooks</h2>\r
          <p>\r
            Hooks replaced render props as the default mechanism for sharing stateful logic,\r
            but render props still win in a few cases. Recognising them is the difference\r
            between "render props are dead" and "render props have a niche."\r
          </p>\r
\r
          <h3>1. The component owns lifecycle / DOM, not the consumer</h3>\r
          <p>\r
            <code>&lt;IntersectionObserver&gt;{'{(entry) => …}'}&lt;/IntersectionObserver&gt;</code>{' '}\r
            attaches a real observer to a real DOM ref. Hooks can do this too —{' '}\r
            <code>useIntersection(ref)</code> — but the render-prop form bundles the ref management\r
            with the render in a way you can drop into JSX without wiring a ref-forwarding chain. For\r
            primitives that <em>own</em> a piece of DOM (Portal, FocusTrap, ResizeObserver wrapper),\r
            render props read more naturally than "create a ref, pass to a hook, render the\r
            element."\r
          </p>\r
\r
          <h3>2. The component owns iteration over many state instances</h3>\r
          <p>\r
            <code>&lt;FieldArray name="emails"&gt;{'{(field, idx) => …}'}&lt;/FieldArray&gt;</code> —\r
            for every item in a list it calls the render prop with that item's state. With a hook\r
            you'd have to call it inside <code>.map()</code>, but that violates the Rules of Hooks\r
            (variable hook count). Render props let the parent component drive the loop.\r
          </p>\r
\r
          <h3>3. The consumer wants to compose UIs around shared state without exposing it</h3>\r
          <p>\r
            A <code>&lt;Subscription topic="trades"&gt;</code> component can keep its WebSocket\r
            internal and expose only the latest message via render prop. With a hook the consumer\r
            must accept a subscription handle they don't really want — and the implementation\r
            details leak. The render-prop form is a tighter capability.\r
          </p>\r
\r
          <h3>4. Layout where children depend on parent state</h3>\r
          <p>\r
            <code>&lt;Layout&gt;{'{({ width }) => width > 600 ? <WideUI /> : <NarrowUI />}'}&lt;/Layout&gt;</code>{' '}\r
            — you want the parent to decide what gets rendered. A hook returning width can do this,\r
            but render props colocate the decision next to where the layout is declared, which often\r
            reads better at the call site.\r
          </p>\r
\r
          <h3>When hooks are still the right answer</h3>\r
          <p>\r
            For pure logic sharing — <code>useDebounce</code>, <code>useLocalStorage</code>,{' '}\r
            <code>useFetch</code> — hooks beat render props on every dimension: less indentation,\r
            better TypeScript inference, no wrapper component in DevTools, no JSX nesting.\r
            Don't reach for render props when a hook returns the same data.\r
          </p>\r
        </section>\r
\r
        {/* Key Takeaways */}\r
        <section>\r
          <h2>Key Takeaways</h2>\r
          <ul>\r
            <li>Render props share code by passing a function as a prop</li>\r
            <li>\r
              <code>children</code> can be a function (common variation)\r
            </li>\r
            <li>Great for UI composition and flexible rendering</li>\r
            <li>Hooks replaced render props for pure logic sharing — but render props still win for DOM-owning primitives, list iteration, capability hiding, and state-driven layout.</li>\r
          </ul>\r
        </section>\r
      </div>\r
    </LessonLayout>\r
  )\r
}\r
\r
// Example components\r
\r
function MouseTracker({ render }: { render: (x: number, y: number) => React.ReactNode }) {\r
  const [position, setPosition] = useState({ x: 0, y: 0 })\r
\r
  const handleMouseMove = (e: React.MouseEvent) => {\r
    setPosition({ x: e.clientX, y: e.clientY })\r
  }\r
\r
  return <div onMouseMove={handleMouseMove}>{render(position.x, position.y)}</div>\r
}\r
\r
function Toggle({ children }: { children: (on: boolean, toggle: () => void) => React.ReactNode }) {\r
  const [on, setOn] = useState(false)\r
  const toggle = () => setOn(!on)\r
\r
  return <div>{children(on, toggle)}</div>\r
}\r
`,l=[{id:"duplicated",label:"Before — duplicated tracking logic",description:"Two components both need the mouse position. Each tracks pointer events itself. Adding a third consumer means copying the same effect a third time.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect } from 'react'

function Crosshair() {
    const [pos, setPos] = useState({ x: 0, y: 0 })
    useEffect(() => {
        const fn = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
        window.addEventListener('mousemove', fn)
        return () => window.removeEventListener('mousemove', fn)
    }, [])
    return <div>Crosshair: ({pos.x}, {pos.y})</div>
}

function CoordinatesBadge() {
    // Same logic, copy-pasted.
    const [pos, setPos] = useState({ x: 0, y: 0 })
    useEffect(() => {
        const fn = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
        window.addEventListener('mousemove', fn)
        return () => window.removeEventListener('mousemove', fn)
    }, [])
    return <div>Badge: ({pos.x}, {pos.y})</div>
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Two consumers, two copies of the logic</h2>
            <Crosshair />
            <CoordinatesBadge />
        </div>
    )
}
`}],entryFile:"App.tsx",height:240},{id:"render-prop",label:"After — render prop",description:"<Mouse> tracks the position once and lets each consumer render whatever they want via children-as-function. Same logic, multiple UIs.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect, ReactNode } from 'react'

function Mouse({ children }: { children: (pos: { x: number; y: number }) => ReactNode }) {
    const [pos, setPos] = useState({ x: 0, y: 0 })
    useEffect(() => {
        const fn = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
        window.addEventListener('mousemove', fn)
        return () => window.removeEventListener('mousemove', fn)
    }, [])
    return <>{children(pos)}</>
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>One Mouse, many consumers</h2>
            <Mouse>{pos => <div>Crosshair: ({pos.x}, {pos.y})</div>}</Mouse>
            <Mouse>{pos => <div>Badge: ({pos.x}, {pos.y})</div>}</Mouse>
            <Mouse>{pos => (
                <div style={{ marginTop: 8, padding: 8, background: 'var(--pg-card)', border: '1px solid var(--pg-card-border)', borderRadius: 6 }}>
                    Quadrant: {pos.x > window.innerWidth/2 ? 'right' : 'left'}-{pos.y > window.innerHeight/2 ? 'bottom' : 'top'}
                </div>
            )}</Mouse>
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"data-driven",label:"Data-driven render prop",description:"A larger demo: a List that exposes search-filter state via render prop, letting consumers customize how each row is drawn.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

function MouseTracker({ render }: { render: (x: number, y: number) => React.ReactNode }) {
    const [position, setPosition] = useState({ x: 0, y: 0 })

    const handleMouseMove = (e: React.MouseEvent) => {
        setPosition({ x: e.clientX, y: e.clientY })
    }

    return (
        <div
            onMouseMove={handleMouseMove}
            style={{
                height: 200,
                border: '2px dashed #ccc',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'crosshair',
            }}
        >
            {render(position.x, position.y)}
        </div>
    )
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Render Props: Mouse Tracker</h2>
            <p>Move your mouse over the dashed area below:</p>
            <MouseTracker
                render={(x, y) => (
                    <div style={{ padding: 16, background: '#e0f2fe', borderRadius: 6 }}>
                        <p><strong>Mouse Position:</strong> X: {x}, Y: {y}</p>
                    </div>
                )}
            />
            <h3 style={{ marginTop: 16 }}>Different render prop usage:</h3>
            <MouseTracker
                render={(x, y) => (
                    <div
                        style={{
                            width: 30,
                            height: 30,
                            borderRadius: '50%',
                            background: '#3b82f6',
                            transform: \`translate(\${(x % 200) - 100}px, \${(y % 200) - 100}px)\`,
                            transition: 'transform 0.1s',
                        }}
                    />
                )}
            />
        </div>
    )
}
`}],entryFile:"App.tsx",height:450}];function y(){return e.jsx(a,{title:"Render Props",playgroundVariants:l,sourceCode:p,children:e.jsxs("div",{children:[e.jsx("p",{children:"Render props is a pattern where a component takes a function as a prop and calls it to render content. It's a powerful way to share code between components."}),e.jsx(c,{}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What are Render Props?"}),e.jsx("p",{children:"A component with a render prop takes a function that returns a React element and calls it instead of implementing its own render logic."}),e.jsx("pre",{children:e.jsx("code",{children:`<DataFetcher
      url="/api/users"
      render={(data, loading) => (
          loading ? <Spinner /> : <UserList users={data} />
      )}
      />`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example: Mouse Position Tracker"}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Demo:"}),e.jsx(h,{render:(r,n)=>e.jsx("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-md)"},children:e.jsxs("p",{children:[e.jsx("strong",{children:"Mouse Position:"})," X: ",r,", Y: ",n]})})}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function MouseTracker({ render }) {
      const [position, setPosition] = useState({ x: 0, y: 0 });

      const handleMouseMove = (e) => {
          setPosition({ x: e.clientX, y: e.clientY });
      };

      return (
          <div onMouseMove={handleMouseMove}>
          {render(position.x, position.y)}
          </div>
      );
      }

      // Usage
      <MouseTracker
      render={(x, y) => (
          <div>Mouse: {x}, {y}</div>
      )}
      />`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Children as a Function"}),e.jsxs("p",{children:["The ",e.jsx("code",{children:"children"})," prop can also be a function - this is a common variation of the render props pattern."]}),e.jsx("pre",{children:e.jsx("code",{children:`<Toggle>
      {(on, toggle) => (
          <button onClick={toggle}>
          {on ? 'ON' : 'OFF'}
          </button>
      )}
      </Toggle>`})}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Toggle Example:"}),e.jsx(u,{children:(r,n)=>e.jsx("button",{onClick:n,style:{padding:"var(--space-3) var(--space-6)",background:r?"var(--color-success)":"var(--color-gray-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:r?"ON":"OFF"})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Render Props vs Custom Hooks"}),e.jsx("p",{children:"In modern React, custom hooks often replace render props for sharing logic. However, render props are still useful for UI composition."}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{children:"Render Props"}),e.jsx("pre",{children:e.jsx("code",{children:`<MouseTracker
      render={(x, y) => (
          <div>{x}, {y}</div>
      )}
      />`})}),e.jsx("p",{style:{marginTop:"var(--space-3)"},children:"Good for UI composition"})]}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{children:"Custom Hook"}),e.jsx("pre",{children:e.jsx("code",{children:`const { x, y } = useMousePosition();

      return <div>{x}, {y}</div>;`})}),e.jsx("p",{style:{marginTop:"var(--space-3)"},children:"Good for logic reuse"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"When Render Props Beat Hooks"}),e.jsx("p",{children:'Hooks replaced render props as the default mechanism for sharing stateful logic, but render props still win in a few cases. Recognising them is the difference between "render props are dead" and "render props have a niche."'}),e.jsx("h3",{children:"1. The component owns lifecycle / DOM, not the consumer"}),e.jsxs("p",{children:[e.jsxs("code",{children:["<IntersectionObserver>","{(entry) => …}","</IntersectionObserver>"]})," ","attaches a real observer to a real DOM ref. Hooks can do this too —"," ",e.jsx("code",{children:"useIntersection(ref)"})," — but the render-prop form bundles the ref management with the render in a way you can drop into JSX without wiring a ref-forwarding chain. For primitives that ",e.jsx("em",{children:"own"}),' a piece of DOM (Portal, FocusTrap, ResizeObserver wrapper), render props read more naturally than "create a ref, pass to a hook, render the element."']}),e.jsx("h3",{children:"2. The component owns iteration over many state instances"}),e.jsxs("p",{children:[e.jsxs("code",{children:['<FieldArray name="emails">',"{(field, idx) => …}","</FieldArray>"]})," — for every item in a list it calls the render prop with that item's state. With a hook you'd have to call it inside ",e.jsx("code",{children:".map()"}),", but that violates the Rules of Hooks (variable hook count). Render props let the parent component drive the loop."]}),e.jsx("h3",{children:"3. The consumer wants to compose UIs around shared state without exposing it"}),e.jsxs("p",{children:["A ",e.jsx("code",{children:'<Subscription topic="trades">'})," component can keep its WebSocket internal and expose only the latest message via render prop. With a hook the consumer must accept a subscription handle they don't really want — and the implementation details leak. The render-prop form is a tighter capability."]}),e.jsx("h3",{children:"4. Layout where children depend on parent state"}),e.jsxs("p",{children:[e.jsxs("code",{children:["<Layout>","{({ width }) => width > 600 ? <WideUI /> : <NarrowUI />}","</Layout>"]})," ","— you want the parent to decide what gets rendered. A hook returning width can do this, but render props colocate the decision next to where the layout is declared, which often reads better at the call site."]}),e.jsx("h3",{children:"When hooks are still the right answer"}),e.jsxs("p",{children:["For pure logic sharing — ",e.jsx("code",{children:"useDebounce"}),", ",e.jsx("code",{children:"useLocalStorage"}),","," ",e.jsx("code",{children:"useFetch"})," — hooks beat render props on every dimension: less indentation, better TypeScript inference, no wrapper component in DevTools, no JSX nesting. Don't reach for render props when a hook returns the same data."]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Render props share code by passing a function as a prop"}),e.jsxs("li",{children:[e.jsx("code",{children:"children"})," can be a function (common variation)"]}),e.jsx("li",{children:"Great for UI composition and flexible rendering"}),e.jsx("li",{children:"Hooks replaced render props for pure logic sharing — but render props still win for DOM-owning primitives, list iteration, capability hiding, and state-driven layout."})]})]})]})})}function h({render:r}){const[n,o]=i.useState({x:0,y:0}),t=s=>{o({x:s.clientX,y:s.clientY})};return e.jsx("div",{onMouseMove:t,children:r(n.x,n.y)})}function u({children:r}){const[n,o]=i.useState(!1),t=()=>o(!n);return e.jsx("div",{children:r(n,t)})}export{y as default,l as playgroundVariants};
//# sourceMappingURL=RenderProps-Bl8aHzpT.js.map
