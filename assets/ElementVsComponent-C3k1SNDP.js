import{j as e,r as s}from"./react-vendor-olMRkPl8.js";import{L as l}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const d=`import { useState, useRef, createElement, ReactNode } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
\r
import sourceCode from './ElementVsComponent.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
  {\r
    id: 'broken-call',\r
    label: 'Before — calling like a function',\r
    description:\r
      "Greeting() is invoked directly inside App's render, so its useState ends up as one of App's hooks. Click Toggle: showing/hiding Greeting changes how many hooks App calls — React throws 'Rendered fewer hooks than expected'.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState } from 'react'\r
\r
function Greeting({ name }: { name: string }) {\r
    const [waves, setWaves] = useState(0)\r
    return (\r
        <div style={{ padding: 12, background: '#fee2e2', borderRadius: 6 }}>\r
            <strong>Hello, {name}!</strong> ({waves} waves)\r
            <br />\r
            <button onClick={() => setWaves(w => w + 1)} style={{ marginTop: 4 }}>Wave</button>\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    const [show, setShow] = useState(true)\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>The function-call mistake</h2>\r
            <button onClick={() => setShow(s => !s)} style={{ marginBottom: 12 }}>\r
                Toggle Greeting\r
            </button>\r
            {/* MISTAKE: calling instead of rendering. Greeting's hook becomes App's hook. */}\r
            {show && Greeting({ name: 'Ada' })}\r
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
    id: 'correct-jsx',\r
    label: 'After — render as element',\r
    description:\r
      'Same Greeting, written as <Greeting />. React sees it as its own component with its own hook scope, so toggling visibility never affects App\\'s hook count.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState } from 'react'\r
\r
function Greeting({ name }: { name: string }) {\r
    const [waves, setWaves] = useState(0)\r
    return (\r
        <div style={{ padding: 12, background: '#dcfce7', borderRadius: 6 }}>\r
            <strong>Hello, {name}!</strong> ({waves} waves)\r
            <br />\r
            <button onClick={() => setWaves(w => w + 1)} style={{ marginTop: 4 }}>Wave</button>\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    const [show, setShow] = useState(true)\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>The right way</h2>\r
            <button onClick={() => setShow(s => !s)} style={{ marginBottom: 12 }}>\r
                Toggle Greeting\r
            </button>\r
            {/* JSX form: Greeting is its own component with its own hooks. */}\r
            {show && <Greeting name="Ada" />}\r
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
    id: 'identity',\r
    label: 'Element identity',\r
    description:\r
      'Elements are plain objects describing what to render. typeof a JSX expression is "object". createElement produces the same shape. A stored element keeps its identity across renders, so React can skip its subtree.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, createElement, useRef } from 'react'\r
\r
function Greeting({ name }: { name: string }) {\r
    return <h2>Hello, {name}!</h2>\r
}\r
\r
function RenderCounter({ label }: { label: string }) {\r
    const count = useRef(0)\r
    count.current += 1\r
    return (\r
        <div style={{ padding: 8, background: 'var(--pg-card)', color: 'var(--pg-card-text)', borderRadius: 6, marginBottom: 8 }}>\r
            <strong>{label}</strong> rendered <strong>{count.current}</strong> time(s)\r
        </div>\r
    )\r
}\r
\r
function describeElement(el: any): string {\r
    if (!el || typeof el !== 'object') return String(el)\r
    const typeName = typeof el.type === 'function' ? el.type.name || 'Anonymous'\r
        : typeof el.type === 'string' ? '"' + el.type + '"'\r
        : String(el.type)\r
    return JSON.stringify({ type: typeName, props: el.props || {}, key: el.key ?? null }, null, 2)\r
}\r
\r
export default function App() {\r
    const [count, setCount] = useState(0)\r
    const element = <Greeting name="World" />\r
    const elementViaCreateElement = createElement(Greeting, { name: 'World' })\r
    const [storedElement] = useState(() => <RenderCounter label="Stored element" />)\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <section style={{ marginBottom: 16 }}>\r
                <h3>1. typeof checks</h3>\r
                <p><code>typeof Greeting</code> = <strong>{typeof Greeting}</strong> (a function)</p>\r
                <p><code>typeof &lt;Greeting /&gt;</code> = <strong>{typeof element}</strong> (an object)</p>\r
                <pre style={{ padding: 8, borderRadius: 6, fontSize: 12 }}>\r
{describeElement(element)}\r
                </pre>\r
            </section>\r
\r
            <section style={{ marginBottom: 16 }}>\r
                <h3>2. createElement = JSX</h3>\r
                <pre style={{ padding: 8, borderRadius: 6, fontSize: 12 }}>\r
{describeElement(elementViaCreateElement)}\r
                </pre>\r
            </section>\r
\r
            <section>\r
                <h3>3. Stored vs inline</h3>\r
                <button onClick={() => setCount(c => c + 1)} style={{ marginBottom: 8 }}>\r
                    Re-render parent: {count}\r
                </button>\r
                {storedElement}\r
                <RenderCounter label="Inline element" />\r
            </section>\r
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
// --- Demo Components ---\r
\r
function Greeting({ name }: { name: string }) {\r
  return <span style={{ color: 'var(--color-primary-500)', fontWeight: 'bold' }}>Hello, {name}!</span>\r
}\r
\r
function RenderCounter({ label }: { label: string }) {\r
  const count = useRef(0)\r
  count.current += 1\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-3)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
        marginBottom: 'var(--space-2)',\r
        display: 'flex',\r
        justifyContent: 'space-between',\r
        alignItems: 'center',\r
      }}\r
    >\r
      <span>{label}</span>\r
      <span\r
        style={{\r
          background: 'var(--color-primary-500)',\r
          color: 'white',\r
          padding: 'var(--space-1) var(--space-3)',\r
          borderRadius: 'var(--radius-full)',\r
          fontSize: 'var(--font-size-sm)',\r
          fontWeight: 'bold',\r
        }}\r
      >\r
        Renders: {count.current}\r
      </span>\r
    </div>\r
  )\r
}\r
\r
// --- Interactive Demo: typeof ---\r
\r
function TypeofDemo() {\r
  const element = <Greeting name="World" />\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>\r
        <div\r
          style={{\r
            padding: 'var(--space-4)',\r
            background: 'var(--surface-primary)',\r
            borderRadius: 'var(--radius-md)',\r
          }}\r
        >\r
          <h4 style={{ marginBottom: 'var(--space-2)' }}>Component (function)</h4>\r
          <code>typeof Greeting</code>\r
          <p style={{ fontWeight: 'bold', fontSize: 'var(--font-size-lg)', marginTop: 'var(--space-2)' }}>\r
            "{typeof Greeting}"\r
          </p>\r
        </div>\r
        <div\r
          style={{\r
            padding: 'var(--space-4)',\r
            background: 'var(--surface-accent)',\r
            borderRadius: 'var(--radius-md)',\r
          }}\r
        >\r
          <h4 style={{ marginBottom: 'var(--space-2)' }}>Element (object)</h4>\r
          <code>{'typeof <Greeting />'}</code>\r
          <p style={{ fontWeight: 'bold', fontSize: 'var(--font-size-lg)', marginTop: 'var(--space-2)' }}>\r
            "{typeof element}"\r
          </p>\r
        </div>\r
      </div>\r
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>\r
        A component is a function definition. An element is the plain object that JSX creates.\r
      </p>\r
    </div>\r
  )\r
}\r
\r
// --- Interactive Demo: createElement output ---\r
\r
function CreateElementDemo() {\r
  const jsxElement = <Greeting name="World" />\r
  const ceElement = createElement(Greeting, { name: 'World' })\r
\r
  // Extract only the meaningful parts of a React element for display\r
  const describeElement = (el: unknown): string => {\r
    if (!el || typeof el !== 'object') return String(el)\r
    const obj = el as Record<string, unknown>\r
    const typeName = typeof obj.type === 'function'\r
      ? (obj.type as { name?: string }).name || 'Anonymous'\r
      : typeof obj.type === 'string' ? \`"\${obj.type}"\`\r
      : String(obj.type)\r
    return JSON.stringify({ type: typeName, props: obj.props || {}, key: obj.key ?? null }, null, 2)\r
  }\r
\r
  // Use ceElement to avoid unused variable error\r
  void ceElement\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>\r
        <div>\r
          <h4 style={{ marginBottom: 'var(--space-2)' }}>JSX syntax</h4>\r
          <pre style={{ background: 'transparent', fontSize: 'var(--font-size-sm)' }}>\r
            <code>{\`<Greeting name="World" />\`}</code>\r
          </pre>\r
        </div>\r
        <div>\r
          <h4 style={{ marginBottom: 'var(--space-2)' }}>createElement syntax</h4>\r
          <pre style={{ background: 'transparent', fontSize: 'var(--font-size-sm)' }}>\r
            <code>{\`createElement(Greeting, { name: "World" })\`}</code>\r
          </pre>\r
        </div>\r
      </div>\r
\r
      <div style={{ marginTop: 'var(--space-4)' }}>\r
        <h4 style={{ marginBottom: 'var(--space-2)' }}>The resulting element object:</h4>\r
        <pre style={{ background: 'transparent', fontSize: 'var(--font-size-sm)', overflow: 'auto' }}>\r
          <code>{describeElement(jsxElement)}</code>\r
        </pre>\r
      </div>\r
\r
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>\r
        Both produce the same object: <code>{'{ type, props, key, ref }'}</code>. JSX is just syntactic sugar for createElement.\r
      </p>\r
    </div>\r
  )\r
}\r
\r
// --- Interactive Demo: Element Identity ---\r
\r
function ElementIdentityDemo() {\r
  const [count, setCount] = useState(0)\r
\r
  // Stored element: created once, same reference across renders\r
  const [storedElement] = useState<ReactNode>(() => <RenderCounter label="Stored element (useState)" />)\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <p style={{ marginBottom: 'var(--space-3)' }}>\r
        Click the button to trigger parent re-renders. Watch how the stored element keeps its render count\r
        while the inline element increments each time.\r
      </p>\r
\r
      <button\r
        onClick={() => setCount((c) => c + 1)}\r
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
        Trigger parent re-render (count: {count})\r
      </button>\r
\r
      {storedElement}\r
      <RenderCounter label="Inline element (created each render)" />\r
\r
      <div\r
        style={{\r
          marginTop: 'var(--space-4)',\r
          padding: 'var(--space-3)',\r
          background: 'var(--color-info)',\r
          color: 'white',\r
          borderRadius: 'var(--radius-md)',\r
          fontSize: 'var(--font-size-sm)',\r
        }}\r
      >\r
        <p style={{ color: 'white' }}>\r
          <strong>Why?</strong> When you store an element in state, React sees the same object reference\r
          on each render and skips reconciling its subtree. The inline element creates a new object\r
          each render, so React must re-render it.\r
        </p>\r
      </div>\r
    </div>\r
  )\r
}\r
\r
// --- Main Lesson ---\r
\r
export default function ElementVsComponent() {\r
  return (\r
    <LessonLayout title="Elements vs Components" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <div>\r
        <p>\r
          Understanding the difference between React elements and React components is fundamental.\r
          An element is the object that JSX creates. A component is the function (or class) that\r
          returns elements.\r
        </p>\r
\r
        {/* Section 1: What is a React Element? */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>What is a React Element?</h2>\r
          <p>\r
            A React element is a <strong>plain JavaScript object</strong> that describes what should\r
            appear on screen. It has a <code>type</code>, <code>props</code>, and a <code>key</code>.\r
            Elements are cheap to create and are immutable -- once created, you cannot change their children or attributes.\r
          </p>\r
\r
          <pre>\r
            <code>{\`// A React element is just an object like this:\r
{\r
  type: 'div',           // or a component function/class\r
  props: {\r
    className: 'card',\r
    children: 'Hello'\r
  },\r
  key: null,\r
  ref: null\r
}\r
\r
// JSX creates elements:\r
const el = <div className="card">Hello</div>\r
\r
// Which compiles to:\r
const el = React.createElement('div', { className: 'card' }, 'Hello')\`}</code>\r
          </pre>\r
        </section>\r
\r
        {/* Section 2: What is a Component? */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>What is a Component?</h2>\r
          <p>\r
            A component is a <strong>function</strong> (or class) that accepts props and returns React\r
            elements. It is the <em>blueprint</em> or <em>template</em> for creating elements.\r
          </p>\r
\r
          <pre>\r
            <code>{\`// This is a component (a function):\r
function Greeting({ name }) {\r
  return <h1>Hello, {name}!</h1>\r
}\r
\r
// This is an element (an object created by JSX):\r
const element = <Greeting name="World" />\r
\r
// Writing <Greeting /> does NOT call the function.\r
// It creates an element: { type: Greeting, props: { name: "World" } }\r
// React calls the function later during rendering.\`}</code>\r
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Key Distinction:</h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <strong>Component</strong> = the function definition (<code>function Greeting() {'{...}'}</code>)\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <strong>Element</strong> = the object JSX produces (<code>{'<Greeting />'}</code> becomes <code>{\`{ type: Greeting, props: {} }\`}</code>)\r
              </li>\r
              <li style={{ color: 'white' }}>\r
                <strong>Instance</strong> = what React creates internally when it renders the element\r
              </li>\r
            </ul>\r
          </div>\r
        </section>\r
\r
        {/* Section 3: typeof comparison */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Demo: typeof Comparison</h2>\r
          <p>\r
            See the difference at runtime. A component is a <code>function</code>, while the element\r
            it produces is an <code>object</code>.\r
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
            <h3>Interactive Demo:</h3>\r
            <TypeofDemo />\r
          </div>\r
        </section>\r
\r
        {/* Section 4: createElement */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>JSX Compiles to createElement</h2>\r
          <p>\r
            JSX is not magic -- it is syntactic sugar that compiles to <code>React.createElement()</code> calls.\r
            Both produce the same element object.\r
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
            <h3>Interactive Demo: createElement Output</h3>\r
            <CreateElementDemo />\r
          </div>\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`// These are equivalent:\r
const a = <Greeting name="World" />\r
const b = createElement(Greeting, { name: "World" })\r
\r
// Both produce:\r
// { type: Greeting, props: { name: "World" }, key: null, ref: null }\r
\r
// For host elements (HTML tags):\r
const c = <div id="box">Hi</div>\r
const d = createElement('div', { id: 'box' }, 'Hi')\r
// { type: "div", props: { id: "box", children: "Hi" }, key: null, ref: null }\`}</code>\r
          </pre>\r
        </section>\r
\r
        {/* Section 5: Element identity */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Why This Matters: Element Identity and Re-rendering</h2>\r
          <p>\r
            React uses <strong>element identity</strong> (reference equality) during reconciliation.\r
            If the same element object is returned across renders, React skips reconciling that subtree.\r
            This is the principle behind patterns like storing elements in state or using <code>children</code> prop lifting.\r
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
            <h3>Interactive Demo: Stored vs Inline Elements</h3>\r
            <ElementIdentityDemo />\r
          </div>\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function Parent() {\r
  const [count, setCount] = useState(0)\r
\r
  // Created once, same reference every render\r
  const [stored] = useState(() => <ExpensiveChild />)\r
\r
  return (\r
    <div>\r
      <button onClick={() => setCount(c => c + 1)}>Re-render</button>\r
\r
      {/* Same reference -> React skips reconciling */}\r
      {stored}\r
\r
      {/* New reference each render -> React must reconcile */}\r
      <ExpensiveChild />\r
    </div>\r
  )\r
}\`}</code>\r
          </pre>\r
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Practical Application:</h3>\r
            <p style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              This is the same principle behind the "children as props" optimization pattern:\r
            </p>\r
            <pre style={{ background: 'transparent' }}>\r
              <code style={{ color: 'white' }}>{\`// The children element is created by the PARENT of\r
// ColorProvider, so it keeps the same reference when\r
// ColorProvider re-renders:\r
function ColorProvider({ children }) {\r
  const [color, setColor] = useState('red')\r
  return (\r
    <ColorContext.Provider value={color}>\r
      {children}  {/* same reference, not re-rendered */}\r
    </ColorContext.Provider>\r
  )\r
}\`}</code>\r
            </pre>\r
          </div>\r
        </section>\r
\r
        {/* Section 6: Common misconceptions */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Common Misconceptions</h2>\r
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Misconceptions to avoid:</h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <strong>"JSX calls the component function"</strong> -- No. JSX creates an element object.\r
                React calls the function during rendering.\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <strong>"Elements and components are the same thing"</strong> -- No. A component is a\r
                function/class. An element is the lightweight object describing what to render.\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <strong>"Creating elements is expensive"</strong> -- No. Elements are plain objects.\r
                Creating them is very cheap. Rendering (calling the component function) is the\r
                potentially expensive part.\r
              </li>\r
              <li style={{ color: 'white' }}>\r
                <strong>"Calling a component directly is the same as JSX"</strong> -- No. <code>Greeting()</code> calls\r
                the function and returns the output elements immediately. <code>{'<Greeting />'}</code> creates\r
                an element that React manages with its own lifecycle and state.\r
              </li>\r
            </ul>\r
          </div>\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`// WRONG: calling component directly (no hooks, no lifecycle)\r
function Parent() {\r
  return <div>{Greeting({ name: 'World' })}</div>\r
}\r
\r
// CORRECT: creating an element (React manages it)\r
function Parent() {\r
  return <div><Greeting name="World" /></div>\r
}\r
\r
// The direct call returns elements immediately,\r
// but React cannot track state or effects for it.\r
// It becomes part of the Parent's render, not its own component.\`}</code>\r
          </pre>\r
        </section>\r
\r
        {/* Key Takeaways */}\r
        <section>\r
          <h2>Key Takeaways</h2>\r
          <ul>\r
            <li>\r
              A <strong>component</strong> is a function (or class) that returns elements -- it is the template.\r
            </li>\r
            <li>\r
              A <strong>React element</strong> is a plain object (<code>{'{ type, props, key }'}</code>) -- it is the description of what to render.\r
            </li>\r
            <li>\r
              JSX (<code>{'<Comp />'}</code>) compiles to <code>createElement(Comp, props)</code> -- it creates an element, it does not call the function.\r
            </li>\r
            <li>\r
              React calls your component function during rendering, not at JSX evaluation time.\r
            </li>\r
            <li>\r
              Element identity matters for performance: same reference means React can skip re-reconciling that subtree.\r
            </li>\r
            <li>\r
              Never call components as functions directly -- let React manage them through elements.\r
            </li>\r
          </ul>\r
        </section>\r
      </div>\r
    </LessonLayout>\r
  )\r
}\r
`,p=[{id:"broken-call",label:"Before — calling like a function",description:"Greeting() is invoked directly inside App's render, so its useState ends up as one of App's hooks. Click Toggle: showing/hiding Greeting changes how many hooks App calls — React throws 'Rendered fewer hooks than expected'.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

function Greeting({ name }: { name: string }) {
    const [waves, setWaves] = useState(0)
    return (
        <div style={{ padding: 12, background: '#fee2e2', borderRadius: 6 }}>
            <strong>Hello, {name}!</strong> ({waves} waves)
            <br />
            <button onClick={() => setWaves(w => w + 1)} style={{ marginTop: 4 }}>Wave</button>
        </div>
    )
}

export default function App() {
    const [show, setShow] = useState(true)

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>The function-call mistake</h2>
            <button onClick={() => setShow(s => !s)} style={{ marginBottom: 12 }}>
                Toggle Greeting
            </button>
            {/* MISTAKE: calling instead of rendering. Greeting's hook becomes App's hook. */}
            {show && Greeting({ name: 'Ada' })}
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"correct-jsx",label:"After — render as element",description:"Same Greeting, written as <Greeting />. React sees it as its own component with its own hook scope, so toggling visibility never affects App's hook count.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

function Greeting({ name }: { name: string }) {
    const [waves, setWaves] = useState(0)
    return (
        <div style={{ padding: 12, background: '#dcfce7', borderRadius: 6 }}>
            <strong>Hello, {name}!</strong> ({waves} waves)
            <br />
            <button onClick={() => setWaves(w => w + 1)} style={{ marginTop: 4 }}>Wave</button>
        </div>
    )
}

export default function App() {
    const [show, setShow] = useState(true)

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>The right way</h2>
            <button onClick={() => setShow(s => !s)} style={{ marginBottom: 12 }}>
                Toggle Greeting
            </button>
            {/* JSX form: Greeting is its own component with its own hooks. */}
            {show && <Greeting name="Ada" />}
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"identity",label:"Element identity",description:'Elements are plain objects describing what to render. typeof a JSX expression is "object". createElement produces the same shape. A stored element keeps its identity across renders, so React can skip its subtree.',files:[{name:"App.tsx",language:"tsx",code:`import { useState, createElement, useRef } from 'react'

function Greeting({ name }: { name: string }) {
    return <h2>Hello, {name}!</h2>
}

function RenderCounter({ label }: { label: string }) {
    const count = useRef(0)
    count.current += 1
    return (
        <div style={{ padding: 8, background: 'var(--pg-card)', color: 'var(--pg-card-text)', borderRadius: 6, marginBottom: 8 }}>
            <strong>{label}</strong> rendered <strong>{count.current}</strong> time(s)
        </div>
    )
}

function describeElement(el: any): string {
    if (!el || typeof el !== 'object') return String(el)
    const typeName = typeof el.type === 'function' ? el.type.name || 'Anonymous'
        : typeof el.type === 'string' ? '"' + el.type + '"'
        : String(el.type)
    return JSON.stringify({ type: typeName, props: el.props || {}, key: el.key ?? null }, null, 2)
}

export default function App() {
    const [count, setCount] = useState(0)
    const element = <Greeting name="World" />
    const elementViaCreateElement = createElement(Greeting, { name: 'World' })
    const [storedElement] = useState(() => <RenderCounter label="Stored element" />)

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <section style={{ marginBottom: 16 }}>
                <h3>1. typeof checks</h3>
                <p><code>typeof Greeting</code> = <strong>{typeof Greeting}</strong> (a function)</p>
                <p><code>typeof &lt;Greeting /&gt;</code> = <strong>{typeof element}</strong> (an object)</p>
                <pre style={{ padding: 8, borderRadius: 6, fontSize: 12 }}>
{describeElement(element)}
                </pre>
            </section>

            <section style={{ marginBottom: 16 }}>
                <h3>2. createElement = JSX</h3>
                <pre style={{ padding: 8, borderRadius: 6, fontSize: 12 }}>
{describeElement(elementViaCreateElement)}
                </pre>
            </section>

            <section>
                <h3>3. Stored vs inline</h3>
                <button onClick={() => setCount(c => c + 1)} style={{ marginBottom: 8 }}>
                    Re-render parent: {count}
                </button>
                {storedElement}
                <RenderCounter label="Inline element" />
            </section>
        </div>
    )
}
`}],entryFile:"App.tsx",height:500}];function i({name:r}){return e.jsxs("span",{style:{color:"var(--color-primary-500)",fontWeight:"bold"},children:["Hello, ",r,"!"]})}function a({label:r}){const n=s.useRef(0);return n.current+=1,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-2)",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{children:r}),e.jsxs("span",{style:{background:"var(--color-primary-500)",color:"white",padding:"var(--space-1) var(--space-3)",borderRadius:"var(--radius-full)",fontSize:"var(--font-size-sm)",fontWeight:"bold"},children:["Renders: ",n.current]})]})}function m(){const r=e.jsx(i,{name:"World"});return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)"},children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-md)"},children:[e.jsx("h4",{style:{marginBottom:"var(--space-2)"},children:"Component (function)"}),e.jsx("code",{children:"typeof Greeting"}),e.jsxs("p",{style:{fontWeight:"bold",fontSize:"var(--font-size-lg)",marginTop:"var(--space-2)"},children:['"',typeof i,'"']})]}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-md)"},children:[e.jsx("h4",{style:{marginBottom:"var(--space-2)"},children:"Element (object)"}),e.jsx("code",{children:"typeof <Greeting />"}),e.jsxs("p",{style:{fontWeight:"bold",fontSize:"var(--font-size-lg)",marginTop:"var(--space-2)"},children:['"',typeof r,'"']})]})]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:"A component is a function definition. An element is the plain object that JSX creates."})]})}function g(){const r=e.jsx(i,{name:"World"});s.createElement(i,{name:"World"});const n=o=>{if(!o||typeof o!="object")return String(o);const t=o,c=typeof t.type=="function"?t.type.name||"Anonymous":typeof t.type=="string"?`"${t.type}"`:String(t.type);return JSON.stringify({type:c,props:t.props||{},key:t.key??null},null,2)};return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)"},children:[e.jsxs("div",{children:[e.jsx("h4",{style:{marginBottom:"var(--space-2)"},children:"JSX syntax"}),e.jsx("pre",{style:{background:"transparent",fontSize:"var(--font-size-sm)"},children:e.jsx("code",{children:'<Greeting name="World" />'})})]}),e.jsxs("div",{children:[e.jsx("h4",{style:{marginBottom:"var(--space-2)"},children:"createElement syntax"}),e.jsx("pre",{style:{background:"transparent",fontSize:"var(--font-size-sm)"},children:e.jsx("code",{children:'createElement(Greeting, { name: "World" })'})})]})]}),e.jsxs("div",{style:{marginTop:"var(--space-4)"},children:[e.jsx("h4",{style:{marginBottom:"var(--space-2)"},children:"The resulting element object:"}),e.jsx("pre",{style:{background:"transparent",fontSize:"var(--font-size-sm)",overflow:"auto"},children:e.jsx("code",{children:n(r)})})]}),e.jsxs("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:["Both produce the same object: ",e.jsx("code",{children:"{ type, props, key, ref }"}),". JSX is just syntactic sugar for createElement."]})]})}function u(){const[r,n]=s.useState(0),[o]=s.useState(()=>e.jsx(a,{label:"Stored element (useState)"}));return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{marginBottom:"var(--space-3)"},children:"Click the button to trigger parent re-renders. Watch how the stored element keeps its render count while the inline element increments each time."}),e.jsxs("button",{onClick:()=>n(t=>t+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:["Trigger parent re-render (count: ",r,")"]}),o,e.jsx(a,{label:"Inline element (created each render)"}),e.jsx("div",{style:{marginTop:"var(--space-4)",padding:"var(--space-3)",background:"var(--color-info)",color:"white",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-sm)"},children:e.jsxs("p",{style:{color:"white"},children:[e.jsx("strong",{children:"Why?"})," When you store an element in state, React sees the same object reference on each render and skips reconciling its subtree. The inline element creates a new object each render, so React must re-render it."]})})]})}function b(){return e.jsx(l,{title:"Elements vs Components",playgroundVariants:p,sourceCode:d,children:e.jsxs("div",{children:[e.jsx("p",{children:"Understanding the difference between React elements and React components is fundamental. An element is the object that JSX creates. A component is the function (or class) that returns elements."}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What is a React Element?"}),e.jsxs("p",{children:["A React element is a ",e.jsx("strong",{children:"plain JavaScript object"})," that describes what should appear on screen. It has a ",e.jsx("code",{children:"type"}),", ",e.jsx("code",{children:"props"}),", and a ",e.jsx("code",{children:"key"}),". Elements are cheap to create and are immutable -- once created, you cannot change their children or attributes."]}),e.jsx("pre",{children:e.jsx("code",{children:`// A React element is just an object like this:
{
  type: 'div',           // or a component function/class
  props: {
    className: 'card',
    children: 'Hello'
  },
  key: null,
  ref: null
}

// JSX creates elements:
const el = <div className="card">Hello</div>

// Which compiles to:
const el = React.createElement('div', { className: 'card' }, 'Hello')`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What is a Component?"}),e.jsxs("p",{children:["A component is a ",e.jsx("strong",{children:"function"})," (or class) that accepts props and returns React elements. It is the ",e.jsx("em",{children:"blueprint"})," or ",e.jsx("em",{children:"template"})," for creating elements."]}),e.jsx("pre",{children:e.jsx("code",{children:`// This is a component (a function):
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>
}

// This is an element (an object created by JSX):
const element = <Greeting name="World" />

// Writing <Greeting /> does NOT call the function.
// It creates an element: { type: Greeting, props: { name: "World" } }
// React calls the function later during rendering.`})}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Key Distinction:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Component"})," = the function definition (",e.jsxs("code",{children:["function Greeting() ","{...}"]}),")"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Element"})," = the object JSX produces (",e.jsx("code",{children:"<Greeting />"})," becomes ",e.jsx("code",{children:"{ type: Greeting, props: {} }"}),")"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Instance"})," = what React creates internally when it renders the element"]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Demo: typeof Comparison"}),e.jsxs("p",{children:["See the difference at runtime. A component is a ",e.jsx("code",{children:"function"}),", while the element it produces is an ",e.jsx("code",{children:"object"}),"."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Demo:"}),e.jsx(m,{})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"JSX Compiles to createElement"}),e.jsxs("p",{children:["JSX is not magic -- it is syntactic sugar that compiles to ",e.jsx("code",{children:"React.createElement()"})," calls. Both produce the same element object."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Demo: createElement Output"}),e.jsx(g,{})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`// These are equivalent:
const a = <Greeting name="World" />
const b = createElement(Greeting, { name: "World" })

// Both produce:
// { type: Greeting, props: { name: "World" }, key: null, ref: null }

// For host elements (HTML tags):
const c = <div id="box">Hi</div>
const d = createElement('div', { id: 'box' }, 'Hi')
// { type: "div", props: { id: "box", children: "Hi" }, key: null, ref: null }`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Why This Matters: Element Identity and Re-rendering"}),e.jsxs("p",{children:["React uses ",e.jsx("strong",{children:"element identity"})," (reference equality) during reconciliation. If the same element object is returned across renders, React skips reconciling that subtree. This is the principle behind patterns like storing elements in state or using ",e.jsx("code",{children:"children"})," prop lifting."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Demo: Stored vs Inline Elements"}),e.jsx(u,{})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function Parent() {
  const [count, setCount] = useState(0)

  // Created once, same reference every render
  const [stored] = useState(() => <ExpensiveChild />)

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>Re-render</button>

      {/* Same reference -> React skips reconciling */}
      {stored}

      {/* New reference each render -> React must reconcile */}
      <ExpensiveChild />
    </div>
  )
}`})}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Practical Application:"}),e.jsx("p",{style:{color:"white",marginBottom:"var(--space-2)"},children:'This is the same principle behind the "children as props" optimization pattern:'}),e.jsx("pre",{style:{background:"transparent"},children:e.jsx("code",{style:{color:"white"},children:`// The children element is created by the PARENT of
// ColorProvider, so it keeps the same reference when
// ColorProvider re-renders:
function ColorProvider({ children }) {
  const [color, setColor] = useState('red')
  return (
    <ColorContext.Provider value={color}>
      {children}  {/* same reference, not re-rendered */}
    </ColorContext.Provider>
  )
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Common Misconceptions"}),e.jsxs("div",{style:{background:"var(--color-error)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Misconceptions to avoid:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:'"JSX calls the component function"'})," -- No. JSX creates an element object. React calls the function during rendering."]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:'"Elements and components are the same thing"'})," -- No. A component is a function/class. An element is the lightweight object describing what to render."]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:'"Creating elements is expensive"'})," -- No. Elements are plain objects. Creating them is very cheap. Rendering (calling the component function) is the potentially expensive part."]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:'"Calling a component directly is the same as JSX"'})," -- No. ",e.jsx("code",{children:"Greeting()"})," calls the function and returns the output elements immediately. ",e.jsx("code",{children:"<Greeting />"})," creates an element that React manages with its own lifecycle and state."]})]})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`// WRONG: calling component directly (no hooks, no lifecycle)
function Parent() {
  return <div>{Greeting({ name: 'World' })}</div>
}

// CORRECT: creating an element (React manages it)
function Parent() {
  return <div><Greeting name="World" /></div>
}

// The direct call returns elements immediately,
// but React cannot track state or effects for it.
// It becomes part of the Parent's render, not its own component.`})})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsxs("li",{children:["A ",e.jsx("strong",{children:"component"})," is a function (or class) that returns elements -- it is the template."]}),e.jsxs("li",{children:["A ",e.jsx("strong",{children:"React element"})," is a plain object (",e.jsx("code",{children:"{ type, props, key }"}),") -- it is the description of what to render."]}),e.jsxs("li",{children:["JSX (",e.jsx("code",{children:"<Comp />"}),") compiles to ",e.jsx("code",{children:"createElement(Comp, props)"})," -- it creates an element, it does not call the function."]}),e.jsx("li",{children:"React calls your component function during rendering, not at JSX evaluation time."}),e.jsx("li",{children:"Element identity matters for performance: same reference means React can skip re-reconciling that subtree."}),e.jsx("li",{children:"Never call components as functions directly -- let React manage them through elements."})]})]})]})})}export{b as default,p as playgroundVariants};
//# sourceMappingURL=ElementVsComponent-C3k1SNDP.js.map
