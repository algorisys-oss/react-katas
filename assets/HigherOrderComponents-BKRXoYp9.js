import{j as n}from"./react-vendor-olMRkPl8.js";import{L as e}from"./lesson-layout-C1b7roRx.js";import{D as t}from"./diagram-D0Z9zeCF.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";function o(){return n.jsxs(t,{title:"Higher-Order Component — wrap, don't repeat",caption:"withAuth() is a function from component to component. The wrapped component renders the auth check; the inner component never sees auth concerns.",viewBox:"0 0 720 220",children:[n.jsx("rect",{x:"30",y:"80",width:"160",height:"60",rx:"8",className:"box"}),n.jsx("text",{x:"110",y:"108",textAnchor:"middle",className:"label",children:"Dashboard"}),n.jsx("text",{x:"110",y:"126",textAnchor:"middle",className:"label-mono",children:"plain"}),n.jsx("path",{d:"M 200 110 L 280 110",className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"}),n.jsx("text",{x:"240",y:"100",textAnchor:"middle",className:"label-accent",children:"withAuth()"}),n.jsx("rect",{x:"290",y:"50",width:"220",height:"120",rx:"10",className:"box-accent"}),n.jsx("text",{x:"400",y:"78",textAnchor:"middle",className:"label",children:"withAuth(Dashboard)"}),n.jsx("text",{x:"400",y:"96",textAnchor:"middle",className:"label-mono",children:"if (!isAuthed) return …"}),n.jsx("rect",{x:"320",y:"110",width:"160",height:"46",rx:"6",className:"box"}),n.jsx("text",{x:"400",y:"138",textAnchor:"middle",className:"label",children:"<Dashboard />"}),n.jsx("path",{d:"M 520 110 L 600 110",className:"arrow",markerEnd:"url(#arrowhead)"}),n.jsx("rect",{x:"610",y:"80",width:"100",height:"60",rx:"8",className:"box"}),n.jsx("text",{x:"660",y:"108",textAnchor:"middle",className:"label",children:"Authed"}),n.jsx("text",{x:"660",y:"126",textAnchor:"middle",className:"label-mono",children:"consumed"}),n.jsx("text",{x:"360",y:"200",textAnchor:"middle",className:"label-muted",children:"Component → HOC(Component) → enhanced Component (same shape, more behavior)"})]})}const r=`import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundVariant } from '@components/playground'
import { HocDiagram } from '@components/diagrams'

import sourceCode from './HigherOrderComponents.tsx?raw'

export const playgroundVariants: PlaygroundVariant[] = [
  {
    id: 'duplicated-auth',
    label: 'Before — duplicated auth checks',
    description:
      'Three components each check auth themselves and render a fallback. The same boilerplate gets copy-pasted at the top of every protected component.',
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState } from 'react'

function Dashboard({ isAuthed }: { isAuthed: boolean }) {
    if (!isAuthed) return <p>Please sign in to view dashboard.</p>
    return <h3>Dashboard contents</h3>
}
function Settings({ isAuthed }: { isAuthed: boolean }) {
    if (!isAuthed) return <p>Please sign in to view settings.</p>
    return <h3>Settings contents</h3>
}
function Profile({ isAuthed }: { isAuthed: boolean }) {
    if (!isAuthed) return <p>Please sign in to view profile.</p>
    return <h3>Profile contents</h3>
}

export default function App() {
    const [isAuthed, setIsAuthed] = useState(false)
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <button onClick={() => setIsAuthed(a => !a)}>{isAuthed ? 'Sign out' : 'Sign in'}</button>
            <Dashboard isAuthed={isAuthed} />
            <Settings isAuthed={isAuthed} />
            <Profile isAuthed={isAuthed} />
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
    id: 'hoc',
    label: 'After — withAuth HOC',
    description:
      'Wrap each component once with withAuth(). The check lives in one place; protected components don\\'t even know about auth.',
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState, ComponentType } from 'react'

function withAuth<P extends object>(Component: ComponentType<P>) {
    return function Authed(props: P & { isAuthed: boolean }) {
        if (!props.isAuthed) return <p>Please sign in.</p>
        return <Component {...props as P} />
    }
}

const Dashboard = withAuth(function Dashboard() { return <h3>Dashboard contents</h3> })
const Settings  = withAuth(function Settings() { return <h3>Settings contents</h3> })
const Profile   = withAuth(function Profile() { return <h3>Profile contents</h3> })

export default function App() {
    const [isAuthed, setIsAuthed] = useState(false)
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <button onClick={() => setIsAuthed(a => !a)}>{isAuthed ? 'Sign out' : 'Sign in'}</button>
            <Dashboard isAuthed={isAuthed} />
            <Settings isAuthed={isAuthed} />
            <Profile isAuthed={isAuthed} />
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
    id: 'logging-hoc',
    label: 'Logging HOC',
    description:
      'A second classic HOC use: a withLogger that logs every render of the wrapped component.',
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState, ComponentType, useEffect, useRef } from 'react'

// The withLogger HOC - logs when the wrapped component renders
function withLogger<P extends object>(WrappedComponent: ComponentType<P>, componentName: string) {
    return function WithLoggerComponent(props: P) {
        const renderCount = useRef(0)
        renderCount.current += 1

        useEffect(() => {
            console.log(\\\`[\\\${componentName}] Mounted\\\`)
            return () => console.log(\\\`[\\\${componentName}] Unmounted\\\`)
        }, [])

        return (
            <div style={{ border: '2px solid #e5e7eb', borderRadius: 8, padding: 12, marginBottom: 12 }}>
                <div style={{ fontSize: 12, color: 'var(--pg-muted)', marginBottom: 8 }}>
                    [{componentName}] Render count: {renderCount.current}
                </div>
                <WrappedComponent {...props} />
            </div>
        )
    }
}

// Simple components to wrap
function Counter() {
    const [count, setCount] = useState(0)
    return (
        <div>
            <p>Count: <strong>{count}</strong></p>
            <button
                onClick={() => setCount(c => c + 1)}
                style={{ padding: '6px 16px', cursor: 'pointer' }}
            >
                Increment
            </button>
        </div>
    )
}

function Greeting({ name }: { name: string }) {
    return <p>Hello, <strong>{name}</strong>!</p>
}

// Enhanced components
const LoggedCounter = withLogger(Counter, 'Counter')
const LoggedGreeting = withLogger(Greeting, 'Greeting')

export default function App() {
    const [name, setName] = useState('World')

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>withLogger HOC Demo</h2>
            <p style={{ color: 'var(--pg-muted)', fontSize: 14 }}>
                Each component is wrapped with withLogger, which tracks render counts.
                Open the console to see mount/unmount logs.
            </p>
            <LoggedCounter />
            <div style={{ marginBottom: 12 }}>
                <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Type a name..."
                    style={{ padding: 8, fontSize: 14, marginBottom: 8, width: '100%' }}
                />
            </div>
            <LoggedGreeting name={name} />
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

export default function HigherOrderComponents() {
  return (
    <LessonLayout title="Higher-Order Components (HOCs)" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>
      <div>
        <p>
          A Higher-Order Component is a function that takes a component and returns a new component
          with additional props or behavior. It's a pattern for reusing component logic.
        </p>

        <HocDiagram />

        {/* Section 1: What are HOCs */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>What are HOCs?</h2>
          <p>
            HOCs are functions that take a component and return an enhanced version of that component.
          </p>

          <pre>
            <code>{\`const EnhancedComponent = higherOrderComponent(WrappedComponent);

      // Example
      const withAuth = (Component) => {
      return function AuthComponent(props) {
          const isAuthenticated = useAuth();

          if (!isAuthenticated) {
          return <Login />;
          }

          return <Component {...props} />;
      };
      };

      const ProtectedPage = withAuth(Dashboard);\`}</code>
          </pre>
        </section>

        {/* Section 2: Common Use Cases */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>Common Use Cases</h2>

          <div
            style={{
              background: 'var(--color-info)',
              color: 'white',
              padding: 'var(--space-4)',
              borderRadius: 'var(--radius-lg)',
              marginTop: 'var(--space-4)',
            }}
          >
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>When to Use HOCs:</h3>
            <ul style={{ paddingLeft: 'var(--space-6)' }}>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Authentication/Authorization
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>Loading states</li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>Error boundaries</li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>Data fetching</li>
              <li style={{ color: 'white' }}>Analytics tracking</li>
            </ul>
          </div>
        </section>

        {/* Section 3: Example - withLoading */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>Example: withLoading HOC</h2>

          <pre>
            <code>{\`function withLoading(Component) {
      return function WithLoadingComponent({ isLoading, ...props }) {
          if (isLoading) {
          return <Spinner />;
          }

          return <Component {...props} />;
      };
      }

      // Usage
      const UserListWithLoading = withLoading(UserList);

      <UserListWithLoading isLoading={loading} users={users} />\`}</code>
          </pre>
        </section>

        {/* Section 4: HOCs vs Hooks */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>HOCs vs Custom Hooks</h2>
          <p>
            In modern React, custom hooks are often preferred over HOCs for sharing logic.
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
                background: 'var(--color-warning)',
                color: 'white',
                borderRadius: 'var(--radius-lg)',
              }}
            >
              <h3 style={{ color: 'white' }}>HOC (Old Pattern)</h3>
              <pre style={{ background: 'transparent' }}>
                <code style={{ color: 'white' }}>{\`const Enhanced = withAuth(
      withLoading(
          withData(Component)
      )
      );\`}</code>
              </pre>
              <p style={{ color: 'white', marginTop: 'var(--space-3)' }}>
                Wrapper hell, harder to debug
              </p>
            </div>

            <div
              style={{
                padding: 'var(--space-4)',
                background: 'var(--color-success)',
                color: 'white',
                borderRadius: 'var(--radius-lg)',
              }}
            >
              <h3 style={{ color: 'white' }}>Hooks (Modern)</h3>
              <pre style={{ background: 'transparent' }}>
                <code style={{ color: 'white' }}>{\`function Component() {
      const auth = useAuth();
      const loading = useLoading();
      const data = useData();

      return <div>...</div>;
      }\`}</code>
              </pre>
              <p style={{ color: 'white', marginTop: 'var(--space-3)' }}>
                Cleaner, easier to understand
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Best Practices */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>Best Practices</h2>

          <div
            style={{
              background: 'var(--color-success)',
              color: 'white',
              padding: 'var(--space-4)',
              borderRadius: 'var(--radius-lg)',
              marginTop: 'var(--space-4)',
            }}
          >
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>If Using HOCs:</h3>
            <ul style={{ paddingLeft: 'var(--space-6)' }}>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Don't mutate the original component
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Pass unrelated props through
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Use display names for debugging
              </li>
              <li style={{ color: 'white' }}>Compose HOCs outside render</li>
            </ul>
          </div>
        </section>

        {/* Key Takeaways */}
        <section>
          <h2>Key Takeaways</h2>
          <ul>
            <li>HOCs are functions that enhance components</li>
            <li>Useful for cross-cutting concerns (auth, loading, etc.)</li>
            <li>Custom hooks are now preferred for most use cases</li>
            <li>HOCs can lead to "wrapper hell" if overused</li>
            <li>Still valid for component composition in some cases</li>
            <li>In React 19, prefer hooks and composition patterns</li>
          </ul>
        </section>
      </div>
    </LessonLayout>
  )
}
`,s=[{id:"duplicated-auth",label:"Before — duplicated auth checks",description:"Three components each check auth themselves and render a fallback. The same boilerplate gets copy-pasted at the top of every protected component.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

function Dashboard({ isAuthed }: { isAuthed: boolean }) {
    if (!isAuthed) return <p>Please sign in to view dashboard.</p>
    return <h3>Dashboard contents</h3>
}
function Settings({ isAuthed }: { isAuthed: boolean }) {
    if (!isAuthed) return <p>Please sign in to view settings.</p>
    return <h3>Settings contents</h3>
}
function Profile({ isAuthed }: { isAuthed: boolean }) {
    if (!isAuthed) return <p>Please sign in to view profile.</p>
    return <h3>Profile contents</h3>
}

export default function App() {
    const [isAuthed, setIsAuthed] = useState(false)
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <button onClick={() => setIsAuthed(a => !a)}>{isAuthed ? 'Sign out' : 'Sign in'}</button>
            <Dashboard isAuthed={isAuthed} />
            <Settings isAuthed={isAuthed} />
            <Profile isAuthed={isAuthed} />
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"hoc",label:"After — withAuth HOC",description:"Wrap each component once with withAuth(). The check lives in one place; protected components don't even know about auth.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, ComponentType } from 'react'

function withAuth<P extends object>(Component: ComponentType<P>) {
    return function Authed(props: P & { isAuthed: boolean }) {
        if (!props.isAuthed) return <p>Please sign in.</p>
        return <Component {...props as P} />
    }
}

const Dashboard = withAuth(function Dashboard() { return <h3>Dashboard contents</h3> })
const Settings  = withAuth(function Settings() { return <h3>Settings contents</h3> })
const Profile   = withAuth(function Profile() { return <h3>Profile contents</h3> })

export default function App() {
    const [isAuthed, setIsAuthed] = useState(false)
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <button onClick={() => setIsAuthed(a => !a)}>{isAuthed ? 'Sign out' : 'Sign in'}</button>
            <Dashboard isAuthed={isAuthed} />
            <Settings isAuthed={isAuthed} />
            <Profile isAuthed={isAuthed} />
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"logging-hoc",label:"Logging HOC",description:"A second classic HOC use: a withLogger that logs every render of the wrapped component.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, ComponentType, useEffect, useRef } from 'react'

// The withLogger HOC - logs when the wrapped component renders
function withLogger<P extends object>(WrappedComponent: ComponentType<P>, componentName: string) {
    return function WithLoggerComponent(props: P) {
        const renderCount = useRef(0)
        renderCount.current += 1

        useEffect(() => {
            console.log(\`[\${componentName}] Mounted\`)
            return () => console.log(\`[\${componentName}] Unmounted\`)
        }, [])

        return (
            <div style={{ border: '2px solid #e5e7eb', borderRadius: 8, padding: 12, marginBottom: 12 }}>
                <div style={{ fontSize: 12, color: 'var(--pg-muted)', marginBottom: 8 }}>
                    [{componentName}] Render count: {renderCount.current}
                </div>
                <WrappedComponent {...props} />
            </div>
        )
    }
}

// Simple components to wrap
function Counter() {
    const [count, setCount] = useState(0)
    return (
        <div>
            <p>Count: <strong>{count}</strong></p>
            <button
                onClick={() => setCount(c => c + 1)}
                style={{ padding: '6px 16px', cursor: 'pointer' }}
            >
                Increment
            </button>
        </div>
    )
}

function Greeting({ name }: { name: string }) {
    return <p>Hello, <strong>{name}</strong>!</p>
}

// Enhanced components
const LoggedCounter = withLogger(Counter, 'Counter')
const LoggedGreeting = withLogger(Greeting, 'Greeting')

export default function App() {
    const [name, setName] = useState('World')

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>withLogger HOC Demo</h2>
            <p style={{ color: 'var(--pg-muted)', fontSize: 14 }}>
                Each component is wrapped with withLogger, which tracks render counts.
                Open the console to see mount/unmount logs.
            </p>
            <LoggedCounter />
            <div style={{ marginBottom: 12 }}>
                <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Type a name..."
                    style={{ padding: 8, fontSize: 14, marginBottom: 8, width: '100%' }}
                />
            </div>
            <LoggedGreeting name={name} />
        </div>
    )
}
`}],entryFile:"App.tsx",height:450}];function h(){return n.jsx(e,{title:"Higher-Order Components (HOCs)",playgroundVariants:s,sourceCode:r,children:n.jsxs("div",{children:[n.jsx("p",{children:"A Higher-Order Component is a function that takes a component and returns a new component with additional props or behavior. It's a pattern for reusing component logic."}),n.jsx(o,{}),n.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[n.jsx("h2",{children:"What are HOCs?"}),n.jsx("p",{children:"HOCs are functions that take a component and return an enhanced version of that component."}),n.jsx("pre",{children:n.jsx("code",{children:`const EnhancedComponent = higherOrderComponent(WrappedComponent);

      // Example
      const withAuth = (Component) => {
      return function AuthComponent(props) {
          const isAuthenticated = useAuth();

          if (!isAuthenticated) {
          return <Login />;
          }

          return <Component {...props} />;
      };
      };

      const ProtectedPage = withAuth(Dashboard);`})})]}),n.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[n.jsx("h2",{children:"Common Use Cases"}),n.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[n.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"When to Use HOCs:"}),n.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[n.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Authentication/Authorization"}),n.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Loading states"}),n.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Error boundaries"}),n.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Data fetching"}),n.jsx("li",{style:{color:"white"},children:"Analytics tracking"})]})]})]}),n.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[n.jsx("h2",{children:"Example: withLoading HOC"}),n.jsx("pre",{children:n.jsx("code",{children:`function withLoading(Component) {
      return function WithLoadingComponent({ isLoading, ...props }) {
          if (isLoading) {
          return <Spinner />;
          }

          return <Component {...props} />;
      };
      }

      // Usage
      const UserListWithLoading = withLoading(UserList);

      <UserListWithLoading isLoading={loading} users={users} />`})})]}),n.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[n.jsx("h2",{children:"HOCs vs Custom Hooks"}),n.jsx("p",{children:"In modern React, custom hooks are often preferred over HOCs for sharing logic."}),n.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[n.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--color-warning)",color:"white",borderRadius:"var(--radius-lg)"},children:[n.jsx("h3",{style:{color:"white"},children:"HOC (Old Pattern)"}),n.jsx("pre",{style:{background:"transparent"},children:n.jsx("code",{style:{color:"white"},children:`const Enhanced = withAuth(
      withLoading(
          withData(Component)
      )
      );`})}),n.jsx("p",{style:{color:"white",marginTop:"var(--space-3)"},children:"Wrapper hell, harder to debug"})]}),n.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-lg)"},children:[n.jsx("h3",{style:{color:"white"},children:"Hooks (Modern)"}),n.jsx("pre",{style:{background:"transparent"},children:n.jsx("code",{style:{color:"white"},children:`function Component() {
      const auth = useAuth();
      const loading = useLoading();
      const data = useData();

      return <div>...</div>;
      }`})}),n.jsx("p",{style:{color:"white",marginTop:"var(--space-3)"},children:"Cleaner, easier to understand"})]})]})]}),n.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[n.jsx("h2",{children:"Best Practices"}),n.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[n.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"If Using HOCs:"}),n.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[n.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Don't mutate the original component"}),n.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Pass unrelated props through"}),n.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Use display names for debugging"}),n.jsx("li",{style:{color:"white"},children:"Compose HOCs outside render"})]})]})]}),n.jsxs("section",{children:[n.jsx("h2",{children:"Key Takeaways"}),n.jsxs("ul",{children:[n.jsx("li",{children:"HOCs are functions that enhance components"}),n.jsx("li",{children:"Useful for cross-cutting concerns (auth, loading, etc.)"}),n.jsx("li",{children:"Custom hooks are now preferred for most use cases"}),n.jsx("li",{children:'HOCs can lead to "wrapper hell" if overused'}),n.jsx("li",{children:"Still valid for component composition in some cases"}),n.jsx("li",{children:"In React 19, prefer hooks and composition patterns"})]})]})]})})}export{h as default,s as playgroundVariants};
//# sourceMappingURL=HigherOrderComponents-BKRXoYp9.js.map
