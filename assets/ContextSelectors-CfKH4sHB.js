import{j as e,r as o}from"./react-vendor-olMRkPl8.js";import{L as x}from"./lesson-layout-C1b7roRx.js";import{D as S}from"./diagram-D0Z9zeCF.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";function y(){return e.jsxs(S,{title:"Context Selectors — fine-grained subscriptions",caption:"Plain Context: change the count, every consumer re-renders. With selectors: change the count, only the count consumer re-renders. UserBadge and ThemeBadge stay flat.",viewBox:"0 0 720 320",children:[e.jsx("rect",{x:"220",y:"20",width:"280",height:"76",rx:"10",className:"box-accent"}),e.jsx("text",{x:"360",y:"46",textAnchor:"middle",className:"label",children:"createStore({ user, count, theme })"}),e.jsx("text",{x:"360",y:"64",textAnchor:"middle",className:"label-mono",children:"subscribe(listener)"}),e.jsx("text",{x:"360",y:"82",textAnchor:"middle",className:"label-accent",children:"EXTERNAL STORE"}),[{x:30,label:"UserBadge",slice:"s => s.user",renders:"renders only when user changes"},{x:270,label:"CountBadge",slice:"s => s.count",renders:"climbs on count bumps"},{x:510,label:"ThemeBadge",slice:"s => s.theme",renders:"flat unless theme toggles"}].map(({x:n,label:t,slice:r,renders:s},a)=>e.jsxs("g",{children:[e.jsx("rect",{x:n,y:"170",width:"200",height:"100",rx:"8",className:"box"}),e.jsx("text",{x:n+14,y:"194",className:"label",children:`<${t} />`}),e.jsxs("text",{x:n+14,y:"216",className:"label-mono",children:["useSelector(",r,")"]}),e.jsx("text",{x:n+14,y:"252",className:"label-muted",children:s})]},a)),[130,370,610].map((n,t)=>e.jsx("path",{d:`M 360 96 Q 360 130, ${n} 170`,className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"},t)),e.jsx("text",{x:"360",y:"298",textAnchor:"middle",className:"label-muted",children:"Each consumer subscribes to its own slice — independent re-render scope"})]})}const b=`import { createContext, useContext, useState, useRef, useCallback, useSyncExternalStore, memo, useMemo, type ReactNode, type Dispatch, type SetStateAction } from 'react'
import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundVariant } from '@components/playground'
import { ContextSelectorsDiagram } from '@components/diagrams'
import sourceCode from './ContextSelectors.tsx?raw'

// ============================================================
// Part 1: Production-grade createStore (external store pattern)
// ============================================================

type Listener = () => void
type EqualityFn<T> = (a: T, b: T) => boolean

function createStore<T>(initialState: T) {
    let state = initialState
    const listeners = new Set<Listener>()

    return {
        getState: () => state,
        setState: (updater: T | ((prev: T) => T)) => {
            const next = typeof updater === 'function'
                ? (updater as (prev: T) => T)(state)
                : updater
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

// ============================================================
// Part 2: useSelector with equality function support
// ============================================================

function useStoreSelector<T, S>(
    store: Store<T>,
    selector: (state: T) => S,
    equalityFn: EqualityFn<S> = Object.is
): S {
    // Cache the selected value so getSnapshot is stable across consecutive calls.
    // useSyncExternalStore requires getSnapshot to return the same reference when
    // called multiple times without a store change — otherwise React detects "tearing"
    // and enters an infinite re-render loop.
    const cache = useRef<{ value: S; stateVersion: T } | null>(null)
    const selectorRef = useRef(selector)
    const equalityRef = useRef(equalityFn)
    selectorRef.current = selector
    equalityRef.current = equalityFn

    // Initialize cache on first render
    if (cache.current === null) {
        const value = selectorRef.current(store.getState())
        cache.current = { value, stateVersion: store.getState() }
    }

    const getSnapshot = useCallback((): S => {
        const currentState = store.getState()
        const cached = cache.current!
        // If store state hasn't changed, return cached value (same reference)
        if (Object.is(cached.stateVersion, currentState)) {
            return cached.value
        }
        // State changed — run selector and check equality
        const next = selectorRef.current(currentState)
        if (equalityRef.current(cached.value, next)) {
            // Values are equal — update stateVersion but keep same value reference
            cache.current = { value: cached.value, stateVersion: currentState }
            return cached.value
        }
        // Genuinely new value
        cache.current = { value: next, stateVersion: currentState }
        return next
    }, [store])

    return useSyncExternalStore(store.subscribe, getSnapshot)
}

// Shallow equality helper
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

// ============================================================
// Part 3: Context-based store (for DI / component tree scoping)
// ============================================================

function createStoreContext<T>(initialState: T) {
    const store = createStore(initialState)
    const StoreContext = createContext(store)

    function Provider({ initialValue, children }: { initialValue?: T; children: ReactNode }) {
        const storeInstance = useMemo((): Store<T> => {
            if (initialValue !== undefined) return createStore(initialValue as T)
            return store
        }, []) // eslint-disable-line react-hooks/exhaustive-deps

        return <StoreContext.Provider value={storeInstance}>{children}</StoreContext.Provider>
    }

    function useSelector<S>(selector: (state: T) => S, equalityFn?: EqualityFn<S>): S {
        const storeInstance = useContext(StoreContext)
        return useStoreSelector(storeInstance, selector, equalityFn)
    }

    function useDispatch() {
        const storeInstance = useContext(StoreContext)
        return storeInstance.setState
    }

    return { Provider, useSelector, useDispatch, store }
}
// Referenced in teaching section only — suppress unused warning
void createStoreContext

// ============================================================
// Playground config
// ============================================================

export const playgroundVariants: PlaygroundVariant[] = [
    {
        id: 'every-re-render',
        label: 'Before — plain Context (every consumer re-renders)',
        description:
            "All three consumers read from one context. Update the count: every consumer re-renders, even the one that only needs the user name. Watch the render counters climb in lockstep.",
        files: [
            {
                name: 'App.tsx',
                language: 'tsx',
                code: \`import { createContext, useContext, useState, useRef, ReactNode } from 'react'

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
\`,
            },
        ],
        entryFile: 'App.tsx',
        height: 320,
    },
    {
        id: 'selectors',
        label: 'After — useContextSelector',
        description:
            "Subscribe consumers to slices of state via useSyncExternalStore. Bumping count only re-renders the count consumer; user and theme stay flat.",
        files: [
            {
                name: 'App.tsx',
                language: 'tsx',
                code: \`import { createContext, useContext, useRef, useSyncExternalStore, useCallback, ReactNode } from 'react'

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
\`,
            },
        ],
        entryFile: 'App.tsx',
        height: 320,
    },
    {
        id: 'rich',
        label: 'Production-grade selectors',
        description: "The kata's full useContextSelector implementation with todos.",
        files: [
            {
                name: 'App.tsx',
                language: 'tsx',
                code: \`import { useRef, useCallback, useMemo, useSyncExternalStore, createContext, useContext } from 'react'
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
        id: i, text: \\\`Task #\\\${i + 1} - \\\${['Build UI', 'Write tests', 'Deploy app', 'Fix bug', 'Review PR'][i % 5]}\\\`, done: i % 3 === 0,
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
\`,
            },
        ],
        entryFile: 'App.tsx',
        height: 550,
    },
]

// ============================================================
// Demo state for inline examples
// ============================================================

interface TodoItem { id: number; text: string; done: boolean }
interface DemoState {
    todos: TodoItem[]
    filter: 'all' | 'active' | 'done'
    search: string
    user: string
    count: number
}

const demoInitial: DemoState = {
    todos: Array.from({ length: 50 }, (_, i) => ({
        id: i,
        text: \`Task #\${i + 1}\`,
        done: i % 3 === 0,
    })),
    filter: 'all',
    search: '',
    user: 'John',
    count: 0,
}

// --- Problem Demo: Standard Context ---

const NaiveContext = createContext<{ state: DemoState; setState: Dispatch<SetStateAction<DemoState>> } | null>(null)

function NaiveCountDisplay() {
    const ctx = useContext(NaiveContext)!
    const renderRef = useRef(0)
    renderRef.current++
    return (
        <div style={{ padding: 'var(--space-3)', background: 'var(--color-error-100)', borderRadius: 'var(--radius-md)' }}>
            <strong>Count:</strong> {ctx.state.count}
            <span style={{ float: 'right', fontSize: 'var(--font-size-xs)', color: 'var(--text-tertiary)' }}>renders: {renderRef.current}</span>
        </div>
    )
}

function NaiveUserDisplay() {
    const ctx = useContext(NaiveContext)!
    const renderRef = useRef(0)
    renderRef.current++
    return (
        <div style={{ padding: 'var(--space-3)', background: 'var(--color-error-100)', borderRadius: 'var(--radius-md)' }}>
            <strong>User:</strong> {ctx.state.user}
            <span style={{ float: 'right', fontSize: 'var(--font-size-xs)', color: 'var(--text-tertiary)' }}>renders: {renderRef.current}</span>
        </div>
    )
}

function NaiveFilterDisplay() {
    const ctx = useContext(NaiveContext)!
    const renderRef = useRef(0)
    renderRef.current++
    return (
        <div style={{ padding: 'var(--space-3)', background: 'var(--color-error-100)', borderRadius: 'var(--radius-md)' }}>
            <strong>Filter:</strong> {ctx.state.filter}
            <span style={{ float: 'right', fontSize: 'var(--font-size-xs)', color: 'var(--text-tertiary)' }}>renders: {renderRef.current}</span>
        </div>
    )
}

function ProblemDemo() {
    const [state, setState] = useState(demoInitial)
    return (
        <NaiveContext.Provider value={{ state, setState }}>
            <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>
                <button
                    onClick={() => setState((s) => ({ ...s, count: s.count + 1 }))}
                    style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--color-error)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}
                >+1 Count</button>
                <button
                    onClick={() => setState((s) => ({ ...s, user: s.user === 'John' ? 'Jane' : 'John' }))}
                    style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--color-error)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}
                >Toggle User</button>
                <button
                    onClick={() => setState((s) => ({ ...s, filter: s.filter === 'all' ? 'done' : 'all' }))}
                    style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--color-error)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}
                >Toggle Filter</button>
            </div>
            <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
                <NaiveCountDisplay />
                <NaiveUserDisplay />
                <NaiveFilterDisplay />
            </div>
            <p style={{ color: 'var(--color-error)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>
                Click any button — ALL three components re-render every time!
            </p>
        </NaiveContext.Provider>
    )
}

// --- Solution Demo: External store with selectors ---

const demoStore = createStore(demoInitial)

const SolutionCountDisplay = memo(function SolutionCountDisplay() {
    const count = useStoreSelector(demoStore, (s) => s.count)
    const renderRef = useRef(0)
    renderRef.current++
    return (
        <div style={{ padding: 'var(--space-3)', background: 'var(--surface-primary)', borderRadius: 'var(--radius-md)' }}>
            <strong>Count:</strong> {count}
            <span style={{ float: 'right', fontSize: 'var(--font-size-xs)', color: 'var(--text-tertiary)' }}>renders: {renderRef.current}</span>
        </div>
    )
})

const SolutionUserDisplay = memo(function SolutionUserDisplay() {
    const user = useStoreSelector(demoStore, (s) => s.user)
    const renderRef = useRef(0)
    renderRef.current++
    return (
        <div style={{ padding: 'var(--space-3)', background: 'var(--surface-accent)', borderRadius: 'var(--radius-md)' }}>
            <strong>User:</strong> {user}
            <span style={{ float: 'right', fontSize: 'var(--font-size-xs)', color: 'var(--text-tertiary)' }}>renders: {renderRef.current}</span>
        </div>
    )
})

const SolutionFilterDisplay = memo(function SolutionFilterDisplay() {
    const filter = useStoreSelector(demoStore, (s) => s.filter)
    const renderRef = useRef(0)
    renderRef.current++
    return (
        <div style={{ padding: 'var(--space-3)', background: 'var(--color-success-100, #d1fae5)', borderRadius: 'var(--radius-md)' }}>
            <strong>Filter:</strong> {filter}
            <span style={{ float: 'right', fontSize: 'var(--font-size-xs)', color: 'var(--text-tertiary)' }}>renders: {renderRef.current}</span>
        </div>
    )
})

function SolutionDemo() {
    return (
        <div>
            <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>
                <button
                    onClick={() => demoStore.setState((s) => ({ ...s, count: s.count + 1 }))}
                    style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--color-primary-500)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}
                >+1 Count</button>
                <button
                    onClick={() => demoStore.setState((s) => ({ ...s, user: s.user === 'John' ? 'Jane' : 'John' }))}
                    style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--color-accent-500)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}
                >Toggle User</button>
                <button
                    onClick={() => demoStore.setState((s) => ({ ...s, filter: s.filter === 'all' ? 'done' : 'all' }))}
                    style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--color-success)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}
                >Toggle Filter</button>
            </div>
            <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
                <SolutionCountDisplay />
                <SolutionUserDisplay />
                <SolutionFilterDisplay />
            </div>
            <p style={{ color: 'var(--color-success)', fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-3)' }}>
                Only the component whose slice changed re-renders!
            </p>
        </div>
    )
}

// --- Shallow Equality Demo ---

const shallowStore = createStore({ items: [1, 2, 3], label: 'test' })

const WithoutShallowEqual = memo(function WithoutShallowEqual() {
    const data = useStoreSelector(shallowStore, (s) => ({ count: s.items.length, label: s.label }))
    const renderRef = useRef(0)
    renderRef.current++
    return (
        <div style={{ padding: 'var(--space-3)', background: 'var(--color-error-100)', borderRadius: 'var(--radius-md)' }}>
            <strong>Without shallowEqual:</strong> {data.count} items, label={data.label}
            <span style={{ float: 'right', fontSize: 'var(--font-size-xs)', color: 'var(--text-tertiary)' }}>renders: {renderRef.current}</span>
        </div>
    )
})

const WithShallowEqual = memo(function WithShallowEqual() {
    const data = useStoreSelector(shallowStore, (s) => ({ count: s.items.length, label: s.label }), shallowEqual)
    const renderRef = useRef(0)
    renderRef.current++
    return (
        <div style={{ padding: 'var(--space-3)', background: 'var(--surface-primary)', borderRadius: 'var(--radius-md)' }}>
            <strong>With shallowEqual:</strong> {data.count} items, label={data.label}
            <span style={{ float: 'right', fontSize: 'var(--font-size-xs)', color: 'var(--text-tertiary)' }}>renders: {renderRef.current}</span>
        </div>
    )
})

function ShallowEqualDemo() {
    return (
        <div>
            <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
                <button
                    onClick={() => shallowStore.setState((s) => ({ ...s, label: s.label }))}
                    style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--color-warning, #f59e0b)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}
                >Set same label (no-op update)</button>
            </div>
            <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
                <WithoutShallowEqual />
                <WithShallowEqual />
            </div>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-tertiary)', marginTop: 'var(--space-3)' }}>
                The selector returns a new object each time. Without shallowEqual, it re-renders on every store update.
                With shallowEqual, it compares values and skips if unchanged.
            </p>
        </div>
    )
}

// ============================================================
// Main Lesson Component
// ============================================================

export default function ContextSelectors() {
    return (
        <LessonLayout title="Context Selectors" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>
            <div>
                <p>
                    React Context re-renders <em>every</em> consumer when the context value changes — even if a component
                    only uses one field. At scale (dozens of consumers, frequent updates), this becomes a real performance
                    bottleneck. Context selectors solve this by letting each component subscribe to only the slice of state it needs.
                </p>

                <ContextSelectorsDiagram />

                {/* Section 1: The Problem */}
                <section style={{ marginBottom: 'var(--space-8)' }}>
                    <h2>The Problem: Context Re-renders Everything</h2>
                    <p>
                        When you put multiple values into one context, updating <em>any</em> value re-renders <em>all</em> consumers:
                    </p>

                    <pre><code>{\`const AppContext = createContext({ user, theme, count, todos });

// This component only reads "count"...
function Counter() {
  const { count } = useContext(AppContext);
  return <span>{count}</span>;
}

// ...but re-renders when user, theme, or todos change too!\`}</code></pre>

                    <div style={{
                        background: 'var(--bg-secondary)',
                        padding: 'var(--space-6)',
                        borderRadius: 'var(--radius-lg)',
                        marginTop: 'var(--space-4)',
                        border: '2px solid var(--color-error)',
                    }}>
                        <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--color-error)' }}>Problem Demo</h3>
                        <ProblemDemo />
                    </div>
                </section>

                {/* Section 2: The Solution */}
                <section style={{ marginBottom: 'var(--space-8)' }}>
                    <h2>The Solution: External Store + Selectors</h2>
                    <p>
                        The key insight: <strong>move state outside React</strong> into an external store, then use
                        {' '}<code>useSyncExternalStore</code> to subscribe each component to only its slice. React will only
                        re-render a component when the selected value actually changes.
                    </p>

                    <h3 style={{ marginTop: 'var(--space-6)' }}>Step 1: Create the store</h3>
                    <p>
                        The store holds state in a plain variable (not React state), notifies listeners on change,
                        and skips updates when state hasn't changed (<code>Object.is</code> check):
                    </p>
                    <pre><code>{\`function createStore<T>(initialState: T) {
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
}\`}</code></pre>

                    <h3 style={{ marginTop: 'var(--space-6)' }}>Step 2: Build useSelector</h3>
                    <p>
                        <code>useSyncExternalStore</code> handles the subscription. The critical requirement:
                        {' '}<code>getSnapshot</code> must return the <strong>same reference</strong> on consecutive calls
                        without a store change — otherwise React detects "tearing" and enters an infinite loop.
                        We cache the selected value keyed by the store state:
                    </p>
                    <pre><code>{\`function useSelector<T, S>(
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
}\`}</code></pre>

                    <div style={{
                        background: 'var(--bg-secondary)',
                        padding: 'var(--space-6)',
                        borderRadius: 'var(--radius-lg)',
                        marginTop: 'var(--space-4)',
                        border: '2px solid var(--color-success)',
                    }}>
                        <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--color-success)' }}>Solution Demo</h3>
                        <SolutionDemo />
                    </div>
                </section>

                {/* Section 3: The Equality Function Trap */}
                <section style={{ marginBottom: 'var(--space-8)' }}>
                    <h2>The Equality Function Trap</h2>
                    <p>
                        When your selector returns a <strong>new object</strong> (even with the same values), <code>Object.is</code> sees
                        it as different and triggers a re-render. This is the most common mistake:
                    </p>

                    <pre><code>{\`// BAD: Creates a new object every time → always re-renders
const data = useSelector(s => ({ count: s.items.length, label: s.label }));

// GOOD: Pass shallowEqual as the third argument
const data = useSelector(
  s => ({ count: s.items.length, label: s.label }),
  shallowEqual  // compares each key with Object.is
);\`}</code></pre>

                    <pre><code>{\`function shallowEqual<T>(a: T, b: T): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object') return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every(key => Object.is(a[key], b[key]));
}\`}</code></pre>

                    <div style={{
                        background: 'var(--bg-secondary)',
                        padding: 'var(--space-6)',
                        borderRadius: 'var(--radius-lg)',
                        marginTop: 'var(--space-4)',
                        border: '2px solid var(--color-warning, #f59e0b)',
                    }}>
                        <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--color-warning, #f59e0b)' }}>shallowEqual Demo</h3>
                        <ShallowEqualDemo />
                    </div>
                </section>

                {/* Section 4: Derived Selectors */}
                <section style={{ marginBottom: 'var(--space-8)' }}>
                    <h2>Derived Selectors (Computed Values)</h2>
                    <p>
                        Real apps need computed values — filtered lists, aggregates, formatted data. Compose selectors
                        into custom hooks that compute derived state:
                    </p>

                    <pre><code>{\`// Derived selector: filtered + searched todos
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
}\`}</code></pre>

                    <p>
                        The <code>shallowEqual</code> here is critical — the filter/map creates a new array reference each time,
                        but if the contents haven't changed (same items in same order), we avoid re-rendering.
                    </p>

                    <div style={{
                        background: 'var(--color-info)',
                        color: 'white',
                        padding: 'var(--space-4)',
                        borderRadius: 'var(--radius-lg)',
                        marginTop: 'var(--space-4)',
                    }}>
                        <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>For truly expensive derivations:</h3>
                        <p style={{ color: 'white' }}>
                            Use a memoization layer (like Reselect's <code>createSelector</code>) that caches the result
                            and only recomputes when inputs change. Our <code>shallowEqual</code> approach is sufficient
                            for most cases, but memoized selectors add input-level caching on top.
                        </p>
                    </div>
                </section>

                {/* Section 5: Context-based Store */}
                <section style={{ marginBottom: 'var(--space-8)' }}>
                    <h2>Scoping with Context (Dependency Injection)</h2>
                    <p>
                        A global store works, but sometimes you need multiple instances (e.g., two independent form stores).
                        Wrap the store in Context for component-tree scoping:
                    </p>

                    <pre><code>{\`function createStoreContext<T>(initialState: T) {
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
}\`}</code></pre>

                    <p>
                        This gives you the best of both worlds: selector-based performance <em>and</em> React's
                        component tree scoping. Each <code>{'<Provider>'}</code> creates an isolated store instance.
                    </p>
                </section>

                {/* Section 6: Context Splitting vs Selectors */}
                <section style={{ marginBottom: 'var(--space-8)' }}>
                    <h2>When to Use What</h2>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginTop: 'var(--space-4)' }}>
                        <div style={{
                            padding: 'var(--space-4)',
                            background: 'var(--bg-secondary)',
                            borderRadius: 'var(--radius-lg)',
                            border: '1px solid var(--border-color)',
                        }}>
                            <h3>Context Splitting</h3>
                            <p style={{ fontSize: 'var(--font-size-sm)' }}>
                                Split state across multiple small contexts (UserContext, ThemeContext, etc.)
                            </p>
                            <ul style={{ fontSize: 'var(--font-size-sm)', paddingLeft: 'var(--space-5)' }}>
                                <li>Simple to implement</li>
                                <li>No extra libraries</li>
                                <li>Good for 2-5 independent values</li>
                                <li>Doesn't scale to many slices</li>
                                <li>Can't derive across contexts</li>
                            </ul>
                        </div>
                        <div style={{
                            padding: 'var(--space-4)',
                            background: 'var(--bg-secondary)',
                            borderRadius: 'var(--radius-lg)',
                            border: '1px solid var(--border-color)',
                        }}>
                            <h3>External Store + Selectors</h3>
                            <p style={{ fontSize: 'var(--font-size-sm)' }}>
                                Single store with fine-grained subscriptions via <code>useSyncExternalStore</code>
                            </p>
                            <ul style={{ fontSize: 'var(--font-size-sm)', paddingLeft: 'var(--space-5)' }}>
                                <li>Scales to any number of slices</li>
                                <li>Derived/computed selectors</li>
                                <li>Equality function control</li>
                                <li>More implementation complexity</li>
                                <li>This is how zustand/jotai work</li>
                            </ul>
                        </div>
                    </div>

                    <div style={{
                        marginTop: 'var(--space-4)',
                        padding: 'var(--space-4)',
                        background: 'var(--color-info)',
                        color: 'white',
                        borderRadius: 'var(--radius-lg)',
                    }}>
                        <strong>Rule of thumb:</strong> Start with context splitting. When you find yourself creating
                        6+ contexts or needing derived values across contexts, switch to the selector pattern.
                    </div>
                </section>

                {/* Key Takeaways */}
                <section>
                    <h2>Key Takeaways</h2>
                    <ul>
                        <li><strong>The root cause:</strong> React Context notifies all consumers on any value change — there's no built-in selector mechanism</li>
                        <li><strong>External store pattern:</strong> Move state outside React, use <code>useSyncExternalStore</code> to subscribe selectively</li>
                        <li><strong>Equality matters:</strong> Selectors returning objects need <code>shallowEqual</code>, otherwise a new reference triggers re-render</li>
                        <li><strong>Derived selectors:</strong> Compose selectors into custom hooks for filtered/computed values</li>
                        <li><strong>Context for scoping:</strong> Wrap the external store in Context for dependency injection and multiple instances</li>
                        <li><strong>This is how libraries work:</strong> Zustand, Jotai, and Valtio all use this exact <code>useSyncExternalStore</code> pattern under the hood</li>
                    </ul>
                </section>
            </div>
        </LessonLayout>
    )
}
`;function v(n){let t=n;const r=new Set;return{getState:()=>t,setState:s=>{const a=typeof s=="function"?s(t):s;Object.is(t,a)||(t=a,r.forEach(d=>d()))},subscribe:s=>(r.add(s),()=>r.delete(s))}}function u(n,t,r=Object.is){const s=o.useRef(null),a=o.useRef(t),d=o.useRef(r);if(a.current=t,d.current=r,s.current===null){const i=a.current(n.getState());s.current={value:i,stateVersion:n.getState()}}const m=o.useCallback(()=>{const i=n.getState(),l=s.current;if(Object.is(l.stateVersion,i))return l.value;const p=a.current(i);return d.current(l.value,p)?(s.current={value:l.value,stateVersion:i},l.value):(s.current={value:p,stateVersion:i},p)},[n]);return o.useSyncExternalStore(n.subscribe,m)}function C(n,t){if(Object.is(n,t))return!0;if(typeof n!="object"||typeof t!="object"||n===null||t===null)return!1;const r=Object.keys(n),s=Object.keys(t);if(r.length!==s.length)return!1;for(const a of r)if(!Object.is(n[a],t[a]))return!1;return!0}const j=[{id:"every-re-render",label:"Before — plain Context (every consumer re-renders)",description:"All three consumers read from one context. Update the count: every consumer re-renders, even the one that only needs the user name. Watch the render counters climb in lockstep.",files:[{name:"App.tsx",language:"tsx",code:`import { createContext, useContext, useState, useRef, ReactNode } from 'react'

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
`}],entryFile:"App.tsx",height:550}],g={todos:Array.from({length:50},(n,t)=>({id:t,text:`Task #${t+1}`,done:t%3===0})),filter:"all",search:"",user:"John",count:0},h=o.createContext(null);function R(){const n=o.useContext(h),t=o.useRef(0);return t.current++,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-error-100)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"Count:"})," ",n.state.count,e.jsxs("span",{style:{float:"right",fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)"},children:["renders: ",t.current]})]})}function T(){const n=o.useContext(h),t=o.useRef(0);return t.current++,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-error-100)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"User:"})," ",n.state.user,e.jsxs("span",{style:{float:"right",fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)"},children:["renders: ",t.current]})]})}function w(){const n=o.useContext(h),t=o.useRef(0);return t.current++,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-error-100)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"Filter:"})," ",n.state.filter,e.jsxs("span",{style:{float:"right",fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)"},children:["renders: ",t.current]})]})}function k(){const[n,t]=o.useState(g);return e.jsxs(h.Provider,{value:{state:n,setState:t},children:[e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-4)",flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>t(r=>({...r,count:r.count+1})),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-error)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"+1 Count"}),e.jsx("button",{onClick:()=>t(r=>({...r,user:r.user==="John"?"Jane":"John"})),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-error)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Toggle User"}),e.jsx("button",{onClick:()=>t(r=>({...r,filter:r.filter==="all"?"done":"all"})),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-error)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Toggle Filter"})]}),e.jsxs("div",{style:{display:"grid",gap:"var(--space-3)"},children:[e.jsx(R,{}),e.jsx(T,{}),e.jsx(w,{})]}),e.jsx("p",{style:{color:"var(--color-error)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:"Click any button — ALL three components re-render every time!"})]})}const c=v(g),E=o.memo(function(){const t=u(c,s=>s.count),r=o.useRef(0);return r.current++,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--surface-primary)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"Count:"})," ",t,e.jsxs("span",{style:{float:"right",fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)"},children:["renders: ",r.current]})]})}),q=o.memo(function(){const t=u(c,s=>s.user),r=o.useRef(0);return r.current++,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--surface-accent)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"User:"})," ",t,e.jsxs("span",{style:{float:"right",fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)"},children:["renders: ",r.current]})]})}),B=o.memo(function(){const t=u(c,s=>s.filter),r=o.useRef(0);return r.current++,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-success-100, #d1fae5)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"Filter:"})," ",t,e.jsxs("span",{style:{float:"right",fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)"},children:["renders: ",r.current]})]})});function D(){return e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-4)",flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>c.setState(n=>({...n,count:n.count+1})),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"+1 Count"}),e.jsx("button",{onClick:()=>c.setState(n=>({...n,user:n.user==="John"?"Jane":"John"})),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Toggle User"}),e.jsx("button",{onClick:()=>c.setState(n=>({...n,filter:n.filter==="all"?"done":"all"})),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-success)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Toggle Filter"})]}),e.jsxs("div",{style:{display:"grid",gap:"var(--space-3)"},children:[e.jsx(E,{}),e.jsx(q,{}),e.jsx(B,{})]}),e.jsx("p",{style:{color:"var(--color-success)",fontSize:"var(--font-size-sm)",marginTop:"var(--space-3)"},children:"Only the component whose slice changed re-renders!"})]})}const f=v({items:[1,2,3],label:"test"}),z=o.memo(function(){const t=u(f,s=>({count:s.items.length,label:s.label})),r=o.useRef(0);return r.current++,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--color-error-100)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"Without shallowEqual:"})," ",t.count," items, label=",t.label,e.jsxs("span",{style:{float:"right",fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)"},children:["renders: ",r.current]})]})}),P=o.memo(function(){const t=u(f,s=>({count:s.items.length,label:s.label}),C),r=o.useRef(0);return r.current++,e.jsxs("div",{style:{padding:"var(--space-3)",background:"var(--surface-primary)",borderRadius:"var(--radius-md)"},children:[e.jsx("strong",{children:"With shallowEqual:"})," ",t.count," items, label=",t.label,e.jsxs("span",{style:{float:"right",fontSize:"var(--font-size-xs)",color:"var(--text-tertiary)"},children:["renders: ",r.current]})]})});function A(){return e.jsxs("div",{children:[e.jsx("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-4)"},children:e.jsx("button",{onClick:()=>f.setState(n=>({...n,label:n.label})),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-warning, #f59e0b)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Set same label (no-op update)"})}),e.jsxs("div",{style:{display:"grid",gap:"var(--space-3)"},children:[e.jsx(z,{}),e.jsx(P,{})]}),e.jsx("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--text-tertiary)",marginTop:"var(--space-3)"},children:"The selector returns a new object each time. Without shallowEqual, it re-renders on every store update. With shallowEqual, it compares values and skips if unchanged."})]})}function N(){return e.jsx(x,{title:"Context Selectors",playgroundVariants:j,sourceCode:b,children:e.jsxs("div",{children:[e.jsxs("p",{children:["React Context re-renders ",e.jsx("em",{children:"every"})," consumer when the context value changes — even if a component only uses one field. At scale (dozens of consumers, frequent updates), this becomes a real performance bottleneck. Context selectors solve this by letting each component subscribe to only the slice of state it needs."]}),e.jsx(y,{}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"The Problem: Context Re-renders Everything"}),e.jsxs("p",{children:["When you put multiple values into one context, updating ",e.jsx("em",{children:"any"})," value re-renders ",e.jsx("em",{children:"all"})," consumers:"]}),e.jsx("pre",{children:e.jsx("code",{children:`const AppContext = createContext({ user, theme, count, todos });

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
//# sourceMappingURL=ContextSelectors-CfKH4sHB.js.map
