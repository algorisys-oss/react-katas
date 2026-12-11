import{j as e,r as o}from"./react-vendor-olMRkPl8.js";import{L as x}from"./lesson-layout-NT7USJ6a.js";import{D as S}from"./diagram-k6dL6BqA.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";function y(){return e.jsxs(S,{title:"Context Selectors — fine-grained subscriptions",caption:"Plain Context: change the count, every consumer re-renders. With selectors: change the count, only the count consumer re-renders. UserBadge and ThemeBadge stay flat.",viewBox:"0 0 720 320",children:[e.jsx("rect",{x:"220",y:"20",width:"280",height:"76",rx:"10",className:"box-accent"}),e.jsx("text",{x:"360",y:"46",textAnchor:"middle",className:"label",children:"createStore({ user, count, theme })"}),e.jsx("text",{x:"360",y:"64",textAnchor:"middle",className:"label-mono",children:"subscribe(listener)"}),e.jsx("text",{x:"360",y:"82",textAnchor:"middle",className:"label-accent",children:"EXTERNAL STORE"}),[{x:30,label:"UserBadge",slice:"s => s.user",renders:"renders only when user changes"},{x:270,label:"CountBadge",slice:"s => s.count",renders:"climbs on count bumps"},{x:510,label:"ThemeBadge",slice:"s => s.theme",renders:"flat unless theme toggles"}].map(({x:t,label:r,slice:n,renders:s},a)=>e.jsxs("g",{children:[e.jsx("rect",{x:t,y:"170",width:"200",height:"100",rx:"8",className:"box"}),e.jsx("text",{x:t+14,y:"194",className:"label",children:`<${r} />`}),e.jsxs("text",{x:t+14,y:"216",className:"label-mono",children:["useSelector(",n,")"]}),e.jsx("text",{x:t+14,y:"252",className:"label-muted",children:s})]},a)),[130,370,610].map((t,r)=>e.jsx("path",{d:`M 360 96 Q 360 130, ${t} 170`,className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"},r)),e.jsx("text",{x:"360",y:"298",textAnchor:"middle",className:"label-muted",children:"Each consumer subscribes to its own slice — independent re-render scope"})]})}const b=`import { createContext, useContext, useState, useRef, useCallback, useSyncExternalStore, memo, useMemo, type ReactNode, type Dispatch, type SetStateAction } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import { ContextSelectorsDiagram } from '@components/diagrams'\r
import sourceCode from './ContextSelectors.tsx?raw'\r
\r
// ============================================================\r
// Part 1: Production-grade createStore (external store pattern)\r
// ============================================================\r
\r
type Listener = () => void\r
type EqualityFn<T> = (a: T, b: T) => boolean\r
\r
function createStore<T>(initialState: T) {\r
    let state = initialState\r
    const listeners = new Set<Listener>()\r
\r
    return {\r
        getState: () => state,\r
        setState: (updater: T | ((prev: T) => T)) => {\r
            const next = typeof updater === 'function'\r
                ? (updater as (prev: T) => T)(state)\r
                : updater\r
            if (Object.is(state, next)) return\r
            state = next\r
            listeners.forEach((l) => l())\r
        },\r
        subscribe: (listener: Listener) => {\r
            listeners.add(listener)\r
            return () => listeners.delete(listener)\r
        },\r
    }\r
}\r
\r
type Store<T> = ReturnType<typeof createStore<T>>\r
\r
// ============================================================\r
// Part 2: useSelector with equality function support\r
// ============================================================\r
\r
function useStoreSelector<T, S>(\r
    store: Store<T>,\r
    selector: (state: T) => S,\r
    equalityFn: EqualityFn<S> = Object.is\r
): S {\r
    // Cache the selected value so getSnapshot is stable across consecutive calls.\r
    // useSyncExternalStore requires getSnapshot to return the same reference when\r
    // called multiple times without a store change — otherwise React detects "tearing"\r
    // and enters an infinite re-render loop.\r
    const cache = useRef<{ value: S; stateVersion: T } | null>(null)\r
    const selectorRef = useRef(selector)\r
    const equalityRef = useRef(equalityFn)\r
    selectorRef.current = selector\r
    equalityRef.current = equalityFn\r
\r
    // Initialize cache on first render\r
    if (cache.current === null) {\r
        const value = selectorRef.current(store.getState())\r
        cache.current = { value, stateVersion: store.getState() }\r
    }\r
\r
    const getSnapshot = useCallback((): S => {\r
        const currentState = store.getState()\r
        const cached = cache.current!\r
        // If store state hasn't changed, return cached value (same reference)\r
        if (Object.is(cached.stateVersion, currentState)) {\r
            return cached.value\r
        }\r
        // State changed — run selector and check equality\r
        const next = selectorRef.current(currentState)\r
        if (equalityRef.current(cached.value, next)) {\r
            // Values are equal — update stateVersion but keep same value reference\r
            cache.current = { value: cached.value, stateVersion: currentState }\r
            return cached.value\r
        }\r
        // Genuinely new value\r
        cache.current = { value: next, stateVersion: currentState }\r
        return next\r
    }, [store])\r
\r
    return useSyncExternalStore(store.subscribe, getSnapshot)\r
}\r
\r
// Shallow equality helper\r
function shallowEqual<T>(a: T, b: T): boolean {\r
    if (Object.is(a, b)) return true\r
    if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false\r
    const keysA = Object.keys(a)\r
    const keysB = Object.keys(b)\r
    if (keysA.length !== keysB.length) return false\r
    for (const key of keysA) {\r
        if (!Object.is((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key])) return false\r
    }\r
    return true\r
}\r
\r
// ============================================================\r
// Part 3: Context-based store (for DI / component tree scoping)\r
// ============================================================\r
\r
function createStoreContext<T>(initialState: T) {\r
    const store = createStore(initialState)\r
    const StoreContext = createContext(store)\r
\r
    function Provider({ initialValue, children }: { initialValue?: T; children: ReactNode }) {\r
        const storeInstance = useMemo((): Store<T> => {\r
            if (initialValue !== undefined) return createStore(initialValue as T)\r
            return store\r
        }, []) // eslint-disable-line react-hooks/exhaustive-deps\r
\r
        return <StoreContext.Provider value={storeInstance}>{children}</StoreContext.Provider>\r
    }\r
\r
    function useSelector<S>(selector: (state: T) => S, equalityFn?: EqualityFn<S>): S {\r
        const storeInstance = useContext(StoreContext)\r
        return useStoreSelector(storeInstance, selector, equalityFn)\r
    }\r
\r
    function useDispatch() {\r
        const storeInstance = useContext(StoreContext)\r
        return storeInstance.setState\r
    }\r
\r
    return { Provider, useSelector, useDispatch, store }\r
}\r
// Referenced in teaching section only — suppress unused warning\r
void createStoreContext\r
\r
// ============================================================\r
// Playground config\r
// ============================================================\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
    {\r
        id: 'every-re-render',\r
        label: 'Before — plain Context (every consumer re-renders)',\r
        description:\r
            "All three consumers read from one context. Update the count: every consumer re-renders, even the one that only needs the user name. Watch the render counters climb in lockstep.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { createContext, useContext, useState, useRef, ReactNode } from 'react'\r
\r
interface State { user: string; count: number; theme: string }\r
const StoreCtx = createContext<{ state: State; set: (next: State) => void } | null>(null)\r
\r
function Provider({ children }: { children: ReactNode }) {\r
    const [state, set] = useState<State>({ user: 'Ada', count: 0, theme: 'light' })\r
    return <StoreCtx.Provider value={{ state, set }}>{children}</StoreCtx.Provider>\r
}\r
\r
function useStore() {\r
    const ctx = useContext(StoreCtx)\r
    if (!ctx) throw new Error('inside Provider')\r
    return ctx\r
}\r
\r
function UserBadge() {\r
    const { state } = useStore()\r
    const r = useRef(0); r.current += 1\r
    return <div>User: {state.user} · renders: {r.current}</div>\r
}\r
function CountBadge() {\r
    const { state, set } = useStore()\r
    const r = useRef(0); r.current += 1\r
    return (\r
        <div>\r
            Count: {state.count} · renders: {r.current}\r
            <button onClick={() => set({ ...state, count: state.count + 1 })} style={{ marginLeft: 8 }}>+1</button>\r
        </div>\r
    )\r
}\r
function ThemeBadge() {\r
    const { state } = useStore()\r
    const r = useRef(0); r.current += 1\r
    return <div>Theme: {state.theme} · renders: {r.current}</div>\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>One context, all consumers re-render</h2>\r
            <Provider>\r
                <UserBadge />\r
                <CountBadge />\r
                <ThemeBadge />\r
            </Provider>\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 320,\r
    },\r
    {\r
        id: 'selectors',\r
        label: 'After — useContextSelector',\r
        description:\r
            "Subscribe consumers to slices of state via useSyncExternalStore. Bumping count only re-renders the count consumer; user and theme stay flat.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { createContext, useContext, useRef, useSyncExternalStore, useCallback, ReactNode } from 'react'\r
\r
interface State { user: string; count: number; theme: string }\r
\r
function createStore(initial: State) {\r
    let state = initial\r
    const listeners = new Set<() => void>()\r
    return {\r
        get: () => state,\r
        set: (patch: Partial<State>) => {\r
            state = { ...state, ...patch }\r
            listeners.forEach(l => l())\r
        },\r
        subscribe: (l: () => void) => { listeners.add(l); return () => { listeners.delete(l) } },\r
    }\r
}\r
type Store = ReturnType<typeof createStore>\r
const StoreCtx = createContext<Store | null>(null)\r
\r
function Provider({ children }: { children: ReactNode }) {\r
    const store = useRef(createStore({ user: 'Ada', count: 0, theme: 'light' })).current\r
    return <StoreCtx.Provider value={store}>{children}</StoreCtx.Provider>\r
}\r
\r
function useSelector<T>(selector: (s: State) => T): T {\r
    const store = useContext(StoreCtx)!\r
    const subscribe = useCallback((cb: () => void) => store.subscribe(cb), [store])\r
    return useSyncExternalStore(subscribe, () => selector(store.get()))\r
}\r
\r
function useStoreSet() { return useContext(StoreCtx)!.set }\r
\r
function UserBadge() {\r
    const user = useSelector(s => s.user)\r
    const r = useRef(0); r.current += 1\r
    return <div>User: {user} · renders: {r.current}</div>\r
}\r
function CountBadge() {\r
    const count = useSelector(s => s.count)\r
    const set = useStoreSet()\r
    const r = useRef(0); r.current += 1\r
    return (\r
        <div>\r
            Count: {count} · renders: {r.current}\r
            <button onClick={() => set({ count: count + 1 })} style={{ marginLeft: 8 }}>+1</button>\r
        </div>\r
    )\r
}\r
function ThemeBadge() {\r
    const theme = useSelector(s => s.theme)\r
    const r = useRef(0); r.current += 1\r
    return <div>Theme: {theme} · renders: {r.current}</div>\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Selectors — only relevant consumers re-render</h2>\r
            <Provider>\r
                <UserBadge />\r
                <CountBadge />\r
                <ThemeBadge />\r
            </Provider>\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 320,\r
    },\r
    {\r
        id: 'rich',\r
        label: 'Production-grade selectors',\r
        description: "The kata's full useContextSelector implementation with todos.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useRef, useCallback, useMemo, useSyncExternalStore, createContext, useContext } from 'react'\r
import type { ReactNode } from 'react'\r
\r
// --- Production-grade external store ---\r
\r
type Listener = () => void\r
type EqualityFn<T> = (a: T, b: T) => boolean\r
\r
function createStore<T>(initialState: T) {\r
    let state = initialState\r
    const listeners = new Set<Listener>()\r
    return {\r
        getState: () => state,\r
        setState: (updater: T | ((prev: T) => T)) => {\r
            const next = typeof updater === 'function'\r
                ? (updater as (prev: T) => T)(state) : updater\r
            if (Object.is(state, next)) return\r
            state = next\r
            listeners.forEach((l) => l())\r
        },\r
        subscribe: (listener: Listener) => {\r
            listeners.add(listener)\r
            return () => listeners.delete(listener)\r
        },\r
    }\r
}\r
\r
type Store<T> = ReturnType<typeof createStore<T>>\r
\r
// --- useSelector with equality function ---\r
\r
function useStoreSelector<T, S>(\r
    store: Store<T>,\r
    selector: (state: T) => S,\r
    equalityFn: EqualityFn<S> = Object.is\r
): S {\r
    const cache = useRef<{ value: S; stateVersion: T } | null>(null)\r
    const selectorRef = useRef(selector)\r
    const equalityRef = useRef(equalityFn)\r
    selectorRef.current = selector\r
    equalityRef.current = equalityFn\r
\r
    if (cache.current === null) {\r
        const value = selectorRef.current(store.getState())\r
        cache.current = { value, stateVersion: store.getState() }\r
    }\r
\r
    const getSnapshot = useCallback((): S => {\r
        const currentState = store.getState()\r
        const cached = cache.current!\r
        if (Object.is(cached.stateVersion, currentState)) return cached.value\r
        const next = selectorRef.current(currentState)\r
        if (equalityRef.current(cached.value, next)) {\r
            cache.current = { value: cached.value, stateVersion: currentState }\r
            return cached.value\r
        }\r
        cache.current = { value: next, stateVersion: currentState }\r
        return next\r
    }, [store])\r
\r
    return useSyncExternalStore(store.subscribe, getSnapshot)\r
}\r
\r
function shallowEqual<T>(a: T, b: T): boolean {\r
    if (Object.is(a, b)) return true\r
    if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false\r
    const keysA = Object.keys(a)\r
    const keysB = Object.keys(b)\r
    if (keysA.length !== keysB.length) return false\r
    for (const key of keysA) {\r
        if (!Object.is((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key])) return false\r
    }\r
    return true\r
}\r
\r
// --- Context-based store for DI ---\r
\r
function createStoreContext<T>(init: T) {\r
    const defaultStore = createStore(init)\r
    const Ctx = createContext(defaultStore)\r
\r
    function Provider({ initialValue, children }: { initialValue?: T; children: ReactNode }) {\r
        const inst = useMemo(() => initialValue !== undefined ? createStore(initialValue) : defaultStore, [])\r
        return <Ctx.Provider value={inst}>{children}</Ctx.Provider>\r
    }\r
\r
    function useSelector<S>(sel: (s: T) => S, eq?: EqualityFn<S>): S {\r
        return useStoreSelector(useContext(Ctx), sel, eq)\r
    }\r
\r
    function useDispatch() { return useContext(Ctx).setState }\r
    return { Provider, useSelector, useDispatch }\r
}\r
\r
// --- App demo: 100-item todo list with filter ---\r
\r
interface Todo { id: number; text: string; done: boolean }\r
interface AppState {\r
    todos: Todo[]\r
    filter: 'all' | 'active' | 'done'\r
    search: string\r
}\r
\r
const initial: AppState = {\r
    todos: Array.from({ length: 100 }, (_, i) => ({\r
        id: i, text: \\\`Task #\\\${i + 1} - \\\${['Build UI', 'Write tests', 'Deploy app', 'Fix bug', 'Review PR'][i % 5]}\\\`, done: i % 3 === 0,\r
    })),\r
    filter: 'all',\r
    search: '',\r
}\r
\r
const { Provider, useSelector, useDispatch } = createStoreContext(initial)\r
\r
// Derived selector: filtered + searched todos\r
function useFilteredTodos() {\r
    return useSelector((s) => {\r
        let list = s.todos\r
        if (s.filter === 'active') list = list.filter((t) => !t.done)\r
        if (s.filter === 'done') list = list.filter((t) => t.done)\r
        if (s.search) list = list.filter((t) => t.text.toLowerCase().includes(s.search.toLowerCase()))\r
        return list\r
    }, shallowEqual)\r
}\r
\r
function Stats() {\r
    const stats = useSelector((s) => ({\r
        total: s.todos.length,\r
        done: s.todos.filter((t) => t.done).length,\r
    }), shallowEqual)\r
    const renders = useRef(0); renders.current++\r
    return (\r
        <div style={{ padding: 8, background: '#dbeafe', borderRadius: 6, marginBottom: 8, fontSize: 13 }}>\r
            <strong>Stats</strong>: {stats.done}/{stats.total} done\r
            <span style={{ marginLeft: 8, color: 'var(--pg-muted)', fontSize: 11 }}>renders: {renders.current}</span>\r
        </div>\r
    )\r
}\r
\r
function SearchBar() {\r
    const search = useSelector((s) => s.search)\r
    const dispatch = useDispatch()\r
    const renders = useRef(0); renders.current++\r
    return (\r
        <div style={{ marginBottom: 8, display: 'flex', gap: 6, alignItems: 'center' }}>\r
            <input\r
                value={search}\r
                onChange={(e) => dispatch((s) => ({ ...s, search: e.target.value }))}\r
                placeholder="Search todos..."\r
                style={{ flex: 1, padding: '6px 10px', borderRadius: 4, border: '1px solid var(--pg-card-border)' }}\r
            />\r
            <span style={{ color: 'var(--pg-muted)', fontSize: 11 }}>renders: {renders.current}</span>\r
        </div>\r
    )\r
}\r
\r
function FilterBar() {\r
    const filter = useSelector((s) => s.filter)\r
    const dispatch = useDispatch()\r
    const renders = useRef(0); renders.current++\r
    const btn = (f: AppState['filter'], label: string) => (\r
        <button\r
            onClick={() => dispatch((s) => ({ ...s, filter: f }))}\r
            style={{\r
                padding: '4px 12px', borderRadius: 4, border: 'none', cursor: 'pointer',\r
                background: filter === f ? '#3b82f6' : '#e2e8f0', color: filter === f ? '#fff' : '#333',\r
            }}\r
        >{label}</button>\r
    )\r
    return (\r
        <div style={{ display: 'flex', gap: 4, marginBottom: 8, alignItems: 'center' }}>\r
            {btn('all', 'All')} {btn('active', 'Active')} {btn('done', 'Done')}\r
            <span style={{ marginLeft: 'auto', color: 'var(--pg-muted)', fontSize: 11 }}>renders: {renders.current}</span>\r
        </div>\r
    )\r
}\r
\r
function TodoList() {\r
    const todos = useFilteredTodos()\r
    const dispatch = useDispatch()\r
    const renders = useRef(0); renders.current++\r
    return (\r
        <div>\r
            <div style={{ fontSize: 11, color: 'var(--pg-muted)', marginBottom: 4 }}>\r
                Showing {todos.length} items (list renders: {renders.current})\r
            </div>\r
            <div style={{ maxHeight: 250, overflowY: 'auto', border: '1px solid var(--pg-card-border)', borderRadius: 6 }}>\r
                {todos.slice(0, 30).map((t) => (\r
                    <div key={t.id} style={{\r
                        padding: '6px 10px', borderBottom: '1px solid #f1f5f9', display: 'flex',\r
                        alignItems: 'center', gap: 8, fontSize: 13,\r
                    }}>\r
                        <input\r
                            type="checkbox" checked={t.done}\r
                            onChange={() => dispatch((s) => ({\r
                                ...s, todos: s.todos.map((x) => x.id === t.id ? { ...x, done: !x.done } : x)\r
                            }))}\r
                        />\r
                        <span style={{ textDecoration: t.done ? 'line-through' : 'none', color: t.done ? '#999' : '#333' }}>\r
                            {t.text}\r
                        </span>\r
                    </div>\r
                ))}\r
            </div>\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    return (\r
        <Provider>\r
            <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
                <h3 style={{ marginBottom: 8 }}>100-Item Todo App with Selectors</h3>\r
                <p style={{ fontSize: 13, color: 'var(--pg-muted)', marginBottom: 12 }}>\r
                    Each component only re-renders when its selected slice changes.\r
                    Watch the render counts!\r
                </p>\r
                <Stats />\r
                <SearchBar />\r
                <FilterBar />\r
                <TodoList />\r
            </div>\r
        </Provider>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 550,\r
    },\r
]\r
\r
// ============================================================\r
// Demo state for inline examples\r
// ============================================================\r
\r
interface TodoItem { id: number; text: string; done: boolean }\r
interface DemoState {\r
    todos: TodoItem[]\r
    filter: 'all' | 'active' | 'done'\r
    search: string\r
    user: string\r
    count: number\r
}\r
\r
const demoInitial: DemoState = {\r
    todos: Array.from({ length: 50 }, (_, i) => ({\r
        id: i,\r
        text: \`Task #\${i + 1}\`,\r
        done: i % 3 === 0,\r
    })),\r
    filter: 'all',\r
    search: '',\r
    user: 'John',\r
    count: 0,\r
}\r
\r
// --- Problem Demo: Standard Context ---\r
\r
const NaiveContext = createContext<{ state: DemoState; setState: Dispatch<SetStateAction<DemoState>> } | null>(null)\r
\r
function NaiveCountDisplay() {\r
    const ctx = useContext(NaiveContext)!\r
    const renderRef = useRef(0)\r
    renderRef.current++\r
    return (\r
        <div style={{ padding: 'var(--space-3)', background: 'var(--color-error-100)', borderRadius: 'var(--radius-md)' }}>\r
            <strong>Count:</strong> {ctx.state.count}\r
            <span style={{ float: 'right', fontSize: 'var(--font-size-xs)', color: 'var(--text-tertiary)' }}>renders: {renderRef.current}</span>\r
        </div>\r
    )\r
}\r
\r
function NaiveUserDisplay() {\r
    const ctx = useContext(NaiveContext)!\r
    const renderRef = useRef(0)\r
    renderRef.current++\r
    return (\r
        <div style={{ padding: 'var(--space-3)', background: 'var(--color-error-100)', borderRadius: 'var(--radius-md)' }}>\r
            <strong>User:</strong> {ctx.state.user}\r
            <span style={{ float: 'right', fontSize: 'var(--font-size-xs)', color: 'var(--text-tertiary)' }}>renders: {renderRef.current}</span>\r
        </div>\r
    )\r
}\r
\r
function NaiveFilterDisplay() {\r
    const ctx = useContext(NaiveContext)!\r
    const renderRef = useRef(0)\r
    renderRef.current++\r
    return (\r
        <div style={{ padding: 'var(--space-3)', background: 'var(--color-error-100)', borderRadius: 'var(--radius-md)' }}>\r
            <strong>Filter:</strong> {ctx.state.filter}\r
            <span style={{ float: 'right', fontSize: 'var(--font-size-xs)', color: 'var(--text-tertiary)' }}>renders: {renderRef.current}</span>\r
        </div>\r
    )\r
}\r
\r
function ProblemDemo() {\r
    const [state, setState] = useState(demoInitial)\r
    return (\r
        <NaiveContext.Provider value={{ state, setState }}>\r
            <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>\r
                <button\r
                    onClick={() => setState((s) => ({ ...s, count: s.count + 1 }))}\r
                    style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--color-error)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}\r
                >+1 Count</button>\r
                <button\r
                    onClick={() => setState((s) => ({ ...s, user: s.user === 'John' ? 'Jane' : 'John' }))}\r
                    style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--color-error)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}\r
                >Toggle User</button>\r
                <button\r
                    onClick={() => setState((s) => ({ ...s, filter: s.filter === 'all' ? 'done' : 'all' }))}\r
                    style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--color-error)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}\r
                >Toggle Filter</button>\r
            </div>\r
            <div style={{ display: 'grid', gap: 'var(--space-3)' }}>\r
                <NaiveCountDisplay />\r
                <NaiveUserDisplay />\r
                <NaiveFilterDisplay />\r
            </div>\r
            <p style={{ color: 'var(--color-error)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>\r
                Click any button — ALL three components re-render every time!\r
            </p>\r
        </NaiveContext.Provider>\r
    )\r
}\r
\r
// --- Solution Demo: External store with selectors ---\r
\r
const demoStore = createStore(demoInitial)\r
\r
const SolutionCountDisplay = memo(function SolutionCountDisplay() {\r
    const count = useStoreSelector(demoStore, (s) => s.count)\r
    const renderRef = useRef(0)\r
    renderRef.current++\r
    return (\r
        <div style={{ padding: 'var(--space-3)', background: 'var(--surface-primary)', borderRadius: 'var(--radius-md)' }}>\r
            <strong>Count:</strong> {count}\r
            <span style={{ float: 'right', fontSize: 'var(--font-size-xs)', color: 'var(--text-tertiary)' }}>renders: {renderRef.current}</span>\r
        </div>\r
    )\r
})\r
\r
const SolutionUserDisplay = memo(function SolutionUserDisplay() {\r
    const user = useStoreSelector(demoStore, (s) => s.user)\r
    const renderRef = useRef(0)\r
    renderRef.current++\r
    return (\r
        <div style={{ padding: 'var(--space-3)', background: 'var(--surface-accent)', borderRadius: 'var(--radius-md)' }}>\r
            <strong>User:</strong> {user}\r
            <span style={{ float: 'right', fontSize: 'var(--font-size-xs)', color: 'var(--text-tertiary)' }}>renders: {renderRef.current}</span>\r
        </div>\r
    )\r
})\r
\r
const SolutionFilterDisplay = memo(function SolutionFilterDisplay() {\r
    const filter = useStoreSelector(demoStore, (s) => s.filter)\r
    const renderRef = useRef(0)\r
    renderRef.current++\r
    return (\r
        <div style={{ padding: 'var(--space-3)', background: 'var(--color-success-100, #d1fae5)', borderRadius: 'var(--radius-md)' }}>\r
            <strong>Filter:</strong> {filter}\r
            <span style={{ float: 'right', fontSize: 'var(--font-size-xs)', color: 'var(--text-tertiary)' }}>renders: {renderRef.current}</span>\r
        </div>\r
    )\r
})\r
\r
function SolutionDemo() {\r
    return (\r
        <div>\r
            <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>\r
                <button\r
                    onClick={() => demoStore.setState((s) => ({ ...s, count: s.count + 1 }))}\r
                    style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--color-primary-500)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}\r
                >+1 Count</button>\r
                <button\r
                    onClick={() => demoStore.setState((s) => ({ ...s, user: s.user === 'John' ? 'Jane' : 'John' }))}\r
                    style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--color-accent-500)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}\r
                >Toggle User</button>\r
                <button\r
                    onClick={() => demoStore.setState((s) => ({ ...s, filter: s.filter === 'all' ? 'done' : 'all' }))}\r
                    style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--color-success)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}\r
                >Toggle Filter</button>\r
            </div>\r
            <div style={{ display: 'grid', gap: 'var(--space-3)' }}>\r
                <SolutionCountDisplay />\r
                <SolutionUserDisplay />\r
                <SolutionFilterDisplay />\r
            </div>\r
            <p style={{ color: 'var(--color-success)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>\r
                Only the component whose slice changed re-renders!\r
            </p>\r
        </div>\r
    )\r
}\r
\r
// --- Shallow Equality Demo ---\r
\r
const shallowStore = createStore({ items: [1, 2, 3], label: 'test' })\r
\r
const WithoutShallowEqual = memo(function WithoutShallowEqual() {\r
    const data = useStoreSelector(shallowStore, (s) => ({ count: s.items.length, label: s.label }))\r
    const renderRef = useRef(0)\r
    renderRef.current++\r
    return (\r
        <div style={{ padding: 'var(--space-3)', background: 'var(--color-error-100)', borderRadius: 'var(--radius-md)' }}>\r
            <strong>Without shallowEqual:</strong> {data.count} items, label={data.label}\r
            <span style={{ float: 'right', fontSize: 'var(--font-size-xs)', color: 'var(--text-tertiary)' }}>renders: {renderRef.current}</span>\r
        </div>\r
    )\r
})\r
\r
const WithShallowEqual = memo(function WithShallowEqual() {\r
    const data = useStoreSelector(shallowStore, (s) => ({ count: s.items.length, label: s.label }), shallowEqual)\r
    const renderRef = useRef(0)\r
    renderRef.current++\r
    return (\r
        <div style={{ padding: 'var(--space-3)', background: 'var(--surface-primary)', borderRadius: 'var(--radius-md)' }}>\r
            <strong>With shallowEqual:</strong> {data.count} items, label={data.label}\r
            <span style={{ float: 'right', fontSize: 'var(--font-size-xs)', color: 'var(--text-tertiary)' }}>renders: {renderRef.current}</span>\r
        </div>\r
    )\r
})\r
\r
function ShallowEqualDemo() {\r
    return (\r
        <div>\r
            <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>\r
                <button\r
                    onClick={() => shallowStore.setState((s) => ({ ...s, label: s.label }))}\r
                    style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--color-warning, #f59e0b)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}\r
                >Set same label (no-op update)</button>\r
            </div>\r
            <div style={{ display: 'grid', gap: 'var(--space-3)' }}>\r
                <WithoutShallowEqual />\r
                <WithShallowEqual />\r
            </div>\r
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-tertiary)', marginTop: 'var(--space-3)' }}>\r
                The selector returns a new object each time. Without shallowEqual, it re-renders on every store update.\r
                With shallowEqual, it compares values and skips if unchanged.\r
            </p>\r
        </div>\r
    )\r
}\r
\r
// ============================================================\r
// Main Lesson Component\r
// ============================================================\r
\r
export default function ContextSelectors() {\r
    return (\r
        <LessonLayout title="Context Selectors" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
            <div>\r
                <p>\r
                    React Context re-renders <em>every</em> consumer when the context value changes — even if a component\r
                    only uses one field. At scale (dozens of consumers, frequent updates), this becomes a real performance\r
                    bottleneck. Context selectors solve this by letting each component subscribe to only the slice of state it needs.\r
                </p>\r
\r
                <ContextSelectorsDiagram />\r
\r
                {/* Section 1: The Problem */}\r
                <section style={{ marginBottom: 'var(--space-8)' }}>\r
                    <h2>The Problem: Context Re-renders Everything</h2>\r
                    <p>\r
                        When you put multiple values into one context, updating <em>any</em> value re-renders <em>all</em> consumers:\r
                    </p>\r
\r
                    <pre><code>{\`const AppContext = createContext({ user, theme, count, todos });\r
\r
// This component only reads "count"...\r
function Counter() {\r
  const { count } = useContext(AppContext);\r
  return <span>{count}</span>;\r
}\r
\r
// ...but re-renders when user, theme, or todos change too!\`}</code></pre>\r
\r
                    <div style={{\r
                        background: 'var(--bg-secondary)',\r
                        padding: 'var(--space-6)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                        border: '2px solid var(--color-error)',\r
                    }}>\r
                        <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--color-error)' }}>Problem Demo</h3>\r
                        <ProblemDemo />\r
                    </div>\r
                </section>\r
\r
                {/* Section 2: The Solution */}\r
                <section style={{ marginBottom: 'var(--space-8)' }}>\r
                    <h2>The Solution: External Store + Selectors</h2>\r
                    <p>\r
                        The key insight: <strong>move state outside React</strong> into an external store, then use\r
                        {' '}<code>useSyncExternalStore</code> to subscribe each component to only its slice. React will only\r
                        re-render a component when the selected value actually changes.\r
                    </p>\r
\r
                    <h3 style={{ marginTop: 'var(--space-6)' }}>Step 1: Create the store</h3>\r
                    <p>\r
                        The store holds state in a plain variable (not React state), notifies listeners on change,\r
                        and skips updates when state hasn't changed (<code>Object.is</code> check):\r
                    </p>\r
                    <pre><code>{\`function createStore<T>(initialState: T) {\r
  let state = initialState;\r
  const listeners = new Set<() => void>();\r
\r
  return {\r
    getState: () => state,\r
    setState: (updater: T | ((prev: T) => T)) => {\r
      const next = typeof updater === 'function'\r
        ? (updater as Function)(state) : updater;\r
      if (Object.is(state, next)) return; // bail if same reference\r
      state = next;\r
      listeners.forEach((l) => l());\r
    },\r
    subscribe: (listener: () => void) => {\r
      listeners.add(listener);\r
      return () => listeners.delete(listener);\r
    },\r
  };\r
}\`}</code></pre>\r
\r
                    <h3 style={{ marginTop: 'var(--space-6)' }}>Step 2: Build useSelector</h3>\r
                    <p>\r
                        <code>useSyncExternalStore</code> handles the subscription. The critical requirement:\r
                        {' '}<code>getSnapshot</code> must return the <strong>same reference</strong> on consecutive calls\r
                        without a store change — otherwise React detects "tearing" and enters an infinite loop.\r
                        We cache the selected value keyed by the store state:\r
                    </p>\r
                    <pre><code>{\`function useSelector<T, S>(\r
  store: Store<T>,\r
  selector: (state: T) => S,\r
  equalityFn: (a: S, b: S) => boolean = Object.is\r
): S {\r
  // Cache: { value, stateVersion } — ensures getSnapshot is stable\r
  const cache = useRef<{ value: S; stateVersion: T } | null>(null);\r
  const selectorRef = useRef(selector);\r
  selectorRef.current = selector;\r
\r
  if (cache.current === null) {\r
    cache.current = { value: selector(store.getState()), stateVersion: store.getState() };\r
  }\r
\r
  const getSnapshot = useCallback((): S => {\r
    const state = store.getState();\r
    const cached = cache.current!;\r
    // Same store state? Return cached (same reference — no re-render)\r
    if (Object.is(cached.stateVersion, state)) return cached.value;\r
    // State changed — run selector\r
    const next = selectorRef.current(state);\r
    if (equalityFn(cached.value, next)) {\r
      // Values equal — keep old reference, update version\r
      cache.current = { value: cached.value, stateVersion: state };\r
      return cached.value;\r
    }\r
    cache.current = { value: next, stateVersion: state };\r
    return next;\r
  }, [store]);\r
\r
  return useSyncExternalStore(store.subscribe, getSnapshot);\r
}\`}</code></pre>\r
\r
                    <div style={{\r
                        background: 'var(--bg-secondary)',\r
                        padding: 'var(--space-6)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                        border: '2px solid var(--color-success)',\r
                    }}>\r
                        <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--color-success)' }}>Solution Demo</h3>\r
                        <SolutionDemo />\r
                    </div>\r
                </section>\r
\r
                {/* Section 3: The Equality Function Trap */}\r
                <section style={{ marginBottom: 'var(--space-8)' }}>\r
                    <h2>The Equality Function Trap</h2>\r
                    <p>\r
                        When your selector returns a <strong>new object</strong> (even with the same values), <code>Object.is</code> sees\r
                        it as different and triggers a re-render. This is the most common mistake:\r
                    </p>\r
\r
                    <pre><code>{\`// BAD: Creates a new object every time → always re-renders\r
const data = useSelector(s => ({ count: s.items.length, label: s.label }));\r
\r
// GOOD: Pass shallowEqual as the third argument\r
const data = useSelector(\r
  s => ({ count: s.items.length, label: s.label }),\r
  shallowEqual  // compares each key with Object.is\r
);\`}</code></pre>\r
\r
                    <pre><code>{\`function shallowEqual<T>(a: T, b: T): boolean {\r
  if (Object.is(a, b)) return true;\r
  if (typeof a !== 'object' || typeof b !== 'object') return false;\r
  const keysA = Object.keys(a);\r
  const keysB = Object.keys(b);\r
  if (keysA.length !== keysB.length) return false;\r
  return keysA.every(key => Object.is(a[key], b[key]));\r
}\`}</code></pre>\r
\r
                    <div style={{\r
                        background: 'var(--bg-secondary)',\r
                        padding: 'var(--space-6)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                        border: '2px solid var(--color-warning, #f59e0b)',\r
                    }}>\r
                        <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--color-warning, #f59e0b)' }}>shallowEqual Demo</h3>\r
                        <ShallowEqualDemo />\r
                    </div>\r
                </section>\r
\r
                {/* Section 4: Derived Selectors */}\r
                <section style={{ marginBottom: 'var(--space-8)' }}>\r
                    <h2>Derived Selectors (Computed Values)</h2>\r
                    <p>\r
                        Real apps need computed values — filtered lists, aggregates, formatted data. Compose selectors\r
                        into custom hooks that compute derived state:\r
                    </p>\r
\r
                    <pre><code>{\`// Derived selector: filtered + searched todos\r
function useFilteredTodos() {\r
  return useSelector((s) => {\r
    let list = s.todos;\r
    if (s.filter === 'active') list = list.filter(t => !t.done);\r
    if (s.filter === 'done')   list = list.filter(t => t.done);\r
    if (s.search) list = list.filter(t =>\r
      t.text.toLowerCase().includes(s.search.toLowerCase())\r
    );\r
    return list;\r
  }, shallowEqual); // shallowEqual on the array\r
}\r
\r
// Stats selector: aggregated values\r
function useStats() {\r
  return useSelector((s) => ({\r
    total: s.todos.length,\r
    done: s.todos.filter(t => t.done).length,\r
    active: s.todos.filter(t => !t.done).length,\r
  }), shallowEqual);\r
}\`}</code></pre>\r
\r
                    <p>\r
                        The <code>shallowEqual</code> here is critical — the filter/map creates a new array reference each time,\r
                        but if the contents haven't changed (same items in same order), we avoid re-rendering.\r
                    </p>\r
\r
                    <div style={{\r
                        background: 'var(--color-info)',\r
                        color: 'white',\r
                        padding: 'var(--space-4)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                    }}>\r
                        <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>For truly expensive derivations:</h3>\r
                        <p style={{ color: 'white' }}>\r
                            Use a memoization layer (like Reselect's <code>createSelector</code>) that caches the result\r
                            and only recomputes when inputs change. Our <code>shallowEqual</code> approach is sufficient\r
                            for most cases, but memoized selectors add input-level caching on top.\r
                        </p>\r
                    </div>\r
                </section>\r
\r
                {/* Section 5: Context-based Store */}\r
                <section style={{ marginBottom: 'var(--space-8)' }}>\r
                    <h2>Scoping with Context (Dependency Injection)</h2>\r
                    <p>\r
                        A global store works, but sometimes you need multiple instances (e.g., two independent form stores).\r
                        Wrap the store in Context for component-tree scoping:\r
                    </p>\r
\r
                    <pre><code>{\`function createStoreContext<T>(initialState: T) {\r
  const defaultStore = createStore(initialState);\r
  const StoreContext = createContext(defaultStore);\r
\r
  function Provider({ initialValue, children }) {\r
    // Create a new store instance per Provider\r
    const store = useMemo(() =>\r
      initialValue ? createStore(initialValue) : defaultStore, []);\r
    return (\r
      <StoreContext.Provider value={store}>\r
        {children}\r
      </StoreContext.Provider>\r
    );\r
  }\r
\r
  function useSelector<S>(selector: (s: T) => S, eq?) {\r
    const store = useContext(StoreContext);\r
    return useStoreSelector(store, selector, eq);\r
  }\r
\r
  return { Provider, useSelector, useDispatch };\r
}\`}</code></pre>\r
\r
                    <p>\r
                        This gives you the best of both worlds: selector-based performance <em>and</em> React's\r
                        component tree scoping. Each <code>{'<Provider>'}</code> creates an isolated store instance.\r
                    </p>\r
                </section>\r
\r
                {/* Section 6: Context Splitting vs Selectors */}\r
                <section style={{ marginBottom: 'var(--space-8)' }}>\r
                    <h2>When to Use What</h2>\r
\r
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginTop: 'var(--space-4)' }}>\r
                        <div style={{\r
                            padding: 'var(--space-4)',\r
                            background: 'var(--bg-secondary)',\r
                            borderRadius: 'var(--radius-lg)',\r
                            border: '1px solid var(--border-color)',\r
                        }}>\r
                            <h3>Context Splitting</h3>\r
                            <p style={{ fontSize: 'var(--font-size-sm)' }}>\r
                                Split state across multiple small contexts (UserContext, ThemeContext, etc.)\r
                            </p>\r
                            <ul style={{ fontSize: 'var(--font-size-sm)', paddingLeft: 'var(--space-5)' }}>\r
                                <li>Simple to implement</li>\r
                                <li>No extra libraries</li>\r
                                <li>Good for 2-5 independent values</li>\r
                                <li>Doesn't scale to many slices</li>\r
                                <li>Can't derive across contexts</li>\r
                            </ul>\r
                        </div>\r
                        <div style={{\r
                            padding: 'var(--space-4)',\r
                            background: 'var(--bg-secondary)',\r
                            borderRadius: 'var(--radius-lg)',\r
                            border: '1px solid var(--border-color)',\r
                        }}>\r
                            <h3>External Store + Selectors</h3>\r
                            <p style={{ fontSize: 'var(--font-size-sm)' }}>\r
                                Single store with fine-grained subscriptions via <code>useSyncExternalStore</code>\r
                            </p>\r
                            <ul style={{ fontSize: 'var(--font-size-sm)', paddingLeft: 'var(--space-5)' }}>\r
                                <li>Scales to any number of slices</li>\r
                                <li>Derived/computed selectors</li>\r
                                <li>Equality function control</li>\r
                                <li>More implementation complexity</li>\r
                                <li>This is how zustand/jotai work</li>\r
                            </ul>\r
                        </div>\r
                    </div>\r
\r
                    <div style={{\r
                        marginTop: 'var(--space-4)',\r
                        padding: 'var(--space-4)',\r
                        background: 'var(--color-info)',\r
                        color: 'white',\r
                        borderRadius: 'var(--radius-lg)',\r
                    }}>\r
                        <strong>Rule of thumb:</strong> Start with context splitting. When you find yourself creating\r
                        6+ contexts or needing derived values across contexts, switch to the selector pattern.\r
                    </div>\r
                </section>\r
\r
                {/* Key Takeaways */}\r
                <section>\r
                    <h2>Key Takeaways</h2>\r
                    <ul>\r
                        <li><strong>The root cause:</strong> React Context notifies all consumers on any value change — there's no built-in selector mechanism</li>\r
                        <li><strong>External store pattern:</strong> Move state outside React, use <code>useSyncExternalStore</code> to subscribe selectively</li>\r
                        <li><strong>Equality matters:</strong> Selectors returning objects need <code>shallowEqual</code>, otherwise a new reference triggers re-render</li>\r
                        <li><strong>Derived selectors:</strong> Compose selectors into custom hooks for filtered/computed values</li>\r
                        <li><strong>Context for scoping:</strong> Wrap the external store in Context for dependency injection and multiple instances</li>\r
                        <li><strong>This is how libraries work:</strong> Zustand, Jotai, and Valtio all use this exact <code>useSyncExternalStore</code> pattern under the hood</li>\r
                    </ul>\r
                </section>\r
            </div>\r
        </LessonLayout>\r
    )\r
}\r
`;function v(t){let r=t;const n=new Set;return{getState:()=>r,setState:s=>{const a=typeof s=="function"?s(r):s;Object.is(r,a)||(r=a,n.forEach(d=>d()))},subscribe:s=>(n.add(s),()=>n.delete(s))}}function u(t,r,n=Object.is){const s=o.useRef(null),a=o.useRef(r),d=o.useRef(n);if(a.current=r,d.current=n,s.current===null){const i=a.current(t.getState());s.current={value:i,stateVersion:t.getState()}}const m=o.useCallback(()=>{const i=t.getState(),l=s.current;if(Object.is(l.stateVersion,i))return l.value;const p=a.current(i);return d.current(l.value,p)?(s.current={value:l.value,stateVersion:i},l.value):(s.current={value:p,stateVersion:i},p)},[t]);return o.useSyncExternalStore(t.subscribe,m)}function C(t,r){if(Object.is(t,r))return!0;if(typeof t!="object"||typeof r!="object"||t===null||r===null)return!1;const n=Object.keys(t),s=Object.keys(r);if(n.length!==s.length)return!1;for(const a of n)if(!Object.is(t[a],r[a]))return!1;return!0}const j=[{id:"every-re-render",label:"Before — plain Context (every consumer re-renders)",description:"All three consumers read from one context. Update the count: every consumer re-renders, even the one that only needs the user name. Watch the render counters climb in lockstep.",files:[{name:"App.tsx",language:"tsx",code:`import { createContext, useContext, useState, useRef, ReactNode } from 'react'

interface State { user: string; count: number; theme: string }
const StoreCtx = createContext<{ state: State; set: (next: State) => void } | null>(null)

function Provider({ children }: { children: ReactNode }) {
    const [state, set] = useState<State>({ user: 'Ada', count: 0, theme: 'light' })
    return <StoreCtx.Provider value={{ state, set }}>{children}</StoreCtx.Provider>
}

function useStore() {
    const ctx = useContext(StoreCtx)
    if (!ctx) throw new Error('inside Provider')
    return ctx
}

function UserBadge() {
    const { state } = useStore()
    const r = useRef(0); r.current += 1
    return <div>User: {state.user} · renders: {r.current}</div>
}
function CountBadge() {
    const { state, set } = useStore()
    const r = useRef(0); r.current += 1
    return (
        <div>
            Count: {state.count} · renders: {r.current}
            <button onClick={() => set({ ...state, count: state.count + 1 })} style={{ marginLeft: 8 }}>+1</button>
        </div>
    )
}
function ThemeBadge() {
    const { state } = useStore()
    const r = useRef(0); r.current += 1
    return <div>Theme: {state.theme} · renders: {r.current}</div>
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>One context, all consumers re-render</h2>
            <Provider>
                <UserBadge />
                <CountBadge />
                <ThemeBadge />
            </Provider>
        </div>
    )
}
`}],entryFile:"App.tsx",height:320},{id:"selectors",label:"After — useContextSelector",description:"Subscribe consumers to slices of state via useSyncExternalStore. Bumping count only re-renders the count consumer; user and theme stay flat.",files:[{name:"App.tsx",language:"tsx",code:`import { createContext, useContext, useRef, useSyncExternalStore, useCallback, ReactNode } from 'react'

interface State { user: string; count: number; theme: string }

function createStore(initial: State) {
    let state = initial
    const listeners = new Set<() => void>()
    return {
        get: () => state,
        set: (patch: Partial<State>) => {
            state = { ...state, ...patch }
            listeners.forEach(l => l())
        },
        subscribe: (l: () => void) => { listeners.add(l); return () => { listeners.delete(l) } },
    }
}
type Store = ReturnType<typeof createStore>
const StoreCtx = createContext<Store | null>(null)

function Provider({ children }: { children: ReactNode }) {
    const store = useRef(createStore({ user: 'Ada', count: 0, theme: 'light' })).current
    return <StoreCtx.Provider value={store}>{children}</StoreCtx.Provider>
}

function useSelector<T>(selector: (s: State) => T): T {
    const store = useContext(StoreCtx)!
    const subscribe = useCallback((cb: () => void) => store.subscribe(cb), [store])
    return useSyncExternalStore(subscribe, () => selector(store.get()))
}

function useStoreSet() { return useContext(StoreCtx)!.set }

function UserBadge() {
    const user = useSelector(s => s.user)
    const r = useRef(0); r.current += 1
    return <div>User: {user} · renders: {r.current}</div>
}
function CountBadge() {
    const count = useSelector(s => s.count)
    const set = useStoreSet()
    const r = useRef(0); r.current += 1
    return (
        <div>
            Count: {count} · renders: {r.current}
            <button onClick={() => set({ count: count + 1 })} style={{ marginLeft: 8 }}>+1</button>
        </div>
    )
}
function ThemeBadge() {
    const theme = useSelector(s => s.theme)
    const r = useRef(0); r.current += 1
    return <div>Theme: {theme} · renders: {r.current}</div>
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Selectors — only relevant consumers re-render</h2>
            <Provider>
                <UserBadge />
                <CountBadge />
                <ThemeBadge />
            </Provider>
        </div>
    )
}
`}],entryFile:"App.tsx",height:320},{id:"rich",label:"Production-grade selectors",description:"The kata's full useContextSelector implementation with todos.",files:[{name:"App.tsx",language:"tsx",code:`import { useRef, useCallback, useMemo, useSyncExternalStore, createContext, useContext } from 'react'
import type { ReactNode } from 'react'

// --- Production-grade external store ---

type Listener = () => void
type EqualityFn<T> = (a: T, b: T) => boolean

function createStore<T>(initialState: T) {
    let state = initialState
    const listeners = new Set<Listener>()
    return {
        getState: () => state,
        setState: (updater: T | ((prev: T) => T)) => {
            const next = typeof updater === 'function'
                ? (updater as (prev: T) => T)(state) : updater
            if (Object.is(state, next)) return
            state = next
            listeners.forEach((l) => l())
        },
        subscribe: (listener: Listener) => {
            listeners.add(listener)
            return () => listeners.delete(listener)
        },
    }
}

type Store<T> = ReturnType<typeof createStore<T>>

// --- useSelector with equality function ---

function useStoreSelector<T, S>(
    store: Store<T>,
    selector: (state: T) => S,
    equalityFn: EqualityFn<S> = Object.is
): S {
    const cache = useRef<{ value: S; stateVersion: T } | null>(null)
    const selectorRef = useRef(selector)
    const equalityRef = useRef(equalityFn)
    selectorRef.current = selector
    equalityRef.current = equalityFn

    if (cache.current === null) {
        const value = selectorRef.current(store.getState())
        cache.current = { value, stateVersion: store.getState() }
    }

    const getSnapshot = useCallback((): S => {
        const currentState = store.getState()
        const cached = cache.current!
        if (Object.is(cached.stateVersion, currentState)) return cached.value
        const next = selectorRef.current(currentState)
        if (equalityRef.current(cached.value, next)) {
            cache.current = { value: cached.value, stateVersion: currentState }
            return cached.value
        }
        cache.current = { value: next, stateVersion: currentState }
        return next
    }, [store])

    return useSyncExternalStore(store.subscribe, getSnapshot)
}

function shallowEqual<T>(a: T, b: T): boolean {
    if (Object.is(a, b)) return true
    if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false
    const keysA = Object.keys(a)
    const keysB = Object.keys(b)
    if (keysA.length !== keysB.length) return false
    for (const key of keysA) {
        if (!Object.is((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key])) return false
    }
    return true
}

// --- Context-based store for DI ---

function createStoreContext<T>(init: T) {
    const defaultStore = createStore(init)
    const Ctx = createContext(defaultStore)

    function Provider({ initialValue, children }: { initialValue?: T; children: ReactNode }) {
        const inst = useMemo(() => initialValue !== undefined ? createStore(initialValue) : defaultStore, [])
        return <Ctx.Provider value={inst}>{children}</Ctx.Provider>
    }

    function useSelector<S>(sel: (s: T) => S, eq?: EqualityFn<S>): S {
        return useStoreSelector(useContext(Ctx), sel, eq)
    }

    function useDispatch() { return useContext(Ctx).setState }
    return { Provider, useSelector, useDispatch }
}

// --- App demo: 100-item todo list with filter ---

interface Todo { id: number; text: string; done: boolean }
interface AppState {
    todos: Todo[]
    filter: 'all' | 'active' | 'done'
    search: string
}

const initial: AppState = {
    todos: Array.from({ length: 100 }, (_, i) => ({
        id: i, text: \`Task #\${i + 1} - \${['Build UI', 'Write tests', 'Deploy app', 'Fix bug', 'Review PR'][i % 5]}\`, done: i % 3 === 0,
    })),
    filter: 'all',
    search: '',
}

const { Provider, useSelector, useDispatch } = createStoreContext(initial)

// Derived selector: filtered + searched todos
function useFilteredTodos() {
    return useSelector((s) => {
        let list = s.todos
        if (s.filter === 'active') list = list.filter((t) => !t.done)
        if (s.filter === 'done') list = list.filter((t) => t.done)
        if (s.search) list = list.filter((t) => t.text.toLowerCase().includes(s.search.toLowerCase()))
        return list
    }, shallowEqual)
}

function Stats() {
    const stats = useSelector((s) => ({
        total: s.todos.length,
        done: s.todos.filter((t) => t.done).length,
    }), shallowEqual)
    const renders = useRef(0); renders.current++
    return (
        <div style={{ padding: 8, background: '#dbeafe', borderRadius: 6, marginBottom: 8, fontSize: 13 }}>
            <strong>Stats</strong>: {stats.done}/{stats.total} done
            <span style={{ marginLeft: 8, color: 'var(--pg-muted)', fontSize: 11 }}>renders: {renders.current}</span>
        </div>
    )
}

function SearchBar() {
    const search = useSelector((s) => s.search)
    const dispatch = useDispatch()
    const renders = useRef(0); renders.current++
    return (
        <div style={{ marginBottom: 8, display: 'flex', gap: 6, alignItems: 'center' }}>
            <input
                value={search}
                onChange={(e) => dispatch((s) => ({ ...s, search: e.target.value }))}
                placeholder="Search todos..."
                style={{ flex: 1, padding: '6px 10px', borderRadius: 4, border: '1px solid var(--pg-card-border)' }}
            />
            <span style={{ color: 'var(--pg-muted)', fontSize: 11 }}>renders: {renders.current}</span>
        </div>
    )
}

function FilterBar() {
    const filter = useSelector((s) => s.filter)
    const dispatch = useDispatch()
    const renders = useRef(0); renders.current++
    const btn = (f: AppState['filter'], label: string) => (
        <button
            onClick={() => dispatch((s) => ({ ...s, filter: f }))}
            style={{
                padding: '4px 12px', borderRadius: 4, border: 'none', cursor: 'pointer',
                background: filter === f ? '#3b82f6' : '#e2e8f0', color: filter === f ? '#fff' : '#333',
            }}
        >{label}</button>
    )
    return (
        <div style={{ display: 'flex', gap: 4, marginBottom: 8, alignItems: 'center' }}>
            {btn('all', 'All')} {btn('active', 'Active')} {btn('done', 'Done')}
            <span style={{ marginLeft: 'auto', color: 'var(--pg-muted)', fontSize: 11 }}>renders: {renders.current}</span>
        </div>
    )
}

function TodoList() {
    const todos = useFilteredTodos()
    const dispatch = useDispatch()
    const renders = useRef(0); renders.current++
    return (
        <div>
            <div style={{ fontSize: 11, color: 'var(--pg-muted)', marginBottom: 4 }}>
                Showing {todos.length} items (list renders: {renders.current})
            </div>
            <div style={{ maxHeight: 250, overflowY: 'auto', border: '1px solid var(--pg-card-border)', borderRadius: 6 }}>
                {todos.slice(0, 30).map((t) => (
                    <div key={t.id} style={{
                        padding: '6px 10px', borderBottom: '1px solid #f1f5f9', display: 'flex',
                        alignItems: 'center', gap: 8, fontSize: 13,
                    }}>
                        <input
                            type="checkbox" checked={t.done}
                            onChange={() => dispatch((s) => ({
                                ...s, todos: s.todos.map((x) => x.id === t.id ? { ...x, done: !x.done } : x)
                            }))}
                        />
                        <span style={{ textDecoration: t.done ? 'line-through' : 'none', color: t.done ? '#999' : '#333' }}>
                            {t.text}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default function App() {
    return (
        <Provider>
            <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
                <h3 style={{ marginBottom: 8 }}>100-Item Todo App with Selectors</h3>
                <p style={{ fontSize: 13, color: 'var(--pg-muted)', marginBottom: 12 }}>
                    Each component only re-renders when its selected slice changes.
                    Watch the render counts!
                </p>
                <Stats />
                <SearchBar />
                <FilterBar />
                <TodoList />
            </div>
        </Provider>
    )
}
`}],entryFile:"App.tsx",height:550}],g={todos:Array.from({length:50},(t,r)=>({id:r,text:`Task #${r+1}`,done:r%3===0})),filter:"all",search:"",user:"John",count:0},h=o.createContext(null);function R(){const t=o.useContext(h),r=o.useRef(0);return r.current++,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-error-100)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"Count:"})," ",t.state.count,e.jsxs("span",{style:{float:"right",fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)"},children:["renders: ",r.current]})]})}function T(){const t=o.useContext(h),r=o.useRef(0);return r.current++,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-error-100)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"User:"})," ",t.state.user,e.jsxs("span",{style:{float:"right",fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)"},children:["renders: ",r.current]})]})}function w(){const t=o.useContext(h),r=o.useRef(0);return r.current++,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-error-100)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"Filter:"})," ",t.state.filter,e.jsxs("span",{style:{float:"right",fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)"},children:["renders: ",r.current]})]})}function k(){const[t,r]=o.useState(g);return e.jsxs(h.Provider,{value:{state:t,setState:r},children:[e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-4)",flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>r(n=>({...n,count:n.count+1})),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-error)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"+1 Count"}),e.jsx("button",{onClick:()=>r(n=>({...n,user:n.user==="John"?"Jane":"John"})),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-error)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Toggle User"}),e.jsx("button",{onClick:()=>r(n=>({...n,filter:n.filter==="all"?"done":"all"})),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-error)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Toggle Filter"})]}),e.jsxs("div",{style:{display:"grid",gap:"var(--space-3)"},children:[e.jsx(R,{}),e.jsx(T,{}),e.jsx(w,{})]}),e.jsx("p",{style:{color:"var(--color-error)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:"Click any button — ALL three components re-render every time!"})]})}const c=v(g),E=o.memo(function(){const r=u(c,s=>s.count),n=o.useRef(0);return n.current++,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--surface-primary)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"Count:"})," ",r,e.jsxs("span",{style:{float:"right",fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)"},children:["renders: ",n.current]})]})}),q=o.memo(function(){const r=u(c,s=>s.user),n=o.useRef(0);return n.current++,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--surface-accent)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"User:"})," ",r,e.jsxs("span",{style:{float:"right",fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)"},children:["renders: ",n.current]})]})}),B=o.memo(function(){const r=u(c,s=>s.filter),n=o.useRef(0);return n.current++,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-success-100, #d1fae5)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"Filter:"})," ",r,e.jsxs("span",{style:{float:"right",fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)"},children:["renders: ",n.current]})]})});function D(){return e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-4)",flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>c.setState(t=>({...t,count:t.count+1})),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"+1 Count"}),e.jsx("button",{onClick:()=>c.setState(t=>({...t,user:t.user==="John"?"Jane":"John"})),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Toggle User"}),e.jsx("button",{onClick:()=>c.setState(t=>({...t,filter:t.filter==="all"?"done":"all"})),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-success)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Toggle Filter"})]}),e.jsxs("div",{style:{display:"grid",gap:"var(--space-3)"},children:[e.jsx(E,{}),e.jsx(q,{}),e.jsx(B,{})]}),e.jsx("p",{style:{color:"var(--color-success)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:"Only the component whose slice changed re-renders!"})]})}const f=v({items:[1,2,3],label:"test"}),z=o.memo(function(){const r=u(f,s=>({count:s.items.length,label:s.label})),n=o.useRef(0);return n.current++,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-error-100)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"Without shallowEqual:"})," ",r.count," items, label=",r.label,e.jsxs("span",{style:{float:"right",fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)"},children:["renders: ",n.current]})]})}),P=o.memo(function(){const r=u(f,s=>({count:s.items.length,label:s.label}),C),n=o.useRef(0);return n.current++,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--surface-primary)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"With shallowEqual:"})," ",r.count," items, label=",r.label,e.jsxs("span",{style:{float:"right",fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)"},children:["renders: ",n.current]})]})});function A(){return e.jsxs("div",{children:[e.jsx("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-4)"},children:e.jsx("button",{onClick:()=>f.setState(t=>({...t,label:t.label})),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-warning, #f59e0b)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Set same label (no-op update)"})}),e.jsxs("div",{style:{display:"grid",gap:"var(--space-3)"},children:[e.jsx(z,{}),e.jsx(P,{})]}),e.jsx("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--text-tertiary)",marginTop:"var(--space-3)"},children:"The selector returns a new object each time. Without shallowEqual, it re-renders on every store update. With shallowEqual, it compares values and skips if unchanged."})]})}function N(){return e.jsx(x,{title:"Context Selectors",playgroundVariants:j,sourceCode:b,children:e.jsxs("div",{children:[e.jsxs("p",{children:["React Context re-renders ",e.jsx("em",{children:"every"})," consumer when the context value changes — even if a component only uses one field. At scale (dozens of consumers, frequent updates), this becomes a real performance bottleneck. Context selectors solve this by letting each component subscribe to only the slice of state it needs."]}),e.jsx(y,{}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"The Problem: Context Re-renders Everything"}),e.jsxs("p",{children:["When you put multiple values into one context, updating ",e.jsx("em",{children:"any"})," value re-renders ",e.jsx("em",{children:"all"})," consumers:"]}),e.jsx("pre",{children:e.jsx("code",{children:`const AppContext = createContext({ user, theme, count, todos });

// This component only reads "count"...
function Counter() {
  const { count } = useContext(AppContext);
  return <span>{count}</span>;
}

// ...but re-renders when user, theme, or todos change too!`})}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)",border:"2px solid var(--color-error)"},children:[e.jsx("h3",{style:{marginBottom:"var(--space-4)",color:"var(--color-error)"},children:"Problem Demo"}),e.jsx(k,{})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"The Solution: External Store + Selectors"}),e.jsxs("p",{children:["The key insight: ",e.jsx("strong",{children:"move state outside React"})," into an external store, then use"," ",e.jsx("code",{children:"useSyncExternalStore"})," to subscribe each component to only its slice. React will only re-render a component when the selected value actually changes."]}),e.jsx("h3",{style:{marginTop:"var(--space-6)"},children:"Step 1: Create the store"}),e.jsxs("p",{children:["The store holds state in a plain variable (not React state), notifies listeners on change, and skips updates when state hasn't changed (",e.jsx("code",{children:"Object.is"})," check):"]}),e.jsx("pre",{children:e.jsx("code",{children:`function createStore<T>(initialState: T) {
  let state = initialState;
  const listeners = new Set<() => void>();

  return {
    getState: () => state,
    setState: (updater: T | ((prev: T) => T)) => {
      const next = typeof updater === 'function'
        ? (updater as Function)(state) : updater;
      if (Object.is(state, next)) return; // bail if same reference
      state = next;
      listeners.forEach((l) => l());
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}`})}),e.jsx("h3",{style:{marginTop:"var(--space-6)"},children:"Step 2: Build useSelector"}),e.jsxs("p",{children:[e.jsx("code",{children:"useSyncExternalStore"})," handles the subscription. The critical requirement:"," ",e.jsx("code",{children:"getSnapshot"})," must return the ",e.jsx("strong",{children:"same reference"}),' on consecutive calls without a store change — otherwise React detects "tearing" and enters an infinite loop. We cache the selected value keyed by the store state:']}),e.jsx("pre",{children:e.jsx("code",{children:`function useSelector<T, S>(
  store: Store<T>,
  selector: (state: T) => S,
  equalityFn: (a: S, b: S) => boolean = Object.is
): S {
  // Cache: { value, stateVersion } — ensures getSnapshot is stable
  const cache = useRef<{ value: S; stateVersion: T } | null>(null);
  const selectorRef = useRef(selector);
  selectorRef.current = selector;

  if (cache.current === null) {
    cache.current = { value: selector(store.getState()), stateVersion: store.getState() };
  }

  const getSnapshot = useCallback((): S => {
    const state = store.getState();
    const cached = cache.current!;
    // Same store state? Return cached (same reference — no re-render)
    if (Object.is(cached.stateVersion, state)) return cached.value;
    // State changed — run selector
    const next = selectorRef.current(state);
    if (equalityFn(cached.value, next)) {
      // Values equal — keep old reference, update version
      cache.current = { value: cached.value, stateVersion: state };
      return cached.value;
    }
    cache.current = { value: next, stateVersion: state };
    return next;
  }, [store]);

  return useSyncExternalStore(store.subscribe, getSnapshot);
}`})}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)",border:"2px solid var(--color-success)"},children:[e.jsx("h3",{style:{marginBottom:"var(--space-4)",color:"var(--color-success)"},children:"Solution Demo"}),e.jsx(D,{})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"The Equality Function Trap"}),e.jsxs("p",{children:["When your selector returns a ",e.jsx("strong",{children:"new object"})," (even with the same values), ",e.jsx("code",{children:"Object.is"})," sees it as different and triggers a re-render. This is the most common mistake:"]}),e.jsx("pre",{children:e.jsx("code",{children:`// BAD: Creates a new object every time → always re-renders
const data = useSelector(s => ({ count: s.items.length, label: s.label }));

// GOOD: Pass shallowEqual as the third argument
const data = useSelector(
  s => ({ count: s.items.length, label: s.label }),
  shallowEqual  // compares each key with Object.is
);`})}),e.jsx("pre",{children:e.jsx("code",{children:`function shallowEqual<T>(a: T, b: T): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object') return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every(key => Object.is(a[key], b[key]));
}`})}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)",border:"2px solid var(--color-warning, #f59e0b)"},children:[e.jsx("h3",{style:{marginBottom:"var(--space-4)",color:"var(--color-warning, #f59e0b)"},children:"shallowEqual Demo"}),e.jsx(A,{})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Derived Selectors (Computed Values)"}),e.jsx("p",{children:"Real apps need computed values — filtered lists, aggregates, formatted data. Compose selectors into custom hooks that compute derived state:"}),e.jsx("pre",{children:e.jsx("code",{children:`// Derived selector: filtered + searched todos
function useFilteredTodos() {
  return useSelector((s) => {
    let list = s.todos;
    if (s.filter === 'active') list = list.filter(t => !t.done);
    if (s.filter === 'done')   list = list.filter(t => t.done);
    if (s.search) list = list.filter(t =>
      t.text.toLowerCase().includes(s.search.toLowerCase())
    );
    return list;
  }, shallowEqual); // shallowEqual on the array
}

// Stats selector: aggregated values
function useStats() {
  return useSelector((s) => ({
    total: s.todos.length,
    done: s.todos.filter(t => t.done).length,
    active: s.todos.filter(t => !t.done).length,
  }), shallowEqual);
}`})}),e.jsxs("p",{children:["The ",e.jsx("code",{children:"shallowEqual"})," here is critical — the filter/map creates a new array reference each time, but if the contents haven't changed (same items in same order), we avoid re-rendering."]}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"For truly expensive derivations:"}),e.jsxs("p",{style:{color:"white"},children:["Use a memoization layer (like Reselect's ",e.jsx("code",{children:"createSelector"}),") that caches the result and only recomputes when inputs change. Our ",e.jsx("code",{children:"shallowEqual"})," approach is sufficient for most cases, but memoized selectors add input-level caching on top."]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Scoping with Context (Dependency Injection)"}),e.jsx("p",{children:"A global store works, but sometimes you need multiple instances (e.g., two independent form stores). Wrap the store in Context for component-tree scoping:"}),e.jsx("pre",{children:e.jsx("code",{children:`function createStoreContext<T>(initialState: T) {
  const defaultStore = createStore(initialState);
  const StoreContext = createContext(defaultStore);

  function Provider({ initialValue, children }) {
    // Create a new store instance per Provider
    const store = useMemo(() =>
      initialValue ? createStore(initialValue) : defaultStore, []);
    return (
      <StoreContext.Provider value={store}>
        {children}
      </StoreContext.Provider>
    );
  }

  function useSelector<S>(selector: (s: T) => S, eq?) {
    const store = useContext(StoreContext);
    return useStoreSelector(store, selector, eq);
  }

  return { Provider, useSelector, useDispatch };
}`})}),e.jsxs("p",{children:["This gives you the best of both worlds: selector-based performance ",e.jsx("em",{children:"and"})," React's component tree scoping. Each ",e.jsx("code",{children:"<Provider>"})," creates an isolated store instance."]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"When to Use What"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-secondary)",borderRadius:"var(--radius-lg)",border:"1px solid var(--border-color)"},children:[e.jsx("h3",{children:"Context Splitting"}),e.jsx("p",{style:{fontSize:"var(--font-size-sm)"},children:"Split state across multiple small contexts (UserContext, ThemeContext, etc.)"}),e.jsxs("ul",{style:{fontSize:"var(--font-size-sm)",paddingLeft:"var(--space-5)"},children:[e.jsx("li",{children:"Simple to implement"}),e.jsx("li",{children:"No extra libraries"}),e.jsx("li",{children:"Good for 2-5 independent values"}),e.jsx("li",{children:"Doesn't scale to many slices"}),e.jsx("li",{children:"Can't derive across contexts"})]})]}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-secondary)",borderRadius:"var(--radius-lg)",border:"1px solid var(--border-color)"},children:[e.jsx("h3",{children:"External Store + Selectors"}),e.jsxs("p",{style:{fontSize:"var(--font-size-sm)"},children:["Single store with fine-grained subscriptions via ",e.jsx("code",{children:"useSyncExternalStore"})]}),e.jsxs("ul",{style:{fontSize:"var(--font-size-sm)",paddingLeft:"var(--space-5)"},children:[e.jsx("li",{children:"Scales to any number of slices"}),e.jsx("li",{children:"Derived/computed selectors"}),e.jsx("li",{children:"Equality function control"}),e.jsx("li",{children:"More implementation complexity"}),e.jsx("li",{children:"This is how zustand/jotai work"})]})]})]}),e.jsxs("div",{style:{marginTop:"var(--space-4)",padding:"var(--space-4)",background:"var(--color-info)",color:"white",borderRadius:"var(--radius-lg)"},children:[e.jsx("strong",{children:"Rule of thumb:"})," Start with context splitting. When you find yourself creating 6+ contexts or needing derived values across contexts, switch to the selector pattern."]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"The root cause:"})," React Context notifies all consumers on any value change — there's no built-in selector mechanism"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"External store pattern:"})," Move state outside React, use ",e.jsx("code",{children:"useSyncExternalStore"})," to subscribe selectively"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Equality matters:"})," Selectors returning objects need ",e.jsx("code",{children:"shallowEqual"}),", otherwise a new reference triggers re-render"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Derived selectors:"})," Compose selectors into custom hooks for filtered/computed values"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Context for scoping:"})," Wrap the external store in Context for dependency injection and multiple instances"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"This is how libraries work:"})," Zustand, Jotai, and Valtio all use this exact ",e.jsx("code",{children:"useSyncExternalStore"})," pattern under the hood"]})]})]})]})})}export{N as default,j as playgroundVariants};
//# sourceMappingURL=ContextSelectors-CYblalaC.js.map
