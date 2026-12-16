import{r as s,j as t}from"./react-vendor-olMRkPl8.js";import{L as m}from"./lesson-layout-C1b7roRx.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";function x(i,a){const[o,n]=s.useState(i);return s.useEffect(()=>{const d=setTimeout(()=>{n(i)},a);return()=>{clearTimeout(d)}},[i,a]),o}const v=`import { useState, useEffect, useRef, KeyboardEvent } from 'react'
import { useDebounce } from '@hooks/use-debounce'
import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundConfig } from '@components/playground'
import sourceCode from './AutoComplete.tsx?raw'

// --- Mock Data & API ---
const FRUITS = [
    'Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry', 'Blueberry',
    'Cherry', 'Coconut', 'Cranberry', 'Date', 'Dragonfruit', 'Durian',
    'Elderberry', 'Fig', 'Grape', 'Grapefruit', 'Guava', 'Honeydew',
    'Jackfruit', 'Kiwi', 'Lemon', 'Lime', 'Lychee', 'Mango',
    'Melon', 'Nectarine', 'Orange', 'Papaya', 'Passion Fruit', 'Peach',
    'Pear', 'Pineapple', 'Plum', 'Pomegranate', 'Raspberry', 'Strawberry',
    'Tangerine', 'Watermelon'
]

function fakeApi(query: string): Promise<string[]> {
    return new Promise((resolve) => {
        // Random delay between 200ms and 800ms to simulate network unpredictability
        const delay = Math.random() * 600 + 200
        setTimeout(() => {
            const results = FRUITS.filter(item =>
                item.toLowerCase().includes(query.toLowerCase())
            )
            resolve(results)
        }, delay)
    })
}

// --- Playground Config ---
export const playgroundConfig: PlaygroundConfig = {
    files: [
        {
            name: 'App.tsx',
            language: 'tsx',
            code: \`import { useState, useEffect, useRef } from 'react'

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
\`,
        },
    ],
    entryFile: 'App.tsx',
    height: 400,
}

// --- Components ---
export default function AutoComplete() {
    const [query, setQuery] = useState('')
    const [suggestions, setSuggestions] = useState<string[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [selectedIndex, setSelectedIndex] = useState(-1)

    // We use a debounce hook to prevent API calls on every keystroke
    const debouncedQuery = useDebounce(query, 500)

    // Cache to store results: { [query]: results[] }
    const cache = useRef<{ [key: string]: string[] }>({})

    useEffect(() => {
        // If query is empty, clear results and return
        if (!debouncedQuery.trim()) {
            setSuggestions([])
            return
        }

        // Check cache first
        if (cache.current[debouncedQuery]) {
            setSuggestions(cache.current[debouncedQuery])
            return
        }

        let isFresh = true
        setLoading(true)
        setError(null)

        fakeApi(debouncedQuery)
            .then(results => {
                // If the component unmounted or query changed, ignore this result (Race Condition check)
                if (!isFresh) return

                // Update cache
                cache.current[debouncedQuery] = results
                setSuggestions(results)
            })
            .catch(() => {
                if (isFresh) setError('Failed to fetch suggestions')
            })
            .finally(() => {
                if (isFresh) setLoading(false)
            })

        return () => {
            isFresh = false
        }
    }, [debouncedQuery])

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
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
        <LessonLayout title="Auto-complete / Typeahead" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>
            <p>
                A search input that handles <strong>debouncing</strong>, <strong>caching</strong>,
                <strong> race conditions</strong>, and <strong>keyboard navigation</strong>.
            </p>

            <div style={{ maxWidth: 400, marginTop: 20, position: 'relative' }}>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Search for a fruit (e.g., Apple)"
                    style={{
                        width: '100%',
                        padding: '10px',
                        fontSize: '16px',
                        borderRadius: '4px',
                        border: '1px solid var(--border-color)',
                        background: 'var(--bg-secondary)',
                        color: 'var(--text-primary)'
                    }}
                />

                {loading && (
                    <div style={{ position: 'absolute', right: 10, top: 12, fontSize: '12px', color: 'var(--pg-muted)' }}>
                        Loading...
                    </div>
                )}

                {error && (
                    <div style={{ position: 'absolute', right: 10, top: 12, fontSize: '12px', color: 'red' }}>
                        Error
                    </div>
                )}

                {suggestions.length > 0 && (
                    <ul style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        right: 0,
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        borderTop: 'none',
                        borderRadius: '0 0 4px 4px',
                        listStyle: 'none',
                        padding: 0,
                        margin: 0,
                        maxHeight: 200,
                        overflowY: 'auto',
                        zIndex: 10,
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                    }}>
                        {suggestions.map((item, index) => (
                            <li
                                key={item}
                                onClick={() => handleSelect(item)}
                                onMouseEnter={() => setSelectedIndex(index)}
                                style={{
                                    padding: '10px',
                                    cursor: 'pointer',
                                    backgroundColor: index === selectedIndex ? 'var(--bg-tertiary)' : 'transparent',
                                    borderBottom: '1px solid var(--border-color)'
                                }}
                            >
                                {/* Highlight match logic could go here */}
                                {item}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div style={{ marginTop: 40, padding: 20, background: 'var(--bg-tertiary)', borderRadius: 8 }}>
                <h3>Under the Hood: Race Condition Handling</h3>
                <p>When multiple unique requests are firing, we ensure we only apply the result of the <em>latest</em> one.</p>
                <pre style={{ margin: 0 }}>{\`useEffect(() => {
  let isFresh = true; // Flag for this specific effect run

  fakeApi(debouncedQuery).then(results => {
    // If effect cleanup ran (due to new query), isFresh is false
    if (!isFresh) return;
    setSuggestions(results);
  });

  return () => { isFresh = false; }; // Cleanup invalidates this run
}, [debouncedQuery]);\`}</pre>
            </div>
        </LessonLayout>
    )
}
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
`}],entryFile:"App.tsx",height:400};function L(){const[i,a]=s.useState(""),[o,n]=s.useState([]),[d,p]=s.useState(!1),[f,y]=s.useState(null),[l,c]=s.useState(-1),u=x(i,500),g=s.useRef({});s.useEffect(()=>{if(!u.trim()){n([]);return}if(g.current[u]){n(g.current[u]);return}let e=!0;return p(!0),y(null),w(u).then(r=>{e&&(g.current[u]=r,n(r))}).catch(()=>{e&&y("Failed to fetch suggestions")}).finally(()=>{e&&p(!1)}),()=>{e=!1}},[u]);const h=e=>{e.key==="ArrowDown"?(e.preventDefault(),c(r=>r<o.length-1?r+1:r)):e.key==="ArrowUp"?(e.preventDefault(),c(r=>r>0?r-1:-1)):e.key==="Enter"?l>=0&&o[l]&&(a(o[l]),n([])):e.key==="Escape"&&n([])},b=e=>{a(e),n([]),c(-1)};return t.jsxs(m,{title:"Auto-complete / Typeahead",playgroundConfig:k,sourceCode:v,children:[t.jsxs("p",{children:["A search input that handles ",t.jsx("strong",{children:"debouncing"}),", ",t.jsx("strong",{children:"caching"}),",",t.jsx("strong",{children:" race conditions"}),", and ",t.jsx("strong",{children:"keyboard navigation"}),"."]}),t.jsxs("div",{style:{maxWidth:400,marginTop:20,position:"relative"},children:[t.jsx("input",{type:"text",value:i,onChange:e=>a(e.target.value),onKeyDown:h,placeholder:"Search for a fruit (e.g., Apple)",style:{width:"100%",padding:"10px",fontSize:"16px",borderRadius:"4px",border:"1px solid var(--border-color)",background:"var(--bg-secondary)",color:"var(--text-primary)"}}),d&&t.jsx("div",{style:{position:"absolute",right:10,top:12,fontSize:"12px",color:"var(--pg-muted)"},children:"Loading..."}),f&&t.jsx("div",{style:{position:"absolute",right:10,top:12,fontSize:"12px",color:"red"},children:"Error"}),o.length>0&&t.jsx("ul",{style:{position:"absolute",top:"100%",left:0,right:0,backgroundColor:"var(--bg-secondary)",border:"1px solid var(--border-color)",borderTop:"none",borderRadius:"0 0 4px 4px",listStyle:"none",padding:0,margin:0,maxHeight:200,overflowY:"auto",zIndex:10,boxShadow:"0 4px 6px rgba(0,0,0,0.1)"},children:o.map((e,r)=>t.jsx("li",{onClick:()=>b(e),onMouseEnter:()=>c(r),style:{padding:"10px",cursor:"pointer",backgroundColor:r===l?"var(--bg-tertiary)":"transparent",borderBottom:"1px solid var(--border-color)"},children:e},e))})]}),t.jsxs("div",{style:{marginTop:40,padding:20,background:"var(--bg-tertiary)",borderRadius:8},children:[t.jsx("h3",{children:"Under the Hood: Race Condition Handling"}),t.jsxs("p",{children:["When multiple unique requests are firing, we ensure we only apply the result of the ",t.jsx("em",{children:"latest"})," one."]}),t.jsx("pre",{style:{margin:0},children:`useEffect(() => {
  let isFresh = true; // Flag for this specific effect run

  fakeApi(debouncedQuery).then(results => {
    // If effect cleanup ran (due to new query), isFresh is false
    if (!isFresh) return;
    setSuggestions(results);
  });

  return () => { isFresh = false; }; // Cleanup invalidates this run
}, [debouncedQuery]);`})]})]})}export{L as default,k as playgroundConfig};
//# sourceMappingURL=AutoComplete-BJz2MN1a.js.map
