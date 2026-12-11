import{j as r,r as e}from"./react-vendor-olMRkPl8.js";import{L as i}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const d=`import { useState, useRef } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
\r
import sourceCode from './ComponentComposition.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
  {\r
    id: 'parent-rebuilds-children',\r
    label: 'Before — children rebuilt by parent',\r
    description:\r
      "The parent owns count AND renders ExpensiveList directly. When count ticks, React re-renders the parent — and rebuilds ExpensiveList. Watch the render counter climb on every count change.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useRef } from 'react'\r
\r
function ExpensiveList() {\r
    const renders = useRef(0)\r
    renders.current += 1\r
    const items = Array.from({ length: 50 }, (_, i) => i)\r
    return (\r
        <div style={{ marginTop: 12, padding: 12, background: 'var(--pg-card)', border: '1px solid var(--pg-card-border)', borderRadius: 6 }}>\r
            <strong>ExpensiveList renders: {renders.current}</strong>\r
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 8 }}>\r
                {items.map(i => <span key={i} style={{ padding: '2px 6px', background: 'rgba(127,127,127,0.15)', borderRadius: 4, fontSize: 12 }}>{i}</span>)}\r
            </div>\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    const [count, setCount] = useState(0)\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Parent owns count AND renders the list</h2>\r
            <p>Count: {count}</p>\r
            <button onClick={() => setCount(c => c + 1)}>Bump count</button>\r
            <ExpensiveList />\r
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
    id: 'composed',\r
    label: 'After — composition keeps list stable',\r
    description:\r
      "Move count down into a Counter component, and let the parent receive ExpensiveList as children. When Counter updates, ExpensiveList's element identity is unchanged, so React skips its re-render — no memo() needed.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useRef, ReactNode } from 'react'\r
\r
function ExpensiveList() {\r
    const renders = useRef(0)\r
    renders.current += 1\r
    const items = Array.from({ length: 50 }, (_, i) => i)\r
    return (\r
        <div style={{ marginTop: 12, padding: 12, background: 'var(--pg-card)', border: '1px solid var(--pg-card-border)', borderRadius: 6 }}>\r
            <strong>ExpensiveList renders: {renders.current}</strong>\r
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 8 }}>\r
                {items.map(i => <span key={i} style={{ padding: '2px 6px', background: 'rgba(127,127,127,0.15)', borderRadius: 4, fontSize: 12 }}>{i}</span>)}\r
            </div>\r
        </div>\r
    )\r
}\r
\r
function Counter({ children }: { children: ReactNode }) {\r
    const [count, setCount] = useState(0)\r
    return (\r
        <div>\r
            <p>Count: {count}</p>\r
            <button onClick={() => setCount(c => c + 1)}>Bump count</button>\r
            {children}\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Counter wraps ExpensiveList as children</h2>\r
            <Counter>\r
                <ExpensiveList />\r
            </Counter>\r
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
    label: 'Split state demo',\r
    description:\r
      'A bigger demo: lifting state down into the smallest component that needs it.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useRef, ReactNode } from 'react'\r
\r
// -- Bad Pattern: Everything re-renders --\r
function BadExample() {\r
  const [count, setCount] = useState(0)\r
\r
  return (\r
    <div style={{ padding: 16, border: '2px solid #e53e3e', borderRadius: 8, marginBottom: 16 }}>\r
      <h3 style={{ color: '#e53e3e' }}>Bad: Inline children</h3>\r
      <button onClick={() => setCount(c => c + 1)} style={btnStyle}>\r
        Count: {count}\r
      </button>\r
      <ExpensiveChild label="I re-render every time!" />\r
    </div>\r
  )\r
}\r
\r
// -- Good Pattern: Lift content up --\r
function GoodExample() {\r
  return (\r
    <LayoutWithState>\r
      <ExpensiveChild label="I never re-render!" />\r
    </LayoutWithState>\r
  )\r
}\r
\r
function LayoutWithState({ children }: { children: ReactNode }) {\r
  const [count, setCount] = useState(0)\r
\r
  return (\r
    <div style={{ padding: 16, border: '2px solid #38a169', borderRadius: 8 }}>\r
      <h3 style={{ color: '#38a169' }}>Good: Children as props</h3>\r
      <button onClick={() => setCount(c => c + 1)} style={btnStyle}>\r
        Count: {count}\r
      </button>\r
      {children}\r
    </div>\r
  )\r
}\r
\r
function ExpensiveChild({ label }: { label: string }) {\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
\r
  return (\r
    <div style={{ padding: 12, marginTop: 8, background: '#ebf8ff', borderRadius: 6 }}>\r
      <strong>{label}</strong>\r
      <div>Render count: {renderCount.current}</div>\r
    </div>\r
  )\r
}\r
\r
const btnStyle = {\r
  padding: '8px 16px',\r
  background: '#3182ce',\r
  color: 'white',\r
  border: 'none',\r
  borderRadius: 6,\r
  cursor: 'pointer',\r
  marginBottom: 8,\r
}\r
\r
export default function App() {\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>Component Composition</h2>\r
      <p>Click the counter buttons and watch the render counts.</p>\r
      <BadExample />\r
      <GoodExample />\r
    </div>\r
  )\r
}\r
\`,\r
      },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 500,\r
  },\r
]\r
\r
export default function ComponentComposition() {\r
  return (\r
    <LessonLayout title="Component Composition" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <p>\r
        Component composition is the <strong>most powerful performance optimization</strong> in\r
        React. It's better than memoization and works automatically with React 19's compiler!\r
      </p>\r
\r
      {/* Section 1: The Problem */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>The Problem: Unnecessary Re-renders</h2>\r
        <p>\r
          When a parent component's state changes, all its children re-render by default, even if\r
          they don't use that state.\r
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
    const [count, setCount] = useState(0);\r
\r
    return (\r
        <div>\r
        <button onClick={() => setCount(c => c + 1)}>\r
            Count: {count}\r
        </button>\r
        <ExpensiveComponent /> {/* Re-renders on every count change! */}\r
        </div>\r
    );\r
    }\`}</code>\r
          </pre>\r
          <p style={{ color: 'white', marginTop: 'var(--space-3)' }}>\r
            Problem: ExpensiveComponent re-renders even though it doesn't use count!\r
          </p>\r
        </div>\r
      </section>\r
\r
      {/* Section 2: Solution - Lift Content Up */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Solution 1: Lift Content Up (Children Prop)</h2>\r
        <p>\r
          Move state down to the component that needs it, and pass expensive components as{' '}\r
          <code>children</code>.\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Solution:</h3>\r
          <pre style={{ background: 'transparent' }}>\r
            <code style={{ color: 'white' }}>{\`function App() {\r
    return (\r
        <Layout>\r
        <ExpensiveComponent /> {/* Doesn't re-render! */}\r
        </Layout>\r
    );\r
    }\r
\r
    function Layout({ children }) {\r
    const [count, setCount] = useState(0);\r
\r
    return (\r
        <div>\r
        <button onClick={() => setCount(c => c + 1)}>\r
            Count: {count}\r
        </button>\r
        {children} {/* Children don't re-render when count changes! */}\r
        </div>\r
    );\r
    }\`}</code>\r
          </pre>\r
          <p style={{ color: 'white', marginTop: 'var(--space-3)' }}>\r
            Children are created by the parent, so they don't re-render when Layout's state\r
            changes!\r
          </p>\r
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
          <h3>Interactive Example:</h3>\r
          <ChildrenPropDemo />\r
        </div>\r
      </section>\r
\r
      {/* Section 3: Slot Pattern */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Solution 2: Slot Pattern (Multiple Props)</h2>\r
        <p>\r
          Pass multiple components as props to create flexible, performant layouts.\r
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
          <h3>Slot Pattern Example:</h3>\r
          <SlotPatternDemo />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function Dashboard({ sidebar, header, content }) {\r
    const [isOpen, setIsOpen] = useState(false);\r
\r
    return (\r
        <div>\r
        <button onClick={() => setIsOpen(!isOpen)}>Toggle</button>\r
        {header}    {/* Doesn't re-render */}\r
        {sidebar}   {/* Doesn't re-render */}\r
        {content}   {/* Doesn't re-render */}\r
        </div>\r
    );\r
    }\r
\r
    // Usage\r
    <Dashboard\r
    header={<Header />}\r
    sidebar={<Sidebar />}\r
    content={<Content />}\r
    />\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 4: State Colocation */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Solution 3: State Colocation</h2>\r
        <p>\r
          Keep state as close as possible to where it's used. Don't lift state up unless you need\r
          to!\r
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
          <h3>State Colocation Example:</h3>\r
          <StateColocationDemo />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`// Bad: State too high\r
    function App() {\r
    const [formData, setFormData] = useState({});\r
    return (\r
        <>\r
        <Form data={formData} onChange={setFormData} />\r
        <OtherComponent /> {/* Re-renders on every form change! */}\r
        </>\r
    );\r
    }\r
\r
    // Good: State colocated\r
    function App() {\r
    return (\r
        <>\r
        <Form /> {/* State is inside Form */}\r
        <OtherComponent /> {/* Never re-renders! */}\r
        </>\r
    );\r
    }\r
\r
    function Form() {\r
    const [formData, setFormData] = useState({});\r
    // ... form logic\r
    }\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 5: Component Extraction */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Solution 4: Extract Stateful Components</h2>\r
        <p>\r
          Extract the part that changes into its own component to isolate re-renders.\r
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
          <h3>Component Extraction Example:</h3>\r
          <ComponentExtractionDemo />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`// Bad: Everything re-renders\r
    function Page() {\r
    const [count, setCount] = useState(0);\r
    return (\r
        <>\r
        <button onClick={() => setCount(c => c + 1)}>\r
            {count}\r
        </button>\r
        <ExpensiveList /> {/* Re-renders! */}\r
        <ExpensiveChart /> {/* Re-renders! */}\r
        </>\r
    );\r
    }\r
\r
    // Good: Extract counter\r
    function Page() {\r
    return (\r
        <>\r
        <Counter /> {/* Only this re-renders */}\r
        <ExpensiveList />\r
        <ExpensiveChart />\r
        </>\r
    );\r
    }\r
\r
    function Counter() {\r
    const [count, setCount] = useState(0);\r
    return <button onClick={() => setCount(c => c + 1)}>{count}</button>;\r
    }\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 6: Why This Works */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Why Composition Beats Memoization</h2>\r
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
              background: 'var(--color-success)',\r
              color: 'white',\r
              borderRadius: 'var(--radius-lg)',\r
            }}\r
          >\r
            <h3 style={{ color: 'white' }}>Composition</h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Works automatically\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                No extra code needed\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Better architecture\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                More maintainable\r
              </li>\r
              <li style={{ color: 'white' }}>React 19 compiler optimizes it</li>\r
            </ul>\r
          </div>\r
\r
          <div\r
            style={{\r
              padding: 'var(--space-4)',\r
              background: 'var(--color-warning)',\r
              color: 'white',\r
              borderRadius: 'var(--radius-lg)',\r
            }}\r
          >\r
            <h3 style={{ color: 'white' }}>Memoization</h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Requires manual work\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                More code to maintain\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Can be misused\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Dependency tracking\r
              </li>\r
              <li style={{ color: 'white' }}>Use as last resort</li>\r
            </ul>\r
          </div>\r
        </div>\r
      </section>\r
\r
      {/* Key Takeaways */}\r
      <section>\r
        <h2>Key Takeaways</h2>\r
        <ul>\r
          <li>\r
            <strong>Composition is the primary performance pattern</strong> - use it first!\r
          </li>\r
          <li>\r
            Use <code>children</code> prop to prevent unnecessary re-renders\r
          </li>\r
          <li>Slot pattern for multiple component props</li>\r
          <li>Keep state colocated - as close to where it's used as possible</li>\r
          <li>Extract stateful components to isolate re-renders</li>\r
          <li>Composition works automatically with React 19 compiler</li>\r
          <li>Better architecture beats memoization every time!</li>\r
        </ul>\r
      </section>\r
    </LessonLayout>\r
  )\r
}\r
\r
// Demo components\r
\r
function ChildrenPropDemo() {\r
  return (\r
    <LayoutWithState>\r
      <ExpensiveComponent label="I don't re-render when count changes!" />\r
    </LayoutWithState>\r
  )\r
}\r
\r
function LayoutWithState({ children }: { children: React.ReactNode }) {\r
  const [count, setCount] = useState(0)\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <p>\r
        <strong>Layout renders:</strong> {renderCount.current}\r
      </p>\r
      <button\r
        onClick={() => {\r
          setCount(c => c + 1)\r
        }}\r
        style={{\r
          padding: 'var(--space-2) var(--space-4)',\r
          background: 'var(--color-primary-500)',\r
          color: 'white',\r
          border: 'none',\r
          borderRadius: 'var(--radius-md)',\r
          cursor: 'pointer',\r
          marginBottom: 'var(--space-4)',\r
        }}\r
      >\r
        Count: {count}\r
      </button>\r
      {children}\r
    </div>\r
  )\r
}\r
\r
function ExpensiveComponent({ label }: { label: string }) {\r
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
      <p style={{ color: 'white', fontWeight: 'bold' }}>{label}</p>\r
      <p style={{ color: 'white' }}>Render count: {renderCount.current}</p>\r
    </div>\r
  )\r
}\r
\r
function SlotPatternDemo() {\r
  return (\r
    <Dashboard\r
      header={<Header />}\r
      sidebar={<Sidebar />}\r
      content={<Content />}\r
    />\r
  )\r
}\r
\r
function Dashboard({\r
  header,\r
  sidebar,\r
  content,\r
}: {\r
  header: React.ReactNode\r
  sidebar: React.ReactNode\r
  content: React.ReactNode\r
}) {\r
  const [isOpen, setIsOpen] = useState(false)\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <button\r
        onClick={() => setIsOpen(!isOpen)}\r
        style={{\r
          padding: 'var(--space-2) var(--space-4)',\r
          background: 'var(--color-accent-500)',\r
          color: 'white',\r
          border: 'none',\r
          borderRadius: 'var(--radius-md)',\r
          cursor: 'pointer',\r
          marginBottom: 'var(--space-4)',\r
        }}\r
      >\r
        Toggle: {isOpen ? 'Open' : 'Closed'}\r
      </button>\r
      <div style={{ display: 'grid', gap: 'var(--space-3)' }}>\r
        {header}\r
        {sidebar}\r
        {content}\r
      </div>\r
    </div>\r
  )\r
}\r
\r
function Header() {\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
  console.log('Header rendered')\r
  return (\r
    <div style={{ padding: 'var(--space-3)', background: 'var(--surface-primary)', borderRadius: 'var(--radius-md)' }}>\r
      Header (renders: {renderCount.current})\r
    </div>\r
  )\r
}\r
\r
function Sidebar() {\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
  console.log('Sidebar rendered')\r
  return (\r
    <div style={{ padding: 'var(--space-3)', background: 'var(--surface-accent)', borderRadius: 'var(--radius-md)' }}>\r
      Sidebar (renders: {renderCount.current})\r
    </div>\r
  )\r
}\r
\r
function Content() {\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
  console.log('Content rendered')\r
  return (\r
    <div style={{ padding: 'var(--space-3)', background: 'var(--color-success)', color: 'white', borderRadius: 'var(--radius-md)' }}>\r
      <p style={{ color: 'white' }}>Content (renders: {renderCount.current})</p>\r
    </div>\r
  )\r
}\r
\r
function StateColocationDemo() {\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <FormWithState />\r
      <StaticComponent />\r
    </div>\r
  )\r
}\r
\r
function FormWithState() {\r
  const [name, setName] = useState('')\r
\r
  return (\r
    <div style={{ marginBottom: 'var(--space-4)' }}>\r
      <input\r
        type="text"\r
        value={name}\r
        onChange={(e) => setName(e.target.value)}\r
        placeholder="Type here (only form re-renders)"\r
        style={{\r
          width: '100%',\r
          padding: 'var(--space-3)',\r
          border: '1px solid var(--border-color)',\r
          borderRadius: 'var(--radius-md)',\r
          fontSize: 'var(--font-size-base)',\r
        }}\r
      />\r
    </div>\r
  )\r
}\r
\r
function StaticComponent() {\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
  console.log('StaticComponent rendered')\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-3)',\r
        background: 'var(--color-info)',\r
        color: 'white',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <p style={{ color: 'white' }}>I never re-render! (renders: {renderCount.current})</p>\r
    </div>\r
  )\r
}\r
\r
function ComponentExtractionDemo() {\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <CounterButton />\r
      <ExpensiveList />\r
    </div>\r
  )\r
}\r
\r
function CounterButton() {\r
  const [count, setCount] = useState(0)\r
\r
  return (\r
    <button\r
      onClick={() => setCount(c => c + 1)}\r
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
      Count: {count}\r
    </button>\r
  )\r
}\r
\r
function ExpensiveList() {\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
  console.log('ExpensiveList rendered')\r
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
      <p style={{ color: 'white', fontWeight: 'bold' }}>Expensive List</p>\r
      <p style={{ color: 'white' }}>I don't re-render when counter changes!</p>\r
      <p style={{ color: 'white' }}>Renders: {renderCount.current}</p>\r
    </div>\r
  )\r
}\r
`,c=[{id:"parent-rebuilds-children",label:"Before — children rebuilt by parent",description:"The parent owns count AND renders ExpensiveList directly. When count ticks, React re-renders the parent — and rebuilds ExpensiveList. Watch the render counter climb on every count change.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useRef } from 'react'

function ExpensiveList() {
    const renders = useRef(0)
    renders.current += 1
    const items = Array.from({ length: 50 }, (_, i) => i)
    return (
        <div style={{ marginTop: 12, padding: 12, background: 'var(--pg-card)', border: '1px solid var(--pg-card-border)', borderRadius: 6 }}>
            <strong>ExpensiveList renders: {renders.current}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 8 }}>
                {items.map(i => <span key={i} style={{ padding: '2px 6px', background: 'rgba(127,127,127,0.15)', borderRadius: 4, fontSize: 12 }}>{i}</span>)}
            </div>
        </div>
    )
}

export default function App() {
    const [count, setCount] = useState(0)
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Parent owns count AND renders the list</h2>
            <p>Count: {count}</p>
            <button onClick={() => setCount(c => c + 1)}>Bump count</button>
            <ExpensiveList />
        </div>
    )
}
`}],entryFile:"App.tsx",height:360},{id:"composed",label:"After — composition keeps list stable",description:"Move count down into a Counter component, and let the parent receive ExpensiveList as children. When Counter updates, ExpensiveList's element identity is unchanged, so React skips its re-render — no memo() needed.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useRef, ReactNode } from 'react'

function ExpensiveList() {
    const renders = useRef(0)
    renders.current += 1
    const items = Array.from({ length: 50 }, (_, i) => i)
    return (
        <div style={{ marginTop: 12, padding: 12, background: 'var(--pg-card)', border: '1px solid var(--pg-card-border)', borderRadius: 6 }}>
            <strong>ExpensiveList renders: {renders.current}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 8 }}>
                {items.map(i => <span key={i} style={{ padding: '2px 6px', background: 'rgba(127,127,127,0.15)', borderRadius: 4, fontSize: 12 }}>{i}</span>)}
            </div>
        </div>
    )
}

function Counter({ children }: { children: ReactNode }) {
    const [count, setCount] = useState(0)
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(c => c + 1)}>Bump count</button>
            {children}
        </div>
    )
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Counter wraps ExpensiveList as children</h2>
            <Counter>
                <ExpensiveList />
            </Counter>
        </div>
    )
}
`}],entryFile:"App.tsx",height:360},{id:"split",label:"Split state demo",description:"A bigger demo: lifting state down into the smallest component that needs it.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useRef, ReactNode } from 'react'

// -- Bad Pattern: Everything re-renders --
function BadExample() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ padding: 16, border: '2px solid #e53e3e', borderRadius: 8, marginBottom: 16 }}>
      <h3 style={{ color: '#e53e3e' }}>Bad: Inline children</h3>
      <button onClick={() => setCount(c => c + 1)} style={btnStyle}>
        Count: {count}
      </button>
      <ExpensiveChild label="I re-render every time!" />
    </div>
  )
}

// -- Good Pattern: Lift content up --
function GoodExample() {
  return (
    <LayoutWithState>
      <ExpensiveChild label="I never re-render!" />
    </LayoutWithState>
  )
}

function LayoutWithState({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0)

  return (
    <div style={{ padding: 16, border: '2px solid #38a169', borderRadius: 8 }}>
      <h3 style={{ color: '#38a169' }}>Good: Children as props</h3>
      <button onClick={() => setCount(c => c + 1)} style={btnStyle}>
        Count: {count}
      </button>
      {children}
    </div>
  )
}

function ExpensiveChild({ label }: { label: string }) {
  const renderCount = useRef(0)
  renderCount.current += 1

  return (
    <div style={{ padding: 12, marginTop: 8, background: '#ebf8ff', borderRadius: 6 }}>
      <strong>{label}</strong>
      <div>Render count: {renderCount.current}</div>
    </div>
  )
}

const btnStyle = {
  padding: '8px 16px',
  background: '#3182ce',
  color: 'white',
  border: 'none',
  borderRadius: 6,
  cursor: 'pointer',
  marginBottom: 8,
}

export default function App() {
  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>Component Composition</h2>
      <p>Click the counter buttons and watch the render counts.</p>
      <BadExample />
      <GoodExample />
    </div>
  )
}
`}],entryFile:"App.tsx",height:500}];function B(){return r.jsxs(i,{title:"Component Composition",playgroundVariants:c,sourceCode:d,children:[r.jsxs("p",{children:["Component composition is the ",r.jsx("strong",{children:"most powerful performance optimization"})," in React. It's better than memoization and works automatically with React 19's compiler!"]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"The Problem: Unnecessary Re-renders"}),r.jsx("p",{children:"When a parent component's state changes, all its children re-render by default, even if they don't use that state."}),r.jsxs("div",{style:{background:"var(--color-error)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Bad Pattern:"}),r.jsx("pre",{style:{background:"transparent"},children:r.jsx("code",{style:{color:"white"},children:`function App() {
    const [count, setCount] = useState(0);

    return (
        <div>
        <button onClick={() => setCount(c => c + 1)}>
            Count: {count}
        </button>
        <ExpensiveComponent /> {/* Re-renders on every count change! */}
        </div>
    );
    }`})}),r.jsx("p",{style:{color:"white",marginTop:"var(--space-3)"},children:"Problem: ExpensiveComponent re-renders even though it doesn't use count!"})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Solution 1: Lift Content Up (Children Prop)"}),r.jsxs("p",{children:["Move state down to the component that needs it, and pass expensive components as"," ",r.jsx("code",{children:"children"}),"."]}),r.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Solution:"}),r.jsx("pre",{style:{background:"transparent"},children:r.jsx("code",{style:{color:"white"},children:`function App() {
    return (
        <Layout>
        <ExpensiveComponent /> {/* Doesn't re-render! */}
        </Layout>
    );
    }

    function Layout({ children }) {
    const [count, setCount] = useState(0);

    return (
        <div>
        <button onClick={() => setCount(c => c + 1)}>
            Count: {count}
        </button>
        {children} {/* Children don't re-render when count changes! */}
        </div>
    );
    }`})}),r.jsx("p",{style:{color:"white",marginTop:"var(--space-3)"},children:"Children are created by the parent, so they don't re-render when Layout's state changes!"})]}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Interactive Example:"}),r.jsx(l,{})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Solution 2: Slot Pattern (Multiple Props)"}),r.jsx("p",{children:"Pass multiple components as props to create flexible, performant layouts."}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Slot Pattern Example:"}),r.jsx(h,{}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`function Dashboard({ sidebar, header, content }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div>
        <button onClick={() => setIsOpen(!isOpen)}>Toggle</button>
        {header}    {/* Doesn't re-render */}
        {sidebar}   {/* Doesn't re-render */}
        {content}   {/* Doesn't re-render */}
        </div>
    );
    }

    // Usage
    <Dashboard
    header={<Header />}
    sidebar={<Sidebar />}
    content={<Content />}
    />`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Solution 3: State Colocation"}),r.jsx("p",{children:"Keep state as close as possible to where it's used. Don't lift state up unless you need to!"}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"State Colocation Example:"}),r.jsx(b,{}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`// Bad: State too high
    function App() {
    const [formData, setFormData] = useState({});
    return (
        <>
        <Form data={formData} onChange={setFormData} />
        <OtherComponent /> {/* Re-renders on every form change! */}
        </>
    );
    }

    // Good: State colocated
    function App() {
    return (
        <>
        <Form /> {/* State is inside Form */}
        <OtherComponent /> {/* Never re-renders! */}
        </>
    );
    }

    function Form() {
    const [formData, setFormData] = useState({});
    // ... form logic
    }`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Solution 4: Extract Stateful Components"}),r.jsx("p",{children:"Extract the part that changes into its own component to isolate re-renders."}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Component Extraction Example:"}),r.jsx(f,{}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`// Bad: Everything re-renders
    function Page() {
    const [count, setCount] = useState(0);
    return (
        <>
        <button onClick={() => setCount(c => c + 1)}>
            {count}
        </button>
        <ExpensiveList /> {/* Re-renders! */}
        <ExpensiveChart /> {/* Re-renders! */}
        </>
    );
    }

    // Good: Extract counter
    function Page() {
    return (
        <>
        <Counter /> {/* Only this re-renders */}
        <ExpensiveList />
        <ExpensiveChart />
        </>
    );
    }

    function Counter() {
    const [count, setCount] = useState(0);
    return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
    }`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Why Composition Beats Memoization"}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-lg)"},children:[r.jsx("h3",{style:{color:"white"},children:"Composition"}),r.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Works automatically"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"No extra code needed"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Better architecture"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"More maintainable"}),r.jsx("li",{style:{color:"white"},children:"React 19 compiler optimizes it"})]})]}),r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--color-warning)",color:"white",borderRadius:"var(--radius-lg)"},children:[r.jsx("h3",{style:{color:"white"},children:"Memoization"}),r.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Requires manual work"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"More code to maintain"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Can be misused"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Dependency tracking"}),r.jsx("li",{style:{color:"white"},children:"Use as last resort"})]})]})]})]}),r.jsxs("section",{children:[r.jsx("h2",{children:"Key Takeaways"}),r.jsxs("ul",{children:[r.jsxs("li",{children:[r.jsx("strong",{children:"Composition is the primary performance pattern"})," - use it first!"]}),r.jsxs("li",{children:["Use ",r.jsx("code",{children:"children"})," prop to prevent unnecessary re-renders"]}),r.jsx("li",{children:"Slot pattern for multiple component props"}),r.jsx("li",{children:"Keep state colocated - as close to where it's used as possible"}),r.jsx("li",{children:"Extract stateful components to isolate re-renders"}),r.jsx("li",{children:"Composition works automatically with React 19 compiler"}),r.jsx("li",{children:"Better architecture beats memoization every time!"})]})]})]})}function l(){return r.jsx(u,{children:r.jsx(p,{label:"I don't re-render when count changes!"})})}function u({children:n}){const[t,o]=e.useState(0),s=e.useRef(0);return s.current+=1,r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[r.jsxs("p",{children:[r.jsx("strong",{children:"Layout renders:"})," ",s.current]}),r.jsxs("button",{onClick:()=>{o(a=>a+1)},style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:["Count: ",t]}),n]})}function p({label:n}){const t=e.useRef(0);return t.current+=1,r.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:[r.jsx("p",{style:{color:"white",fontWeight:"bold"},children:n}),r.jsxs("p",{style:{color:"white"},children:["Render count: ",t.current]})]})}function h(){return r.jsx(v,{header:r.jsx(m,{}),sidebar:r.jsx(g,{}),content:r.jsx(y,{})})}function v({header:n,sidebar:t,content:o}){const[s,a]=e.useState(!1);return r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[r.jsxs("button",{onClick:()=>a(!s),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:["Toggle: ",s?"Open":"Closed"]}),r.jsxs("div",{style:{display:"grid",gap:"var(--space-3)"},children:[n,t,o]})]})}function m(){const n=e.useRef(0);return n.current+=1,console.log("Header rendered"),r.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--surface-primary)",borderRadius:"var(--radius-md)"},children:["Header (renders: ",n.current,")"]})}function g(){const n=e.useRef(0);return n.current+=1,console.log("Sidebar rendered"),r.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--surface-accent)",borderRadius:"var(--radius-md)"},children:["Sidebar (renders: ",n.current,")"]})}function y(){const n=e.useRef(0);return n.current+=1,console.log("Content rendered"),r.jsx("div",{style:{padding:"var(--space-3)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:r.jsxs("p",{style:{color:"white"},children:["Content (renders: ",n.current,")"]})})}function b(){return r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[r.jsx(x,{}),r.jsx(C,{})]})}function x(){const[n,t]=e.useState("");return r.jsx("div",{style:{marginBottom:"var(--space-4)"},children:r.jsx("input",{type:"text",value:n,onChange:o=>t(o.target.value),placeholder:"Type here (only form re-renders)",style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)"}})})}function C(){const n=e.useRef(0);return n.current+=1,console.log("StaticComponent rendered"),r.jsx("div",{style:{padding:"var(--space-3)",background:"var(--color-info)",color:"white",borderRadius:"var(--radius-md)"},children:r.jsxs("p",{style:{color:"white"},children:["I never re-render! (renders: ",n.current,")"]})})}function f(){return r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[r.jsx(R,{}),r.jsx(w,{})]})}function R(){const[n,t]=e.useState(0);return r.jsxs("button",{onClick:()=>t(o=>o+1),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:["Count: ",n]})}function w(){const n=e.useRef(0);return n.current+=1,console.log("ExpensiveList rendered"),r.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:[r.jsx("p",{style:{color:"white",fontWeight:"bold"},children:"Expensive List"}),r.jsx("p",{style:{color:"white"},children:"I don't re-render when counter changes!"}),r.jsxs("p",{style:{color:"white"},children:["Renders: ",n.current]})]})}export{B as default,c as playgroundVariants};
//# sourceMappingURL=ComponentComposition-C9p_IfEh.js.map
