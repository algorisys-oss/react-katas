import{j as t}from"./react-vendor-olMRkPl8.js";import{L as e}from"./lesson-layout-C1b7roRx.js";import{D as n}from"./diagram-D0Z9zeCF.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";function s(){return t.jsxs(n,{title:"State Machine — states + named transitions",caption:"Four states, four transitions. Anything not enumerated is impossible — there's no way to be 'loading and error at the same time'. The reducer is just a switch over (state, event) pairs.",viewBox:"0 0 720 300",children:[t.jsx("ellipse",{cx:"120",cy:"100",rx:"70",ry:"38",className:"box"}),t.jsx("text",{x:"120",y:"96",textAnchor:"middle",className:"label",children:"idle"}),t.jsx("text",{x:"120",y:"114",textAnchor:"middle",className:"label-mono",children:"initial"}),t.jsx("ellipse",{cx:"360",cy:"100",rx:"80",ry:"38",className:"box-accent"}),t.jsx("text",{x:"360",y:"96",textAnchor:"middle",className:"label",children:"loading"}),t.jsx("text",{x:"360",y:"114",textAnchor:"middle",className:"label-mono",children:"in flight"}),t.jsx("ellipse",{cx:"600",cy:"100",rx:"70",ry:"38",className:"box"}),t.jsx("text",{x:"600",y:"96",textAnchor:"middle",className:"label",children:"success"}),t.jsx("text",{x:"600",y:"114",textAnchor:"middle",className:"label-mono",children:"data"}),t.jsx("ellipse",{cx:"600",cy:"240",rx:"70",ry:"38",className:"box"}),t.jsx("text",{x:"600",y:"236",textAnchor:"middle",className:"label",children:"error"}),t.jsx("text",{x:"600",y:"254",textAnchor:"middle",className:"label-mono",children:"error msg"}),t.jsx("path",{d:"M 190 100 L 280 100",className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"}),t.jsx("text",{x:"235",y:"92",textAnchor:"middle",className:"label-accent",children:"LOAD"}),t.jsx("path",{d:"M 440 92 L 530 92",className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"}),t.jsx("text",{x:"485",y:"84",textAnchor:"middle",className:"label-accent",children:"SUCCESS"}),t.jsx("path",{d:"M 410 138 L 540 220",className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"}),t.jsx("text",{x:"445",y:"200",textAnchor:"middle",className:"label-accent",children:"ERROR"}),t.jsx("path",{d:"M 600 138 Q 660 170, 660 240",className:"arrow",markerEnd:"url(#arrowhead)"}),t.jsx("text",{x:"690",y:"190",textAnchor:"middle",className:"label-muted",children:"RESET"}),t.jsx("path",{d:"M 530 240 Q 350 240, 200 138",className:"arrow",markerEnd:"url(#arrowhead)"}),t.jsx("text",{x:"350",y:"260",textAnchor:"middle",className:"label-muted",children:"RESET"}),t.jsx("text",{x:"360",y:"296",textAnchor:"middle",className:"label-muted",children:"Reducer is a function (state, event) → state — undefined transitions return current state"})]})}const a=`import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundVariant } from '@components/playground'
import { StateMachineDiagram } from '@components/diagrams'
import sourceCode from './StateMachines.tsx?raw'

export const playgroundVariants: PlaygroundVariant[] = [
    {
        id: 'boolean-soup',
        label: 'Before — boolean flags',
        description:
            "isLoading, isError, isSuccess, isRetrying — four booleans for one async flow. Nothing prevents impossible combinations like isLoading=true and isError=true at the same time, and bug-fixing means tracking which combo violated invariants.",
        files: [
            {
                name: 'App.tsx',
                language: 'tsx',
                code: \`import { useState } from 'react'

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
\`,
            },
        ],
        entryFile: 'App.tsx',
        height: 280,
    },
    {
        id: 'machine',
        label: 'After — explicit state machine',
        description:
            "One status field with a finite set of values: 'idle' | 'loading' | 'success' | 'error'. Impossible states are unrepresentable. The reducer enumerates the legal transitions.",
        files: [
            {
                name: 'App.tsx',
                language: 'tsx',
                code: \`import { useReducer } from 'react'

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
\`,
            },
        ],
        entryFile: 'App.tsx',
        height: 280,
    },
    {
        id: 'rich',
        label: 'Original demo',
        description: "The kata's original state-machine playground.",
        files: [
            {
                name: 'App.tsx',
                language: 'tsx',
                code: \`import { useReducer } from 'react'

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
\`,
            },
        ],
        entryFile: 'App.tsx',
        height: 450,
    },
]

export default function StateMachines() {
  return (
    <LessonLayout title="State Machines" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>
      <div>
      <p>
        State machines provide a structured way to manage complex state transitions. They make your
        app's behavior predictable and easier to reason about.
      </p>

      <StateMachineDiagram />

      {/* Section 1: What are State Machines */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>What are State Machines?</h2>
        <p>
          A state machine is a model that defines a finite number of states and the transitions
          between them.
        </p>

        <div
          style={{
            background: 'var(--color-info)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Key Concepts:</h3>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              <strong>States:</strong> Possible conditions (idle, loading, success, error)
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              <strong>Events:</strong> Triggers for transitions (FETCH, SUCCESS, ERROR)
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              <strong>Transitions:</strong> Rules for moving between states
            </li>
            <li style={{ color: 'white' }}>
              <strong>Actions:</strong> Side effects during transitions
            </li>
          </ul>
        </div>
      </section>

      {/* Section 2: Simple Example */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Simple State Machine Example</h2>

        <pre>
          <code>{\`// Traffic light state machine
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
// dispatch('TIMER') -> transitions to next state\`}</code>
        </pre>
      </section>

      {/* Section 3: Benefits */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Benefits of State Machines</h2>

        <div
          style={{
            background: 'var(--color-success)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Advantages:</h3>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Impossible states are impossible
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Clear state transitions
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Easier to test and debug
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Self-documenting behavior
            </li>
            <li style={{ color: 'white' }}>Prevents edge case bugs</li>
          </ul>
        </div>
      </section>

      {/* Section 4: XState */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>XState Library</h2>
        <p>
          XState is a popular library for state machines and statecharts in JavaScript.
        </p>

        <pre>
          <code>{\`import { createMachine } from 'xstate';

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
});\`}</code>
        </pre>
      </section>

      {/* Section 5: When to Use */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>When to Use State Machines</h2>

        <div
          style={{
            background: 'var(--color-warning)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Perfect For:</h3>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Multi-step forms and wizards
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Authentication flows
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Data fetching with loading/error states
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Complex UI interactions
            </li>
            <li style={{ color: 'white' }}>Game logic and animations</li>
          </ul>
        </div>
      </section>

      {/* Key Takeaways */}
      <section>
        <h2>Key Takeaways</h2>
        <ul>
          <li>State machines model finite states and transitions</li>
          <li>Make impossible states impossible</li>
          <li>Great for complex workflows and UI logic</li>
          <li>XState is the most popular library</li>
          <li>Improves code clarity and testability</li>
          <li>Consider for multi-step forms and auth flows</li>
        </ul>
      </section>
      </div>
    </LessonLayout>
  )
}
`,r=[{id:"boolean-soup",label:"Before — boolean flags",description:"isLoading, isError, isSuccess, isRetrying — four booleans for one async flow. Nothing prevents impossible combinations like isLoading=true and isError=true at the same time, and bug-fixing means tracking which combo violated invariants.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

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
`}],entryFile:"App.tsx",height:450}];function u(){return t.jsx(e,{title:"State Machines",playgroundVariants:r,sourceCode:a,children:t.jsxs("div",{children:[t.jsx("p",{children:"State machines provide a structured way to manage complex state transitions. They make your app's behavior predictable and easier to reason about."}),t.jsx(s,{}),t.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[t.jsx("h2",{children:"What are State Machines?"}),t.jsx("p",{children:"A state machine is a model that defines a finite number of states and the transitions between them."}),t.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[t.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Key Concepts:"}),t.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[t.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[t.jsx("strong",{children:"States:"})," Possible conditions (idle, loading, success, error)"]}),t.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[t.jsx("strong",{children:"Events:"})," Triggers for transitions (FETCH, SUCCESS, ERROR)"]}),t.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[t.jsx("strong",{children:"Transitions:"})," Rules for moving between states"]}),t.jsxs("li",{style:{color:"white"},children:[t.jsx("strong",{children:"Actions:"})," Side effects during transitions"]})]})]})]}),t.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[t.jsx("h2",{children:"Simple State Machine Example"}),t.jsx("pre",{children:t.jsx("code",{children:`// Traffic light state machine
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
});`})})]}),t.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[t.jsx("h2",{children:"When to Use State Machines"}),t.jsxs("div",{style:{background:"var(--color-warning)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[t.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Perfect For:"}),t.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[t.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Multi-step forms and wizards"}),t.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Authentication flows"}),t.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Data fetching with loading/error states"}),t.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Complex UI interactions"}),t.jsx("li",{style:{color:"white"},children:"Game logic and animations"})]})]})]}),t.jsxs("section",{children:[t.jsx("h2",{children:"Key Takeaways"}),t.jsxs("ul",{children:[t.jsx("li",{children:"State machines model finite states and transitions"}),t.jsx("li",{children:"Make impossible states impossible"}),t.jsx("li",{children:"Great for complex workflows and UI logic"}),t.jsx("li",{children:"XState is the most popular library"}),t.jsx("li",{children:"Improves code clarity and testability"}),t.jsx("li",{children:"Consider for multi-step forms and auth flows"})]})]})]})})}export{u as default,r as playgroundVariants};
//# sourceMappingURL=StateMachines-9JQAdzFX.js.map
