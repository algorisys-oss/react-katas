import{j as e,r as t}from"./react-vendor-olMRkPl8.js";import{L as c}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const l=`import { useState, memo, useRef } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
\r
import sourceCode from './ReactMemo.tsx?raw'\r
\r
const SHARED_PREAMBLE = \`// Watch the "Renders" counter on Item.\r
// Click "Bump parent" — does Item re-render even though its prop didn't change?\`\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
  {\r
    id: 'without-memo',\r
    label: 'Before — no memo',\r
    description:\r
      'Click "Bump parent". Item\\'s render counter climbs even though its props are unchanged — every parent state update re-renders the child by default.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useRef } from 'react'\r
\r
\${SHARED_PREAMBLE}\r
function Item({ value }: { value: number }) {\r
  const renders = useRef(0)\r
  renders.current += 1\r
  return (\r
    <div style={{ padding: 12, background: '#fed7d7', borderRadius: 6 }}>\r
      <strong>Item value: {value}</strong>\r
      <div>Renders: {renders.current}</div>\r
    </div>\r
  )\r
}\r
\r
export default function App() {\r
  const [parentCount, setParentCount] = useState(0)\r
  const [itemValue, setItemValue] = useState(0)\r
\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>Without React.memo</h2>\r
      <p>Parent count: {parentCount} · Item value: {itemValue}</p>\r
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>\r
        <button onClick={() => setParentCount(c => c + 1)}>Bump parent</button>\r
        <button onClick={() => setItemValue(v => v + 1)}>Bump item value</button>\r
      </div>\r
      <Item value={itemValue} />\r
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
    id: 'with-memo',\r
    label: 'After — wrapped in memo',\r
    description:\r
      'Same component, wrapped with memo(). Now bumping the parent leaves Item alone — it only re-renders when its props are referentially different.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState, useRef, memo } from 'react'\r
\r
\${SHARED_PREAMBLE}\r
const Item = memo(function Item({ value }: { value: number }) {\r
  const renders = useRef(0)\r
  renders.current += 1\r
  return (\r
    <div style={{ padding: 12, background: '#c6f6d5', borderRadius: 6 }}>\r
      <strong>Item value: {value}</strong>\r
      <div>Renders: {renders.current}</div>\r
    </div>\r
  )\r
})\r
\r
export default function App() {\r
  const [parentCount, setParentCount] = useState(0)\r
  const [itemValue, setItemValue] = useState(0)\r
\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>With React.memo</h2>\r
      <p>Parent count: {parentCount} · Item value: {itemValue}</p>\r
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>\r
        <button onClick={() => setParentCount(c => c + 1)}>Bump parent</button>\r
        <button onClick={() => setItemValue(v => v + 1)}>Bump item value</button>\r
      </div>\r
      <Item value={itemValue} />\r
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
export default function ReactMemoLesson() {\r
  return (\r
    <LessonLayout title="React.memo" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <p>\r
        <code>React.memo</code> is a higher-order component that prevents re-renders when props\r
        haven't changed. In React 19, it's less critical due to automatic optimizations, but still\r
        useful for expensive components.\r
      </p>\r
\r
      {/* Section 1: What is React.memo */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>What is React.memo?</h2>\r
        <p>\r
          <code>React.memo</code> memoizes a component, re-rendering only when props change.\r
        </p>\r
\r
        <pre>\r
          <code>{\`// Without memo\r
    function ExpensiveComponent({ data }) {\r
    return <div>{data}</div>;\r
    }\r
\r
    // With memo\r
    const ExpensiveComponent = memo(function ExpensiveComponent({ data }) {\r
    return <div>{data}</div>;\r
    });\r
\r
    // Component only re-renders if 'data' prop changes\`}</code>\r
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
          <p style={{ color: 'white', fontWeight: 'bold' }}>When to Use React.memo:</p>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Component renders often with same props\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Expensive rendering logic\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Large lists with many items\r
            </li>\r
            <li style={{ color: 'white' }}>After profiling shows it helps</li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Section 2: Basic Example */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Basic Example</h2>\r
        <p>Compare component with and without memo.</p>\r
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
          <MemoComparison />\r
        </div>\r
      </section>\r
\r
      {/* Section 3: Custom Comparison */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Custom Comparison Function</h2>\r
        <p>\r
          Provide a custom comparison function for complex prop comparisons.\r
        </p>\r
\r
        <pre>\r
          <code>{\`const MemoizedComponent = memo(\r
    function Component({ user, settings }) {\r
        return <div>{user.name}</div>;\r
    },\r
    (prevProps, nextProps) => {\r
        // Return true if props are equal (skip re-render)\r
        // Return false if props changed (re-render)\r
        return prevProps.user.id === nextProps.user.id;\r
    }\r
    );\`}</code>\r
        </pre>\r
      </section>\r
\r
      {/* Section 4: Pitfalls */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Common Pitfalls</h2>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Breaks memo:</h3>\r
          <pre style={{ background: 'transparent' }}>\r
            <code style={{ color: 'white' }}>{\`// New object/array every render\r
    <MemoComponent data={{ value: 1 }} />\r
    <MemoComponent items={[1, 2, 3]} />\r
    <MemoComponent onClick={() => {}} />\r
\r
    // These create new references, breaking memo!\`}</code>\r
          </pre>\r
        </div>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Works with memo:</h3>\r
          <pre style={{ background: 'transparent' }}>\r
            <code style={{ color: 'white' }}>{\`// Stable references\r
    const data = useMemo(() => ({ value: 1 }), []);\r
    const items = useMemo(() => [1, 2, 3], []);\r
    const handleClick = useCallback(() => {}, []);\r
\r
    <MemoComponent data={data} />\r
    <MemoComponent items={items} />\r
    <MemoComponent onClick={handleClick} />\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 5: Under the Hood - Shallow Comparison */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Under the Hood: Shallow Comparison</h2>\r
        <p>\r
          React.memo uses <strong>shallow comparison</strong> (<code>Object.is</code>) to check if props have changed. It does NOT dig deep into objects.\r
        </p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-tertiary)',\r
            padding: 'var(--space-4)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3 style={{ marginBottom: 'var(--space-3)' }}>How Shallow Compare Actually Works</h3>\r
          <pre>\r
            <code>{\`// Simplified implementation of what React does:\r
    function shallowEqual(objA, objB) {\r
    if (Object.is(objA, objB)) return true;\r
\r
    if (typeof objA !== 'object' || objA === null ||\r
        typeof objB !== 'object' || objB === null) {\r
        return false;\r
    }\r
\r
    const keysA = Object.keys(objA);\r
    const keysB = Object.keys(objB);\r
\r
    if (keysA.length !== keysB.length) return false;\r
\r
    // Only checks if the values of the keys are strictly equal\r
    for (let i = 0; i < keysA.length; i++) {\r
        if (!Object.prototype.hasOwnProperty.call(objB, keysA[i]) ||\r
            !Object.is(objA[keysA[i]], objB[keysA[i]])) {\r
        return false;\r
        }\r
    }\r
\r
    return true;\r
    }\`}</code>\r
          </pre>\r
          <p style={{ marginTop: 'var(--space-2)', fontStyle: 'italic', fontSize: 'var(--font-size-sm)' }}>\r
            This is why <code>{\`{a: 1} === {a: 1}\`}</code> is false in JavaScript, and why <code>memo</code> re-renders if you pass a new object!\r
          </p>\r
        </div>\r
      </section>\r
\r
      {/* Key Takeaways */}\r
      <section>\r
        <h2>Key Takeaways</h2>\r
        <ul>\r
          <li>\r
            <code>React.memo</code> prevents re-renders when props are unchanged\r
          </li>\r
          <li>Use for expensive components that render often</li>\r
          <li>Shallow comparison by default - compares prop references</li>\r
          <li>Custom comparison for complex props</li>\r
          <li>Breaks with new object/array/function references</li>\r
          <li>Combine with useMemo/useCallback for stable props</li>\r
          <li>In React 19, try composition first!</li>\r
        </ul>\r
      </section>\r
    </LessonLayout>\r
  )\r
}\r
\r
// Demo components\r
\r
function MemoComparison() {\r
  const [count, setCount] = useState(0)\r
  const [value, setValue] = useState(0)\r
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
        <strong>Parent Count:</strong> {count}\r
      </p>\r
      <p>\r
        <strong>Value:</strong> {value}\r
      </p>\r
\r
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>\r
        <button\r
          onClick={() => setCount(c => c + 1)}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: 'var(--color-primary-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          Increment Count\r
        </button>\r
        <button\r
          onClick={() => setValue(value + 1)}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: 'var(--color-accent-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          Increment Value\r
        </button>\r
      </div>\r
\r
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>\r
        <div>\r
          <h4>Without memo:</h4>\r
          <WithoutMemo value={value} />\r
        </div>\r
        <div>\r
          <h4>With memo:</h4>\r
          <WithMemo value={value} />\r
        </div>\r
      </div>\r
\r
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>\r
        Check console: Without memo re-renders on every parent update. With memo only re-renders when value changes.\r
      </p>\r
    </div>\r
  )\r
}\r
\r
function WithoutMemo({ value }: { value: number }) {\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-3)',\r
        background: 'var(--color-error)',\r
        color: 'white',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <p style={{ color: 'white' }}>Value: {value}</p>\r
      <p style={{ color: 'white' }}>Renders: {renderCount.current}</p>\r
    </div>\r
  )\r
}\r
\r
const WithMemo = memo(function WithMemo({ value }: { value: number }) {\r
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
      <p style={{ color: 'white' }}>Value: {value}</p>\r
      <p style={{ color: 'white' }}>Renders: {renderCount.current}</p>\r
    </div>\r
  )\r
})\r
`,s=`// Watch the "Renders" counter on Item.
// Click "Bump parent" — does Item re-render even though its prop didn't change?`,d=[{id:"without-memo",label:"Before — no memo",description:`Click "Bump parent". Item's render counter climbs even though its props are unchanged — every parent state update re-renders the child by default.`,files:[{name:"App.tsx",language:"tsx",code:`import { useState, useRef } from 'react'

${s}
function Item({ value }: { value: number }) {
  const renders = useRef(0)
  renders.current += 1
  return (
    <div style={{ padding: 12, background: '#fed7d7', borderRadius: 6 }}>
      <strong>Item value: {value}</strong>
      <div>Renders: {renders.current}</div>
    </div>
  )
}

export default function App() {
  const [parentCount, setParentCount] = useState(0)
  const [itemValue, setItemValue] = useState(0)

  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>Without React.memo</h2>
      <p>Parent count: {parentCount} · Item value: {itemValue}</p>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button onClick={() => setParentCount(c => c + 1)}>Bump parent</button>
        <button onClick={() => setItemValue(v => v + 1)}>Bump item value</button>
      </div>
      <Item value={itemValue} />
    </div>
  )
}
`}],entryFile:"App.tsx",height:360},{id:"with-memo",label:"After — wrapped in memo",description:"Same component, wrapped with memo(). Now bumping the parent leaves Item alone — it only re-renders when its props are referentially different.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, useRef, memo } from 'react'

${s}
const Item = memo(function Item({ value }: { value: number }) {
  const renders = useRef(0)
  renders.current += 1
  return (
    <div style={{ padding: 12, background: '#c6f6d5', borderRadius: 6 }}>
      <strong>Item value: {value}</strong>
      <div>Renders: {renders.current}</div>
    </div>
  )
})

export default function App() {
  const [parentCount, setParentCount] = useState(0)
  const [itemValue, setItemValue] = useState(0)

  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>With React.memo</h2>
      <p>Parent count: {parentCount} · Item value: {itemValue}</p>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button onClick={() => setParentCount(c => c + 1)}>Bump parent</button>
        <button onClick={() => setItemValue(v => v + 1)}>Bump item value</button>
      </div>
      <Item value={itemValue} />
    </div>
  )
}
`}],entryFile:"App.tsx",height:360}];function f(){return e.jsxs(c,{title:"React.memo",playgroundVariants:d,sourceCode:l,children:[e.jsxs("p",{children:[e.jsx("code",{children:"React.memo"})," is a higher-order component that prevents re-renders when props haven't changed. In React 19, it's less critical due to automatic optimizations, but still useful for expensive components."]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What is React.memo?"}),e.jsxs("p",{children:[e.jsx("code",{children:"React.memo"})," memoizes a component, re-rendering only when props change."]}),e.jsx("pre",{children:e.jsx("code",{children:`// Without memo
    function ExpensiveComponent({ data }) {
    return <div>{data}</div>;
    }

    // With memo
    const ExpensiveComponent = memo(function ExpensiveComponent({ data }) {
    return <div>{data}</div>;
    });

    // Component only re-renders if 'data' prop changes`})}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("p",{style:{color:"white",fontWeight:"bold"},children:"When to Use React.memo:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Component renders often with same props"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Expensive rendering logic"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Large lists with many items"}),e.jsx("li",{style:{color:"white"},children:"After profiling shows it helps"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Basic Example"}),e.jsx("p",{children:"Compare component with and without memo."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Demo:"}),e.jsx(p,{})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Custom Comparison Function"}),e.jsx("p",{children:"Provide a custom comparison function for complex prop comparisons."}),e.jsx("pre",{children:e.jsx("code",{children:`const MemoizedComponent = memo(
    function Component({ user, settings }) {
        return <div>{user.name}</div>;
    },
    (prevProps, nextProps) => {
        // Return true if props are equal (skip re-render)
        // Return false if props changed (re-render)
        return prevProps.user.id === nextProps.user.id;
    }
    );`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Common Pitfalls"}),e.jsxs("div",{style:{background:"var(--color-error)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Breaks memo:"}),e.jsx("pre",{style:{background:"transparent"},children:e.jsx("code",{style:{color:"white"},children:`// New object/array every render
    <MemoComponent data={{ value: 1 }} />
    <MemoComponent items={[1, 2, 3]} />
    <MemoComponent onClick={() => {}} />

    // These create new references, breaking memo!`})})]}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Works with memo:"}),e.jsx("pre",{style:{background:"transparent"},children:e.jsx("code",{style:{color:"white"},children:`// Stable references
    const data = useMemo(() => ({ value: 1 }), []);
    const items = useMemo(() => [1, 2, 3], []);
    const handleClick = useCallback(() => {}, []);

    <MemoComponent data={data} />
    <MemoComponent items={items} />
    <MemoComponent onClick={handleClick} />`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Under the Hood: Shallow Comparison"}),e.jsxs("p",{children:["React.memo uses ",e.jsx("strong",{children:"shallow comparison"})," (",e.jsx("code",{children:"Object.is"}),") to check if props have changed. It does NOT dig deep into objects."]}),e.jsxs("div",{style:{background:"var(--bg-tertiary)",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{marginBottom:"var(--space-3)"},children:"How Shallow Compare Actually Works"}),e.jsx("pre",{children:e.jsx("code",{children:`// Simplified implementation of what React does:
    function shallowEqual(objA, objB) {
    if (Object.is(objA, objB)) return true;

    if (typeof objA !== 'object' || objA === null ||
        typeof objB !== 'object' || objB === null) {
        return false;
    }

    const keysA = Object.keys(objA);
    const keysB = Object.keys(objB);

    if (keysA.length !== keysB.length) return false;

    // Only checks if the values of the keys are strictly equal
    for (let i = 0; i < keysA.length; i++) {
        if (!Object.prototype.hasOwnProperty.call(objB, keysA[i]) ||
            !Object.is(objA[keysA[i]], objB[keysA[i]])) {
        return false;
        }
    }

    return true;
    }`})}),e.jsxs("p",{style:{marginTop:"var(--space-2)",fontStyle:"italic",fontSize:"var(--font-size-sm)"},children:["This is why ",e.jsx("code",{children:"{a: 1} === {a: 1}"})," is false in JavaScript, and why ",e.jsx("code",{children:"memo"})," re-renders if you pass a new object!"]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("code",{children:"React.memo"})," prevents re-renders when props are unchanged"]}),e.jsx("li",{children:"Use for expensive components that render often"}),e.jsx("li",{children:"Shallow comparison by default - compares prop references"}),e.jsx("li",{children:"Custom comparison for complex props"}),e.jsx("li",{children:"Breaks with new object/array/function references"}),e.jsx("li",{children:"Combine with useMemo/useCallback for stable props"}),e.jsx("li",{children:"In React 19, try composition first!"})]})]})]})}function p(){const[o,n]=t.useState(0),[r,a]=t.useState(0);return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Parent Count:"})," ",o]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Value:"})," ",r]}),e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-4)"},children:[e.jsx("button",{onClick:()=>n(i=>i+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Increment Count"}),e.jsx("button",{onClick:()=>a(r+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Increment Value"})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)"},children:[e.jsxs("div",{children:[e.jsx("h4",{children:"Without memo:"}),e.jsx(u,{value:r})]}),e.jsxs("div",{children:[e.jsx("h4",{children:"With memo:"}),e.jsx(m,{value:r})]})]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:"Check console: Without memo re-renders on every parent update. With memo only re-renders when value changes."})]})}function u({value:o}){const n=t.useRef(0);return n.current+=1,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-error)",color:"white",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{style:{color:"white"},children:["Value: ",o]}),e.jsxs("p",{style:{color:"white"},children:["Renders: ",n.current]})]})}const m=t.memo(function({value:n}){const r=t.useRef(0);return r.current+=1,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{style:{color:"white"},children:["Value: ",n]}),e.jsxs("p",{style:{color:"white"},children:["Renders: ",r.current]})]})});export{f as default,d as playgroundVariants};
//# sourceMappingURL=ReactMemo-CzB2v44D.js.map
