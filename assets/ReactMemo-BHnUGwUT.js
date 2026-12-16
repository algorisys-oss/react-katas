import{j as e,r}from"./react-vendor-olMRkPl8.js";import{L as c}from"./lesson-layout-C1b7roRx.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";const l=`import { useState, memo, useRef } from 'react'
import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundVariant } from '@components/playground'

import sourceCode from './ReactMemo.tsx?raw'

const SHARED_PREAMBLE = \`// Watch the "Renders" counter on Item.
// Click "Bump parent" — does Item re-render even though its prop didn't change?\`

export const playgroundVariants: PlaygroundVariant[] = [
  {
    id: 'without-memo',
    label: 'Before — no memo',
    description:
      'Click "Bump parent". Item\\'s render counter climbs even though its props are unchanged — every parent state update re-renders the child by default.',
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState, useRef } from 'react'

\${SHARED_PREAMBLE}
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
\`,
      },
    ],
    entryFile: 'App.tsx',
    height: 360,
  },
  {
    id: 'with-memo',
    label: 'After — wrapped in memo',
    description:
      'Same component, wrapped with memo(). Now bumping the parent leaves Item alone — it only re-renders when its props are referentially different.',
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState, useRef, memo } from 'react'

\${SHARED_PREAMBLE}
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
\`,
      },
    ],
    entryFile: 'App.tsx',
    height: 360,
  },
]

export default function ReactMemoLesson() {
  return (
    <LessonLayout title="React.memo" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>
      <p>
        <code>React.memo</code> is a higher-order component that prevents re-renders when props
        haven't changed. In React 19, it's less critical due to automatic optimizations, but still
        useful for expensive components.
      </p>

      {/* Section 1: What is React.memo */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>What is React.memo?</h2>
        <p>
          <code>React.memo</code> memoizes a component, re-rendering only when props change.
        </p>

        <pre>
          <code>{\`// Without memo
    function ExpensiveComponent({ data }) {
    return <div>{data}</div>;
    }

    // With memo
    const ExpensiveComponent = memo(function ExpensiveComponent({ data }) {
    return <div>{data}</div>;
    });

    // Component only re-renders if 'data' prop changes\`}</code>
        </pre>

        <div
          style={{
            background: 'var(--color-info)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <p style={{ color: 'white', fontWeight: 'bold' }}>When to Use React.memo:</p>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Component renders often with same props
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Expensive rendering logic
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Large lists with many items
            </li>
            <li style={{ color: 'white' }}>After profiling shows it helps</li>
          </ul>
        </div>
      </section>

      {/* Section 2: Basic Example */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Basic Example</h2>
        <p>Compare component with and without memo.</p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Interactive Demo:</h3>
          <MemoComparison />
        </div>
      </section>

      {/* Section 3: Custom Comparison */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Custom Comparison Function</h2>
        <p>
          Provide a custom comparison function for complex prop comparisons.
        </p>

        <pre>
          <code>{\`const MemoizedComponent = memo(
    function Component({ user, settings }) {
        return <div>{user.name}</div>;
    },
    (prevProps, nextProps) => {
        // Return true if props are equal (skip re-render)
        // Return false if props changed (re-render)
        return prevProps.user.id === nextProps.user.id;
    }
    );\`}</code>
        </pre>
      </section>

      {/* Section 4: Pitfalls */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Common Pitfalls</h2>

        <div
          style={{
            background: 'var(--color-error)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Breaks memo:</h3>
          <pre style={{ background: 'transparent' }}>
            <code style={{ color: 'white' }}>{\`// New object/array every render
    <MemoComponent data={{ value: 1 }} />
    <MemoComponent items={[1, 2, 3]} />
    <MemoComponent onClick={() => {}} />

    // These create new references, breaking memo!\`}</code>
          </pre>
        </div>

        <div
          style={{
            background: 'var(--color-success)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Works with memo:</h3>
          <pre style={{ background: 'transparent' }}>
            <code style={{ color: 'white' }}>{\`// Stable references
    const data = useMemo(() => ({ value: 1 }), []);
    const items = useMemo(() => [1, 2, 3], []);
    const handleClick = useCallback(() => {}, []);

    <MemoComponent data={data} />
    <MemoComponent items={items} />
    <MemoComponent onClick={handleClick} />\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 5: Under the Hood - Shallow Comparison */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Under the Hood: Shallow Comparison</h2>
        <p>
          React.memo uses <strong>shallow comparison</strong> (<code>Object.is</code>) to check if props have changed. It does NOT dig deep into objects.
        </p>

        <div
          style={{
            background: 'var(--bg-tertiary)',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ marginBottom: 'var(--space-3)' }}>How Shallow Compare Actually Works</h3>
          <pre>
            <code>{\`// Simplified implementation of what React does:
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
    }\`}</code>
          </pre>
          <p style={{ marginTop: 'var(--space-2)', fontStyle: 'italic', fontSize: 'var(--font-size-sm)' }}>
            This is why <code>{\`{a: 1} === {a: 1}\`}</code> is false in JavaScript, and why <code>memo</code> re-renders if you pass a new object!
          </p>
        </div>
      </section>

      {/* Key Takeaways */}
      <section>
        <h2>Key Takeaways</h2>
        <ul>
          <li>
            <code>React.memo</code> prevents re-renders when props are unchanged
          </li>
          <li>Use for expensive components that render often</li>
          <li>Shallow comparison by default - compares prop references</li>
          <li>Custom comparison for complex props</li>
          <li>Breaks with new object/array/function references</li>
          <li>Combine with useMemo/useCallback for stable props</li>
          <li>In React 19, try composition first!</li>
        </ul>
      </section>
    </LessonLayout>
  )
}

// Demo components

function MemoComparison() {
  const [count, setCount] = useState(0)
  const [value, setValue] = useState(0)

  return (
    <div
      style={{
        padding: 'var(--space-4)',
        background: 'var(--bg-tertiary)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <p>
        <strong>Parent Count:</strong> {count}
      </p>
      <p>
        <strong>Value:</strong> {value}
      </p>

      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
        <button
          onClick={() => setCount(c => c + 1)}
          style={{
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--color-primary-500)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
          }}
        >
          Increment Count
        </button>
        <button
          onClick={() => setValue(value + 1)}
          style={{
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--color-accent-500)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
          }}
        >
          Increment Value
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
        <div>
          <h4>Without memo:</h4>
          <WithoutMemo value={value} />
        </div>
        <div>
          <h4>With memo:</h4>
          <WithMemo value={value} />
        </div>
      </div>

      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>
        Check console: Without memo re-renders on every parent update. With memo only re-renders when value changes.
      </p>
    </div>
  )
}

function WithoutMemo({ value }: { value: number }) {
  const renderCount = useRef(0)
  renderCount.current += 1

  return (
    <div
      style={{
        padding: 'var(--space-3)',
        background: 'var(--color-error)',
        color: 'white',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <p style={{ color: 'white' }}>Value: {value}</p>
      <p style={{ color: 'white' }}>Renders: {renderCount.current}</p>
    </div>
  )
}

const WithMemo = memo(function WithMemo({ value }: { value: number }) {
  const renderCount = useRef(0)
  renderCount.current += 1

  return (
    <div
      style={{
        padding: 'var(--space-3)',
        background: 'var(--color-success)',
        color: 'white',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <p style={{ color: 'white' }}>Value: {value}</p>
      <p style={{ color: 'white' }}>Renders: {renderCount.current}</p>
    </div>
  )
})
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
    }`})}),e.jsxs("p",{style:{marginTop:"var(--space-2)",fontStyle:"italic",fontSize:"var(--font-size-sm)"},children:["This is why ",e.jsx("code",{children:"{a: 1} === {a: 1}"})," is false in JavaScript, and why ",e.jsx("code",{children:"memo"})," re-renders if you pass a new object!"]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("code",{children:"React.memo"})," prevents re-renders when props are unchanged"]}),e.jsx("li",{children:"Use for expensive components that render often"}),e.jsx("li",{children:"Shallow comparison by default - compares prop references"}),e.jsx("li",{children:"Custom comparison for complex props"}),e.jsx("li",{children:"Breaks with new object/array/function references"}),e.jsx("li",{children:"Combine with useMemo/useCallback for stable props"}),e.jsx("li",{children:"In React 19, try composition first!"})]})]})]})}function p(){const[o,t]=r.useState(0),[n,a]=r.useState(0);return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Parent Count:"})," ",o]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Value:"})," ",n]}),e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-4)"},children:[e.jsx("button",{onClick:()=>t(i=>i+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Increment Count"}),e.jsx("button",{onClick:()=>a(n+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Increment Value"})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)"},children:[e.jsxs("div",{children:[e.jsx("h4",{children:"Without memo:"}),e.jsx(u,{value:n})]}),e.jsxs("div",{children:[e.jsx("h4",{children:"With memo:"}),e.jsx(m,{value:n})]})]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:"Check console: Without memo re-renders on every parent update. With memo only re-renders when value changes."})]})}function u({value:o}){const t=r.useRef(0);return t.current+=1,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-error)",color:"white",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{style:{color:"white"},children:["Value: ",o]}),e.jsxs("p",{style:{color:"white"},children:["Renders: ",t.current]})]})}const m=r.memo(function({value:t}){const n=r.useRef(0);return n.current+=1,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{style:{color:"white"},children:["Value: ",t]}),e.jsxs("p",{style:{color:"white"},children:["Renders: ",n.current]})]})});export{f as default,d as playgroundVariants};
//# sourceMappingURL=ReactMemo-BHnUGwUT.js.map
