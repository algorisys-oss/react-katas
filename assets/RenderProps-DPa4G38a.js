import{j as e,r as i}from"./react-vendor-olMRkPl8.js";import{L as a}from"./lesson-layout-C1b7roRx.js";import{D as d}from"./diagram-D0Z9zeCF.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";function c(){return e.jsxs(d,{title:"Render Props — one source, many UIs",caption:"<Mouse> tracks the position once and hands it to whatever the children function returns. Same logic powers any number of differently-shaped consumers.",viewBox:"0 0 720 300",children:[e.jsx("rect",{x:"30",y:"100",width:"180",height:"100",rx:"10",className:"box-accent"}),e.jsx("text",{x:"48",y:"130",className:"label",children:"<Mouse>"}),e.jsx("text",{x:"48",y:"152",className:"label-mono",children:"useState(pos)"}),e.jsx("text",{x:"48",y:"170",className:"label-mono",children:"useEffect(...)"}),e.jsx("text",{x:"48",y:"190",className:"label-accent",children:"CHILDREN(pos)"}),[{y:50,label:"Crosshair"},{y:130,label:"Badge"},{y:210,label:"Quadrant"}].map(({y:n,label:o},r)=>e.jsxs("g",{children:[e.jsx("rect",{x:"500",y:n,width:"190",height:"60",rx:"8",className:"box"}),e.jsx("text",{x:"514",y:n+26,className:"label",children:`(pos) => <${o} />`}),e.jsx("text",{x:"514",y:n+46,className:"label-mono",children:"renders its own UI"}),e.jsx("path",{d:`M 210 150 Q 350 ${n+30}, 500 ${n+30}`,className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"})]},r)),e.jsx("text",{x:"350",y:"290",textAnchor:"middle",className:"label-muted",children:"children(pos) — pos flows from one source to many shapes"})]})}const p=`import { useState } from 'react'
import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundVariant } from '@components/playground'
import { RenderPropsDiagram } from '@components/diagrams'

import sourceCode from './RenderProps.tsx?raw'

export const playgroundVariants: PlaygroundVariant[] = [
  {
    id: 'duplicated',
    label: 'Before — duplicated tracking logic',
    description:
      "Two components both need the mouse position. Each tracks pointer events itself. Adding a third consumer means copying the same effect a third time.",
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState, useEffect } from 'react'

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
\`,
      },
    ],
    entryFile: 'App.tsx',
    height: 240,
  },
  {
    id: 'render-prop',
    label: 'After — render prop',
    description:
      "<Mouse> tracks the position once and lets each consumer render whatever they want via children-as-function. Same logic, multiple UIs.",
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState, useEffect, ReactNode } from 'react'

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
\`,
      },
    ],
    entryFile: 'App.tsx',
    height: 280,
  },
  {
    id: 'data-driven',
    label: 'Data-driven render prop',
    description:
      'A larger demo: a List that exposes search-filter state via render prop, letting consumers customize how each row is drawn.',
    files: [
      {
      name: 'App.tsx',
      language: 'tsx',
      code: \`import { useState } from 'react'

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
                            transform: \\\`translate(\\\${(x % 200) - 100}px, \\\${(y % 200) - 100}px)\\\`,
                            transition: 'transform 0.1s',
                        }}
                    />
                )}
            />
        </div>
    )
}
\`,
      },
    ],
    entryFile: 'App.tsx',
    height: 450,
  },
]

export default function RenderProps() {
  return (
    <LessonLayout title="Render Props" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>
      <div>
        <p>
          Render props is a pattern where a component takes a function as a prop and calls it to
          render content. It's a powerful way to share code between components.
        </p>

        <RenderPropsDiagram />

        {/* Section 1: What are Render Props */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>What are Render Props?</h2>
          <p>
            A component with a render prop takes a function that returns a React element and calls it
            instead of implementing its own render logic.
          </p>

          <pre>
            <code>{\`<DataFetcher
      url="/api/users"
      render={(data, loading) => (
          loading ? <Spinner /> : <UserList users={data} />
      )}
      />\`}</code>
          </pre>
        </section>

        {/* Section 2: Example - Mouse Tracker */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>Example: Mouse Position Tracker</h2>

          <div
            style={{
              background: 'var(--bg-secondary)',
              padding: 'var(--space-6)',
              borderRadius: 'var(--radius-lg)',
              marginTop: 'var(--space-4)',
            }}
          >
            <h3>Interactive Demo:</h3>
            <MouseTracker
              render={(x, y) => (
                <div
                  style={{
                    padding: 'var(--space-4)',
                    background: 'var(--surface-primary)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <p>
                    <strong>Mouse Position:</strong> X: {x}, Y: {y}
                  </p>
                </div>
              )}
            />

            <pre style={{ marginTop: 'var(--space-4)' }}>
              <code>{\`function MouseTracker({ render }) {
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
      />\`}</code>
            </pre>
          </div>
        </section>

        {/* Section 3: Children as Function */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>Children as a Function</h2>
          <p>
            The <code>children</code> prop can also be a function - this is a common variation of the
            render props pattern.
          </p>

          <pre>
            <code>{\`<Toggle>
      {(on, toggle) => (
          <button onClick={toggle}>
          {on ? 'ON' : 'OFF'}
          </button>
      )}
      </Toggle>\`}</code>
          </pre>

          <div
            style={{
              background: 'var(--bg-secondary)',
              padding: 'var(--space-6)',
              borderRadius: 'var(--radius-lg)',
              marginTop: 'var(--space-4)',
            }}
          >
            <h3>Toggle Example:</h3>
            <Toggle>
              {(on, toggle) => (
                <button
                  onClick={toggle}
                  style={{
                    padding: 'var(--space-3) var(--space-6)',
                    background: on ? 'var(--color-success)' : 'var(--color-gray-500)',
                    color: 'white',
                    border: 'none',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                  }}
                >
                  {on ? 'ON' : 'OFF'}
                </button>
              )}
            </Toggle>
          </div>
        </section>

        {/* Section 4: Render Props vs Hooks */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>Render Props vs Custom Hooks</h2>
          <p>
            In modern React, custom hooks often replace render props for sharing logic. However,
            render props are still useful for UI composition.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 'var(--space-4)',
              marginTop: 'var(--space-4)',
            }}
          >
            <div
              style={{
                padding: 'var(--space-4)',
                background: 'var(--surface-accent)',
                borderRadius: 'var(--radius-lg)',
              }}
            >
              <h3>Render Props</h3>
              <pre>
                <code>{\`<MouseTracker
      render={(x, y) => (
          <div>{x}, {y}</div>
      )}
      />\`}</code>
              </pre>
              <p style={{ marginTop: 'var(--space-3)' }}>Good for UI composition</p>
            </div>

            <div
              style={{
                padding: 'var(--space-4)',
                background: 'var(--surface-primary)',
                borderRadius: 'var(--radius-lg)',
              }}
            >
              <h3>Custom Hook</h3>
              <pre>
                <code>{\`const { x, y } = useMousePosition();

      return <div>{x}, {y}</div>;\`}</code>
              </pre>
              <p style={{ marginTop: 'var(--space-3)' }}>Good for logic reuse</p>
            </div>
          </div>
        </section>

        {/* When render props beat hooks */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>When Render Props Beat Hooks</h2>
          <p>
            Hooks replaced render props as the default mechanism for sharing stateful logic,
            but render props still win in a few cases. Recognising them is the difference
            between "render props are dead" and "render props have a niche."
          </p>

          <h3>1. The component owns lifecycle / DOM, not the consumer</h3>
          <p>
            <code>&lt;IntersectionObserver&gt;{'{(entry) => …}'}&lt;/IntersectionObserver&gt;</code>{' '}
            attaches a real observer to a real DOM ref. Hooks can do this too —{' '}
            <code>useIntersection(ref)</code> — but the render-prop form bundles the ref management
            with the render in a way you can drop into JSX without wiring a ref-forwarding chain. For
            primitives that <em>own</em> a piece of DOM (Portal, FocusTrap, ResizeObserver wrapper),
            render props read more naturally than "create a ref, pass to a hook, render the
            element."
          </p>

          <h3>2. The component owns iteration over many state instances</h3>
          <p>
            <code>&lt;FieldArray name="emails"&gt;{'{(field, idx) => …}'}&lt;/FieldArray&gt;</code> —
            for every item in a list it calls the render prop with that item's state. With a hook
            you'd have to call it inside <code>.map()</code>, but that violates the Rules of Hooks
            (variable hook count). Render props let the parent component drive the loop.
          </p>

          <h3>3. The consumer wants to compose UIs around shared state without exposing it</h3>
          <p>
            A <code>&lt;Subscription topic="trades"&gt;</code> component can keep its WebSocket
            internal and expose only the latest message via render prop. With a hook the consumer
            must accept a subscription handle they don't really want — and the implementation
            details leak. The render-prop form is a tighter capability.
          </p>

          <h3>4. Layout where children depend on parent state</h3>
          <p>
            <code>&lt;Layout&gt;{'{({ width }) => width > 600 ? <WideUI /> : <NarrowUI />}'}&lt;/Layout&gt;</code>{' '}
            — you want the parent to decide what gets rendered. A hook returning width can do this,
            but render props colocate the decision next to where the layout is declared, which often
            reads better at the call site.
          </p>

          <h3>When hooks are still the right answer</h3>
          <p>
            For pure logic sharing — <code>useDebounce</code>, <code>useLocalStorage</code>,{' '}
            <code>useFetch</code> — hooks beat render props on every dimension: less indentation,
            better TypeScript inference, no wrapper component in DevTools, no JSX nesting.
            Don't reach for render props when a hook returns the same data.
          </p>
        </section>

        {/* Key Takeaways */}
        <section>
          <h2>Key Takeaways</h2>
          <ul>
            <li>Render props share code by passing a function as a prop</li>
            <li>
              <code>children</code> can be a function (common variation)
            </li>
            <li>Great for UI composition and flexible rendering</li>
            <li>Hooks replaced render props for pure logic sharing — but render props still win for DOM-owning primitives, list iteration, capability hiding, and state-driven layout.</li>
          </ul>
        </section>
      </div>
    </LessonLayout>
  )
}

// Example components

function MouseTracker({ render }: { render: (x: number, y: number) => React.ReactNode }) {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent) => {
    setPosition({ x: e.clientX, y: e.clientY })
  }

  return <div onMouseMove={handleMouseMove}>{render(position.x, position.y)}</div>
}

function Toggle({ children }: { children: (on: boolean, toggle: () => void) => React.ReactNode }) {
  const [on, setOn] = useState(false)
  const toggle = () => setOn(!on)

  return <div>{children(on, toggle)}</div>
}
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
      />`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example: Mouse Position Tracker"}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Demo:"}),e.jsx(h,{render:(n,o)=>e.jsx("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-md)"},children:e.jsxs("p",{children:[e.jsx("strong",{children:"Mouse Position:"})," X: ",n,", Y: ",o]})})}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function MouseTracker({ render }) {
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
      </Toggle>`})}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Toggle Example:"}),e.jsx(u,{children:(n,o)=>e.jsx("button",{onClick:o,style:{padding:"var(--space-3) var(--space-6)",background:n?"var(--color-success)":"var(--color-gray-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:n?"ON":"OFF"})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Render Props vs Custom Hooks"}),e.jsx("p",{children:"In modern React, custom hooks often replace render props for sharing logic. However, render props are still useful for UI composition."}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{children:"Render Props"}),e.jsx("pre",{children:e.jsx("code",{children:`<MouseTracker
      render={(x, y) => (
          <div>{x}, {y}</div>
      )}
      />`})}),e.jsx("p",{style:{marginTop:"var(--space-3)"},children:"Good for UI composition"})]}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{children:"Custom Hook"}),e.jsx("pre",{children:e.jsx("code",{children:`const { x, y } = useMousePosition();

      return <div>{x}, {y}</div>;`})}),e.jsx("p",{style:{marginTop:"var(--space-3)"},children:"Good for logic reuse"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"When Render Props Beat Hooks"}),e.jsx("p",{children:'Hooks replaced render props as the default mechanism for sharing stateful logic, but render props still win in a few cases. Recognising them is the difference between "render props are dead" and "render props have a niche."'}),e.jsx("h3",{children:"1. The component owns lifecycle / DOM, not the consumer"}),e.jsxs("p",{children:[e.jsxs("code",{children:["<IntersectionObserver>","{(entry) => …}","</IntersectionObserver>"]})," ","attaches a real observer to a real DOM ref. Hooks can do this too —"," ",e.jsx("code",{children:"useIntersection(ref)"})," — but the render-prop form bundles the ref management with the render in a way you can drop into JSX without wiring a ref-forwarding chain. For primitives that ",e.jsx("em",{children:"own"}),' a piece of DOM (Portal, FocusTrap, ResizeObserver wrapper), render props read more naturally than "create a ref, pass to a hook, render the element."']}),e.jsx("h3",{children:"2. The component owns iteration over many state instances"}),e.jsxs("p",{children:[e.jsxs("code",{children:['<FieldArray name="emails">',"{(field, idx) => …}","</FieldArray>"]})," — for every item in a list it calls the render prop with that item's state. With a hook you'd have to call it inside ",e.jsx("code",{children:".map()"}),", but that violates the Rules of Hooks (variable hook count). Render props let the parent component drive the loop."]}),e.jsx("h3",{children:"3. The consumer wants to compose UIs around shared state without exposing it"}),e.jsxs("p",{children:["A ",e.jsx("code",{children:'<Subscription topic="trades">'})," component can keep its WebSocket internal and expose only the latest message via render prop. With a hook the consumer must accept a subscription handle they don't really want — and the implementation details leak. The render-prop form is a tighter capability."]}),e.jsx("h3",{children:"4. Layout where children depend on parent state"}),e.jsxs("p",{children:[e.jsxs("code",{children:["<Layout>","{({ width }) => width > 600 ? <WideUI /> : <NarrowUI />}","</Layout>"]})," ","— you want the parent to decide what gets rendered. A hook returning width can do this, but render props colocate the decision next to where the layout is declared, which often reads better at the call site."]}),e.jsx("h3",{children:"When hooks are still the right answer"}),e.jsxs("p",{children:["For pure logic sharing — ",e.jsx("code",{children:"useDebounce"}),", ",e.jsx("code",{children:"useLocalStorage"}),","," ",e.jsx("code",{children:"useFetch"})," — hooks beat render props on every dimension: less indentation, better TypeScript inference, no wrapper component in DevTools, no JSX nesting. Don't reach for render props when a hook returns the same data."]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Render props share code by passing a function as a prop"}),e.jsxs("li",{children:[e.jsx("code",{children:"children"})," can be a function (common variation)"]}),e.jsx("li",{children:"Great for UI composition and flexible rendering"}),e.jsx("li",{children:"Hooks replaced render props for pure logic sharing — but render props still win for DOM-owning primitives, list iteration, capability hiding, and state-driven layout."})]})]})]})})}function h({render:n}){const[o,r]=i.useState({x:0,y:0}),t=s=>{r({x:s.clientX,y:s.clientY})};return e.jsx("div",{onMouseMove:t,children:n(o.x,o.y)})}function u({children:n}){const[o,r]=i.useState(!1),t=()=>r(!o);return e.jsx("div",{children:n(o,t)})}export{y as default,l as playgroundVariants};
//# sourceMappingURL=RenderProps-DPa4G38a.js.map
