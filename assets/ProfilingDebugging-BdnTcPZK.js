import{j as r}from"./react-vendor-olMRkPl8.js";import{L as e}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const o=`import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundConfig } from '@components/playground'\r
\r
import sourceCode from './ProfilingDebugging.tsx?raw'\r
\r
export const playgroundConfig: PlaygroundConfig = {\r
  files: [\r
    {\r
      name: 'App.tsx',\r
      language: 'tsx',\r
      code: \`import { useState, useRef, useEffect } from 'react'\r
\r
function RenderCounter({ name, color }: { name: string; color: string }) {\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
\r
  return (\r
    <div style={{\r
      padding: 12,\r
      background: color,\r
      borderRadius: 6,\r
      marginBottom: 8,\r
      display: 'flex',\r
      justifyContent: 'space-between',\r
      alignItems: 'center',\r
    }}>\r
      <strong>{name}</strong>\r
      <span style={{\r
        background: 'rgba(0,0,0,0.2)',\r
        padding: '4px 12px',\r
        borderRadius: 12,\r
        color: 'white',\r
        fontWeight: 'bold',\r
      }}>\r
        Renders: {renderCount.current}\r
      </span>\r
    </div>\r
  )\r
}\r
\r
function useWhyDidYouUpdate(name: string, props: Record<string, unknown>) {\r
  const previousProps = useRef<Record<string, unknown>>({})\r
\r
  useEffect(() => {\r
    if (Object.keys(previousProps.current).length > 0) {\r
      const allKeys = Object.keys({ ...previousProps.current, ...props })\r
      const changes: Record<string, { from: unknown; to: unknown }> = {}\r
\r
      allKeys.forEach((key) => {\r
        if (previousProps.current[key] !== props[key]) {\r
          changes[key] = { from: previousProps.current[key], to: props[key] }\r
        }\r
      })\r
\r
      if (Object.keys(changes).length > 0) {\r
        console.log('[why-did-you-update]', name, changes)\r
      }\r
    }\r
    previousProps.current = props\r
  })\r
}\r
\r
function TrackedChild({ value, label }: { value: number; label: string }) {\r
  useWhyDidYouUpdate('TrackedChild', { value, label })\r
  const renderCount = useRef(0)\r
  renderCount.current += 1\r
\r
  return (\r
    <div style={{ padding: 12, background: '#e2e8f0', borderRadius: 6, marginBottom: 8 }}>\r
      <strong>{label}</strong>: {value}\r
      <span style={{ marginLeft: 8, fontSize: 12, opacity: 0.6 }}>\r
        (renders: {renderCount.current}) -- check console for prop change logs\r
      </span>\r
    </div>\r
  )\r
}\r
\r
export default function App() {\r
  const [count, setCount] = useState(0)\r
  const [text, setText] = useState('')\r
\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>Render Counter Visualization</h2>\r
      <p>Interact with the controls and watch which components re-render.</p>\r
\r
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>\r
        <button onClick={() => setCount(c => c + 1)} style={btnStyle}>\r
          Increment ({count})\r
        </button>\r
        <input\r
          value={text}\r
          onChange={e => setText(e.target.value)}\r
          placeholder="Type something..."\r
          style={{ padding: 8, borderRadius: 6, border: '1px solid var(--pg-card-border)', flex: 1 }}\r
        />\r
      </div>\r
\r
      <RenderCounter name="Parent (App)" color="#bee3f8" />\r
      <TrackedChild value={count} label="Counter Child" />\r
      <TrackedChild value={text.length} label="Text Length Child" />\r
      <RenderCounter name="Always Re-renders" color="#fefcbf" />\r
    </div>\r
  )\r
}\r
\r
const btnStyle = { padding: '8px 16px', background: '#3182ce', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }\r
\`,\r
    },\r
  ],\r
  entryFile: 'App.tsx',\r
  height: 450,\r
}\r
\r
export default function ProfilingDebugging() {\r
  return (\r
    <LessonLayout title="Profiling & Debugging" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>\r
      <p>\r
        Learn how to identify and fix performance issues using React DevTools Profiler and other\r
        debugging techniques.\r
      </p>\r
\r
      {/* Section 1: React DevTools Profiler */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>React DevTools Profiler</h2>\r
        <p>\r
          The Profiler records component render times and helps identify performance bottlenecks.\r
        </p>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>How to Use:</h3>\r
          <ol style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Install React DevTools browser extension\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Open DevTools &rarr; Profiler tab\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Click record button\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Interact with your app\r
            </li>\r
            <li style={{ color: 'white' }}>Stop recording and analyze results</li>\r
          </ol>\r
        </div>\r
      </section>\r
\r
      {/* Section 2: What to Look For */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>What to Look For</h2>\r
\r
        <div\r
          style={{\r
            background: 'var(--color-warning)',\r
            color: 'white',\r
            padding: 'var(--space-4)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Red Flags:</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Long render times</strong> - Components taking &gt;16ms\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Frequent re-renders</strong> - Same component rendering many times\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Unnecessary renders</strong> - Components rendering without prop changes\r
            </li>\r
            <li style={{ color: 'white' }}>\r
              <strong>Large component trees</strong> - Deep nesting causing cascading renders\r
            </li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Section 3: Console Debugging */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Console Debugging Techniques</h2>\r
        <p>Use console logs to track renders and identify issues.</p>\r
\r
        <pre>\r
          <code>{\`function Component({ value }) {\r
    // Track renders\r
    console.log('Component rendered with:', value);\r
\r
    // Track effect runs\r
    useEffect(() => {\r
        console.log('Effect ran');\r
        return () => console.log('Effect cleanup');\r
    }, [value]);\r
\r
    // Track why component rendered\r
    useEffect(() => {\r
        console.log('Value changed from', prevValue, 'to', value);\r
    });\r
\r
    return <div>{value}</div>;\r
    }\`}</code>\r
        </pre>\r
      </section>\r
\r
      {/* Section 4: Why Did You Render */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Custom useWhyDidYouUpdate Hook</h2>\r
        <p>Track which props caused a re-render.</p>\r
\r
        <pre>\r
          <code>{\`function useWhyDidYouUpdate(name, props) {\r
    const previousProps = useRef();\r
\r
    useEffect(() => {\r
        if (previousProps.current) {\r
        const allKeys = Object.keys({ ...previousProps.current, ...props });\r
        const changedProps = {};\r
\r
        allKeys.forEach(key => {\r
            if (previousProps.current[key] !== props[key]) {\r
            changedProps[key] = {\r
                from: previousProps.current[key],\r
                to: props[key]\r
            };\r
            }\r
        });\r
\r
        if (Object.keys(changedProps).length > 0) {\r
            console.log('[why-did-you-update]', name, changedProps);\r
        }\r
        }\r
\r
        previousProps.current = props;\r
    });\r
    }\r
\r
    // Usage\r
    function Component(props) {\r
    useWhyDidYouUpdate('Component', props);\r
    return <div>{props.value}</div>;\r
    }\`}</code>\r
        </pre>\r
      </section>\r
\r
      {/* Section 5: Performance Checklist */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Performance Optimization Checklist</h2>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Optimization Steps:</h3>\r
          <ol style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Profile first</strong> - Measure before optimizing\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Use composition</strong> - Primary optimization technique\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Colocate state</strong> - Keep state close to where it's used\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Code split</strong> - Lazy load heavy components\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Optimize context</strong> - Split providers, memoize values\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Use memo selectively</strong> - Only for expensive components\r
            </li>\r
            <li style={{ color: 'white' }}>\r
              <strong>Profile again</strong> - Verify improvements\r
            </li>\r
          </ol>\r
        </div>\r
      </section>\r
\r
      {/* Section 6: Common Mistakes */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Common Performance Mistakes</h2>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Avoid These:</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Creating objects/arrays in render\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Inline function definitions in JSX\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Lifting state too high\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Not using keys in lists\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Premature optimization\r
            </li>\r
            <li style={{ color: 'white' }}>Over-memoization</li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Key Takeaways */}\r
      <section>\r
        <h2>Key Takeaways</h2>\r
        <ul>\r
          <li>Use React DevTools Profiler to identify bottlenecks</li>\r
          <li>Look for long render times and unnecessary re-renders</li>\r
          <li>Console logging helps track renders and effects</li>\r
          <li>Create custom hooks to debug prop changes</li>\r
          <li>Always profile before and after optimizations</li>\r
          <li>Follow the optimization checklist systematically</li>\r
          <li>Avoid common mistakes like creating objects in render</li>\r
        </ul>\r
      </section>\r
    </LessonLayout>\r
  )\r
}\r
`,t={files:[{name:"App.tsx",language:"tsx",code:`import { useState, useRef, useEffect } from 'react'

function RenderCounter({ name, color }: { name: string; color: string }) {
  const renderCount = useRef(0)
  renderCount.current += 1

  return (
    <div style={{
      padding: 12,
      background: color,
      borderRadius: 6,
      marginBottom: 8,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <strong>{name}</strong>
      <span style={{
        background: 'rgba(0,0,0,0.2)',
        padding: '4px 12px',
        borderRadius: 12,
        color: 'white',
        fontWeight: 'bold',
      }}>
        Renders: {renderCount.current}
      </span>
    </div>
  )
}

function useWhyDidYouUpdate(name: string, props: Record<string, unknown>) {
  const previousProps = useRef<Record<string, unknown>>({})

  useEffect(() => {
    if (Object.keys(previousProps.current).length > 0) {
      const allKeys = Object.keys({ ...previousProps.current, ...props })
      const changes: Record<string, { from: unknown; to: unknown }> = {}

      allKeys.forEach((key) => {
        if (previousProps.current[key] !== props[key]) {
          changes[key] = { from: previousProps.current[key], to: props[key] }
        }
      })

      if (Object.keys(changes).length > 0) {
        console.log('[why-did-you-update]', name, changes)
      }
    }
    previousProps.current = props
  })
}

function TrackedChild({ value, label }: { value: number; label: string }) {
  useWhyDidYouUpdate('TrackedChild', { value, label })
  const renderCount = useRef(0)
  renderCount.current += 1

  return (
    <div style={{ padding: 12, background: '#e2e8f0', borderRadius: 6, marginBottom: 8 }}>
      <strong>{label}</strong>: {value}
      <span style={{ marginLeft: 8, fontSize: 12, opacity: 0.6 }}>
        (renders: {renderCount.current}) -- check console for prop change logs
      </span>
    </div>
  )
}

export default function App() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('')

  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>Render Counter Visualization</h2>
      <p>Interact with the controls and watch which components re-render.</p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button onClick={() => setCount(c => c + 1)} style={btnStyle}>
          Increment ({count})
        </button>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Type something..."
          style={{ padding: 8, borderRadius: 6, border: '1px solid var(--pg-card-border)', flex: 1 }}
        />
      </div>

      <RenderCounter name="Parent (App)" color="#bee3f8" />
      <TrackedChild value={count} label="Counter Child" />
      <TrackedChild value={text.length} label="Text Length Child" />
      <RenderCounter name="Always Re-renders" color="#fefcbf" />
    </div>
  )
}

const btnStyle = { padding: '8px 16px', background: '#3182ce', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }
`}],entryFile:"App.tsx",height:450};function l(){return r.jsxs(e,{title:"Profiling & Debugging",playgroundConfig:t,sourceCode:o,children:[r.jsx("p",{children:"Learn how to identify and fix performance issues using React DevTools Profiler and other debugging techniques."}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"React DevTools Profiler"}),r.jsx("p",{children:"The Profiler records component render times and helps identify performance bottlenecks."}),r.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"How to Use:"}),r.jsxs("ol",{style:{paddingLeft:"var(--space-6)"},children:[r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Install React DevTools browser extension"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Open DevTools → Profiler tab"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Click record button"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Interact with your app"}),r.jsx("li",{style:{color:"white"},children:"Stop recording and analyze results"})]})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"What to Look For"}),r.jsxs("div",{style:{background:"var(--color-warning)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Red Flags:"}),r.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Long render times"})," - Components taking >16ms"]}),r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Frequent re-renders"})," - Same component rendering many times"]}),r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Unnecessary renders"})," - Components rendering without prop changes"]}),r.jsxs("li",{style:{color:"white"},children:[r.jsx("strong",{children:"Large component trees"})," - Deep nesting causing cascading renders"]})]})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Console Debugging Techniques"}),r.jsx("p",{children:"Use console logs to track renders and identify issues."}),r.jsx("pre",{children:r.jsx("code",{children:`function Component({ value }) {
    // Track renders
    console.log('Component rendered with:', value);

    // Track effect runs
    useEffect(() => {
        console.log('Effect ran');
        return () => console.log('Effect cleanup');
    }, [value]);

    // Track why component rendered
    useEffect(() => {
        console.log('Value changed from', prevValue, 'to', value);
    });

    return <div>{value}</div>;
    }`})})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Custom useWhyDidYouUpdate Hook"}),r.jsx("p",{children:"Track which props caused a re-render."}),r.jsx("pre",{children:r.jsx("code",{children:`function useWhyDidYouUpdate(name, props) {
    const previousProps = useRef();

    useEffect(() => {
        if (previousProps.current) {
        const allKeys = Object.keys({ ...previousProps.current, ...props });
        const changedProps = {};

        allKeys.forEach(key => {
            if (previousProps.current[key] !== props[key]) {
            changedProps[key] = {
                from: previousProps.current[key],
                to: props[key]
            };
            }
        });

        if (Object.keys(changedProps).length > 0) {
            console.log('[why-did-you-update]', name, changedProps);
        }
        }

        previousProps.current = props;
    });
    }

    // Usage
    function Component(props) {
    useWhyDidYouUpdate('Component', props);
    return <div>{props.value}</div>;
    }`})})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Performance Optimization Checklist"}),r.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Optimization Steps:"}),r.jsxs("ol",{style:{paddingLeft:"var(--space-6)"},children:[r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Profile first"})," - Measure before optimizing"]}),r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Use composition"})," - Primary optimization technique"]}),r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Colocate state"})," - Keep state close to where it's used"]}),r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Code split"})," - Lazy load heavy components"]}),r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Optimize context"})," - Split providers, memoize values"]}),r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Use memo selectively"})," - Only for expensive components"]}),r.jsxs("li",{style:{color:"white"},children:[r.jsx("strong",{children:"Profile again"})," - Verify improvements"]})]})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Common Performance Mistakes"}),r.jsxs("div",{style:{background:"var(--color-error)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Avoid These:"}),r.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Creating objects/arrays in render"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Inline function definitions in JSX"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Lifting state too high"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Not using keys in lists"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Premature optimization"}),r.jsx("li",{style:{color:"white"},children:"Over-memoization"})]})]})]}),r.jsxs("section",{children:[r.jsx("h2",{children:"Key Takeaways"}),r.jsxs("ul",{children:[r.jsx("li",{children:"Use React DevTools Profiler to identify bottlenecks"}),r.jsx("li",{children:"Look for long render times and unnecessary re-renders"}),r.jsx("li",{children:"Console logging helps track renders and effects"}),r.jsx("li",{children:"Create custom hooks to debug prop changes"}),r.jsx("li",{children:"Always profile before and after optimizations"}),r.jsx("li",{children:"Follow the optimization checklist systematically"}),r.jsx("li",{children:"Avoid common mistakes like creating objects in render"})]})]})]})}export{l as default,t as playgroundConfig};
//# sourceMappingURL=ProfilingDebugging-BdnTcPZK.js.map
