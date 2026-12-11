import{j as t}from"./react-vendor-olMRkPl8.js";import{L as e}from"./lesson-layout-NT7USJ6a.js";import{D as r}from"./diagram-k6dL6BqA.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";function n(){return t.jsxs(r,{title:"State Machine — states + named transitions",caption:"Four states, four transitions. Anything not enumerated is impossible — there's no way to be 'loading and error at the same time'. The reducer is just a switch over (state, event) pairs.",viewBox:"0 0 720 300",children:[t.jsx("ellipse",{cx:"120",cy:"100",rx:"70",ry:"38",className:"box"}),t.jsx("text",{x:"120",y:"96",textAnchor:"middle",className:"label",children:"idle"}),t.jsx("text",{x:"120",y:"114",textAnchor:"middle",className:"label-mono",children:"initial"}),t.jsx("ellipse",{cx:"360",cy:"100",rx:"80",ry:"38",className:"box-accent"}),t.jsx("text",{x:"360",y:"96",textAnchor:"middle",className:"label",children:"loading"}),t.jsx("text",{x:"360",y:"114",textAnchor:"middle",className:"label-mono",children:"in flight"}),t.jsx("ellipse",{cx:"600",cy:"100",rx:"70",ry:"38",className:"box"}),t.jsx("text",{x:"600",y:"96",textAnchor:"middle",className:"label",children:"success"}),t.jsx("text",{x:"600",y:"114",textAnchor:"middle",className:"label-mono",children:"data"}),t.jsx("ellipse",{cx:"600",cy:"240",rx:"70",ry:"38",className:"box"}),t.jsx("text",{x:"600",y:"236",textAnchor:"middle",className:"label",children:"error"}),t.jsx("text",{x:"600",y:"254",textAnchor:"middle",className:"label-mono",children:"error msg"}),t.jsx("path",{d:"M 190 100 L 280 100",className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"}),t.jsx("text",{x:"235",y:"92",textAnchor:"middle",className:"label-accent",children:"LOAD"}),t.jsx("path",{d:"M 440 92 L 530 92",className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"}),t.jsx("text",{x:"485",y:"84",textAnchor:"middle",className:"label-accent",children:"SUCCESS"}),t.jsx("path",{d:"M 410 138 L 540 220",className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"}),t.jsx("text",{x:"445",y:"200",textAnchor:"middle",className:"label-accent",children:"ERROR"}),t.jsx("path",{d:"M 600 138 Q 660 170, 660 240",className:"arrow",markerEnd:"url(#arrowhead)"}),t.jsx("text",{x:"690",y:"190",textAnchor:"middle",className:"label-muted",children:"RESET"}),t.jsx("path",{d:"M 530 240 Q 350 240, 200 138",className:"arrow",markerEnd:"url(#arrowhead)"}),t.jsx("text",{x:"350",y:"260",textAnchor:"middle",className:"label-muted",children:"RESET"}),t.jsx("text",{x:"360",y:"296",textAnchor:"middle",className:"label-muted",children:"Reducer is a function (state, event) → state — undefined transitions return current state"})]})}const s=`import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import { StateMachineDiagram } from '@components/diagrams'\r
import sourceCode from './StateMachines.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
    {\r
        id: 'boolean-soup',\r
        label: 'Before — boolean flags',\r
        description:\r
            "isLoading, isError, isSuccess, isRetrying — four booleans for one async flow. Nothing prevents impossible combinations like isLoading=true and isError=true at the same time, and bug-fixing means tracking which combo violated invariants.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [isLoading, setIsLoading] = useState(false)\r
    const [isError, setIsError] = useState(false)\r
    const [isSuccess, setIsSuccess] = useState(false)\r
    const [data, setData] = useState<string | null>(null)\r
\r
    function load() {\r
        setIsLoading(true)\r
        setIsError(false)\r
        setIsSuccess(false)\r
        setData(null)\r
        setTimeout(() => {\r
            setIsLoading(false)\r
            setIsSuccess(true)\r
            setData('Hello!')\r
            // Forgot to clear isError? Forgot to reset previous data?\r
        }, 600)\r
    }\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Boolean-flag state</h2>\r
            <button onClick={load} disabled={isLoading}>{isLoading ? 'Loading...' : 'Load'}</button>\r
            <p>flags: loading={String(isLoading)} error={String(isError)} success={String(isSuccess)}</p>\r
            {isError && <p>Error</p>}\r
            {isSuccess && <p>Data: {data}</p>}\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 280,\r
    },\r
    {\r
        id: 'machine',\r
        label: 'After — explicit state machine',\r
        description:\r
            "One status field with a finite set of values: 'idle' | 'loading' | 'success' | 'error'. Impossible states are unrepresentable. The reducer enumerates the legal transitions.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useReducer } from 'react'\r
\r
type State =\r
    | { status: 'idle' }\r
    | { status: 'loading' }\r
    | { status: 'success'; data: string }\r
    | { status: 'error'; error: string }\r
\r
type Event =\r
    | { type: 'LOAD' }\r
    | { type: 'SUCCESS'; data: string }\r
    | { type: 'ERROR'; error: string }\r
    | { type: 'RESET' }\r
\r
function transition(state: State, event: Event): State {\r
    switch (state.status) {\r
        case 'idle':\r
            if (event.type === 'LOAD') return { status: 'loading' }\r
            return state\r
        case 'loading':\r
            if (event.type === 'SUCCESS') return { status: 'success', data: event.data }\r
            if (event.type === 'ERROR') return { status: 'error', error: event.error }\r
            return state\r
        case 'success':\r
        case 'error':\r
            if (event.type === 'RESET') return { status: 'idle' }\r
            return state\r
    }\r
}\r
\r
export default function App() {\r
    const [state, send] = useReducer(transition, { status: 'idle' })\r
\r
    function load() {\r
        send({ type: 'LOAD' })\r
        setTimeout(() => send({ type: 'SUCCESS', data: 'Hello!' }), 600)\r
    }\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>State machine</h2>\r
            <p>status: <strong>{state.status}</strong></p>\r
            {state.status === 'idle' && <button onClick={load}>Load</button>}\r
            {state.status === 'loading' && <p>Loading...</p>}\r
            {state.status === 'success' && (\r
                <>\r
                    <p>Data: {state.data}</p>\r
                    <button onClick={() => send({ type: 'RESET' })}>Reset</button>\r
                </>\r
            )}\r
            {state.status === 'error' && (\r
                <>\r
                    <p>Error: {state.error}</p>\r
                    <button onClick={() => send({ type: 'RESET' })}>Reset</button>\r
                </>\r
            )}\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 280,\r
    },\r
    {\r
        id: 'rich',\r
        label: 'Original demo',\r
        description: "The kata's original state-machine playground.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useReducer } from 'react'\r
\r
type State = 'idle' | 'loading' | 'success' | 'error'\r
type Event = { type: 'FETCH' } | { type: 'SUCCESS'; data: string } | { type: 'ERROR'; error: string } | { type: 'RESET' }\r
\r
interface MachineState {\r
    status: State\r
    data: string | null\r
    error: string | null\r
}\r
\r
const transitions: Record<State, Partial<Record<Event['type'], State>>> = {\r
    idle: { FETCH: 'loading' },\r
    loading: { SUCCESS: 'success', ERROR: 'error' },\r
    success: { FETCH: 'loading', RESET: 'idle' },\r
    error: { FETCH: 'loading', RESET: 'idle' },\r
}\r
\r
function reducer(state: MachineState, event: Event): MachineState {\r
    const nextStatus = transitions[state.status][event.type]\r
    if (!nextStatus) return state\r
\r
    switch (event.type) {\r
        case 'FETCH':\r
            return { status: 'loading', data: null, error: null }\r
        case 'SUCCESS':\r
            return { status: 'success', data: event.data, error: null }\r
        case 'ERROR':\r
            return { status: 'error', data: null, error: event.error }\r
        case 'RESET':\r
            return { status: 'idle', data: null, error: null }\r
        default:\r
            return state\r
    }\r
}\r
\r
const initialState: MachineState = { status: 'idle', data: null, error: null }\r
\r
const colors: Record<State, string> = {\r
    idle: '#6b7280',\r
    loading: '#f59e0b',\r
    success: '#10b981',\r
    error: '#ef4444',\r
}\r
\r
export default function App() {\r
    const [state, dispatch] = useReducer(reducer, initialState)\r
\r
    const simulateFetch = () => {\r
        dispatch({ type: 'FETCH' })\r
        setTimeout(() => {\r
            if (Math.random() > 0.3) {\r
                dispatch({ type: 'SUCCESS', data: 'Data loaded at ' + new Date().toLocaleTimeString() })\r
            } else {\r
                dispatch({ type: 'ERROR', error: 'Network request failed' })\r
            }\r
        }, 1500)\r
    }\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Traffic Light State Machine</h2>\r
            <p style={{ marginBottom: 16 }}>\r
                Demonstrates idle -> loading -> success/error transitions using useReducer.\r
            </p>\r
\r
            <div style={{\r
                padding: 20,\r
                borderRadius: 8,\r
                border: '2px solid ' + colors[state.status],\r
                marginBottom: 16,\r
                textAlign: 'center',\r
            }}>\r
                <div style={{\r
                    width: 60,\r
                    height: 60,\r
                    borderRadius: '50%',\r
                    background: colors[state.status],\r
                    margin: '0 auto 12px',\r
                    display: 'flex',\r
                    alignItems: 'center',\r
                    justifyContent: 'center',\r
                    color: 'white',\r
                    fontWeight: 'bold',\r
                    fontSize: 11,\r
                    textTransform: 'uppercase',\r
                }}>\r
                    {state.status}\r
                </div>\r
                {state.status === 'loading' && <p>Loading...</p>}\r
                {state.status === 'success' && <p style={{ color: colors.success }}>{state.data}</p>}\r
                {state.status === 'error' && <p style={{ color: colors.error }}>{state.error}</p>}\r
                {state.status === 'idle' && <p style={{ color: '#999' }}>Ready to fetch</p>}\r
            </div>\r
\r
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>\r
                <button\r
                    onClick={simulateFetch}\r
                    disabled={state.status === 'loading'}\r
                    style={{\r
                        padding: '8px 20px',\r
                        background: state.status === 'loading' ? '#ccc' : '#3b82f6',\r
                        color: 'white',\r
                        border: 'none',\r
                        borderRadius: 6,\r
                        cursor: state.status === 'loading' ? 'not-allowed' : 'pointer',\r
                    }}\r
                >\r
                    {state.status === 'loading' ? 'Loading...' : 'Fetch Data'}\r
                </button>\r
                {(state.status === 'success' || state.status === 'error') && (\r
                    <button\r
                        onClick={() => dispatch({ type: 'RESET' })}\r
                        style={{\r
                            padding: '8px 20px',\r
                            background: '#6b7280',\r
                            color: 'white',\r
                            border: 'none',\r
                            borderRadius: 6,\r
                            cursor: 'pointer',\r
                        }}\r
                    >\r
                        Reset\r
                    </button>\r
                )}\r
            </div>\r
\r
            <div style={{ marginTop: 16, fontSize: 12, color: 'var(--pg-muted)' }}>\r
                <strong>Valid transitions from "{state.status}":</strong>{' '}\r
                {Object.keys(transitions[state.status]).join(', ') || 'none'}\r
            </div>\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 450,\r
    },\r
]\r
\r
export default function StateMachines() {\r
  return (\r
    <LessonLayout title="State Machines" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <div>\r
      <p>\r
        State machines provide a structured way to manage complex state transitions. They make your\r
        app's behavior predictable and easier to reason about.\r
      </p>\r
\r
      <StateMachineDiagram />\r
\r
      {/* Section 1: What are State Machines */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>What are State Machines?</h2>\r
        <p>\r
          A state machine is a model that defines a finite number of states and the transitions\r
          between them.\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Key Concepts:</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>States:</strong> Possible conditions (idle, loading, success, error)\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Events:</strong> Triggers for transitions (FETCH, SUCCESS, ERROR)\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              <strong>Transitions:</strong> Rules for moving between states\r
            </li>\r
            <li style={{ color: 'white' }}>\r
              <strong>Actions:</strong> Side effects during transitions\r
            </li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Section 2: Simple Example */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Simple State Machine Example</h2>\r
\r
        <pre>\r
          <code>{\`// Traffic light state machine\r
const states = {\r
  red: { TIMER: 'green' },\r
  green: { TIMER: 'yellow' },\r
  yellow: { TIMER: 'red' }\r
};\r
\r
function reducer(state, event) {\r
  return states[state][event] || state;\r
}\r
\r
// Usage\r
const [state, dispatch] = useReducer(reducer, 'red');\r
// dispatch('TIMER') -> transitions to next state\`}</code>\r
        </pre>\r
      </section>\r
\r
      {/* Section 3: Benefits */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Benefits of State Machines</h2>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Advantages:</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Impossible states are impossible\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Clear state transitions\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Easier to test and debug\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Self-documenting behavior\r
            </li>\r
            <li style={{ color: 'white' }}>Prevents edge case bugs</li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Section 4: XState */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>XState Library</h2>\r
        <p>\r
          XState is a popular library for state machines and statecharts in JavaScript.\r
        </p>\r
\r
        <pre>\r
          <code>{\`import { createMachine } from 'xstate';\r
\r
const fetchMachine = createMachine({\r
  id: 'fetch',\r
  initial: 'idle',\r
  states: {\r
    idle: {\r
      on: { FETCH: 'loading' }\r
    },\r
    loading: {\r
      on: {\r
        SUCCESS: 'success',\r
        ERROR: 'error'\r
      }\r
    },\r
    success: {\r
      on: { FETCH: 'loading' }\r
    },\r
    error: {\r
      on: { RETRY: 'loading' }\r
    }\r
  }\r
});\`}</code>\r
        </pre>\r
      </section>\r
\r
      {/* Section 5: When to Use */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>When to Use State Machines</h2>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Perfect For:</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Multi-step forms and wizards\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Authentication flows\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Data fetching with loading/error states\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Complex UI interactions\r
            </li>\r
            <li style={{ color: 'white' }}>Game logic and animations</li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Key Takeaways */}\r
      <section>\r
        <h2>Key Takeaways</h2>\r
        <ul>\r
          <li>State machines model finite states and transitions</li>\r
          <li>Make impossible states impossible</li>\r
          <li>Great for complex workflows and UI logic</li>\r
          <li>XState is the most popular library</li>\r
          <li>Improves code clarity and testability</li>\r
          <li>Consider for multi-step forms and auth flows</li>\r
        </ul>\r
      </section>\r
      </div>\r
    </LessonLayout>\r
  )\r
}\r
`,a=[{id:"boolean-soup",label:"Before — boolean flags",description:"isLoading, isError, isSuccess, isRetrying — four booleans for one async flow. Nothing prevents impossible combinations like isLoading=true and isError=true at the same time, and bug-fixing means tracking which combo violated invariants.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [isLoading, setIsLoading] = useState(false)
    const [isError, setIsError] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)
    const [data, setData] = useState<string | null>(null)

    function load() {
        setIsLoading(true)
        setIsError(false)
        setIsSuccess(false)
        setData(null)
        setTimeout(() => {
            setIsLoading(false)
            setIsSuccess(true)
            setData('Hello!')
            // Forgot to clear isError? Forgot to reset previous data?
        }, 600)
    }

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Boolean-flag state</h2>
            <button onClick={load} disabled={isLoading}>{isLoading ? 'Loading...' : 'Load'}</button>
            <p>flags: loading={String(isLoading)} error={String(isError)} success={String(isSuccess)}</p>
            {isError && <p>Error</p>}
            {isSuccess && <p>Data: {data}</p>}
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"machine",label:"After — explicit state machine",description:"One status field with a finite set of values: 'idle' | 'loading' | 'success' | 'error'. Impossible states are unrepresentable. The reducer enumerates the legal transitions.",files:[{name:"App.tsx",language:"tsx",code:`import { useReducer } from 'react'

type State =
    | { status: 'idle' }
    | { status: 'loading' }
    | { status: 'success'; data: string }
    | { status: 'error'; error: string }

type Event =
    | { type: 'LOAD' }
    | { type: 'SUCCESS'; data: string }
    | { type: 'ERROR'; error: string }
    | { type: 'RESET' }

function transition(state: State, event: Event): State {
    switch (state.status) {
        case 'idle':
            if (event.type === 'LOAD') return { status: 'loading' }
            return state
        case 'loading':
            if (event.type === 'SUCCESS') return { status: 'success', data: event.data }
            if (event.type === 'ERROR') return { status: 'error', error: event.error }
            return state
        case 'success':
        case 'error':
            if (event.type === 'RESET') return { status: 'idle' }
            return state
    }
}

export default function App() {
    const [state, send] = useReducer(transition, { status: 'idle' })

    function load() {
        send({ type: 'LOAD' })
        setTimeout(() => send({ type: 'SUCCESS', data: 'Hello!' }), 600)
    }

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>State machine</h2>
            <p>status: <strong>{state.status}</strong></p>
            {state.status === 'idle' && <button onClick={load}>Load</button>}
            {state.status === 'loading' && <p>Loading...</p>}
            {state.status === 'success' && (
                <>
                    <p>Data: {state.data}</p>
                    <button onClick={() => send({ type: 'RESET' })}>Reset</button>
                </>
            )}
            {state.status === 'error' && (
                <>
                    <p>Error: {state.error}</p>
                    <button onClick={() => send({ type: 'RESET' })}>Reset</button>
                </>
            )}
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"rich",label:"Original demo",description:"The kata's original state-machine playground.",files:[{name:"App.tsx",language:"tsx",code:`import { useReducer } from 'react'

type State = 'idle' | 'loading' | 'success' | 'error'
type Event = { type: 'FETCH' } | { type: 'SUCCESS'; data: string } | { type: 'ERROR'; error: string } | { type: 'RESET' }

interface MachineState {
    status: State
    data: string | null
    error: string | null
}

const transitions: Record<State, Partial<Record<Event['type'], State>>> = {
    idle: { FETCH: 'loading' },
    loading: { SUCCESS: 'success', ERROR: 'error' },
    success: { FETCH: 'loading', RESET: 'idle' },
    error: { FETCH: 'loading', RESET: 'idle' },
}

function reducer(state: MachineState, event: Event): MachineState {
    const nextStatus = transitions[state.status][event.type]
    if (!nextStatus) return state

    switch (event.type) {
        case 'FETCH':
            return { status: 'loading', data: null, error: null }
        case 'SUCCESS':
            return { status: 'success', data: event.data, error: null }
        case 'ERROR':
            return { status: 'error', data: null, error: event.error }
        case 'RESET':
            return { status: 'idle', data: null, error: null }
        default:
            return state
    }
}

const initialState: MachineState = { status: 'idle', data: null, error: null }

const colors: Record<State, string> = {
    idle: '#6b7280',
    loading: '#f59e0b',
    success: '#10b981',
    error: '#ef4444',
}

export default function App() {
    const [state, dispatch] = useReducer(reducer, initialState)

    const simulateFetch = () => {
        dispatch({ type: 'FETCH' })
        setTimeout(() => {
            if (Math.random() > 0.3) {
                dispatch({ type: 'SUCCESS', data: 'Data loaded at ' + new Date().toLocaleTimeString() })
            } else {
                dispatch({ type: 'ERROR', error: 'Network request failed' })
            }
        }, 1500)
    }

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Traffic Light State Machine</h2>
            <p style={{ marginBottom: 16 }}>
                Demonstrates idle -> loading -> success/error transitions using useReducer.
            </p>

            <div style={{
                padding: 20,
                borderRadius: 8,
                border: '2px solid ' + colors[state.status],
                marginBottom: 16,
                textAlign: 'center',
            }}>
                <div style={{
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: colors[state.status],
                    margin: '0 auto 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: 11,
                    textTransform: 'uppercase',
                }}>
                    {state.status}
                </div>
                {state.status === 'loading' && <p>Loading...</p>}
                {state.status === 'success' && <p style={{ color: colors.success }}>{state.data}</p>}
                {state.status === 'error' && <p style={{ color: colors.error }}>{state.error}</p>}
                {state.status === 'idle' && <p style={{ color: '#999' }}>Ready to fetch</p>}
            </div>

            <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                <button
                    onClick={simulateFetch}
                    disabled={state.status === 'loading'}
                    style={{
                        padding: '8px 20px',
                        background: state.status === 'loading' ? '#ccc' : '#3b82f6',
                        color: 'white',
                        border: 'none',
                        borderRadius: 6,
                        cursor: state.status === 'loading' ? 'not-allowed' : 'pointer',
                    }}
                >
                    {state.status === 'loading' ? 'Loading...' : 'Fetch Data'}
                </button>
                {(state.status === 'success' || state.status === 'error') && (
                    <button
                        onClick={() => dispatch({ type: 'RESET' })}
                        style={{
                            padding: '8px 20px',
                            background: '#6b7280',
                            color: 'white',
                            border: 'none',
                            borderRadius: 6,
                            cursor: 'pointer',
                        }}
                    >
                        Reset
                    </button>
                )}
            </div>

            <div style={{ marginTop: 16, fontSize: 12, color: 'var(--pg-muted)' }}>
                <strong>Valid transitions from "{state.status}":</strong>{' '}
                {Object.keys(transitions[state.status]).join(', ') || 'none'}
            </div>
        </div>
    )
}
`}],entryFile:"App.tsx",height:450}];function u(){return t.jsx(e,{title:"State Machines",playgroundVariants:a,sourceCode:s,children:t.jsxs("div",{children:[t.jsx("p",{children:"State machines provide a structured way to manage complex state transitions. They make your app's behavior predictable and easier to reason about."}),t.jsx(n,{}),t.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[t.jsx("h2",{children:"What are State Machines?"}),t.jsx("p",{children:"A state machine is a model that defines a finite number of states and the transitions between them."}),t.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[t.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Key Concepts:"}),t.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[t.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[t.jsx("strong",{children:"States:"})," Possible conditions (idle, loading, success, error)"]}),t.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[t.jsx("strong",{children:"Events:"})," Triggers for transitions (FETCH, SUCCESS, ERROR)"]}),t.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[t.jsx("strong",{children:"Transitions:"})," Rules for moving between states"]}),t.jsxs("li",{style:{color:"white"},children:[t.jsx("strong",{children:"Actions:"})," Side effects during transitions"]})]})]})]}),t.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[t.jsx("h2",{children:"Simple State Machine Example"}),t.jsx("pre",{children:t.jsx("code",{children:`// Traffic light state machine
const states = {
  red: { TIMER: 'green' },
  green: { TIMER: 'yellow' },
  yellow: { TIMER: 'red' }
};

function reducer(state, event) {
  return states[state][event] || state;
}

// Usage
const [state, dispatch] = useReducer(reducer, 'red');
// dispatch('TIMER') -> transitions to next state`})})]}),t.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[t.jsx("h2",{children:"Benefits of State Machines"}),t.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[t.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Advantages:"}),t.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[t.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Impossible states are impossible"}),t.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Clear state transitions"}),t.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Easier to test and debug"}),t.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Self-documenting behavior"}),t.jsx("li",{style:{color:"white"},children:"Prevents edge case bugs"})]})]})]}),t.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[t.jsx("h2",{children:"XState Library"}),t.jsx("p",{children:"XState is a popular library for state machines and statecharts in JavaScript."}),t.jsx("pre",{children:t.jsx("code",{children:`import { createMachine } from 'xstate';

const fetchMachine = createMachine({
  id: 'fetch',
  initial: 'idle',
  states: {
    idle: {
      on: { FETCH: 'loading' }
    },
    loading: {
      on: {
        SUCCESS: 'success',
        ERROR: 'error'
      }
    },
    success: {
      on: { FETCH: 'loading' }
    },
    error: {
      on: { RETRY: 'loading' }
    }
  }
});`})})]}),t.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[t.jsx("h2",{children:"When to Use State Machines"}),t.jsxs("div",{style:{background:"var(--color-warning)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[t.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Perfect For:"}),t.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[t.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Multi-step forms and wizards"}),t.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Authentication flows"}),t.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Data fetching with loading/error states"}),t.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Complex UI interactions"}),t.jsx("li",{style:{color:"white"},children:"Game logic and animations"})]})]})]}),t.jsxs("section",{children:[t.jsx("h2",{children:"Key Takeaways"}),t.jsxs("ul",{children:[t.jsx("li",{children:"State machines model finite states and transitions"}),t.jsx("li",{children:"Make impossible states impossible"}),t.jsx("li",{children:"Great for complex workflows and UI logic"}),t.jsx("li",{children:"XState is the most popular library"}),t.jsx("li",{children:"Improves code clarity and testability"}),t.jsx("li",{children:"Consider for multi-step forms and auth flows"})]})]})]})})}export{u as default,a as playgroundVariants};
//# sourceMappingURL=StateMachines-Bd0TEgXB.js.map
