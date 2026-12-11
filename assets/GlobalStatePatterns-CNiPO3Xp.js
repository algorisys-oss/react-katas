import{j as e}from"./react-vendor-olMRkPl8.js";import{L as t}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const r=`import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundConfig } from '@components/playground'\r
import sourceCode from './GlobalStatePatterns.tsx?raw'\r
\r
export const playgroundConfig: PlaygroundConfig = {\r
    files: [\r
        {\r
            name: 'App.tsx',\r
            language: 'tsx',\r
            code: \`import { useSyncExternalStore } from 'react'\r
\r
type Listener = () => void\r
\r
function createStore<T>(initialState: T) {\r
    let state = initialState\r
    const listeners = new Set<Listener>()\r
\r
    return {\r
        getSnapshot: () => state,\r
        subscribe: (listener: Listener) => {\r
            listeners.add(listener)\r
            return () => listeners.delete(listener)\r
        },\r
        setState: (updater: (prev: T) => T) => {\r
            state = updater(state)\r
            listeners.forEach((l) => l())\r
        },\r
    }\r
}\r
\r
// Shared counter store\r
const counterStore = createStore({ count: 0 })\r
\r
function useCounterStore() {\r
    const state = useSyncExternalStore(\r
        counterStore.subscribe,\r
        counterStore.getSnapshot\r
    )\r
    return { ...state, setState: counterStore.setState }\r
}\r
\r
function CounterA() {\r
    const { count, setState } = useCounterStore()\r
\r
    return (\r
        <div style={{\r
            padding: 16,\r
            background: '#dbeafe',\r
            borderRadius: 8,\r
            marginBottom: 12,\r
        }}>\r
            <h3>Component A</h3>\r
            <p style={{ fontSize: 32, fontWeight: 'bold', margin: '8px 0' }}>{count}</p>\r
            <div style={{ display: 'flex', gap: 8 }}>\r
                <button onClick={() => setState((s) => ({ count: s.count + 1 }))}>+1</button>\r
                <button onClick={() => setState((s) => ({ count: s.count - 1 }))}>-1</button>\r
            </div>\r
        </div>\r
    )\r
}\r
\r
function CounterB() {\r
    const { count, setState } = useCounterStore()\r
\r
    return (\r
        <div style={{\r
            padding: 16,\r
            background: '#fce7f3',\r
            borderRadius: 8,\r
            marginBottom: 12,\r
        }}>\r
            <h3>Component B</h3>\r
            <p style={{ fontSize: 32, fontWeight: 'bold', margin: '8px 0' }}>{count}</p>\r
            <div style={{ display: 'flex', gap: 8 }}>\r
                <button onClick={() => setState((s) => ({ count: s.count + 5 }))}>+5</button>\r
                <button onClick={() => setState((s) => ({ count: 0 }))}>Reset</button>\r
            </div>\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Shared External Store</h2>\r
            <p style={{ marginBottom: 16 }}>\r
                Both components share the same counter store via useSyncExternalStore.\r
                Updating from one component instantly reflects in the other.\r
            </p>\r
            <CounterA />\r
            <CounterB />\r
        </div>\r
    )\r
}\r
\`,\r
        },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 450,\r
}\r
\r
export default function GlobalStatePatterns() {\r
  return (\r
    <LessonLayout title="Global State Patterns" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>\r
      <div>\r
      <p>\r
        Explore different patterns for managing global state in React applications, from Context to\r
        modern state management libraries.\r
      </p>\r
\r
      {/* Section 1: When You Need Global State */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>When You Need Global State</h2>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Use Global State For:</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              User authentication status\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Theme preferences\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Shopping cart data\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Notification system\r
            </li>\r
            <li style={{ color: 'white' }}>Data shared across many components</li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Section 2: Context API */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Pattern 1: Context API</h2>\r
        <p>Built-in React solution for global state.</p>\r
\r
        <pre>\r
          <code>{\`// Good for:\r
// - Simple global state\r
// - Theme, auth, language\r
// - Small to medium apps\r
\r
const AppContext = createContext(null);\r
\r
function AppProvider({ children }) {\r
  const [state, setState] = useState(initialState);\r
  return (\r
    <AppContext.Provider value={{ state, setState }}>\r
      {children}\r
    </AppContext.Provider>\r
  );\r
}\`}</code>\r
        </pre>\r
\r
        <div style={{ marginTop: 'var(--space-3)', padding: 'var(--space-3)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>\r
          <p><strong>Pros:</strong> Built-in, no dependencies, simple</p>\r
          <p><strong>Cons:</strong> Performance issues with large state, no devtools</p>\r
        </div>\r
      </section>\r
\r
      {/* Section 3: Zustand */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Pattern 2: Zustand</h2>\r
        <p>Lightweight state management with hooks.</p>\r
\r
        <pre>\r
          <code>{\`import create from 'zustand';\r
\r
// Good for:\r
// - Medium to large apps\r
// - Need devtools\r
// - Want simplicity\r
\r
const useStore = create((set) => ({\r
  count: 0,\r
  increment: () => set((state) => ({ count: state.count + 1 })),\r
}));\r
\r
function Component() {\r
  const count = useStore((state) => state.count);\r
  const increment = useStore((state) => state.increment);\r
  return <button onClick={increment}>{count}</button>;\r
}\`}</code>\r
        </pre>\r
\r
        <div style={{ marginTop: 'var(--space-3)', padding: 'var(--space-3)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>\r
          <p><strong>Pros:</strong> Simple API, great performance, devtools, small bundle</p>\r
          <p><strong>Cons:</strong> External dependency</p>\r
        </div>\r
      </section>\r
\r
      {/* Section 4: Jotai */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Pattern 3: Jotai</h2>\r
        <p>Atomic state management inspired by Recoil.</p>\r
\r
        <pre>\r
          <code>{\`import { atom, useAtom } from 'jotai';\r
\r
// Good for:\r
// - Atomic state updates\r
// - Derived state\r
// - Complex dependencies\r
\r
const countAtom = atom(0);\r
\r
function Component() {\r
  const [count, setCount] = useAtom(countAtom);\r
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;\r
}\`}</code>\r
        </pre>\r
\r
        <div style={{ marginTop: 'var(--space-3)', padding: 'var(--space-3)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>\r
          <p><strong>Pros:</strong> Atomic updates, great TypeScript support, flexible</p>\r
          <p><strong>Cons:</strong> Learning curve, external dependency</p>\r
        </div>\r
      </section>\r
\r
      {/* Section 5: Redux Toolkit */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Pattern 4: Redux Toolkit</h2>\r
        <p>Modern Redux with less boilerplate.</p>\r
\r
        <pre>\r
          <code>{\`import { createSlice, configureStore } from '@reduxjs/toolkit';\r
\r
// Good for:\r
// - Large enterprise apps\r
// - Need time-travel debugging\r
// - Complex state logic\r
\r
const counterSlice = createSlice({\r
  name: 'counter',\r
  initialState: { value: 0 },\r
  reducers: {\r
    increment: (state) => { state.value += 1; },\r
  },\r
});\r
\r
const store = configureStore({\r
  reducer: { counter: counterSlice.reducer },\r
});\`}</code>\r
        </pre>\r
\r
        <div style={{ marginTop: 'var(--space-3)', padding: 'var(--space-3)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>\r
          <p><strong>Pros:</strong> Powerful devtools, middleware, established ecosystem</p>\r
          <p><strong>Cons:</strong> Larger bundle, more boilerplate</p>\r
        </div>\r
      </section>\r
\r
      {/* Section 6: Comparison */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Which One to Choose?</h2>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Recommendations:</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Small apps:</strong> Context API\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Medium apps:</strong> Zustand or Jotai\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Large apps:</strong> Redux Toolkit\r
            </li>\r
            <li style={{ color: 'white' }}>\r
              <strong>Start simple:</strong> Use Context, upgrade when needed\r
            </li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Key Takeaways */}\r
      <section>\r
        <h2>Key Takeaways</h2>\r
        <ul>\r
          <li>Context API is built-in and great for simple cases</li>\r
          <li>Zustand offers simplicity with better performance</li>\r
          <li>Jotai provides atomic state management</li>\r
          <li>Redux Toolkit for large, complex applications</li>\r
          <li>Start simple, add complexity when needed</li>\r
          <li>Consider bundle size and learning curve</li>\r
        </ul>\r
      </section>\r
      </div>\r
    </LessonLayout>\r
  )\r
}\r
`,n={files:[{name:"App.tsx",language:"tsx",code:`import { useSyncExternalStore } from 'react'

type Listener = () => void

function createStore<T>(initialState: T) {
    let state = initialState
    const listeners = new Set<Listener>()

    return {
        getSnapshot: () => state,
        subscribe: (listener: Listener) => {
            listeners.add(listener)
            return () => listeners.delete(listener)
        },
        setState: (updater: (prev: T) => T) => {
            state = updater(state)
            listeners.forEach((l) => l())
        },
    }
}

// Shared counter store
const counterStore = createStore({ count: 0 })

function useCounterStore() {
    const state = useSyncExternalStore(
        counterStore.subscribe,
        counterStore.getSnapshot
    )
    return { ...state, setState: counterStore.setState }
}

function CounterA() {
    const { count, setState } = useCounterStore()

    return (
        <div style={{
            padding: 16,
            background: '#dbeafe',
            borderRadius: 8,
            marginBottom: 12,
        }}>
            <h3>Component A</h3>
            <p style={{ fontSize: 32, fontWeight: 'bold', margin: '8px 0' }}>{count}</p>
            <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => setState((s) => ({ count: s.count + 1 }))}>+1</button>
                <button onClick={() => setState((s) => ({ count: s.count - 1 }))}>-1</button>
            </div>
        </div>
    )
}

function CounterB() {
    const { count, setState } = useCounterStore()

    return (
        <div style={{
            padding: 16,
            background: '#fce7f3',
            borderRadius: 8,
            marginBottom: 12,
        }}>
            <h3>Component B</h3>
            <p style={{ fontSize: 32, fontWeight: 'bold', margin: '8px 0' }}>{count}</p>
            <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => setState((s) => ({ count: s.count + 5 }))}>+5</button>
                <button onClick={() => setState((s) => ({ count: 0 }))}>Reset</button>
            </div>
        </div>
    )
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Shared External Store</h2>
            <p style={{ marginBottom: 16 }}>
                Both components share the same counter store via useSyncExternalStore.
                Updating from one component instantly reflects in the other.
            </p>
            <CounterA />
            <CounterB />
        </div>
    )
}
`}],entryFile:"App.tsx",height:450};function c(){return e.jsx(t,{title:"Global State Patterns",playgroundConfig:n,sourceCode:r,children:e.jsxs("div",{children:[e.jsx("p",{children:"Explore different patterns for managing global state in React applications, from Context to modern state management libraries."}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"When You Need Global State"}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Use Global State For:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"User authentication status"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Theme preferences"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Shopping cart data"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Notification system"}),e.jsx("li",{style:{color:"white"},children:"Data shared across many components"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Pattern 1: Context API"}),e.jsx("p",{children:"Built-in React solution for global state."}),e.jsx("pre",{children:e.jsx("code",{children:`// Good for:
// - Simple global state
// - Theme, auth, language
// - Small to medium apps

const AppContext = createContext(null);

function AppProvider({ children }) {
  const [state, setState] = useState(initialState);
  return (
    <AppContext.Provider value={{ state, setState }}>
      {children}
    </AppContext.Provider>
  );
}`})}),e.jsxs("div",{style:{marginTop:"var(--space-3)",padding:"var(--space-3)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Pros:"})," Built-in, no dependencies, simple"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Cons:"})," Performance issues with large state, no devtools"]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Pattern 2: Zustand"}),e.jsx("p",{children:"Lightweight state management with hooks."}),e.jsx("pre",{children:e.jsx("code",{children:`import create from 'zustand';

// Good for:
// - Medium to large apps
// - Need devtools
// - Want simplicity

const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));

function Component() {
  const count = useStore((state) => state.count);
  const increment = useStore((state) => state.increment);
  return <button onClick={increment}>{count}</button>;
}`})}),e.jsxs("div",{style:{marginTop:"var(--space-3)",padding:"var(--space-3)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Pros:"})," Simple API, great performance, devtools, small bundle"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Cons:"})," External dependency"]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Pattern 3: Jotai"}),e.jsx("p",{children:"Atomic state management inspired by Recoil."}),e.jsx("pre",{children:e.jsx("code",{children:`import { atom, useAtom } from 'jotai';

// Good for:
// - Atomic state updates
// - Derived state
// - Complex dependencies

const countAtom = atom(0);

function Component() {
  const [count, setCount] = useAtom(countAtom);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}`})}),e.jsxs("div",{style:{marginTop:"var(--space-3)",padding:"var(--space-3)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Pros:"})," Atomic updates, great TypeScript support, flexible"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Cons:"})," Learning curve, external dependency"]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Pattern 4: Redux Toolkit"}),e.jsx("p",{children:"Modern Redux with less boilerplate."}),e.jsx("pre",{children:e.jsx("code",{children:`import { createSlice, configureStore } from '@reduxjs/toolkit';

// Good for:
// - Large enterprise apps
// - Need time-travel debugging
// - Complex state logic

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1; },
  },
});

const store = configureStore({
  reducer: { counter: counterSlice.reducer },
});`})}),e.jsxs("div",{style:{marginTop:"var(--space-3)",padding:"var(--space-3)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Pros:"})," Powerful devtools, middleware, established ecosystem"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Cons:"})," Larger bundle, more boilerplate"]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Which One to Choose?"}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Recommendations:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Small apps:"})," Context API"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Medium apps:"})," Zustand or Jotai"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Large apps:"})," Redux Toolkit"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Start simple:"})," Use Context, upgrade when needed"]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Context API is built-in and great for simple cases"}),e.jsx("li",{children:"Zustand offers simplicity with better performance"}),e.jsx("li",{children:"Jotai provides atomic state management"}),e.jsx("li",{children:"Redux Toolkit for large, complex applications"}),e.jsx("li",{children:"Start simple, add complexity when needed"}),e.jsx("li",{children:"Consider bundle size and learning curve"})]})]})]})})}export{c as default,n as playgroundConfig};
//# sourceMappingURL=GlobalStatePatterns-CNiPO3Xp.js.map
