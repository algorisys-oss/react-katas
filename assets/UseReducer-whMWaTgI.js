import{j as e,r as i}from"./react-vendor-olMRkPl8.js";import{L as d}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const c=`import { useReducer, useState } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import sourceCode from './UseReducer.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
  {\r
    id: 'use-states',\r
    label: 'Before — many useStates',\r
    description:\r
      "Five related useStates inside one component. Every action (start fetch, succeed, fail) has to remember to update each one in the right order. Easy to leave a flag inconsistent (e.g. loading=true with a successful payload).",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [loading, setLoading] = useState(false)\r
    const [error, setError] = useState<string | null>(null)\r
    const [data, setData] = useState<{ name: string } | null>(null)\r
    const [retries, setRetries] = useState(0)\r
\r
    function fetchUser() {\r
        setLoading(true)\r
        setError(null)\r
        setData(null)\r
        setTimeout(() => {\r
            // Multiple setStates — easy to forget one and end up inconsistent\r
            setData({ name: 'Ada Lovelace' })\r
            setLoading(false)\r
            // Forgot to reset retries? Forgot to clear error on success?\r
        }, 600)\r
    }\r
\r
    function fail() {\r
        setLoading(true)\r
        setError(null)\r
        setTimeout(() => {\r
            setError('Network error')\r
            setLoading(false)\r
            setRetries(r => r + 1)\r
        }, 600)\r
    }\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Five useStates juggling one async flow</h2>\r
            <button onClick={fetchUser} disabled={loading} style={{ marginRight: 8 }}>Load</button>\r
            <button onClick={fail} disabled={loading}>Fail</button>\r
            <p>loading: {String(loading)} · retries: {retries}</p>\r
            {error && <p style={{ color: '#ef4444' }}>Error: {error}</p>}\r
            {data && <p>Welcome, {data.name}!</p>}\r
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
    id: 'reducer',\r
    label: 'After — useReducer',\r
    description:\r
      'One reducer that owns the whole state shape. Each dispatch describes an event ("FETCH_START", "FETCH_SUCCESS", "FETCH_ERROR") and the reducer guarantees the resulting state is consistent.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useReducer } from 'react'\r
\r
type State =\r
    | { status: 'idle'; retries: number }\r
    | { status: 'loading'; retries: number }\r
    | { status: 'success'; data: { name: string }; retries: number }\r
    | { status: 'error'; error: string; retries: number }\r
\r
type Action =\r
    | { type: 'FETCH_START' }\r
    | { type: 'FETCH_SUCCESS'; data: { name: string } }\r
    | { type: 'FETCH_ERROR'; error: string }\r
\r
function reducer(state: State, action: Action): State {\r
    switch (action.type) {\r
        case 'FETCH_START':\r
            return { status: 'loading', retries: state.retries }\r
        case 'FETCH_SUCCESS':\r
            return { status: 'success', data: action.data, retries: state.retries }\r
        case 'FETCH_ERROR':\r
            return { status: 'error', error: action.error, retries: state.retries + 1 }\r
    }\r
}\r
\r
export default function App() {\r
    const [state, dispatch] = useReducer(reducer, { status: 'idle', retries: 0 })\r
\r
    function fetchUser() {\r
        dispatch({ type: 'FETCH_START' })\r
        setTimeout(() => dispatch({ type: 'FETCH_SUCCESS', data: { name: 'Ada Lovelace' } }), 600)\r
    }\r
\r
    function fail() {\r
        dispatch({ type: 'FETCH_START' })\r
        setTimeout(() => dispatch({ type: 'FETCH_ERROR', error: 'Network error' }), 600)\r
    }\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>One reducer — impossible to be inconsistent</h2>\r
            <button onClick={fetchUser} disabled={state.status === 'loading'} style={{ marginRight: 8 }}>Load</button>\r
            <button onClick={fail} disabled={state.status === 'loading'}>Fail</button>\r
            <p>status: {state.status} · retries: {state.retries}</p>\r
            {state.status === 'error' && <p style={{ color: '#ef4444' }}>Error: {state.error}</p>}\r
            {state.status === 'success' && <p>Welcome, {state.data.name}!</p>}\r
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
    id: 'todos',\r
    label: 'Todo reducer',\r
    description:\r
      'A classic todo-list reducer: ADD, TOGGLE, DELETE, FILTER. Familiar shape from Redux but inside a single component.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useReducer, useState } from 'react'\r
\r
interface Todo {\r
  id: number\r
  text: string\r
  completed: boolean\r
}\r
\r
type TodoAction =\r
  | { type: 'ADD_TODO'; text: string }\r
  | { type: 'TOGGLE_TODO'; id: number }\r
  | { type: 'DELETE_TODO'; id: number }\r
\r
function todoReducer(state: Todo[], action: TodoAction): Todo[] {\r
  switch (action.type) {\r
    case 'ADD_TODO':\r
      return [...state, { id: Date.now(), text: action.text, completed: false }]\r
    case 'TOGGLE_TODO':\r
      return state.map(todo =>\r
        todo.id === action.id ? { ...todo, completed: !todo.completed } : todo\r
      )\r
    case 'DELETE_TODO':\r
      return state.filter(todo => todo.id !== action.id)\r
    default:\r
      return state\r
  }\r
}\r
\r
export default function App() {\r
  const [todos, dispatch] = useReducer(todoReducer, [])\r
  const [input, setInput] = useState('')\r
\r
  const handleAdd = (e: React.FormEvent) => {\r
    e.preventDefault()\r
    if (input.trim()) {\r
      dispatch({ type: 'ADD_TODO', text: input })\r
      setInput('')\r
    }\r
  }\r
\r
  const completed = todos.filter(t => t.completed).length\r
\r
  return (\r
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
      <h2>Todo List with useReducer</h2>\r
\r
      <form onSubmit={handleAdd} style={{ display: 'flex', gap: 8, marginBottom: 16 }}>\r
        <input\r
          type="text"\r
          value={input}\r
          onChange={e => setInput(e.target.value)}\r
          placeholder="Add a todo..."\r
          style={{ flex: 1, padding: 8, fontSize: 14, border: '1px solid var(--pg-card-border)', borderRadius: 4 }}\r
        />\r
        <button\r
          type="submit"\r
          style={{ padding: '8px 16px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}\r
        >\r
          Add\r
        </button>\r
      </form>\r
\r
      {todos.length > 0 && (\r
        <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginBottom: 8 }}>\r
          {completed}/{todos.length} completed\r
        </p>\r
      )}\r
\r
      {todos.length === 0 ? (\r
        <p style={{ color: '#999' }}>No todos yet. Add one above!</p>\r
      ) : (\r
        <ul style={{ listStyle: 'none', padding: 0 }}>\r
          {todos.map(todo => (\r
            <li\r
              key={todo.id}\r
              style={{\r
                display: 'flex',\r
                alignItems: 'center',\r
                padding: 8,\r
                background: 'var(--pg-card)',\r
                color: 'var(--pg-card-text)',\r
                borderRadius: 4,\r
                marginBottom: 4,\r
              }}\r
            >\r
              <input\r
                type="checkbox"\r
                checked={todo.completed}\r
                onChange={() => dispatch({ type: 'TOGGLE_TODO', id: todo.id })}\r
                style={{ marginRight: 8 }}\r
              />\r
              <span style={{\r
                flex: 1,\r
                textDecoration: todo.completed ? 'line-through' : 'none',\r
                color: todo.completed ? '#9ca3af' : '#111',\r
              }}>\r
                {todo.text}\r
              </span>\r
              <button\r
                onClick={() => dispatch({ type: 'DELETE_TODO', id: todo.id })}\r
                style={{\r
                  padding: '4px 8px',\r
                  background: '#ef4444',\r
                  color: 'white',\r
                  border: 'none',\r
                  borderRadius: 4,\r
                  cursor: 'pointer',\r
                  fontSize: 12,\r
                }}\r
              >\r
                Delete\r
              </button>\r
            </li>\r
          ))}\r
        </ul>\r
      )}\r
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
export default function UseReducer() {\r
  return (\r
    <LessonLayout title="useReducer Hook" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <p>\r
        <code>useReducer</code> is an alternative to <code>useState</code> for managing complex\r
        state logic. It's especially useful when state updates depend on previous state or when you\r
        have multiple sub-values.\r
      </p>\r
\r
      {/* Section 1: What is useReducer? */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>What is useReducer?</h2>\r
        <p>\r
          <code>useReducer</code> accepts a reducer function and initial state, returning the\r
          current state and a dispatch function.\r
        </p>\r
\r
        <pre>\r
          <code>{\`const [state, dispatch] = useReducer(reducer, initialState);\r
\r
// Reducer function\r
function reducer(state, action) {\r
  switch (action.type) {\r
    case 'INCREMENT':\r
      return { count: state.count + 1 };\r
    case 'DECREMENT':\r
      return { count: state.count - 1 };\r
    default:\r
      return state;\r
  }\r
}\r
\r
// Dispatch an action\r
dispatch({ type: 'INCREMENT' });\`}</code>\r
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
          <p style={{ color: 'white', fontWeight: 'bold' }}>When to Use useReducer:</p>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Complex state logic with multiple sub-values\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Next state depends on previous state\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Want to centralize state update logic\r
            </li>\r
            <li style={{ color: 'white' }}>Need to optimize performance with deep updates</li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Section 2: Simple Counter */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Example 1: Simple Counter</h2>\r
        <p>A basic example showing the reducer pattern.</p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Counter with useReducer:</h3>\r
          <CounterReducer />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`type Action =\r
  | { type: 'INCREMENT' }\r
  | { type: 'DECREMENT' }\r
  | { type: 'RESET' };\r
\r
interface State {\r
  count: number;\r
}\r
\r
function reducer(state: State, action: Action): State {\r
  switch (action.type) {\r
    case 'INCREMENT':\r
      return { count: state.count + 1 };\r
    case 'DECREMENT':\r
      return { count: state.count - 1 };\r
    case 'RESET':\r
      return { count: 0 };\r
    default:\r
      return state;\r
  }\r
}\r
\r
function Counter() {\r
  const [state, dispatch] = useReducer(reducer, { count: 0 });\r
\r
  return (\r
    <>\r
      <p>Count: {state.count}</p>\r
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>\r
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>\r
      <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>\r
    </>\r
  );\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 3: Form State */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Example 2: Form State Management</h2>\r
        <p>Managing multiple form fields with a single reducer.</p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>User Form:</h3>\r
          <FormReducer />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`type Action =\r
  | { type: 'SET_FIELD'; field: string; value: string }\r
  | { type: 'RESET' };\r
\r
interface FormState {\r
  name: string;\r
  email: string;\r
  message: string;\r
}\r
\r
function formReducer(state: FormState, action: Action): FormState {\r
  switch (action.type) {\r
    case 'SET_FIELD':\r
      return { ...state, [action.field]: action.value };\r
    case 'RESET':\r
      return { name: '', email: '', message: '' };\r
    default:\r
      return state;\r
  }\r
}\r
\r
function Form() {\r
  const [state, dispatch] = useReducer(formReducer, {\r
    name: '',\r
    email: '',\r
    message: '',\r
  });\r
\r
  return (\r
    <input\r
      value={state.name}\r
      onChange={(e) => dispatch({\r
        type: 'SET_FIELD',\r
        field: 'name',\r
        value: e.target.value\r
      })}\r
    />\r
  );\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 4: Todo List */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Example 3: Todo List</h2>\r
        <p>Complex state with arrays - adding, removing, and toggling items.</p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Todo App:</h3>\r
          <TodoReducer />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`interface Todo {\r
  id: number;\r
  text: string;\r
  completed: boolean;\r
}\r
\r
type Action =\r
  | { type: 'ADD_TODO'; text: string }\r
  | { type: 'TOGGLE_TODO'; id: number }\r
  | { type: 'DELETE_TODO'; id: number };\r
\r
function todoReducer(state: Todo[], action: Action): Todo[] {\r
  switch (action.type) {\r
    case 'ADD_TODO':\r
      return [...state, {\r
        id: Date.now(),\r
        text: action.text,\r
        completed: false\r
      }];\r
    case 'TOGGLE_TODO':\r
      return state.map(todo =>\r
        todo.id === action.id\r
          ? { ...todo, completed: !todo.completed }\r
          : todo\r
      );\r
    case 'DELETE_TODO':\r
      return state.filter(todo => todo.id !== action.id);\r
    default:\r
      return state;\r
  }\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 5: useReducer vs useState */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>useReducer vs useState</h2>\r
\r
        <div\r
          style={{\r
            display: 'grid',\r
            gridTemplateColumns: '1fr 1fr',\r
            gap: 'var(--space-4)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <div\r
            style={{\r
              padding: 'var(--space-4)',\r
              background: 'var(--surface-primary)',\r
              borderRadius: 'var(--radius-lg)',\r
            }}\r
          >\r
            <h3 style={{ color: 'var(--on-surface-primary)' }}>useState</h3>\r
            <p style={{ marginBottom: 'var(--space-3)' }}>Best for:</p>\r
            <ul>\r
              <li>Simple state (strings, numbers, booleans)</li>\r
              <li>Independent state updates</li>\r
              <li>State that doesn't depend on previous state</li>\r
              <li>Quick prototyping</li>\r
            </ul>\r
            <pre style={{ marginTop: 'var(--space-3)' }}>\r
              <code>{\`const [count, setCount] = useState(0);\r
setCount(c => c + 1);\`}</code>\r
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
            <h3 style={{ color: 'var(--on-surface-accent)' }}>useReducer</h3>\r
            <p style={{ marginBottom: 'var(--space-3)' }}>Best for:</p>\r
            <ul>\r
              <li>Complex state objects</li>\r
              <li>Multiple sub-values</li>\r
              <li>State transitions with logic</li>\r
              <li>Centralized state updates</li>\r
            </ul>\r
            <pre style={{ marginTop: 'var(--space-3)' }}>\r
              <code>{\`const [state, dispatch] = useReducer(reducer, init);\r
dispatch({ type: 'INCREMENT' });\`}</code>\r
            </pre>\r
          </div>\r
        </div>\r
      </section>\r
\r
      {/* Section 6: Best Practices */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Best Practices</h2>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Do's</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Use TypeScript to type actions and state\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Keep reducers pure (no side effects)\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Use action types as constants\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Return new state objects (don't mutate)\r
            </li>\r
            <li style={{ color: 'white' }}>Handle default case in switch</li>\r
          </ul>\r
        </div>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Don'ts</h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Don't mutate state directly\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Don't perform side effects in reducers\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Don't use for simple state (overkill)\r
            </li>\r
            <li style={{ color: 'white' }}>Don't forget the default case</li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Key Takeaways */}\r
      <section>\r
        <h2>Key Takeaways</h2>\r
        <ul>\r
          <li>\r
            <code>useReducer</code> is great for complex state logic\r
          </li>\r
          <li>Reducers are pure functions that take state and action, return new state</li>\r
          <li>Actions describe what happened, reducers describe how state changes</li>\r
          <li>\r
            Use <code>useState</code> for simple state, <code>useReducer</code> for complex state\r
          </li>\r
          <li>Reducers make state updates predictable and testable</li>\r
          <li>TypeScript makes reducers safer with action type checking</li>\r
        </ul>\r
      </section>\r
    </LessonLayout>\r
  )\r
}\r
\r
// Example implementations\r
\r
// Counter with useReducer\r
type CounterAction = { type: 'INCREMENT' } | { type: 'DECREMENT' } | { type: 'RESET' }\r
\r
interface CounterState {\r
  count: number\r
}\r
\r
function counterReducer(state: CounterState, action: CounterAction): CounterState {\r
  switch (action.type) {\r
    case 'INCREMENT':\r
      return { count: state.count + 1 }\r
    case 'DECREMENT':\r
      return { count: state.count - 1 }\r
    case 'RESET':\r
      return { count: 0 }\r
    default:\r
      return state\r
  }\r
}\r
\r
function CounterReducer() {\r
  const [state, dispatch] = useReducer(counterReducer, { count: 0 })\r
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
          fontSize: 'var(--font-size-3xl)',\r
          fontWeight: 'bold',\r
          color: 'var(--color-primary-600)',\r
          marginBottom: 'var(--space-4)',\r
          textAlign: 'center',\r
        }}\r
      >\r
        {state.count}\r
      </div>\r
      <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'center' }}>\r
        <button\r
          onClick={() => dispatch({ type: 'INCREMENT' })}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: 'var(--color-success)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          +\r
        </button>\r
        <button\r
          onClick={() => dispatch({ type: 'DECREMENT' })}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: 'var(--color-error)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          -\r
        </button>\r
        <button\r
          onClick={() => dispatch({ type: 'RESET' })}\r
          style={{\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: 'var(--color-gray-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          Reset\r
        </button>\r
      </div>\r
    </div>\r
  )\r
}\r
\r
// Form with useReducer\r
type FormAction = { type: 'SET_FIELD'; field: string; value: string } | { type: 'RESET' }\r
\r
interface FormState {\r
  name: string\r
  email: string\r
  message: string\r
}\r
\r
function formReducer(state: FormState, action: FormAction): FormState {\r
  switch (action.type) {\r
    case 'SET_FIELD':\r
      return { ...state, [action.field]: action.value }\r
    case 'RESET':\r
      return { name: '', email: '', message: '' }\r
    default:\r
      return state\r
  }\r
}\r
\r
function FormReducer() {\r
  const [state, dispatch] = useReducer(formReducer, {\r
    name: '',\r
    email: '',\r
    message: '',\r
  })\r
\r
  const [submitted, setSubmitted] = useState(false)\r
\r
  const handleSubmit = (e: React.FormEvent) => {\r
    e.preventDefault()\r
    setSubmitted(true)\r
    setTimeout(() => {\r
      dispatch({ type: 'RESET' })\r
      setSubmitted(false)\r
    }, 2000)\r
  }\r
\r
  return (\r
    <div>\r
      <form onSubmit={handleSubmit}>\r
        <div style={{ marginBottom: 'var(--space-3)' }}>\r
          <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 'bold' }}>\r
            Name:\r
          </label>\r
          <input\r
            type="text"\r
            value={state.name}\r
            onChange={(e) => dispatch({ type: 'SET_FIELD', field: 'name', value: e.target.value })}\r
            style={{\r
              width: '100%',\r
              padding: 'var(--space-3)',\r
              border: '1px solid var(--border-color)',\r
              borderRadius: 'var(--radius-md)',\r
              fontSize: 'var(--font-size-base)',\r
            }}\r
          />\r
        </div>\r
\r
        <div style={{ marginBottom: 'var(--space-3)' }}>\r
          <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 'bold' }}>\r
            Email:\r
          </label>\r
          <input\r
            type="email"\r
            value={state.email}\r
            onChange={(e) => dispatch({ type: 'SET_FIELD', field: 'email', value: e.target.value })}\r
            style={{\r
              width: '100%',\r
              padding: 'var(--space-3)',\r
              border: '1px solid var(--border-color)',\r
              borderRadius: 'var(--radius-md)',\r
              fontSize: 'var(--font-size-base)',\r
            }}\r
          />\r
        </div>\r
\r
        <div style={{ marginBottom: 'var(--space-4)' }}>\r
          <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 'bold' }}>\r
            Message:\r
          </label>\r
          <textarea\r
            value={state.message}\r
            onChange={(e) => dispatch({ type: 'SET_FIELD', field: 'message', value: e.target.value })}\r
            rows={3}\r
            style={{\r
              width: '100%',\r
              padding: 'var(--space-3)',\r
              border: '1px solid var(--border-color)',\r
              borderRadius: 'var(--radius-md)',\r
              fontSize: 'var(--font-size-base)',\r
              fontFamily: 'inherit',\r
            }}\r
          />\r
        </div>\r
\r
        <button\r
          type="submit"\r
          style={{\r
            padding: 'var(--space-3) var(--space-6)',\r
            background: 'var(--color-primary-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
            marginRight: 'var(--space-2)',\r
          }}\r
        >\r
          Submit\r
        </button>\r
        <button\r
          type="button"\r
          onClick={() => dispatch({ type: 'RESET' })}\r
          style={{\r
            padding: 'var(--space-3) var(--space-6)',\r
            background: 'var(--color-gray-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          Clear\r
        </button>\r
      </form>\r
\r
      {submitted && (\r
        <div\r
          style={{\r
            marginTop: 'var(--space-4)',\r
            padding: 'var(--space-4)',\r
            background: 'var(--color-success)',\r
            color: 'white',\r
            borderRadius: 'var(--radius-md)',\r
          }}\r
        >\r
          <p style={{ color: 'white', fontWeight: 'bold' }}>Form submitted!</p>\r
          <p style={{ color: 'white' }}>Name: {state.name}</p>\r
          <p style={{ color: 'white' }}>Email: {state.email}</p>\r
        </div>\r
      )}\r
    </div>\r
  )\r
}\r
\r
// Todo with useReducer\r
interface Todo {\r
  id: number\r
  text: string\r
  completed: boolean\r
}\r
\r
type TodoAction =\r
  | { type: 'ADD_TODO'; text: string }\r
  | { type: 'TOGGLE_TODO'; id: number }\r
  | { type: 'DELETE_TODO'; id: number }\r
\r
function todoReducer(state: Todo[], action: TodoAction): Todo[] {\r
  switch (action.type) {\r
    case 'ADD_TODO':\r
      return [...state, { id: Date.now(), text: action.text, completed: false }]\r
    case 'TOGGLE_TODO':\r
      return state.map((todo) =>\r
        todo.id === action.id ? { ...todo, completed: !todo.completed } : todo\r
      )\r
    case 'DELETE_TODO':\r
      return state.filter((todo) => todo.id !== action.id)\r
    default:\r
      return state\r
  }\r
}\r
\r
function TodoReducer() {\r
  const [todos, dispatch] = useReducer(todoReducer, [])\r
  const [input, setInput] = useState('')\r
\r
  const handleAdd = (e: React.FormEvent) => {\r
    e.preventDefault()\r
    if (input.trim()) {\r
      dispatch({ type: 'ADD_TODO', text: input })\r
      setInput('')\r
    }\r
  }\r
\r
  return (\r
    <div>\r
      <form onSubmit={handleAdd} style={{ marginBottom: 'var(--space-4)' }}>\r
        <input\r
          type="text"\r
          value={input}\r
          onChange={(e) => setInput(e.target.value)}\r
          placeholder="Add a todo..."\r
          style={{\r
            padding: 'var(--space-3)',\r
            border: '1px solid var(--border-color)',\r
            borderRadius: 'var(--radius-md)',\r
            fontSize: 'var(--font-size-base)',\r
            marginRight: 'var(--space-2)',\r
            width: '300px',\r
          }}\r
        />\r
        <button\r
          type="submit"\r
          style={{\r
            padding: 'var(--space-3) var(--space-6)',\r
            background: 'var(--color-primary-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          Add\r
        </button>\r
      </form>\r
\r
      {todos.length === 0 ? (\r
        <p style={{ color: 'var(--text-tertiary)' }}>No todos yet. Add one above!</p>\r
      ) : (\r
        <ul style={{ listStyle: 'none', padding: 0 }}>\r
          {todos.map((todo) => (\r
            <li\r
              key={todo.id}\r
              style={{\r
                display: 'flex',\r
                alignItems: 'center',\r
                padding: 'var(--space-3)',\r
                background: 'var(--bg-tertiary)',\r
                borderRadius: 'var(--radius-md)',\r
                marginBottom: 'var(--space-2)',\r
              }}\r
            >\r
              <input\r
                type="checkbox"\r
                checked={todo.completed}\r
                onChange={() => dispatch({ type: 'TOGGLE_TODO', id: todo.id })}\r
                style={{ marginRight: 'var(--space-3)' }}\r
              />\r
              <span\r
                style={{\r
                  flex: 1,\r
                  textDecoration: todo.completed ? 'line-through' : 'none',\r
                  color: todo.completed ? 'var(--text-tertiary)' : 'var(--text-primary)',\r
                }}\r
              >\r
                {todo.text}\r
              </span>\r
              <button\r
                onClick={() => dispatch({ type: 'DELETE_TODO', id: todo.id })}\r
                style={{\r
                  padding: 'var(--space-2) var(--space-3)',\r
                  background: 'var(--color-error)',\r
                  color: 'white',\r
                  border: 'none',\r
                  borderRadius: 'var(--radius-sm)',\r
                  cursor: 'pointer',\r
                  fontSize: 'var(--font-size-sm)',\r
                }}\r
              >\r
                Delete\r
              </button>\r
            </li>\r
          ))}\r
        </ul>\r
      )}\r
    </div>\r
  )\r
}\r
`,l=[{id:"use-states",label:"Before — many useStates",description:"Five related useStates inside one component. Every action (start fetch, succeed, fail) has to remember to update each one in the right order. Easy to leave a flag inconsistent (e.g. loading=true with a successful payload).",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [data, setData] = useState<{ name: string } | null>(null)
    const [retries, setRetries] = useState(0)

    function fetchUser() {
        setLoading(true)
        setError(null)
        setData(null)
        setTimeout(() => {
            // Multiple setStates — easy to forget one and end up inconsistent
            setData({ name: 'Ada Lovelace' })
            setLoading(false)
            // Forgot to reset retries? Forgot to clear error on success?
        }, 600)
    }

    function fail() {
        setLoading(true)
        setError(null)
        setTimeout(() => {
            setError('Network error')
            setLoading(false)
            setRetries(r => r + 1)
        }, 600)
    }

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Five useStates juggling one async flow</h2>
            <button onClick={fetchUser} disabled={loading} style={{ marginRight: 8 }}>Load</button>
            <button onClick={fail} disabled={loading}>Fail</button>
            <p>loading: {String(loading)} · retries: {retries}</p>
            {error && <p style={{ color: '#ef4444' }}>Error: {error}</p>}
            {data && <p>Welcome, {data.name}!</p>}
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"reducer",label:"After — useReducer",description:'One reducer that owns the whole state shape. Each dispatch describes an event ("FETCH_START", "FETCH_SUCCESS", "FETCH_ERROR") and the reducer guarantees the resulting state is consistent.',files:[{name:"App.tsx",language:"tsx",code:`import { useReducer } from 'react'

type State =
    | { status: 'idle'; retries: number }
    | { status: 'loading'; retries: number }
    | { status: 'success'; data: { name: string }; retries: number }
    | { status: 'error'; error: string; retries: number }

type Action =
    | { type: 'FETCH_START' }
    | { type: 'FETCH_SUCCESS'; data: { name: string } }
    | { type: 'FETCH_ERROR'; error: string }

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case 'FETCH_START':
            return { status: 'loading', retries: state.retries }
        case 'FETCH_SUCCESS':
            return { status: 'success', data: action.data, retries: state.retries }
        case 'FETCH_ERROR':
            return { status: 'error', error: action.error, retries: state.retries + 1 }
    }
}

export default function App() {
    const [state, dispatch] = useReducer(reducer, { status: 'idle', retries: 0 })

    function fetchUser() {
        dispatch({ type: 'FETCH_START' })
        setTimeout(() => dispatch({ type: 'FETCH_SUCCESS', data: { name: 'Ada Lovelace' } }), 600)
    }

    function fail() {
        dispatch({ type: 'FETCH_START' })
        setTimeout(() => dispatch({ type: 'FETCH_ERROR', error: 'Network error' }), 600)
    }

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>One reducer — impossible to be inconsistent</h2>
            <button onClick={fetchUser} disabled={state.status === 'loading'} style={{ marginRight: 8 }}>Load</button>
            <button onClick={fail} disabled={state.status === 'loading'}>Fail</button>
            <p>status: {state.status} · retries: {state.retries}</p>
            {state.status === 'error' && <p style={{ color: '#ef4444' }}>Error: {state.error}</p>}
            {state.status === 'success' && <p>Welcome, {state.data.name}!</p>}
        </div>
    )
}
`}],entryFile:"App.tsx",height:280},{id:"todos",label:"Todo reducer",description:"A classic todo-list reducer: ADD, TOGGLE, DELETE, FILTER. Familiar shape from Redux but inside a single component.",files:[{name:"App.tsx",language:"tsx",code:`import { useReducer, useState } from 'react'

interface Todo {
  id: number
  text: string
  completed: boolean
}

type TodoAction =
  | { type: 'ADD_TODO'; text: string }
  | { type: 'TOGGLE_TODO'; id: number }
  | { type: 'DELETE_TODO'; id: number }

function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, { id: Date.now(), text: action.text, completed: false }]
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.id ? { ...todo, completed: !todo.completed } : todo
      )
    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.id)
    default:
      return state
  }
}

export default function App() {
  const [todos, dispatch] = useReducer(todoReducer, [])
  const [input, setInput] = useState('')

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim()) {
      dispatch({ type: 'ADD_TODO', text: input })
      setInput('')
    }
  }

  const completed = todos.filter(t => t.completed).length

  return (
    <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
      <h2>Todo List with useReducer</h2>

      <form onSubmit={handleAdd} style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a todo..."
          style={{ flex: 1, padding: 8, fontSize: 14, border: '1px solid var(--pg-card-border)', borderRadius: 4 }}
        />
        <button
          type="submit"
          style={{ padding: '8px 16px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
        >
          Add
        </button>
      </form>

      {todos.length > 0 && (
        <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginBottom: 8 }}>
          {completed}/{todos.length} completed
        </p>
      )}

      {todos.length === 0 ? (
        <p style={{ color: '#999' }}>No todos yet. Add one above!</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {todos.map(todo => (
            <li
              key={todo.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: 8,
                background: 'var(--pg-card)',
                color: 'var(--pg-card-text)',
                borderRadius: 4,
                marginBottom: 4,
              }}
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch({ type: 'TOGGLE_TODO', id: todo.id })}
                style={{ marginRight: 8 }}
              />
              <span style={{
                flex: 1,
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? '#9ca3af' : '#111',
              }}>
                {todo.text}
              </span>
              <button
                onClick={() => dispatch({ type: 'DELETE_TODO', id: todo.id })}
                style={{
                  padding: '4px 8px',
                  background: '#ef4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: 4,
                  cursor: 'pointer',
                  fontSize: 12,
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
`}],entryFile:"App.tsx",height:450}];function x(){return e.jsxs(d,{title:"useReducer Hook",playgroundVariants:l,sourceCode:c,children:[e.jsxs("p",{children:[e.jsx("code",{children:"useReducer"})," is an alternative to ",e.jsx("code",{children:"useState"})," for managing complex state logic. It's especially useful when state updates depend on previous state or when you have multiple sub-values."]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What is useReducer?"}),e.jsxs("p",{children:[e.jsx("code",{children:"useReducer"})," accepts a reducer function and initial state, returning the current state and a dispatch function."]}),e.jsx("pre",{children:e.jsx("code",{children:`const [state, dispatch] = useReducer(reducer, initialState);

// Reducer function
function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

// Dispatch an action
dispatch({ type: 'INCREMENT' });`})}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("p",{style:{color:"white",fontWeight:"bold"},children:"When to Use useReducer:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Complex state logic with multiple sub-values"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Next state depends on previous state"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Want to centralize state update logic"}),e.jsx("li",{style:{color:"white"},children:"Need to optimize performance with deep updates"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example 1: Simple Counter"}),e.jsx("p",{children:"A basic example showing the reducer pattern."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Counter with useReducer:"}),e.jsx(p,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`type Action =
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' }
  | { type: 'RESET' };

interface State {
  count: number;
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    case 'RESET':
      return { count: 0 };
    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
    </>
  );
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example 2: Form State Management"}),e.jsx("p",{children:"Managing multiple form fields with a single reducer."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"User Form:"}),e.jsx(g,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`type Action =
  | { type: 'SET_FIELD'; field: string; value: string }
  | { type: 'RESET' };

interface FormState {
  name: string;
  email: string;
  message: string;
}

function formReducer(state: FormState, action: Action): FormState {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value };
    case 'RESET':
      return { name: '', email: '', message: '' };
    default:
      return state;
  }
}

function Form() {
  const [state, dispatch] = useReducer(formReducer, {
    name: '',
    email: '',
    message: '',
  });

  return (
    <input
      value={state.name}
      onChange={(e) => dispatch({
        type: 'SET_FIELD',
        field: 'name',
        value: e.target.value
      })}
    />
  );
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example 3: Todo List"}),e.jsx("p",{children:"Complex state with arrays - adding, removing, and toggling items."}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Todo App:"}),e.jsx(y,{}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

type Action =
  | { type: 'ADD_TODO'; text: string }
  | { type: 'TOGGLE_TODO'; id: number }
  | { type: 'DELETE_TODO'; id: number };

function todoReducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, {
        id: Date.now(),
        text: action.text,
        completed: false
      }];
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.id
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.id);
    default:
      return state;
  }
}`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"useReducer vs useState"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-primary)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{style:{color:"var(--on-surface-primary)"},children:"useState"}),e.jsx("p",{style:{marginBottom:"var(--space-3)"},children:"Best for:"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Simple state (strings, numbers, booleans)"}),e.jsx("li",{children:"Independent state updates"}),e.jsx("li",{children:"State that doesn't depend on previous state"}),e.jsx("li",{children:"Quick prototyping"})]}),e.jsx("pre",{style:{marginTop:"var(--space-3)"},children:e.jsx("code",{children:`const [count, setCount] = useState(0);
setCount(c => c + 1);`})})]}),e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--surface-accent)",borderRadius:"var(--radius-lg)"},children:[e.jsx("h3",{style:{color:"var(--on-surface-accent)"},children:"useReducer"}),e.jsx("p",{style:{marginBottom:"var(--space-3)"},children:"Best for:"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Complex state objects"}),e.jsx("li",{children:"Multiple sub-values"}),e.jsx("li",{children:"State transitions with logic"}),e.jsx("li",{children:"Centralized state updates"})]}),e.jsx("pre",{style:{marginTop:"var(--space-3)"},children:e.jsx("code",{children:`const [state, dispatch] = useReducer(reducer, init);
dispatch({ type: 'INCREMENT' });`})})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Best Practices"}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Do's"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Use TypeScript to type actions and state"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Keep reducers pure (no side effects)"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Use action types as constants"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Return new state objects (don't mutate)"}),e.jsx("li",{style:{color:"white"},children:"Handle default case in switch"})]})]}),e.jsxs("div",{style:{background:"var(--color-error)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Don'ts"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Don't mutate state directly"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Don't perform side effects in reducers"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Don't use for simple state (overkill)"}),e.jsx("li",{style:{color:"white"},children:"Don't forget the default case"})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("code",{children:"useReducer"})," is great for complex state logic"]}),e.jsx("li",{children:"Reducers are pure functions that take state and action, return new state"}),e.jsx("li",{children:"Actions describe what happened, reducers describe how state changes"}),e.jsxs("li",{children:["Use ",e.jsx("code",{children:"useState"})," for simple state, ",e.jsx("code",{children:"useReducer"})," for complex state"]}),e.jsx("li",{children:"Reducers make state updates predictable and testable"}),e.jsx("li",{children:"TypeScript makes reducers safer with action type checking"})]})]})]})}function u(t,r){switch(r.type){case"INCREMENT":return{count:t.count+1};case"DECREMENT":return{count:t.count-1};case"RESET":return{count:0};default:return t}}function p(){const[t,r]=i.useReducer(u,{count:0});return e.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:[e.jsx("div",{style:{fontSize:"var(--font-size-3xl)",fontWeight:"bold",color:"var(--color-primary-600)",marginBottom:"var(--space-4)",textAlign:"center"},children:t.count}),e.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",justifyContent:"center"},children:[e.jsx("button",{onClick:()=>r({type:"INCREMENT"}),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-success)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"+"}),e.jsx("button",{onClick:()=>r({type:"DECREMENT"}),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-error)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"-"}),e.jsx("button",{onClick:()=>r({type:"RESET"}),style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-gray-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Reset"})]})]})}function m(t,r){switch(r.type){case"SET_FIELD":return{...t,[r.field]:r.value};case"RESET":return{name:"",email:"",message:""};default:return t}}function g(){const[t,r]=i.useReducer(m,{name:"",email:"",message:""}),[o,s]=i.useState(!1),n=a=>{a.preventDefault(),s(!0),setTimeout(()=>{r({type:"RESET"}),s(!1)},2e3)};return e.jsxs("div",{children:[e.jsxs("form",{onSubmit:n,children:[e.jsxs("div",{style:{marginBottom:"var(--space-3)"},children:[e.jsx("label",{style:{display:"block",marginBottom:"var(--space-2)",fontWeight:"bold"},children:"Name:"}),e.jsx("input",{type:"text",value:t.name,onChange:a=>r({type:"SET_FIELD",field:"name",value:a.target.value}),style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)"}})]}),e.jsxs("div",{style:{marginBottom:"var(--space-3)"},children:[e.jsx("label",{style:{display:"block",marginBottom:"var(--space-2)",fontWeight:"bold"},children:"Email:"}),e.jsx("input",{type:"email",value:t.email,onChange:a=>r({type:"SET_FIELD",field:"email",value:a.target.value}),style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)"}})]}),e.jsxs("div",{style:{marginBottom:"var(--space-4)"},children:[e.jsx("label",{style:{display:"block",marginBottom:"var(--space-2)",fontWeight:"bold"},children:"Message:"}),e.jsx("textarea",{value:t.message,onChange:a=>r({type:"SET_FIELD",field:"message",value:a.target.value}),rows:3,style:{width:"100%",padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",fontFamily:"inherit"}})]}),e.jsx("button",{type:"submit",style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginRight:"var(--space-2)"},children:"Submit"}),e.jsx("button",{type:"button",onClick:()=>r({type:"RESET"}),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-gray-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Clear"})]}),o&&e.jsxs("div",{style:{marginTop:"var(--space-4)",padding:"var(--space-4)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{color:"white",fontWeight:"bold"},children:"Form submitted!"}),e.jsxs("p",{style:{color:"white"},children:["Name: ",t.name]}),e.jsxs("p",{style:{color:"white"},children:["Email: ",t.email]})]})]})}function h(t,r){switch(r.type){case"ADD_TODO":return[...t,{id:Date.now(),text:r.text,completed:!1}];case"TOGGLE_TODO":return t.map(o=>o.id===r.id?{...o,completed:!o.completed}:o);case"DELETE_TODO":return t.filter(o=>o.id!==r.id);default:return t}}function y(){const[t,r]=i.useReducer(h,[]),[o,s]=i.useState(""),n=a=>{a.preventDefault(),o.trim()&&(r({type:"ADD_TODO",text:o}),s(""))};return e.jsxs("div",{children:[e.jsxs("form",{onSubmit:n,style:{marginBottom:"var(--space-4)"},children:[e.jsx("input",{type:"text",value:o,onChange:a=>s(a.target.value),placeholder:"Add a todo...",style:{padding:"var(--space-3)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)",marginRight:"var(--space-2)",width:"300px"}}),e.jsx("button",{type:"submit",style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Add"})]}),t.length===0?e.jsx("p",{style:{color:"var(--text-tertiary)"},children:"No todos yet. Add one above!"}):e.jsx("ul",{style:{listStyle:"none",padding:0},children:t.map(a=>e.jsxs("li",{style:{display:"flex",alignItems:"center",padding:"var(--space-3)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-2)"},children:[e.jsx("input",{type:"checkbox",checked:a.completed,onChange:()=>r({type:"TOGGLE_TODO",id:a.id}),style:{marginRight:"var(--space-3)"}}),e.jsx("span",{style:{flex:1,textDecoration:a.completed?"line-through":"none",color:a.completed?"var(--text-tertiary)":"var(--text-primary)"},children:a.text}),e.jsx("button",{onClick:()=>r({type:"DELETE_TODO",id:a.id}),style:{padding:"var(--space-2) var(--space-3)",background:"var(--color-error)",color:"white",border:"none",borderRadius:"var(--radius-sm)",cursor:"pointer",fontSize:"var(--font-size-sm)"},children:"Delete"})]},a.id))})]})}export{x as default,l as playgroundVariants};
//# sourceMappingURL=UseReducer-whMWaTgI.js.map
