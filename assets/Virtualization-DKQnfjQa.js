import{j as r,r as l}from"./react-vendor-olMRkPl8.js";import{L as f}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const x=`import { useState } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
\r
import sourceCode from './Virtualization.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
  {\r
    id: 'naive-render-all',\r
    label: 'Before — render all 5,000',\r
    description:\r
      "Map over the whole array and emit a DOM node per item. The first paint is slow, scrolling stutters, and the page allocates 5,000 React fibers it doesn't need.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`const ITEMS = Array.from({ length: 5000 }, (_, i) => ({\r
    id: i,\r
    text: 'Item #' + (i + 1),\r
}))\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>5,000 items, all in the DOM</h2>\r
            <p>Initial paint stalls; scroll feels heavy.</p>\r
            <div style={{ height: 320, overflowY: 'auto', border: '1px solid var(--pg-card-border)', borderRadius: 8 }}>\r
                {ITEMS.map(item => (\r
                    <div key={item.id} style={{ height: 32, padding: '0 12px', display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--pg-card-border)', fontSize: 13 }}>\r
                        {item.text}\r
                    </div>\r
                ))}\r
            </div>\r
        </div>\r
    )\r
}\r
\`,\r
      },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 420,\r
  },\r
  {\r
    id: 'virtualized',\r
    label: 'After — windowed (~20 nodes)',\r
    description:\r
      "Only render the items currently visible in the viewport, plus a small buffer. The full scroll height is preserved by an absolutely-positioned spacer, so the user can't tell from the outside.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState } from 'react'\r
\r
const ITEMS = Array.from({ length: 10000 }, (_, i) => ({\r
  id: i,\r
  text: \\\`Item #\\\${i + 1} - \\\${Math.random().toString(36).substring(7)}\\\`,\r
}))\r
\r
interface VirtualListProps<T> {\r
  items: T[]\r
  itemHeight: number\r
  containerHeight: number\r
  renderItem: (item: T) => React.ReactNode\r
}\r
\r
function VirtualList<T>({ items, itemHeight, containerHeight, renderItem }: VirtualListProps<T>) {\r
  const [scrollTop, setScrollTop] = useState(0)\r
\r
  const totalHeight = items.length * itemHeight\r
  const startIndex = Math.floor(scrollTop / itemHeight)\r
  const buffer = 5\r
  const endIndex = Math.min(\r
    items.length - 1,\r
    Math.floor((scrollTop + containerHeight) / itemHeight) + buffer\r
  )\r
  const actualStartIndex = Math.max(0, startIndex - buffer)\r
  const visibleItems = items.slice(actualStartIndex, endIndex + 1)\r
  const offsetY = actualStartIndex * itemHeight\r
\r
  return (\r
    <div\r
      onScroll={(e) => setScrollTop((e.target as HTMLDivElement).scrollTop)}\r
      style={{ height: containerHeight, overflowY: 'auto', position: 'relative' }}\r
    >\r
      <div style={{ height: totalHeight, position: 'relative' }}>\r
        <div style={{ transform: \\\`translateY(\\\${offsetY}px)\\\` }}>\r
          {visibleItems.map((item) => renderItem(item))}\r
        </div>\r
      </div>\r
    </div>\r
  )\r
}\r
\r
export default function App() {\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>Virtualized List (10,000 items)</h2>\r
      <p>Only ~20 DOM nodes are rendered at a time. Scroll to see it in action!</p>\r
\r
      <div style={{\r
        height: 350,\r
        background: 'var(--pg-card)',\r
        border: '1px solid var(--pg-card-border)',\r
        borderRadius: 8,\r
        overflow: 'hidden',\r
      }}>\r
        <VirtualList\r
          items={ITEMS}\r
          itemHeight={35}\r
          containerHeight={350}\r
          renderItem={(item) => (\r
            <div\r
              key={item.id}\r
              style={{\r
                height: 35,\r
                display: 'flex',\r
                alignItems: 'center',\r
                padding: '0 16px',\r
                borderBottom: '1px solid var(--pg-card-border)',\r
                fontSize: 13,\r
                boxSizing: 'border-box',\r
              }}\r
            >\r
              {item.text}\r
            </div>\r
          )}\r
        />\r
      </div>\r
\r
      <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 8 }}>\r
        Total items: {ITEMS.length} | Only visible items are in the DOM\r
      </p>\r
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
// Generates 10,000 items\r
const ITEMS = Array.from({ length: 10000 }, (_, i) => ({\r
  id: i,\r
  text: \`Item #\${i + 1} - \${Math.random().toString(36).substring(7)}\`,\r
}))\r
\r
export default function Virtualization() {\r
  return (\r
    <LessonLayout title="Virtualization (Windowing)" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <p>\r
        Rendering large lists of data can significantly degrade performance. <strong>Virtualization</strong> (or windowing) is a technique where you only render the items that are currently visible to the user.\r
      </p>\r
\r
      {/* Introduction */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>The Problem: DOM Weight</h2>\r
        <p>\r
          Browsers are fast, but creating and layouting thousands of DOM nodes takes time.\r
        </p>\r
        <ul style={{ paddingLeft: 'var(--space-6)', margin: 'var(--space-4) 0' }}>\r
          <li style={{ marginBottom: 'var(--space-2)' }}>High memory usage</li>\r
          <li style={{ marginBottom: 'var(--space-2)' }}>Slow initial render</li>\r
          <li style={{ marginBottom: 'var(--space-2)' }}>Laggy scrolling due to massive style recalculations</li>\r
        </ul>\r
      </section>\r
\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>The Solution: Virtualization</h2>\r
        <p>\r
          Instead of rendering 10,000 items, we only render the ~20 items that fit on the screen.\r
          As the user scrolls, we swap out the data. The DOM node count stays constant (e.g., ~20 nodes), regardless of the list size.\r
        </p>\r
      </section>\r
\r
      {/* Slow Approach Demo */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <SlowListDemo />\r
      </section>\r
\r
      {/* Fast Approach Demo */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <VirtualListDemo />\r
      </section>\r
    </LessonLayout>\r
  )\r
}\r
\r
function SlowListDemo() {\r
  const [show, setShow] = useState(false)\r
\r
  return (\r
    <div\r
      style={{\r
        background: 'var(--bg-secondary)',\r
        padding: 'var(--space-6)',\r
        borderRadius: 'var(--radius-lg)',\r
      }}\r
    >\r
      <h2 style={{ color: 'var(--color-error)' }}>The Slow Approach</h2>\r
      <p style={{ marginBottom: 'var(--space-4)' }}>\r
        Clicking the button below will render <strong>10,000 items</strong> directly to the DOM.\r
        Notice the slight freeze?\r
      </p>\r
\r
      <button\r
        onClick={() => setShow(!show)}\r
        style={{\r
          padding: 'var(--space-3) var(--space-6)',\r
          background: 'var(--color-error)',\r
          color: 'white',\r
          border: 'none',\r
          borderRadius: 'var(--radius-md)',\r
          cursor: 'pointer',\r
          marginBottom: 'var(--space-4)',\r
        }}\r
      >\r
        {show ? 'Hide List' : 'Render 10,000 Items'}\r
      </button>\r
\r
      {show && (\r
        <div\r
          style={{\r
            height: '400px',\r
            overflow: 'auto',\r
            background: 'var(--pg-card)',\r
            border: '1px solid var(--border-color)',\r
            borderRadius: 'var(--radius-md)',\r
          }}\r
        >\r
          {ITEMS.map((item) => (\r
            <div\r
              key={item.id}\r
              style={{\r
                height: '35px',\r
                display: 'flex',\r
                alignItems: 'center',\r
                padding: '0 var(--space-4)',\r
                borderBottom: '1px solid var(--border-color)',\r
                fontSize: 'var(--font-size-sm)',\r
              }}\r
            >\r
              {item.text}\r
            </div>\r
          ))}\r
        </div>\r
      )}\r
    </div>\r
  )\r
}\r
\r
// --- Implementation of optimized list ---\r
\r
function VirtualListDemo() {\r
  return (\r
    <div\r
      style={{\r
        background: 'var(--bg-secondary)',\r
        padding: 'var(--space-6)',\r
        borderRadius: 'var(--radius-lg)',\r
      }}\r
    >\r
      <h2 style={{ color: 'var(--color-success)' }}>The Fast Approach</h2>\r
      <p style={{ marginBottom: 'var(--space-4)' }}>\r
        This list handles the same <strong>10,000 items</strong>, but uses windowing.\r
        It starts almost instantly and scrolls smoothly.\r
      </p>\r
\r
      <div\r
        style={{\r
          height: '400px',\r
          background: 'var(--pg-card)',\r
          border: '1px solid var(--border-color)',\r
          borderRadius: 'var(--radius-md)',\r
          overflow: 'hidden',\r
        }}\r
      >\r
        <VirtualList\r
          items={ITEMS}\r
          itemHeight={35}\r
          containerHeight={400}\r
          renderItem={(item) => (\r
            <div\r
              key={item.id}\r
              style={{\r
                height: '35px',\r
                display: 'flex',\r
                alignItems: 'center',\r
                padding: '0 var(--space-4)',\r
                borderBottom: '1px solid var(--border-color)',\r
                fontSize: 'var(--font-size-sm)',\r
                boxSizing: 'border-box',\r
              }}\r
            >\r
              {item.text}\r
            </div>\r
          )}\r
        />\r
      </div>\r
\r
      <div style={{ marginTop: 'var(--space-6)' }}>\r
        <h3>Under the Hood</h3>\r
        <pre style={{ background: 'var(--bg-tertiary)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)' }}>\r
          <code>{\`function VirtualList({ items, itemHeight, containerHeight }) {\r
  const [scrollTop, setScrollTop] = useState(0);\r
\r
  // 1. Calculate the total height of the phantom container\r
  const totalHeight = items.length * itemHeight;\r
\r
  // 2. Determine which items are visible\r
  const startIndex = Math.floor(scrollTop / itemHeight);\r
  const endIndex = Math.min(\r
    items.length - 1,\r
    Math.floor((scrollTop + containerHeight) / itemHeight)\r
  );\r
\r
  // 3. Slice the data\r
  const visibleItems = items.slice(startIndex, endIndex + 1);\r
\r
  // 4. Render with absolute positioning\r
  return (\r
    <div onScroll={e => setScrollTop(e.target.scrollTop)} ...>\r
      <div style={{ height: totalHeight, position: 'relative' }}>\r
        {visibleItems.map((item, index) => (\r
          <div style={{\r
            position: 'absolute',\r
            top: (startIndex + index) * itemHeight,\r
            height: itemHeight\r
          }}>\r
            {renderItem(item)}\r
          </div>\r
        ))}\r
      </div>\r
    </div>\r
  );\r
}\`}</code>\r
        </pre>\r
      </div>\r
    </div>\r
  )\r
}\r
\r
interface VirtualListProps<T> {\r
  items: T[]\r
  itemHeight: number\r
  containerHeight: number\r
  renderItem: (item: T) => React.ReactNode\r
}\r
\r
function VirtualList<T>({ items, itemHeight, containerHeight, renderItem }: VirtualListProps<T>) {\r
  const [scrollTop, setScrollTop] = useState(0)\r
\r
  // Total height of the scrollable content\r
  const totalHeight = items.length * itemHeight\r
\r
  // Calculate start and end indices\r
  const startIndex = Math.floor(scrollTop / itemHeight)\r
  // Add a buffer of 5 items to prevent blank space during fast scrolling\r
  const buffer = 5\r
  const endIndex = Math.min(\r
    items.length - 1,\r
    Math.floor((scrollTop + containerHeight) / itemHeight) + buffer\r
  )\r
\r
  // Slice only the visible items + buffer\r
  const actualStartIndex = Math.max(0, startIndex - buffer)\r
  const visibleItems = items.slice(actualStartIndex, endIndex + 1)\r
\r
  // Calculate top padding to push items down to correct position\r
  const offsetY = actualStartIndex * itemHeight\r
\r
  return (\r
    <div\r
      onScroll={(e) => setScrollTop((e.target as HTMLDivElement).scrollTop)}\r
      style={{\r
        height: \`\${containerHeight}px\`,\r
        overflowY: 'auto',\r
        position: 'relative',\r
      }}\r
    >\r
      <div\r
        style={{\r
          height: \`\${totalHeight}px\`,\r
          position: 'relative',\r
        }}\r
      >\r
        <div\r
          style={{\r
            transform: \`translateY(\${offsetY}px)\`,\r
          }}\r
        >\r
          {visibleItems.map((item) => renderItem(item))}\r
        </div>\r
      </div>\r
    </div>\r
  )\r
}\r
`,y=[{id:"naive-render-all",label:"Before — render all 5,000",description:"Map over the whole array and emit a DOM node per item. The first paint is slow, scrolling stutters, and the page allocates 5,000 React fibers it doesn't need.",files:[{name:"App.tsx",language:"tsx",code:`const ITEMS = Array.from({ length: 5000 }, (_, i) => ({
    id: i,
    text: 'Item #' + (i + 1),
}))

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>5,000 items, all in the DOM</h2>
            <p>Initial paint stalls; scroll feels heavy.</p>
            <div style={{ height: 320, overflowY: 'auto', border: '1px solid var(--pg-card-border)', borderRadius: 8 }}>
                {ITEMS.map(item => (
                    <div key={item.id} style={{ height: 32, padding: '0 12px', display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--pg-card-border)', fontSize: 13 }}>
                        {item.text}
                    </div>
                ))}
            </div>
        </div>
    )
}
`}],entryFile:"App.tsx",height:420},{id:"virtualized",label:"After — windowed (~20 nodes)",description:"Only render the items currently visible in the viewport, plus a small buffer. The full scroll height is preserved by an absolutely-positioned spacer, so the user can't tell from the outside.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

const ITEMS = Array.from({ length: 10000 }, (_, i) => ({
  id: i,
  text: \`Item #\${i + 1} - \${Math.random().toString(36).substring(7)}\`,
}))

interface VirtualListProps<T> {
  items: T[]
  itemHeight: number
  containerHeight: number
  renderItem: (item: T) => React.ReactNode
}

function VirtualList<T>({ items, itemHeight, containerHeight, renderItem }: VirtualListProps<T>) {
  const [scrollTop, setScrollTop] = useState(0)

  const totalHeight = items.length * itemHeight
  const startIndex = Math.floor(scrollTop / itemHeight)
  const buffer = 5
  const endIndex = Math.min(
    items.length - 1,
    Math.floor((scrollTop + containerHeight) / itemHeight) + buffer
  )
  const actualStartIndex = Math.max(0, startIndex - buffer)
  const visibleItems = items.slice(actualStartIndex, endIndex + 1)
  const offsetY = actualStartIndex * itemHeight

  return (
    <div
      onScroll={(e) => setScrollTop((e.target as HTMLDivElement).scrollTop)}
      style={{ height: containerHeight, overflowY: 'auto', position: 'relative' }}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        <div style={{ transform: \`translateY(\${offsetY}px)\` }}>
          {visibleItems.map((item) => renderItem(item))}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>Virtualized List (10,000 items)</h2>
      <p>Only ~20 DOM nodes are rendered at a time. Scroll to see it in action!</p>

      <div style={{
        height: 350,
        background: 'var(--pg-card)',
        border: '1px solid var(--pg-card-border)',
        borderRadius: 8,
        overflow: 'hidden',
      }}>
        <VirtualList
          items={ITEMS}
          itemHeight={35}
          containerHeight={350}
          renderItem={(item) => (
            <div
              key={item.id}
              style={{
                height: 35,
                display: 'flex',
                alignItems: 'center',
                padding: '0 16px',
                borderBottom: '1px solid var(--pg-card-border)',
                fontSize: 13,
                boxSizing: 'border-box',
              }}
            >
              {item.text}
            </div>
          )}
        />
      </div>

      <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 8 }}>
        Total items: {ITEMS.length} | Only visible items are in the DOM
      </p>
    </div>
  )
}
`}],entryFile:"App.tsx",height:500}],d=Array.from({length:1e4},(e,t)=>({id:t,text:`Item #${t+1} - ${Math.random().toString(36).substring(7)}`}));function L(){return r.jsxs(f,{title:"Virtualization (Windowing)",playgroundVariants:y,sourceCode:x,children:[r.jsxs("p",{children:["Rendering large lists of data can significantly degrade performance. ",r.jsx("strong",{children:"Virtualization"})," (or windowing) is a technique where you only render the items that are currently visible to the user."]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"The Problem: DOM Weight"}),r.jsx("p",{children:"Browsers are fast, but creating and layouting thousands of DOM nodes takes time."}),r.jsxs("ul",{style:{paddingLeft:"var(--space-6)",margin:"var(--space-4) 0"},children:[r.jsx("li",{style:{marginBottom:"var(--space-2)"},children:"High memory usage"}),r.jsx("li",{style:{marginBottom:"var(--space-2)"},children:"Slow initial render"}),r.jsx("li",{style:{marginBottom:"var(--space-2)"},children:"Laggy scrolling due to massive style recalculations"})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"The Solution: Virtualization"}),r.jsx("p",{children:"Instead of rendering 10,000 items, we only render the ~20 items that fit on the screen. As the user scrolls, we swap out the data. The DOM node count stays constant (e.g., ~20 nodes), regardless of the list size."})]}),r.jsx("section",{style:{marginBottom:"var(--space-8)"},children:r.jsx(b,{})}),r.jsx("section",{style:{marginBottom:"var(--space-8)"},children:r.jsx(I,{})})]})}function b(){const[e,t]=l.useState(!1);return r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)"},children:[r.jsx("h2",{style:{color:"var(--color-error)"},children:"The Slow Approach"}),r.jsxs("p",{style:{marginBottom:"var(--space-4)"},children:["Clicking the button below will render ",r.jsx("strong",{children:"10,000 items"})," directly to the DOM. Notice the slight freeze?"]}),r.jsx("button",{onClick:()=>t(!e),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-error)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:e?"Hide List":"Render 10,000 Items"}),e&&r.jsx("div",{style:{height:"400px",overflow:"auto",background:"var(--pg-card)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)"},children:d.map(n=>r.jsx("div",{style:{height:"35px",display:"flex",alignItems:"center",padding:"0 var(--space-4)",borderBottom:"1px solid var(--border-color)",fontSize:"var(--font-size-sm)"},children:n.text},n.id))})]})}function I(){return r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)"},children:[r.jsx("h2",{style:{color:"var(--color-success)"},children:"The Fast Approach"}),r.jsxs("p",{style:{marginBottom:"var(--space-4)"},children:["This list handles the same ",r.jsx("strong",{children:"10,000 items"}),", but uses windowing. It starts almost instantly and scrolls smoothly."]}),r.jsx("div",{style:{height:"400px",background:"var(--pg-card)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",overflow:"hidden"},children:r.jsx(S,{items:d,itemHeight:35,containerHeight:400,renderItem:e=>r.jsx("div",{style:{height:"35px",display:"flex",alignItems:"center",padding:"0 var(--space-4)",borderBottom:"1px solid var(--border-color)",fontSize:"var(--font-size-sm)",boxSizing:"border-box"},children:e.text},e.id)})}),r.jsxs("div",{style:{marginTop:"var(--space-6)"},children:[r.jsx("h3",{children:"Under the Hood"}),r.jsx("pre",{style:{background:"var(--bg-tertiary)",padding:"var(--space-4)",borderRadius:"var(--radius-md)"},children:r.jsx("code",{children:`function VirtualList({ items, itemHeight, containerHeight }) {
  const [scrollTop, setScrollTop] = useState(0);

  // 1. Calculate the total height of the phantom container
  const totalHeight = items.length * itemHeight;

  // 2. Determine which items are visible
  const startIndex = Math.floor(scrollTop / itemHeight);
  const endIndex = Math.min(
    items.length - 1,
    Math.floor((scrollTop + containerHeight) / itemHeight)
  );

  // 3. Slice the data
  const visibleItems = items.slice(startIndex, endIndex + 1);

  // 4. Render with absolute positioning
  return (
    <div onScroll={e => setScrollTop(e.target.scrollTop)} ...>
      <div style={{ height: totalHeight, position: 'relative' }}>
        {visibleItems.map((item, index) => (
          <div style={{
            position: 'absolute',
            top: (startIndex + index) * itemHeight,
            height: itemHeight
          }}>
            {renderItem(item)}
          </div>
        ))}
      </div>
    </div>
  );
}`})})]})]})}function S({items:e,itemHeight:t,containerHeight:n,renderItem:c}){const[o,h]=l.useState(0),m=e.length*t,p=Math.floor(o/t),s=5,g=Math.min(e.length-1,Math.floor((o+n)/t)+s),a=Math.max(0,p-s),u=e.slice(a,g+1),v=a*t;return r.jsx("div",{onScroll:i=>h(i.target.scrollTop),style:{height:`${n}px`,overflowY:"auto",position:"relative"},children:r.jsx("div",{style:{height:`${m}px`,position:"relative"},children:r.jsx("div",{style:{transform:`translateY(${v}px)`},children:u.map(i=>c(i))})})})}export{L as default,y as playgroundVariants};
//# sourceMappingURL=Virtualization-DKQnfjQa.js.map
