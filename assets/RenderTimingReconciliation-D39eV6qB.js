import{j as e,r as n}from"./react-vendor-olMRkPl8.js";import{L as h}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const m=`import { useState, useRef, useEffect } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundConfig } from '@components/playground'\r
\r
import sourceCode from './RenderTimingReconciliation.tsx?raw'\r
\r
export const playgroundConfig: PlaygroundConfig = {\r
  files: [\r
    {\r
      name: 'App.tsx',\r
      language: 'tsx',\r
      code: \`import { useState, useRef } from 'react'\r
\r
let nextId = 4\r
\r
interface Item {\r
    id: number\r
    text: string\r
}\r
\r
function ListItem({ item }: { item: Item }) {\r
    const renderCount = useRef(0)\r
    renderCount.current += 1\r
\r
    return (\r
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: 8, background: 'var(--pg-card)', color: 'var(--pg-card-text)', borderRadius: 6, marginBottom: 4 }}>\r
            <span style={{ flex: 1 }}>{item.text}</span>\r
            <input\r
                type="text"\r
                placeholder="Type here..."\r
                style={{ padding: '4px 8px', border: '1px solid var(--pg-card-border)', borderRadius: 4, width: 140 }}\r
            />\r
            <span style={{ fontSize: 11, color: 'var(--pg-muted)' }}>Renders: {renderCount.current}</span>\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    const [useKeys, setUseKeys] = useState(true)\r
    const [items, setItems] = useState<Item[]>([\r
        { id: 1, text: 'Apple' },\r
        { id: 2, text: 'Banana' },\r
        { id: 3, text: 'Cherry' },\r
    ])\r
\r
    const addToTop = () => {\r
        setItems(prev => [{ id: nextId++, text: 'New Item ' + nextId }, ...prev])\r
    }\r
\r
    const shuffle = () => {\r
        setItems(prev => [...prev].sort(() => Math.random() - 0.5))\r
    }\r
\r
    const removeFirst = () => {\r
        setItems(prev => prev.slice(1))\r
    }\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Key Behavior Demo</h2>\r
            <p>Type something in each input, then shuffle or add items. Watch what happens to the input values.</p>\r
\r
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>\r
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', background: useKeys ? '#3b82f6' : '#ef4444', color: 'white', borderRadius: 6, cursor: 'pointer' }}>\r
                    <input type="checkbox" checked={useKeys} onChange={e => setUseKeys(e.target.checked)} />\r
                    {useKeys ? 'Using key={item.id}' : 'Using key={index}'}\r
                </label>\r
                <button onClick={addToTop} style={{ padding: '6px 12px', background: '#10b981', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}>\r
                    Add to Top\r
                </button>\r
                <button onClick={shuffle} style={{ padding: '6px 12px', background: '#f59e0b', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}>\r
                    Shuffle\r
                </button>\r
                <button onClick={removeFirst} style={{ padding: '6px 12px', background: '#ef4444', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}>\r
                    Remove First\r
                </button>\r
            </div>\r
\r
            <div>\r
                {items.map((item, index) => (\r
                    <ListItem\r
                        key={useKeys ? item.id : index}\r
                        item={item}\r
                    />\r
                ))}\r
            </div>\r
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
// --- Demo Components ---\r
\r
function RenderCounter({ label }: { label: string }) {\r
  const count = useRef(0)\r
  count.current += 1\r
\r
  return (\r
    <div\r
      style={{\r
        display: 'flex',\r
        justifyContent: 'space-between',\r
        alignItems: 'center',\r
        padding: 'var(--space-3)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
        marginBottom: 'var(--space-2)',\r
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
// --- Demo: When does React re-render? ---\r
\r
function RerenderTriggersDemo() {\r
  const [parentCount, setParentCount] = useState(0)\r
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
        Click the button to trigger a state change in the parent. Watch how both the parent and\r
        all children re-render, even though ChildB receives no props.\r
      </p>\r
\r
      <button\r
        onClick={() => setParentCount((c) => c + 1)}\r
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
        Update parent state (count: {parentCount})\r
      </button>\r
\r
      <RenderCounter label="Parent" />\r
      <div style={{ paddingLeft: 'var(--space-4)', borderLeft: '2px solid var(--border-color)' }}>\r
        <RenderCounter label="ChildA (receives parentCount prop)" />\r
        <RenderCounter label="ChildB (receives no props)" />\r
      </div>\r
\r
      <div\r
        style={{\r
          marginTop: 'var(--space-3)',\r
          padding: 'var(--space-3)',\r
          background: 'var(--color-warning)',\r
          color: 'white',\r
          borderRadius: 'var(--radius-md)',\r
          fontSize: 'var(--font-size-sm)',\r
        }}\r
      >\r
        <p style={{ color: 'white' }}>\r
          <strong>Note:</strong> When a parent re-renders, ALL children re-render by default --\r
          even if their props did not change. This is why React.memo and composition patterns exist.\r
        </p>\r
      </div>\r
    </div>\r
  )\r
}\r
\r
// --- Demo: Same type vs different type ---\r
\r
function ReconciliationDemo() {\r
  const [useDiv, setUseDiv] = useState(true)\r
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
        Toggle between a <code>&lt;div&gt;</code> and a <code>&lt;section&gt;</code>. When the element\r
        type changes, React unmounts the old tree and mounts a new one. Type something in the input,\r
        then toggle -- the input value is lost.\r
      </p>\r
\r
      <button\r
        onClick={() => setUseDiv((d) => !d)}\r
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
        Switch to {useDiv ? '<section>' : '<div>'}\r
      </button>\r
\r
      <div\r
        style={{\r
          padding: 'var(--space-3)',\r
          border: '2px solid',\r
          borderColor: useDiv ? 'var(--color-primary-500)' : 'var(--color-accent-500)',\r
          borderRadius: 'var(--radius-md)',\r
        }}\r
      >\r
        <p style={{ fontWeight: 'bold', marginBottom: 'var(--space-2)' }}>\r
          Current wrapper: <code>{useDiv ? '<div>' : '<section>'}</code>\r
        </p>\r
\r
        {useDiv ? (\r
          <div>\r
            <input\r
              type="text"\r
              placeholder="Type here, then toggle..."\r
              style={{\r
                padding: 'var(--space-2)',\r
                border: '1px solid var(--border-color)',\r
                borderRadius: 'var(--radius-md)',\r
                width: '100%',\r
              }}\r
            />\r
          </div>\r
        ) : (\r
          <section>\r
            <input\r
              type="text"\r
              placeholder="Type here, then toggle..."\r
              style={{\r
                padding: 'var(--space-2)',\r
                border: '1px solid var(--border-color)',\r
                borderRadius: 'var(--radius-md)',\r
                width: '100%',\r
              }}\r
            />\r
          </section>\r
        )}\r
      </div>\r
\r
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>\r
        Different type = unmount + mount. Same type = update props in place.\r
      </p>\r
    </div>\r
  )\r
}\r
\r
// --- Demo: Key prop and list reordering ---\r
\r
let nextId = 4\r
\r
interface Item {\r
  id: number\r
  text: string\r
}\r
\r
function ListItem({ item }: { item: Item }) {\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
\r
  return (\r
    <div\r
      style={{\r
        display: 'flex',\r
        gap: 'var(--space-2)',\r
        alignItems: 'center',\r
        padding: 'var(--space-2) var(--space-3)',\r
        background: 'var(--bg-secondary)',\r
        borderRadius: 'var(--radius-md)',\r
        marginBottom: 'var(--space-1)',\r
      }}\r
    >\r
      <span style={{ flex: 1, fontWeight: 'bold' }}>{item.text}</span>\r
      <input\r
        type="text"\r
        placeholder="Type here..."\r
        style={{\r
          padding: 'var(--space-1) var(--space-2)',\r
          border: '1px solid var(--border-color)',\r
          borderRadius: 'var(--radius-sm)',\r
          width: 140,\r
          fontSize: 'var(--font-size-sm)',\r
        }}\r
      />\r
      <span\r
        style={{\r
          fontSize: 'var(--font-size-xs)',\r
          color: 'var(--text-tertiary)',\r
          minWidth: 70,\r
          textAlign: 'right',\r
        }}\r
      >\r
        Renders: {renderCount.current}\r
      </span>\r
    </div>\r
  )\r
}\r
\r
function KeyDemo() {\r
  const [useKeys, setUseKeys] = useState(true)\r
  const [items, setItems] = useState<Item[]>([\r
    { id: 1, text: 'Apple' },\r
    { id: 2, text: 'Banana' },\r
    { id: 3, text: 'Cherry' },\r
  ])\r
\r
  const addToTop = () => {\r
    setItems((prev) => [{ id: nextId++, text: 'New Item ' + nextId }, ...prev])\r
  }\r
\r
  const shuffle = () => {\r
    setItems((prev) => [...prev].sort(() => Math.random() - 0.5))\r
  }\r
\r
  const removeFirst = () => {\r
    setItems((prev) => prev.slice(1))\r
  }\r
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
        Type something in each input field, then shuffle or add items. With proper keys, inputs\r
        follow their items. With index keys, inputs stay in place while text labels move.\r
      </p>\r
\r
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>\r
        <label\r
          style={{\r
            display: 'flex',\r
            alignItems: 'center',\r
            gap: 'var(--space-2)',\r
            padding: 'var(--space-2) var(--space-3)',\r
            background: useKeys ? 'var(--color-success)' : 'var(--color-error)',\r
            color: 'white',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
            fontSize: 'var(--font-size-sm)',\r
          }}\r
        >\r
          <input type="checkbox" checked={useKeys} onChange={(e) => setUseKeys(e.target.checked)} />\r
          {useKeys ? 'Using key={item.id}' : 'Using key={index}'}\r
        </label>\r
        <button\r
          onClick={addToTop}\r
          style={{\r
            padding: 'var(--space-2) var(--space-3)',\r
            background: 'var(--color-primary-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
            fontSize: 'var(--font-size-sm)',\r
          }}\r
        >\r
          Add to Top\r
        </button>\r
        <button\r
          onClick={shuffle}\r
          style={{\r
            padding: 'var(--space-2) var(--space-3)',\r
            background: 'var(--color-warning)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
            fontSize: 'var(--font-size-sm)',\r
          }}\r
        >\r
          Shuffle\r
        </button>\r
        <button\r
          onClick={removeFirst}\r
          style={{\r
            padding: 'var(--space-2) var(--space-3)',\r
            background: 'var(--color-error)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
            fontSize: 'var(--font-size-sm)',\r
          }}\r
        >\r
          Remove First\r
        </button>\r
      </div>\r
\r
      <div>\r
        {items.map((item, index) => (\r
          <ListItem key={useKeys ? item.id : index} item={item} />\r
        ))}\r
      </div>\r
\r
      <div\r
        style={{\r
          marginTop: 'var(--space-3)',\r
          padding: 'var(--space-3)',\r
          background: useKeys ? 'var(--color-success)' : 'var(--color-error)',\r
          color: 'white',\r
          borderRadius: 'var(--radius-md)',\r
          fontSize: 'var(--font-size-sm)',\r
        }}\r
      >\r
        <p style={{ color: 'white' }}>\r
          {useKeys\r
            ? 'With key={item.id}: React matches each element to its previous instance by ID. Inputs follow their items.'\r
            : 'With key={index}: React matches by position. When items shift, inputs stay at their index position while labels change.'}\r
        </p>\r
      </div>\r
    </div>\r
  )\r
}\r
\r
// --- Demo: Key Reset Trick ---\r
\r
function TimerWidget() {\r
  const [elapsed, setElapsed] = useState(0)\r
\r
  useEffect(() => {\r
    const interval = setInterval(() => {\r
      setElapsed((e) => e + 1)\r
    }, 1000)\r
    return () => clearInterval(interval)\r
  }, [])\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-secondary)',\r
        borderRadius: 'var(--radius-md)',\r
        textAlign: 'center',\r
      }}\r
    >\r
      <p style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'bold' }}>{elapsed}s</p>\r
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>\r
        Timer started at mount\r
      </p>\r
    </div>\r
  )\r
}\r
\r
function KeyResetDemo() {\r
  const [timerKey, setTimerKey] = useState(0)\r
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
        Changing the <code>key</code> prop on a component forces React to unmount and remount it,\r
        resetting all internal state. This is a useful trick for resetting forms, timers, or animations.\r
      </p>\r
\r
      <button\r
        onClick={() => setTimerKey((k) => k + 1)}\r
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
        Reset Timer (key={timerKey})\r
      </button>\r
\r
      <TimerWidget key={timerKey} />\r
\r
      <pre style={{ background: 'transparent', marginTop: 'var(--space-3)', fontSize: 'var(--font-size-sm)' }}>\r
        <code>{\`// The key reset trick:\r
<TimerWidget key={timerKey} />\r
\r
// Changing timerKey forces unmount + remount\r
// All internal state (elapsed time) resets to initial\`}</code>\r
      </pre>\r
    </div>\r
  )\r
}\r
\r
// --- Demo: Render counter for children ---\r
\r
function ChildRenderDemo() {\r
  const [parentState, setParentState] = useState(0)\r
  const [childProp, setChildProp] = useState('hello')\r
  const parentRenderCount = useRef(0)\r
  parentRenderCount.current += 1\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      <div\r
        style={{\r
          padding: 'var(--space-3)',\r
          background: 'var(--surface-primary)',\r
          borderRadius: 'var(--radius-md)',\r
          marginBottom: 'var(--space-3)',\r
        }}\r
      >\r
        <strong>Parent</strong> (renders: {parentRenderCount.current})\r
      </div>\r
\r
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>\r
        <button\r
          onClick={() => setParentState((c) => c + 1)}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: 'var(--color-primary-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
            fontSize: 'var(--font-size-sm)',\r
          }}\r
        >\r
          Update parent state ({parentState})\r
        </button>\r
        <button\r
          onClick={() => setChildProp((p) => p + '!')}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: 'var(--color-accent-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
            fontSize: 'var(--font-size-sm)',\r
          }}\r
        >\r
          Update child prop\r
        </button>\r
      </div>\r
\r
      <div style={{ paddingLeft: 'var(--space-4)', borderLeft: '3px solid var(--border-color)' }}>\r
        <RenderCounter label={\`ChildA (prop: "\${childProp}")\`} />\r
        <RenderCounter label="ChildB (no props)" />\r
        <RenderCounter label="ChildC (no props)" />\r
      </div>\r
\r
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>\r
        Both buttons cause all children to re-render. React re-renders the entire subtree by default.\r
      </p>\r
    </div>\r
  )\r
}\r
\r
// --- Main Lesson ---\r
\r
export default function RenderTimingReconciliation() {\r
  return (\r
    <LessonLayout\r
      title="Render Timing and Reconciliation"\r
      playgroundConfig={playgroundConfig}\r
      sourceCode={sourceCode}\r
    >\r
      <div>\r
        <p>\r
          Understanding when React re-renders and how reconciliation works is essential for building\r
          performant applications. This lesson covers the render triggers, the diffing algorithm,\r
          and how the <code>key</code> prop controls element identity.\r
        </p>\r
\r
        {/* Section 1: When does React re-render? */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>When Does React Re-render?</h2>\r
          <p>\r
            A React component re-renders in three situations:\r
          </p>\r
\r
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginTop: 'var(--space-4)' }}>\r
            <div\r
              style={{\r
                padding: 'var(--space-4)',\r
                background: 'var(--surface-primary)',\r
                borderRadius: 'var(--radius-lg)',\r
              }}\r
            >\r
              <h3>1. State Change</h3>\r
              <p>\r
                When <code>setState</code> (or a dispatch from <code>useReducer</code>) is called, the component\r
                and its entire subtree re-render.\r
              </p>\r
              <pre style={{ background: 'transparent', fontSize: 'var(--font-size-sm)' }}>\r
                <code>{\`const [count, setCount] = useState(0)\r
setCount(1) // triggers re-render of this component + children\`}</code>\r
              </pre>\r
            </div>\r
\r
            <div\r
              style={{\r
                padding: 'var(--space-4)',\r
                background: 'var(--surface-accent)',\r
                borderRadius: 'var(--radius-lg)',\r
              }}\r
            >\r
              <h3>2. Parent Re-render</h3>\r
              <p>\r
                When a parent component re-renders, all its children re-render too -- regardless of whether\r
                their props changed. This is the default behavior.\r
              </p>\r
              <pre style={{ background: 'transparent', fontSize: 'var(--font-size-sm)' }}>\r
                <code>{\`function Parent() {\r
  const [count, setCount] = useState(0)\r
  return (\r
    <div>\r
      <Child /> {/* re-renders even though it has no props */}\r
    </div>\r
  )\r
}\`}</code>\r
              </pre>\r
            </div>\r
\r
            <div\r
              style={{\r
                padding: 'var(--space-4)',\r
                background: 'var(--color-success)',\r
                color: 'white',\r
                borderRadius: 'var(--radius-lg)',\r
              }}\r
            >\r
              <h3 style={{ color: 'white' }}>3. Context Change</h3>\r
              <p style={{ color: 'white' }}>\r
                When a context value changes, all components consuming that context re-render --\r
                even if they only use a portion of the context value.\r
              </p>\r
              <pre style={{ background: 'transparent', fontSize: 'var(--font-size-sm)' }}>\r
                <code style={{ color: 'white' }}>{\`const ThemeContext = createContext('light')\r
\r
function Child() {\r
  const theme = useContext(ThemeContext) // re-renders when value changes\r
  return <div className={theme}>...</div>\r
}\`}</code>\r
              </pre>\r
            </div>\r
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
            <h3>Interactive Demo: Render Cascading</h3>\r
            <RerenderTriggersDemo />\r
          </div>\r
        </section>\r
\r
        {/* Section 2: What Reconciliation Does */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>What Reconciliation Does</h2>\r
          <p>\r
            After a component renders, React does not immediately update the DOM. Instead, it creates\r
            a new virtual element tree and <strong>diffs</strong> it against the previous tree. This\r
            process is called <strong>reconciliation</strong>.\r
          </p>\r
\r
          <pre>\r
            <code>{\`// Simplified reconciliation algorithm:\r
function reconcile(oldTree, newTree) {\r
  // 1. If types differ -> unmount old, mount new\r
  if (oldTree.type !== newTree.type) {\r
    unmount(oldTree)\r
    mount(newTree)\r
    return\r
  }\r
\r
  // 2. Same type -> update props, recurse on children\r
  updateProps(oldTree, newTree)\r
\r
  // 3. For children, use keys to match old and new children\r
  reconcileChildren(oldTree.children, newTree.children)\r
}\`}</code>\r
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>The Two Rules:</h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <strong>Same type</strong> = update. React keeps the DOM node and updates only the changed attributes.\r
                Component instances are preserved, state is maintained.\r
              </li>\r
              <li style={{ color: 'white' }}>\r
                <strong>Different type</strong> = unmount + mount. React destroys the entire subtree (including\r
                DOM nodes and state) and builds a new one from scratch.\r
              </li>\r
            </ul>\r
          </div>\r
        </section>\r
\r
        {/* Section 3: Same Type vs Different Type */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Demo: Same Type vs Different Type</h2>\r
          <p>\r
            When the element type changes (e.g., from <code>&lt;div&gt;</code> to <code>&lt;section&gt;</code>),\r
            React unmounts the entire old subtree and mounts a new one. All internal state is lost.\r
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
            <ReconciliationDemo />\r
          </div>\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`// These produce DIFFERENT element types:\r
{condition ? <div><input /></div> : <section><input /></section>}\r
// Toggling condition -> unmount div subtree, mount section subtree\r
// Input value is LOST\r
\r
// These produce the SAME element type:\r
{condition ? <div className="a"><input /></div> : <div className="b"><input /></div>}\r
// Toggling condition -> update className attribute\r
// Input value is PRESERVED\`}</code>\r
          </pre>\r
        </section>\r
\r
        {/* Section 4: The Key Prop */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>The Key Prop: Element Identity</h2>\r
          <p>\r
            The <code>key</code> prop tells React which element in a list corresponds to which element\r
            from the previous render. Without keys (or with index keys), React matches elements by\r
            position. With stable unique keys, React matches by identity.\r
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
            <h3>Interactive Demo: List Reordering With and Without Keys</h3>\r
            <KeyDemo />\r
          </div>\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`// WITH stable keys (key={item.id}):\r
// React: "Apple(id=1) moved from index 0 to index 2"\r
// -> Reuses the same DOM nodes, preserves state (input values)\r
\r
// WITHOUT stable keys (key={index}):\r
// React: "Item at index 0 changed from Apple to Cherry"\r
// -> Updates props in place, DOM state (input values) stays at position\`}</code>\r
          </pre>\r
        </section>\r
\r
        {/* Section 5: Why index as key is dangerous */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Why Index as Key is Dangerous</h2>\r
          <p>\r
            Using array index as key is the default behavior and is problematic when the list\r
            can be reordered, filtered, or items can be added/removed from the beginning or middle.\r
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Problems with index keys:</h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <strong>State mismatch:</strong> Uncontrolled inputs, focus, scroll position, and component\r
                state get associated with the wrong items after reordering\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <strong>Unnecessary DOM mutations:</strong> Adding an item to the top updates every single item in the list\r
                instead of just inserting one node\r
              </li>\r
              <li style={{ color: 'white' }}>\r
                <strong>Broken animations:</strong> Exit/enter animations fire for the wrong items\r
              </li>\r
            </ul>\r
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>When index keys are OK:</h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Static lists that never reorder, filter, or change\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Items have no internal state (no inputs, no local state)\r
              </li>\r
              <li style={{ color: 'white' }}>\r
                Items are never added to the beginning or middle of the list\r
              </li>\r
            </ul>\r
          </div>\r
        </section>\r
\r
        {/* Section 6: Key Reset Trick */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>The Key Reset Trick</h2>\r
          <p>\r
            Since changing a key forces React to unmount and remount, you can use this intentionally\r
            to reset a component's internal state. This is a common and useful pattern.\r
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
            <h3>Interactive Demo: Reset Timer with Key</h3>\r
            <KeyResetDemo />\r
          </div>\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`// Common use cases for the key reset trick:\r
\r
// 1. Reset a form when switching between records\r
<EditForm key={selectedUser.id} user={selectedUser} />\r
\r
// 2. Reset animation when content changes\r
<FadeIn key={slideIndex}>\r
  <SlideContent index={slideIndex} />\r
</FadeIn>\r
\r
// 3. Force re-initialization of a third-party widget\r
<MapWidget key={region} center={coordinates} />\`}</code>\r
          </pre>\r
        </section>\r
\r
        {/* Section 7: Render Counting Demo */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Demo: Render Counter</h2>\r
          <p>\r
            Use <code>useRef</code> to count how many times a component renders. This technique is\r
            invaluable for debugging performance issues.\r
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
            <ChildRenderDemo />\r
          </div>\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`// Render counter pattern using useRef:\r
function MyComponent() {\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
\r
  return <div>Renders: {renderCount.current}</div>\r
}\r
\r
// Why useRef and not useState?\r
// useState would cause an infinite loop:\r
// setState -> re-render -> setState -> re-render -> ...\r
// useRef.current mutation does not trigger a re-render.\`}</code>\r
          </pre>\r
        </section>\r
\r
        {/* Key Takeaways */}\r
        <section>\r
          <h2>Key Takeaways</h2>\r
          <ul>\r
            <li>\r
              React re-renders when: <strong>state changes</strong>, <strong>parent re-renders</strong>,\r
              or <strong>context changes</strong>\r
            </li>\r
            <li>\r
              Reconciliation diffs old and new element trees: <strong>same type = update</strong>,\r
              <strong> different type = unmount + mount</strong>\r
            </li>\r
            <li>\r
              The <code>key</code> prop tells React about element identity in lists -- use stable,\r
              unique IDs, not array indices\r
            </li>\r
            <li>\r
              Index keys cause state mismatches when lists are reordered, filtered, or modified\r
            </li>\r
            <li>\r
              The <strong>key reset trick</strong>: change a key to force remount and reset all internal state\r
            </li>\r
            <li>\r
              Use <code>useRef</code> to count renders for debugging (not useState, which would cause infinite loops)\r
            </li>\r
            <li>\r
              Parent re-renders cascade to all children by default -- use React.memo or composition patterns to optimize\r
            </li>\r
          </ul>\r
        </section>\r
      </div>\r
    </LessonLayout>\r
  )\r
}\r
`,v={files:[{name:"App.tsx",language:"tsx",code:`import { useState, useRef } from 'react'

let nextId = 4

interface Item {
    id: number
    text: string
}

function ListItem({ item }: { item: Item }) {
    const renderCount = useRef(0)
    renderCount.current += 1

    return (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: 8, background: 'var(--pg-card)', color: 'var(--pg-card-text)', borderRadius: 6, marginBottom: 4 }}>
            <span style={{ flex: 1 }}>{item.text}</span>
            <input
                type="text"
                placeholder="Type here..."
                style={{ padding: '4px 8px', border: '1px solid var(--pg-card-border)', borderRadius: 4, width: 140 }}
            />
            <span style={{ fontSize: 11, color: 'var(--pg-muted)' }}>Renders: {renderCount.current}</span>
        </div>
    )
}

export default function App() {
    const [useKeys, setUseKeys] = useState(true)
    const [items, setItems] = useState<Item[]>([
        { id: 1, text: 'Apple' },
        { id: 2, text: 'Banana' },
        { id: 3, text: 'Cherry' },
    ])

    const addToTop = () => {
        setItems(prev => [{ id: nextId++, text: 'New Item ' + nextId }, ...prev])
    }

    const shuffle = () => {
        setItems(prev => [...prev].sort(() => Math.random() - 0.5))
    }

    const removeFirst = () => {
        setItems(prev => prev.slice(1))
    }

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Key Behavior Demo</h2>
            <p>Type something in each input, then shuffle or add items. Watch what happens to the input values.</p>

            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', background: useKeys ? '#3b82f6' : '#ef4444', color: 'white', borderRadius: 6, cursor: 'pointer' }}>
                    <input type="checkbox" checked={useKeys} onChange={e => setUseKeys(e.target.checked)} />
                    {useKeys ? 'Using key={item.id}' : 'Using key={index}'}
                </label>
                <button onClick={addToTop} style={{ padding: '6px 12px', background: '#10b981', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
                    Add to Top
                </button>
                <button onClick={shuffle} style={{ padding: '6px 12px', background: '#f59e0b', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
                    Shuffle
                </button>
                <button onClick={removeFirst} style={{ padding: '6px 12px', background: '#ef4444', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
                    Remove First
                </button>
            </div>

            <div>
                {items.map((item, index) => (
                    <ListItem
                        key={useKeys ? item.id : index}
                        item={item}
                    />
                ))}
            </div>
        </div>
    )
}
`}],entryFile:"App.tsx",height:450};function i({label:r}){const t=n.useRef(0);return t.current+=1,e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"var(--space-3)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-2)"},children:[e.jsx("span",{children:r}),e.jsxs("span",{style:{background:"var(--color-primary-500)",color:"white",padding:"var(--space-1) var(--space-3)",borderRadius:"var(--radius-full)",fontSize:"var(--font-size-sm)",fontWeight:"bold"},children:["Renders: ",t.current]})]})}function g(){const[r,t]=n.useState(0);return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{marginBottom:"var(--space-3)"},children:"Click the button to trigger a state change in the parent. Watch how both the parent and all children re-render, even though ChildB receives no props."}),e.jsxs("button",{onClick:()=>t(s=>s+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:["Update parent state (count: ",r,")"]}),e.jsx(i,{label:"Parent"}),e.jsxs("div",{style:{paddingLeft:"var(--space-4)",borderLeft:"2px solid var(--border-color)"},children:[e.jsx(i,{label:"ChildA (receives parentCount prop)"}),e.jsx(i,{label:"ChildB (receives no props)"})]}),e.jsx("div",{style:{marginTop:"var(--space-3)",padding:"var(--space-3)",background:"var(--color-warning)",color:"white",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-sm)"},children:e.jsxs("p",{style:{color:"white"},children:[e.jsx("strong",{children:"Note:"})," When a parent re-renders, ALL children re-render by default -- even if their props did not change. This is why React.memo and composition patterns exist."]})})]})}function y(){const[r,t]=n.useState(!0);return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{style:{marginBottom:"var(--space-3)"},children:["Toggle between a ",e.jsx("code",{children:"<div>"})," and a ",e.jsx("code",{children:"<section>"}),". When the element type changes, React unmounts the old tree and mounts a new one. Type something in the input, then toggle -- the input value is lost."]}),e.jsxs("button",{onClick:()=>t(s=>!s),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:["Switch to ",r?"<section>":"<div>"]}),e.jsxs("div",{style:{padding:"var(--space-3)",border:"2px solid",borderColor:r?"var(--color-primary-500)":"var(--color-accent-500)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{style:{fontWeight:"bold",marginBottom:"var(--space-2)"},children:["Current wrapper: ",e.jsx("code",{children:r?"<div>":"<section>"})]}),r?e.jsx("div",{children:e.jsx("input",{type:"text",placeholder:"Type here, then toggle...",style:{padding:"var(--space-2)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",width:"100%"}})}):e.jsx("section",{children:e.jsx("input",{type:"text",placeholder:"Type here, then toggle...",style:{padding:"var(--space-2)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",width:"100%"}})})]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:"Different type = unmount + mount. Same type = update props in place."})]})}let l=4;function f({item:r}){const t=n.useRef(0);return t.current+=1,e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",alignItems:"center",padding:"var(--space-2) var(--space-3)",background:"var(--bg-secondary)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-1)"},children:[e.jsx("span",{style:{flex:1,fontWeight:"bold"},children:r.text}),e.jsx("input",{type:"text",placeholder:"Type here...",style:{padding:"var(--space-1) var(--space-2)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-sm)",width:140,fontSize:"var(--font-size-sm)"}}),e.jsxs("span",{style:{fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)",minWidth:70,textAlign:"right"},children:["Renders: ",t.current]})]})}function b(){const[r,t]=n.useState(!0),[s,o]=n.useState([{id:1,text:"Apple"},{id:2,text:"Banana"},{id:3,text:"Cherry"}]),c=()=>{o(a=>[{id:l++,text:"New Item "+l},...a])},d=()=>{o(a=>[...a].sort(()=>Math.random()-.5))},p=()=>{o(a=>a.slice(1))};return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{marginBottom:"var(--space-3)"},children:"Type something in each input field, then shuffle or add items. With proper keys, inputs follow their items. With index keys, inputs stay in place while text labels move."}),e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-4)",flexWrap:"wrap"},children:[e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"var(--space-2)",padding:"var(--space-2) var(--space-3)",background:r?"var(--color-success)":"var(--color-error)",color:"white",borderRadius:"var(--radius-md)",cursor:"pointer",fontSize:"var(--font-size-sm)"},children:[e.jsx("input",{type:"checkbox",checked:r,onChange:a=>t(a.target.checked)}),r?"Using key={item.id}":"Using key={index}"]}),e.jsx("button",{onClick:c,style:{padding:"var(--space-2) var(--space-3)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",fontSize:"var(--font-size-sm)"},children:"Add to Top"}),e.jsx("button",{onClick:d,style:{padding:"var(--space-2) var(--space-3)",background:"var(--color-warning)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",fontSize:"var(--font-size-sm)"},children:"Shuffle"}),e.jsx("button",{onClick:p,style:{padding:"var(--space-2) var(--space-3)",background:"var(--color-error)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",fontSize:"var(--font-size-sm)"},children:"Remove First"})]}),e.jsx("div",{children:s.map((a,u)=>e.jsx(f,{item:a},r?a.id:u))}),e.jsx("div",{style:{marginTop:"var(--space-3)",padding:"var(--space-3)",background:r?"var(--color-success)":"var(--color-error)",color:"white",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-sm)"},children:e.jsx("p",{style:{color:"white"},children:r?"With key={item.id}: React matches each element to its previous instance by ID. Inputs follow their items.":"With key={index}: React matches by position. When items shift, inputs stay at their index position while labels change."})})]})}function x(){const[r,t]=n.useState(0);return n.useEffect(()=>{const s=setInterval(()=>{t(o=>o+1)},1e3);return()=>clearInterval(s)},[]),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-secondary)",borderRadius:"var(--radius-md)",textAlign:"center"},children:[e.jsxs("p",{style:{fontSize:"var(--font-size-2xl)",fontWeight:"bold"},children:[r,"s"]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"Timer started at mount"})]})}function R(){const[r,t]=n.useState(0);return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{style:{marginBottom:"var(--space-3)"},children:["Changing the ",e.jsx("code",{children:"key"})," prop on a component forces React to unmount and remount it, resetting all internal state. This is a useful trick for resetting forms, timers, or animations."]}),e.jsxs("button",{onClick:()=>t(s=>s+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:["Reset Timer (key=",r,")"]}),e.jsx(x,{},r),e.jsx("pre",{style:{background:"transparent",marginTop:"var(--space-3)",fontSize:"var(--font-size-sm)"},children:e.jsx("code",{children:`// The key reset trick:
<TimerWidget key={timerKey} />

// Changing timerKey forces unmount + remount
// All internal state (elapsed time) resets to initial`})})]})}function k(){const[r,t]=n.useState(0),[s,o]=n.useState("hello"),c=n.useRef(0);return c.current+=1,e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--surface-primary)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-3)"},children:[e.jsx("strong",{children:"Parent"})," (renders: ",c.current,")"]}),e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-4)",flexWrap:"wrap"},children:[e.jsxs("button",{onClick:()=>t(d=>d+1),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",fontSize:"var(--font-size-sm)"},children:["Update parent state (",r,")"]}),e.jsx("button",{onClick:()=>o(d=>d+"!"),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",fontSize:"var(--font-size-sm)"},children:"Update child prop"})]}),e.jsxs("div",{style:{paddingLeft:"var(--space-4)",borderLeft:"3px solid var(--border-color)"},children:[e.jsx(i,{label:`ChildA (prop: "${s}")`}),e.jsx(i,{label:"ChildB (no props)"}),e.jsx(i,{label:"ChildC (no props)"})]}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:"Both buttons cause all children to re-render. React re-renders the entire subtree by default."})]})}function S(){return e.jsx(h,{title:"Render Timing and Reconciliation",playgroundConfig:v,sourceCode:m,children:e.jsxs("div",{children:[e.jsxs("p",{children:["Understanding when React re-renders and how reconciliation works is essential for building performant applications. This lesson covers the render triggers, the diffing algorithm, and how the ",e.jsx("code",{children:"key"})," prop controls element identity."]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"When Does React Re-render?"}),e.jsx("p",{children:"A React component re-renders in three situations:"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-3)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{children:"1. State Change"}),e.jsxs("p",{children:["When ",e.jsx("code",{children:"setState"})," (or a dispatch from ",e.jsx("code",{children:"useReducer"}),") is called, the component and its entire subtree re-render."]}),e.jsx("pre",{style:{background:"transparent",fontSize:"var(--font-size-sm)"},children:e.jsx("code",{children:`const [count, setCount] = useState(0)
setCount(1) // triggers re-render of this component + children`})})]}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{children:"2. Parent Re-render"}),e.jsx("p",{children:"When a parent component re-renders, all its children re-render too -- regardless of whether their props changed. This is the default behavior."}),e.jsx("pre",{style:{background:"transparent",fontSize:"var(--font-size-sm)"},children:e.jsx("code",{children:`function Parent() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <Child /> {/* re-renders even though it has no props */}
    </div>
  )
}`})})]}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{style:{color:"white"},children:"3. Context Change"}),e.jsx("p",{style:{color:"white"},children:"When a context value changes, all components consuming that context re-render -- even if they only use a portion of the context value."}),e.jsx("pre",{style:{background:"transparent",fontSize:"var(--font-size-sm)"},children:e.jsx("code",{style:{color:"white"},children:`const ThemeContext = createContext('light')

function Child() {
  const theme = useContext(ThemeContext) // re-renders when value changes
  return <div className={theme}>...</div>
}`})})]})]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Demo: Render Cascading"}),e.jsx(g,{})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What Reconciliation Does"}),e.jsxs("p",{children:["After a component renders, React does not immediately update the DOM. Instead, it creates a new virtual element tree and ",e.jsx("strong",{children:"diffs"})," it against the previous tree. This process is called ",e.jsx("strong",{children:"reconciliation"}),"."]}),e.jsx("pre",{children:e.jsx("code",{children:`// Simplified reconciliation algorithm:
function reconcile(oldTree, newTree) {
  // 1. If types differ -> unmount old, mount new
  if (oldTree.type !== newTree.type) {
    unmount(oldTree)
    mount(newTree)
    return
  }

  // 2. Same type -> update props, recurse on children
  updateProps(oldTree, newTree)

  // 3. For children, use keys to match old and new children
  reconcileChildren(oldTree.children, newTree.children)
}`})}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"The Two Rules:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Same type"})," = update. React keeps the DOM node and updates only the changed attributes. Component instances are preserved, state is maintained."]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Different type"})," = unmount + mount. React destroys the entire subtree (including DOM nodes and state) and builds a new one from scratch."]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Demo: Same Type vs Different Type"}),e.jsxs("p",{children:["When the element type changes (e.g., from ",e.jsx("code",{children:"<div>"})," to ",e.jsx("code",{children:"<section>"}),"), React unmounts the entire old subtree and mounts a new one. All internal state is lost."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Demo:"}),e.jsx(y,{})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`// These produce DIFFERENT element types:
{condition ? <div><input /></div> : <section><input /></section>}
// Toggling condition -> unmount div subtree, mount section subtree
// Input value is LOST

// These produce the SAME element type:
{condition ? <div className="a"><input /></div> : <div className="b"><input /></div>}
// Toggling condition -> update className attribute
// Input value is PRESERVED`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"The Key Prop: Element Identity"}),e.jsxs("p",{children:["The ",e.jsx("code",{children:"key"})," prop tells React which element in a list corresponds to which element from the previous render. Without keys (or with index keys), React matches elements by position. With stable unique keys, React matches by identity."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Demo: List Reordering With and Without Keys"}),e.jsx(b,{})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`// WITH stable keys (key={item.id}):
// React: "Apple(id=1) moved from index 0 to index 2"
// -> Reuses the same DOM nodes, preserves state (input values)

// WITHOUT stable keys (key={index}):
// React: "Item at index 0 changed from Apple to Cherry"
// -> Updates props in place, DOM state (input values) stays at position`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Why Index as Key is Dangerous"}),e.jsx("p",{children:"Using array index as key is the default behavior and is problematic when the list can be reordered, filtered, or items can be added/removed from the beginning or middle."}),e.jsxs("div",{style:{background:"var(--color-error)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Problems with index keys:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"State mismatch:"})," Uncontrolled inputs, focus, scroll position, and component state get associated with the wrong items after reordering"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Unnecessary DOM mutations:"})," Adding an item to the top updates every single item in the list instead of just inserting one node"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Broken animations:"})," Exit/enter animations fire for the wrong items"]})]})]}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"When index keys are OK:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Static lists that never reorder, filter, or change"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Items have no internal state (no inputs, no local state)"}),e.jsx("li",{style:{color:"white"},children:"Items are never added to the beginning or middle of the list"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"The Key Reset Trick"}),e.jsx("p",{children:"Since changing a key forces React to unmount and remount, you can use this intentionally to reset a component's internal state. This is a common and useful pattern."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Demo: Reset Timer with Key"}),e.jsx(R,{})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`// Common use cases for the key reset trick:

// 1. Reset a form when switching between records
<EditForm key={selectedUser.id} user={selectedUser} />

// 2. Reset animation when content changes
<FadeIn key={slideIndex}>
  <SlideContent index={slideIndex} />
</FadeIn>

// 3. Force re-initialization of a third-party widget
<MapWidget key={region} center={coordinates} />`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Demo: Render Counter"}),e.jsxs("p",{children:["Use ",e.jsx("code",{children:"useRef"})," to count how many times a component renders. This technique is invaluable for debugging performance issues."]}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Demo:"}),e.jsx(k,{})]}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`// Render counter pattern using useRef:
function MyComponent() {
  const renderCount = useRef(0)
  renderCount.current += 1

  return <div>Renders: {renderCount.current}</div>
}

// Why useRef and not useState?
// useState would cause an infinite loop:
// setState -> re-render -> setState -> re-render -> ...
// useRef.current mutation does not trigger a re-render.`})})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsxs("li",{children:["React re-renders when: ",e.jsx("strong",{children:"state changes"}),", ",e.jsx("strong",{children:"parent re-renders"}),", or ",e.jsx("strong",{children:"context changes"})]}),e.jsxs("li",{children:["Reconciliation diffs old and new element trees: ",e.jsx("strong",{children:"same type = update"}),",",e.jsx("strong",{children:" different type = unmount + mount"})]}),e.jsxs("li",{children:["The ",e.jsx("code",{children:"key"})," prop tells React about element identity in lists -- use stable, unique IDs, not array indices"]}),e.jsx("li",{children:"Index keys cause state mismatches when lists are reordered, filtered, or modified"}),e.jsxs("li",{children:["The ",e.jsx("strong",{children:"key reset trick"}),": change a key to force remount and reset all internal state"]}),e.jsxs("li",{children:["Use ",e.jsx("code",{children:"useRef"})," to count renders for debugging (not useState, which would cause infinite loops)"]}),e.jsx("li",{children:"Parent re-renders cascade to all children by default -- use React.memo or composition patterns to optimize"})]})]})]})})}export{S as default,v as playgroundConfig};
//# sourceMappingURL=RenderTimingReconciliation-D39eV6qB.js.map
