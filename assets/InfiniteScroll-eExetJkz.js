import{r as n,j as e}from"./react-vendor-olMRkPl8.js";import{L as f}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const v=`import { useState, useEffect, useRef } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundConfig } from '@components/playground'\r
import sourceCode from './InfiniteScroll.tsx?raw'\r
\r
// --- Mock API ---\r
const PAGE_SIZE = 20\r
const TOTAL_ITEMS = 100 // Limit to demonstrate "End of list" state\r
\r
function fetchItems(page: number): Promise<string[]> {\r
    return new Promise((resolve) => {\r
        setTimeout(() => {\r
            const start = (page - 1) * PAGE_SIZE\r
            // Generate mock items\r
            const newItems = Array.from({ length: PAGE_SIZE }, (_, i) => {\r
                const index = start + i + 1\r
                return \`Item #\${index}: \${Math.random().toString(36).substring(7)}\`\r
            })\r
\r
            // Simulate end of data\r
            if (start >= TOTAL_ITEMS) {\r
                resolve([])\r
            } else {\r
                resolve(newItems)\r
            }\r
        }, 1000) // 1s delay\r
    })\r
}\r
\r
// --- Playground Config ---\r
export const playgroundConfig: PlaygroundConfig = {\r
    files: [\r
        {\r
            name: 'App.tsx',\r
            language: 'tsx',\r
            code: \`import { useState, useEffect, useRef } from 'react'\r
\r
const PAGE_SIZE = 15\r
const TOTAL_ITEMS = 75\r
\r
function fetchItems(page: number): Promise<string[]> {\r
    return new Promise((resolve) => {\r
        setTimeout(() => {\r
            const start = (page - 1) * PAGE_SIZE\r
            if (start >= TOTAL_ITEMS) {\r
                resolve([])\r
                return\r
            }\r
            const items = Array.from({ length: PAGE_SIZE }, (_, i) => {\r
                const index = start + i + 1\r
                if (index > TOTAL_ITEMS) return null\r
                return \\\`Item #\\\${index} - \\\${Math.random().toString(36).substring(2, 8)}\\\`\r
            }).filter(Boolean) as string[]\r
            resolve(items)\r
        }, 800)\r
    })\r
}\r
\r
export default function App() {\r
    const [items, setItems] = useState<string[]>([])\r
    const [page, setPage] = useState(1)\r
    const [loading, setLoading] = useState(false)\r
    const [hasMore, setHasMore] = useState(true)\r
    const sentinelRef = useRef<HTMLDivElement>(null)\r
\r
    useEffect(() => {\r
        const observer = new IntersectionObserver(\r
            (entries) => {\r
                if (entries[0].isIntersecting && hasMore && !loading) {\r
                    setPage(prev => prev + 1)\r
                }\r
            },\r
            { threshold: 1.0 }\r
        )\r
\r
        if (sentinelRef.current) {\r
            observer.observe(sentinelRef.current)\r
        }\r
\r
        return () => observer.disconnect()\r
    }, [hasMore, loading])\r
\r
    useEffect(() => {\r
        setLoading(true)\r
        fetchItems(page).then(newItems => {\r
            if (newItems.length === 0) {\r
                setHasMore(false)\r
            } else {\r
                setItems(prev => [...prev, ...newItems])\r
            }\r
            setLoading(false)\r
        })\r
    }, [page])\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Infinite Scroll</h2>\r
            <p style={{ color: 'var(--pg-muted)', marginBottom: 12 }}>\r
                Scroll down to load more items automatically.\r
            </p>\r
            <div style={{\r
                height: 320,\r
                overflowY: 'auto',\r
                border: '1px solid var(--pg-card-border)',\r
                borderRadius: 8,\r
                background: 'var(--pg-card)',\r
            }}>\r
                {items.map((item, index) => (\r
                    <div\r
                        key={index}\r
                        style={{\r
                            padding: '14px 16px',\r
                            borderBottom: '1px solid #eee',\r
                            background: 'var(--pg-card)',\r
                        }}\r
                    >\r
                        {item}\r
                    </div>\r
                ))}\r
                <div\r
                    ref={sentinelRef}\r
                    style={{\r
                        height: 40,\r
                        display: 'flex',\r
                        alignItems: 'center',\r
                        justifyContent: 'center',\r
                        color: 'var(--pg-muted)',\r
                        fontSize: 14,\r
                    }}\r
                >\r
                    {loading && <span>Loading more...</span>}\r
                    {!hasMore && <span>You have reached the end!</span>}\r
                </div>\r
            </div>\r
            <p style={{ marginTop: 12, fontSize: 13, color: '#999' }}>\r
                Loaded {items.length} of {TOTAL_ITEMS} items\r
            </p>\r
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
// --- Component ---\r
export default function InfiniteScroll() {\r
    const [items, setItems] = useState<string[]>([])\r
    const [page, setPage] = useState(1)\r
    const [loading, setLoading] = useState(false)\r
    const [hasMore, setHasMore] = useState(true)\r
\r
    // The "Sentinel" ref - the element we observe\r
    const observerTarget = useRef<HTMLDivElement>(null)\r
\r
    useEffect(() => {\r
        const observer = new IntersectionObserver(\r
            (entries) => {\r
                if (entries[0].isIntersecting && hasMore && !loading) {\r
                    setPage(prev => prev + 1)\r
                }\r
            },\r
            { threshold: 1.0 }\r
        )\r
\r
        if (observerTarget.current) {\r
            observer.observe(observerTarget.current)\r
        }\r
\r
        return () => observer.disconnect()\r
    }, [hasMore, loading])\r
\r
    // Fetch data when page changes\r
    useEffect(() => {\r
        setLoading(true)\r
        fetchItems(page).then(newItems => {\r
            if (newItems.length === 0) {\r
                setHasMore(false)\r
            } else {\r
                setItems(prev => [...prev, ...newItems])\r
            }\r
            setLoading(false)\r
        })\r
    }, [page])\r
\r
    return (\r
        <LessonLayout title="Infinite Scroll" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>\r
            <p>\r
                Loads more data automatically when you scroll to the bottom using\r
                <code>IntersectionObserver</code>.\r
            </p>\r
\r
            <div style={{\r
                height: 400,\r
                overflowY: 'auto',\r
                border: '1px solid var(--border-color)',\r
                borderRadius: 8,\r
                background: 'var(--bg-secondary)',\r
                position: 'relative'\r
            }}>\r
                {items.map((item, index) => (\r
                    <div\r
                        key={index}\r
                        style={{\r
                            padding: '20px',\r
                            borderBottom: '1px solid var(--border-color)',\r
                            background: 'var(--bg-primary)'\r
                        }}\r
                    >\r
                        {item}\r
                    </div>\r
                ))}\r
\r
                {/* Sentinel Element */}\r
                <div ref={observerTarget} style={{ height: 20, margin: 10, textAlign: 'center', color: 'var(--pg-muted)' }}>\r
                    {loading && <span>Loading more...</span>}\r
                    {!hasMore && <span>You have reached the end!</span>}\r
                </div>\r
            </div>\r
\r
            <div style={{ marginTop: 40, padding: 20, background: 'var(--bg-tertiary)', borderRadius: 8 }}>\r
                <h3>Under the Hood: IntersectionObserver</h3>\r
                <p>\r
                    We place a hidden (or visible loading) element at the bottom of the list.\r
                    When the browser detects it's visible, we increment the page number.\r
                </p>\r
                <pre style={{ margin: 0 }}>{\`const observer = new IntersectionObserver((entries) => {\r
  // If sentinel is visible AND we have more data AND not currently loading\r
  if (entries[0].isIntersecting && hasMore && !loading) {\r
    setPage(prev => prev + 1);\r
  }\r
});\r
\r
observer.observe(sentinelRef.current);\`}</pre>\r
            </div>\r
        </LessonLayout>\r
    )\r
}\r
`,u=20,h=100;function b(l){return new Promise(o=>{setTimeout(()=>{const t=(l-1)*u,c=Array.from({length:u},(i,a)=>`Item #${t+a+1}: ${Math.random().toString(36).substring(7)}`);t>=h?o([]):o(c)},1e3)})}const I={files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect, useRef } from 'react'

const PAGE_SIZE = 15
const TOTAL_ITEMS = 75

function fetchItems(page: number): Promise<string[]> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const start = (page - 1) * PAGE_SIZE
            if (start >= TOTAL_ITEMS) {
                resolve([])
                return
            }
            const items = Array.from({ length: PAGE_SIZE }, (_, i) => {
                const index = start + i + 1
                if (index > TOTAL_ITEMS) return null
                return \`Item #\${index} - \${Math.random().toString(36).substring(2, 8)}\`
            }).filter(Boolean) as string[]
            resolve(items)
        }, 800)
    })
}

export default function App() {
    const [items, setItems] = useState<string[]>([])
    const [page, setPage] = useState(1)
    const [loading, setLoading] = useState(false)
    const [hasMore, setHasMore] = useState(true)
    const sentinelRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasMore && !loading) {
                    setPage(prev => prev + 1)
                }
            },
            { threshold: 1.0 }
        )

        if (sentinelRef.current) {
            observer.observe(sentinelRef.current)
        }

        return () => observer.disconnect()
    }, [hasMore, loading])

    useEffect(() => {
        setLoading(true)
        fetchItems(page).then(newItems => {
            if (newItems.length === 0) {
                setHasMore(false)
            } else {
                setItems(prev => [...prev, ...newItems])
            }
            setLoading(false)
        })
    }, [page])

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Infinite Scroll</h2>
            <p style={{ color: 'var(--pg-muted)', marginBottom: 12 }}>
                Scroll down to load more items automatically.
            </p>
            <div style={{
                height: 320,
                overflowY: 'auto',
                border: '1px solid var(--pg-card-border)',
                borderRadius: 8,
                background: 'var(--pg-card)',
            }}>
                {items.map((item, index) => (
                    <div
                        key={index}
                        style={{
                            padding: '14px 16px',
                            borderBottom: '1px solid #eee',
                            background: 'var(--pg-card)',
                        }}
                    >
                        {item}
                    </div>
                ))}
                <div
                    ref={sentinelRef}
                    style={{
                        height: 40,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--pg-muted)',
                        fontSize: 14,
                    }}
                >
                    {loading && <span>Loading more...</span>}
                    {!hasMore && <span>You have reached the end!</span>}
                </div>
            </div>
            <p style={{ marginTop: 12, fontSize: 13, color: '#999' }}>
                Loaded {items.length} of {TOTAL_ITEMS} items
            </p>
        </div>
    )
}
`}],entryFile:"App.tsx",height:450};function E(){const[l,o]=n.useState([]),[t,c]=n.useState(1),[i,a]=n.useState(!1),[d,m]=n.useState(!0),g=n.useRef(null);return n.useEffect(()=>{const r=new IntersectionObserver(s=>{s[0].isIntersecting&&d&&!i&&c(p=>p+1)},{threshold:1});return g.current&&r.observe(g.current),()=>r.disconnect()},[d,i]),n.useEffect(()=>{a(!0),b(t).then(r=>{r.length===0?m(!1):o(s=>[...s,...r]),a(!1)})},[t]),e.jsxs(f,{title:"Infinite Scroll",playgroundConfig:I,sourceCode:v,children:[e.jsxs("p",{children:["Loads more data automatically when you scroll to the bottom using",e.jsx("code",{children:"IntersectionObserver"}),"."]}),e.jsxs("div",{style:{height:400,overflowY:"auto",border:"1px solid var(--border-color)",borderRadius:8,background:"var(--bg-secondary)",position:"relative"},children:[l.map((r,s)=>e.jsx("div",{style:{padding:"20px",borderBottom:"1px solid var(--border-color)",background:"var(--bg-primary)"},children:r},s)),e.jsxs("div",{ref:g,style:{height:20,margin:10,textAlign:"center",color:"var(--pg-muted)"},children:[i&&e.jsx("span",{children:"Loading more..."}),!d&&e.jsx("span",{children:"You have reached the end!"})]})]}),e.jsxs("div",{style:{marginTop:40,padding:20,background:"var(--bg-tertiary)",borderRadius:8},children:[e.jsx("h3",{children:"Under the Hood: IntersectionObserver"}),e.jsx("p",{children:"We place a hidden (or visible loading) element at the bottom of the list. When the browser detects it's visible, we increment the page number."}),e.jsx("pre",{style:{margin:0},children:`const observer = new IntersectionObserver((entries) => {
  // If sentinel is visible AND we have more data AND not currently loading
  if (entries[0].isIntersecting && hasMore && !loading) {
    setPage(prev => prev + 1);
  }
});

observer.observe(sentinelRef.current);`})]})]})}export{E as default,I as playgroundConfig};
//# sourceMappingURL=InfiniteScroll-eExetJkz.js.map
