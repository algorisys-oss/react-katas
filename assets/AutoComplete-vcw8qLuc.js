import{r as s,j as r}from"./react-vendor-olMRkPl8.js";import{L as m}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";function x(i,a){const[o,n]=s.useState(i);return s.useEffect(()=>{const d=setTimeout(()=>{n(i)},a);return()=>{clearTimeout(d)}},[i,a]),o}const v=`import { useState, useEffect, useRef, KeyboardEvent } from 'react'\r
import { useDebounce } from '@hooks/use-debounce'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundConfig } from '@components/playground'\r
import sourceCode from './AutoComplete.tsx?raw'\r
\r
// --- Mock Data & API ---\r
const FRUITS = [\r
    'Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry', 'Blueberry',\r
    'Cherry', 'Coconut', 'Cranberry', 'Date', 'Dragonfruit', 'Durian',\r
    'Elderberry', 'Fig', 'Grape', 'Grapefruit', 'Guava', 'Honeydew',\r
    'Jackfruit', 'Kiwi', 'Lemon', 'Lime', 'Lychee', 'Mango',\r
    'Melon', 'Nectarine', 'Orange', 'Papaya', 'Passion Fruit', 'Peach',\r
    'Pear', 'Pineapple', 'Plum', 'Pomegranate', 'Raspberry', 'Strawberry',\r
    'Tangerine', 'Watermelon'\r
]\r
\r
function fakeApi(query: string): Promise<string[]> {\r
    return new Promise((resolve) => {\r
        // Random delay between 200ms and 800ms to simulate network unpredictability\r
        const delay = Math.random() * 600 + 200\r
        setTimeout(() => {\r
            const results = FRUITS.filter(item =>\r
                item.toLowerCase().includes(query.toLowerCase())\r
            )\r
            resolve(results)\r
        }, delay)\r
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
const FRUITS = [\r
    'Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry', 'Blueberry',\r
    'Cherry', 'Coconut', 'Cranberry', 'Date', 'Dragonfruit', 'Durian',\r
    'Elderberry', 'Fig', 'Grape', 'Grapefruit', 'Guava', 'Honeydew',\r
    'Jackfruit', 'Kiwi', 'Lemon', 'Lime', 'Lychee', 'Mango',\r
    'Melon', 'Nectarine', 'Orange', 'Papaya', 'Passion Fruit', 'Peach',\r
    'Pear', 'Pineapple', 'Plum', 'Pomegranate', 'Raspberry', 'Strawberry',\r
    'Tangerine', 'Watermelon',\r
]\r
\r
function fakeApi(query: string): Promise<string[]> {\r
    return new Promise((resolve) => {\r
        const delay = Math.random() * 600 + 200\r
        setTimeout(() => {\r
            const results = FRUITS.filter(item =>\r
                item.toLowerCase().includes(query.toLowerCase())\r
            )\r
            resolve(results)\r
        }, delay)\r
    })\r
}\r
\r
function useDebounce(value: string, delay: number) {\r
    const [debouncedValue, setDebouncedValue] = useState(value)\r
    useEffect(() => {\r
        const timer = setTimeout(() => setDebouncedValue(value), delay)\r
        return () => clearTimeout(timer)\r
    }, [value, delay])\r
    return debouncedValue\r
}\r
\r
export default function App() {\r
    const [query, setQuery] = useState('')\r
    const [suggestions, setSuggestions] = useState<string[]>([])\r
    const [loading, setLoading] = useState(false)\r
    const [selectedIndex, setSelectedIndex] = useState(-1)\r
    const cache = useRef<Record<string, string[]>>({})\r
\r
    const debouncedQuery = useDebounce(query, 400)\r
\r
    useEffect(() => {\r
        if (!debouncedQuery.trim()) {\r
            setSuggestions([])\r
            return\r
        }\r
\r
        if (cache.current[debouncedQuery]) {\r
            setSuggestions(cache.current[debouncedQuery])\r
            return\r
        }\r
\r
        let isFresh = true\r
        setLoading(true)\r
\r
        fakeApi(debouncedQuery)\r
            .then(results => {\r
                if (!isFresh) return\r
                cache.current[debouncedQuery] = results\r
                setSuggestions(results)\r
            })\r
            .finally(() => {\r
                if (isFresh) setLoading(false)\r
            })\r
\r
        return () => { isFresh = false }\r
    }, [debouncedQuery])\r
\r
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {\r
        if (e.key === 'ArrowDown') {\r
            e.preventDefault()\r
            setSelectedIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : prev))\r
        } else if (e.key === 'ArrowUp') {\r
            e.preventDefault()\r
            setSelectedIndex(prev => (prev > 0 ? prev - 1 : -1))\r
        } else if (e.key === 'Enter') {\r
            if (selectedIndex >= 0 && suggestions[selectedIndex]) {\r
                setQuery(suggestions[selectedIndex])\r
                setSuggestions([])\r
                setSelectedIndex(-1)\r
            }\r
        } else if (e.key === 'Escape') {\r
            setSuggestions([])\r
        }\r
    }\r
\r
    const handleSelect = (value: string) => {\r
        setQuery(value)\r
        setSuggestions([])\r
        setSelectedIndex(-1)\r
    }\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Autocomplete / Typeahead</h2>\r
            <p style={{ color: 'var(--pg-muted)', marginBottom: 16 }}>\r
                Search for a fruit. Uses debouncing, caching, and keyboard navigation.\r
            </p>\r
            <div style={{ maxWidth: 360, position: 'relative' }}>\r
                <input\r
                    type="text"\r
                    value={query}\r
                    onChange={(e) => { setQuery(e.target.value); setSelectedIndex(-1) }}\r
                    onKeyDown={handleKeyDown}\r
                    placeholder="Type a fruit name..."\r
                    style={{\r
                        width: '100%',\r
                        padding: 10,\r
                        fontSize: 16,\r
                        borderRadius: 4,\r
                        border: '1px solid var(--pg-card-border)',\r
                        boxSizing: 'border-box',\r
                    }}\r
                />\r
                {loading && (\r
                    <div style={{ position: 'absolute', right: 10, top: 12, fontSize: 12, color: 'var(--pg-muted)' }}>\r
                        Loading...\r
                    </div>\r
                )}\r
                {suggestions.length > 0 && (\r
                    <ul style={{\r
                        position: 'absolute',\r
                        top: '100%',\r
                        left: 0,\r
                        right: 0,\r
                        background: 'var(--pg-card)',\r
                        border: '1px solid var(--pg-card-border)',\r
                        borderTop: 'none',\r
                        borderRadius: '0 0 4px 4px',\r
                        listStyle: 'none',\r
                        padding: 0,\r
                        margin: 0,\r
                        maxHeight: 200,\r
                        overflowY: 'auto',\r
                        zIndex: 10,\r
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',\r
                    }}>\r
                        {suggestions.map((item, index) => (\r
                            <li\r
                                key={item}\r
                                onClick={() => handleSelect(item)}\r
                                onMouseEnter={() => setSelectedIndex(index)}\r
                                style={{\r
                                    padding: 10,\r
                                    cursor: 'pointer',\r
                                    background: index === selectedIndex ? '#e3f2fd' : 'white',\r
                                    borderBottom: '1px solid #eee',\r
                                }}\r
                            >\r
                                {item}\r
                            </li>\r
                        ))}\r
                    </ul>\r
                )}\r
            </div>\r
        </div>\r
    )\r
}\r
\`,\r
        },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 400,\r
}\r
\r
// --- Components ---\r
export default function AutoComplete() {\r
    const [query, setQuery] = useState('')\r
    const [suggestions, setSuggestions] = useState<string[]>([])\r
    const [loading, setLoading] = useState(false)\r
    const [error, setError] = useState<string | null>(null)\r
    const [selectedIndex, setSelectedIndex] = useState(-1)\r
\r
    // We use a debounce hook to prevent API calls on every keystroke\r
    const debouncedQuery = useDebounce(query, 500)\r
\r
    // Cache to store results: { [query]: results[] }\r
    const cache = useRef<{ [key: string]: string[] }>({})\r
\r
    useEffect(() => {\r
        // If query is empty, clear results and return\r
        if (!debouncedQuery.trim()) {\r
            setSuggestions([])\r
            return\r
        }\r
\r
        // Check cache first\r
        if (cache.current[debouncedQuery]) {\r
            setSuggestions(cache.current[debouncedQuery])\r
            return\r
        }\r
\r
        let isFresh = true\r
        setLoading(true)\r
        setError(null)\r
\r
        fakeApi(debouncedQuery)\r
            .then(results => {\r
                // If the component unmounted or query changed, ignore this result (Race Condition check)\r
                if (!isFresh) return\r
\r
                // Update cache\r
                cache.current[debouncedQuery] = results\r
                setSuggestions(results)\r
            })\r
            .catch(() => {\r
                if (isFresh) setError('Failed to fetch suggestions')\r
            })\r
            .finally(() => {\r
                if (isFresh) setLoading(false)\r
            })\r
\r
        return () => {\r
            isFresh = false\r
        }\r
    }, [debouncedQuery])\r
\r
    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {\r
        if (e.key === 'ArrowDown') {\r
            e.preventDefault()\r
            setSelectedIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : prev))\r
        } else if (e.key === 'ArrowUp') {\r
            e.preventDefault()\r
            setSelectedIndex(prev => (prev > 0 ? prev - 1 : -1))\r
        } else if (e.key === 'Enter') {\r
            if (selectedIndex >= 0 && suggestions[selectedIndex]) {\r
                setQuery(suggestions[selectedIndex])\r
                setSuggestions([])\r
            }\r
        } else if (e.key === 'Escape') {\r
            setSuggestions([])\r
        }\r
    }\r
\r
    const handleSelect = (value: string) => {\r
        setQuery(value)\r
        setSuggestions([])\r
        setSelectedIndex(-1)\r
    }\r
\r
    return (\r
        <LessonLayout title="Auto-complete / Typeahead" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>\r
            <p>\r
                A search input that handles <strong>debouncing</strong>, <strong>caching</strong>,\r
                <strong> race conditions</strong>, and <strong>keyboard navigation</strong>.\r
            </p>\r
\r
            <div style={{ maxWidth: 400, marginTop: 20, position: 'relative' }}>\r
                <input\r
                    type="text"\r
                    value={query}\r
                    onChange={(e) => setQuery(e.target.value)}\r
                    onKeyDown={handleKeyDown}\r
                    placeholder="Search for a fruit (e.g., Apple)"\r
                    style={{\r
                        width: '100%',\r
                        padding: '10px',\r
                        fontSize: '16px',\r
                        borderRadius: '4px',\r
                        border: '1px solid var(--border-color)',\r
                        background: 'var(--bg-secondary)',\r
                        color: 'var(--text-primary)'\r
                    }}\r
                />\r
\r
                {loading && (\r
                    <div style={{ position: 'absolute', right: 10, top: 12, fontSize: '12px', color: 'var(--pg-muted)' }}>\r
                        Loading...\r
                    </div>\r
                )}\r
\r
                {error && (\r
                    <div style={{ position: 'absolute', right: 10, top: 12, fontSize: '12px', color: 'red' }}>\r
                        Error\r
                    </div>\r
                )}\r
\r
                {suggestions.length > 0 && (\r
                    <ul style={{\r
                        position: 'absolute',\r
                        top: '100%',\r
                        left: 0,\r
                        right: 0,\r
                        backgroundColor: 'var(--bg-secondary)',\r
                        border: '1px solid var(--border-color)',\r
                        borderTop: 'none',\r
                        borderRadius: '0 0 4px 4px',\r
                        listStyle: 'none',\r
                        padding: 0,\r
                        margin: 0,\r
                        maxHeight: 200,\r
                        overflowY: 'auto',\r
                        zIndex: 10,\r
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'\r
                    }}>\r
                        {suggestions.map((item, index) => (\r
                            <li\r
                                key={item}\r
                                onClick={() => handleSelect(item)}\r
                                onMouseEnter={() => setSelectedIndex(index)}\r
                                style={{\r
                                    padding: '10px',\r
                                    cursor: 'pointer',\r
                                    backgroundColor: index === selectedIndex ? 'var(--bg-tertiary)' : 'transparent',\r
                                    borderBottom: '1px solid var(--border-color)'\r
                                }}\r
                            >\r
                                {/* Highlight match logic could go here */}\r
                                {item}\r
                            </li>\r
                        ))}\r
                    </ul>\r
                )}\r
            </div>\r
\r
            <div style={{ marginTop: 40, padding: 20, background: 'var(--bg-tertiary)', borderRadius: 8 }}>\r
                <h3>Under the Hood: Race Condition Handling</h3>\r
                <p>When multiple unique requests are firing, we ensure we only apply the result of the <em>latest</em> one.</p>\r
                <pre style={{ margin: 0 }}>{\`useEffect(() => {\r
  let isFresh = true; // Flag for this specific effect run\r
\r
  fakeApi(debouncedQuery).then(results => {\r
    // If effect cleanup ran (due to new query), isFresh is false\r
    if (!isFresh) return;\r
    setSuggestions(results);\r
  });\r
\r
  return () => { isFresh = false; }; // Cleanup invalidates this run\r
}, [debouncedQuery]);\`}</pre>\r
            </div>\r
        </LessonLayout>\r
    )\r
}\r
`,S=["Apple","Apricot","Avocado","Banana","Blackberry","Blueberry","Cherry","Coconut","Cranberry","Date","Dragonfruit","Durian","Elderberry","Fig","Grape","Grapefruit","Guava","Honeydew","Jackfruit","Kiwi","Lemon","Lime","Lychee","Mango","Melon","Nectarine","Orange","Papaya","Passion Fruit","Peach","Pear","Pineapple","Plum","Pomegranate","Raspberry","Strawberry","Tangerine","Watermelon"];function w(i){return new Promise(a=>{const o=Math.random()*600+200;setTimeout(()=>{const n=S.filter(d=>d.toLowerCase().includes(i.toLowerCase()));a(n)},o)})}const k={files:[{name:"App.tsx",language:"tsx",code:`import { useState, useEffect, useRef } from 'react'

const FRUITS = [
    'Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry', 'Blueberry',
    'Cherry', 'Coconut', 'Cranberry', 'Date', 'Dragonfruit', 'Durian',
    'Elderberry', 'Fig', 'Grape', 'Grapefruit', 'Guava', 'Honeydew',
    'Jackfruit', 'Kiwi', 'Lemon', 'Lime', 'Lychee', 'Mango',
    'Melon', 'Nectarine', 'Orange', 'Papaya', 'Passion Fruit', 'Peach',
    'Pear', 'Pineapple', 'Plum', 'Pomegranate', 'Raspberry', 'Strawberry',
    'Tangerine', 'Watermelon',
]

function fakeApi(query: string): Promise<string[]> {
    return new Promise((resolve) => {
        const delay = Math.random() * 600 + 200
        setTimeout(() => {
            const results = FRUITS.filter(item =>
                item.toLowerCase().includes(query.toLowerCase())
            )
            resolve(results)
        }, delay)
    })
}

function useDebounce(value: string, delay: number) {
    const [debouncedValue, setDebouncedValue] = useState(value)
    useEffect(() => {
        const timer = setTimeout(() => setDebouncedValue(value), delay)
        return () => clearTimeout(timer)
    }, [value, delay])
    return debouncedValue
}

export default function App() {
    const [query, setQuery] = useState('')
    const [suggestions, setSuggestions] = useState<string[]>([])
    const [loading, setLoading] = useState(false)
    const [selectedIndex, setSelectedIndex] = useState(-1)
    const cache = useRef<Record<string, string[]>>({})

    const debouncedQuery = useDebounce(query, 400)

    useEffect(() => {
        if (!debouncedQuery.trim()) {
            setSuggestions([])
            return
        }

        if (cache.current[debouncedQuery]) {
            setSuggestions(cache.current[debouncedQuery])
            return
        }

        let isFresh = true
        setLoading(true)

        fakeApi(debouncedQuery)
            .then(results => {
                if (!isFresh) return
                cache.current[debouncedQuery] = results
                setSuggestions(results)
            })
            .finally(() => {
                if (isFresh) setLoading(false)
            })

        return () => { isFresh = false }
    }, [debouncedQuery])

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault()
            setSelectedIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : prev))
        } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            setSelectedIndex(prev => (prev > 0 ? prev - 1 : -1))
        } else if (e.key === 'Enter') {
            if (selectedIndex >= 0 && suggestions[selectedIndex]) {
                setQuery(suggestions[selectedIndex])
                setSuggestions([])
                setSelectedIndex(-1)
            }
        } else if (e.key === 'Escape') {
            setSuggestions([])
        }
    }

    const handleSelect = (value: string) => {
        setQuery(value)
        setSuggestions([])
        setSelectedIndex(-1)
    }

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Autocomplete / Typeahead</h2>
            <p style={{ color: 'var(--pg-muted)', marginBottom: 16 }}>
                Search for a fruit. Uses debouncing, caching, and keyboard navigation.
            </p>
            <div style={{ maxWidth: 360, position: 'relative' }}>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => { setQuery(e.target.value); setSelectedIndex(-1) }}
                    onKeyDown={handleKeyDown}
                    placeholder="Type a fruit name..."
                    style={{
                        width: '100%',
                        padding: 10,
                        fontSize: 16,
                        borderRadius: 4,
                        border: '1px solid var(--pg-card-border)',
                        boxSizing: 'border-box',
                    }}
                />
                {loading && (
                    <div style={{ position: 'absolute', right: 10, top: 12, fontSize: 12, color: 'var(--pg-muted)' }}>
                        Loading...
                    </div>
                )}
                {suggestions.length > 0 && (
                    <ul style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        right: 0,
                        background: 'var(--pg-card)',
                        border: '1px solid var(--pg-card-border)',
                        borderTop: 'none',
                        borderRadius: '0 0 4px 4px',
                        listStyle: 'none',
                        padding: 0,
                        margin: 0,
                        maxHeight: 200,
                        overflowY: 'auto',
                        zIndex: 10,
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                    }}>
                        {suggestions.map((item, index) => (
                            <li
                                key={item}
                                onClick={() => handleSelect(item)}
                                onMouseEnter={() => setSelectedIndex(index)}
                                style={{
                                    padding: 10,
                                    cursor: 'pointer',
                                    background: index === selectedIndex ? '#e3f2fd' : 'white',
                                    borderBottom: '1px solid #eee',
                                }}
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    )
}
`}],entryFile:"App.tsx",height:400};function L(){const[i,a]=s.useState(""),[o,n]=s.useState([]),[d,p]=s.useState(!1),[f,y]=s.useState(null),[l,c]=s.useState(-1),u=x(i,500),g=s.useRef({});s.useEffect(()=>{if(!u.trim()){n([]);return}if(g.current[u]){n(g.current[u]);return}let e=!0;return p(!0),y(null),w(u).then(t=>{e&&(g.current[u]=t,n(t))}).catch(()=>{e&&y("Failed to fetch suggestions")}).finally(()=>{e&&p(!1)}),()=>{e=!1}},[u]);const h=e=>{e.key==="ArrowDown"?(e.preventDefault(),c(t=>t<o.length-1?t+1:t)):e.key==="ArrowUp"?(e.preventDefault(),c(t=>t>0?t-1:-1)):e.key==="Enter"?l>=0&&o[l]&&(a(o[l]),n([])):e.key==="Escape"&&n([])},b=e=>{a(e),n([]),c(-1)};return r.jsxs(m,{title:"Auto-complete / Typeahead",playgroundConfig:k,sourceCode:v,children:[r.jsxs("p",{children:["A search input that handles ",r.jsx("strong",{children:"debouncing"}),", ",r.jsx("strong",{children:"caching"}),",",r.jsx("strong",{children:" race conditions"}),", and ",r.jsx("strong",{children:"keyboard navigation"}),"."]}),r.jsxs("div",{style:{maxWidth:400,marginTop:20,position:"relative"},children:[r.jsx("input",{type:"text",value:i,onChange:e=>a(e.target.value),onKeyDown:h,placeholder:"Search for a fruit (e.g., Apple)",style:{width:"100%",padding:"10px",fontSize:"16px",borderRadius:"4px",border:"1px solid var(--border-color)",background:"var(--bg-secondary)",color:"var(--text-primary)"}}),d&&r.jsx("div",{style:{position:"absolute",right:10,top:12,fontSize:"12px",color:"var(--pg-muted)"},children:"Loading..."}),f&&r.jsx("div",{style:{position:"absolute",right:10,top:12,fontSize:"12px",color:"red"},children:"Error"}),o.length>0&&r.jsx("ul",{style:{position:"absolute",top:"100%",left:0,right:0,backgroundColor:"var(--bg-secondary)",border:"1px solid var(--border-color)",borderTop:"none",borderRadius:"0 0 4px 4px",listStyle:"none",padding:0,margin:0,maxHeight:200,overflowY:"auto",zIndex:10,boxShadow:"0 4px 6px rgba(0,0,0,0.1)"},children:o.map((e,t)=>r.jsx("li",{onClick:()=>b(e),onMouseEnter:()=>c(t),style:{padding:"10px",cursor:"pointer",backgroundColor:t===l?"var(--bg-tertiary)":"transparent",borderBottom:"1px solid var(--border-color)"},children:e},e))})]}),r.jsxs("div",{style:{marginTop:40,padding:20,background:"var(--bg-tertiary)",borderRadius:8},children:[r.jsx("h3",{children:"Under the Hood: Race Condition Handling"}),r.jsxs("p",{children:["When multiple unique requests are firing, we ensure we only apply the result of the ",r.jsx("em",{children:"latest"})," one."]}),r.jsx("pre",{style:{margin:0},children:`useEffect(() => {
  let isFresh = true; // Flag for this specific effect run

  fakeApi(debouncedQuery).then(results => {
    // If effect cleanup ran (due to new query), isFresh is false
    if (!isFresh) return;
    setSuggestions(results);
  });

  return () => { isFresh = false; }; // Cleanup invalidates this run
}, [debouncedQuery]);`})]})]})}export{L as default,k as playgroundConfig};
//# sourceMappingURL=AutoComplete-vcw8qLuc.js.map
