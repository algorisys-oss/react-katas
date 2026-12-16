import{r as a,j as n}from"./react-vendor-olMRkPl8.js";import{L as v}from"./lesson-layout-C1b7roRx.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";const y=`import { useState } from 'react'
import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundVariant } from '@components/playground'
import sourceCode from './ConditionalRendering.tsx?raw'

export const playgroundVariants: PlaygroundVariant[] = [
    {
        id: 'and-zero-bug',
        label: 'Before — \`count && <List />\`',
        description:
            "The classic React gotcha: \`0 && <X />\` evaluates to \`0\`, and React renders the number 0 instead of nothing. Open the preview — when count is 0 you'll see a stray '0' on screen.",
        files: [
            {
                name: 'App.tsx',
                language: 'tsx',
                code: \`import { useState } from 'react'

export default function App() {
    const [count, setCount] = useState(0)

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Notification Badge</h2>
            <button onClick={() => setCount(c => c + 1)}>Add notification</button>
            <button onClick={() => setCount(0)} style={{ marginLeft: 8 }}>Clear</button>

            <p>You have:</p>
            {/* BUG: count is a number — when 0, React renders the literal "0" */}
            {count && <strong>{count} unread message{count > 1 ? 's' : ''}</strong>}
        </div>
    )
}
\`,
            },
        ],
        entryFile: 'App.tsx',
        height: 240,
    },
    {
        id: 'comparison-fix',
        label: 'After — explicit comparison',
        description:
            'Cast to a boolean with an explicit comparison or a ternary. Both make the intent obvious and avoid leaking falsy values into the DOM.',
        files: [
            {
                name: 'App.tsx',
                language: 'tsx',
                code: \`import { useState } from 'react'

export default function App() {
    const [count, setCount] = useState(0)

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Notification Badge</h2>
            <button onClick={() => setCount(c => c + 1)}>Add notification</button>
            <button onClick={() => setCount(0)} style={{ marginLeft: 8 }}>Clear</button>

            <p>You have:</p>
            {count > 0 && <strong>{count} unread message{count > 1 ? 's' : ''}</strong>}
            {count === 0 && <em>No new messages</em>}
        </div>
    )
}
\`,
            },
        ],
        entryFile: 'App.tsx',
        height: 240,
    },
    {
        id: 'patterns',
        label: 'Patterns showcase',
        description:
            'A broader tour of conditional patterns: ternary, switch-via-component, guarded fragments. Keep this one open while reading the lesson.',
        files: [
            {
                name: 'App.tsx',
                language: 'tsx',
                code: \`import { useState } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

function StatusMessage({ status }: { status: Status }) {
    switch (status) {
        case 'loading':
            return <p style={{ color: '#2563eb' }}>Loading...</p>
        case 'success':
            return <p style={{ color: '#16a34a' }}>Data loaded successfully!</p>
        case 'error':
            return <p style={{ color: '#dc2626' }}>Something went wrong.</p>
        default:
            return <p style={{ color: 'var(--pg-muted)' }}>Click "Fetch" to load data.</p>
    }
}

export default function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [items, setItems] = useState<string[]>([])
    const [status, setStatus] = useState<Status>('idle')

    const addItem = () => {
        setItems(prev => [...prev, \\\`Item \\\${prev.length + 1}\\\`])
    }

    const fetchData = () => {
        setStatus('loading')
        setTimeout(() => {
            setStatus(Math.random() > 0.3 ? 'success' : 'error')
        }, 1500)
    }

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Conditional Rendering</h2>

            {/* Ternary */}
            <section style={{ marginBottom: 20 }}>
                <h3>Ternary Operator</h3>
                <button
                    onClick={() => setIsLoggedIn(v => !v)}
                    style={{ padding: '8px 16px', marginBottom: 8 }}
                >
                    {isLoggedIn ? 'Log out' : 'Log in'}
                </button>
                {isLoggedIn ? (
                    <p style={{ color: '#16a34a' }}>Welcome back! You are logged in.</p>
                ) : (
                    <p style={{ color: 'var(--pg-muted)' }}>Please log in to continue.</p>
                )}
            </section>

            {/* Logical AND */}
            <section style={{ marginBottom: 20 }}>
                <h3>Logical AND (&&)</h3>
                <button onClick={addItem} style={{ padding: '8px 16px', marginBottom: 8 }}>
                    Add Item
                </button>
                {items.length > 0 && (
                    <ul>
                        {items.map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ul>
                )}
                {items.length === 0 && (
                    <p style={{ color: '#999' }}>No items yet. Click the button above.</p>
                )}
            </section>

            {/* Switch pattern */}
            <section>
                <h3>Switch / Multiple States</h3>
                <button
                    onClick={fetchData}
                    disabled={status === 'loading'}
                    style={{ padding: '8px 16px', marginBottom: 8 }}
                >
                    {status === 'loading' ? 'Fetching...' : 'Fetch Data'}
                </button>
                <StatusMessage status={status} />
            </section>
        </div>
    )
}
\`,
            },
        ],
        entryFile: 'App.tsx',
        height: 400,
    },
]

export default function ConditionalRendering() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState<'guest' | 'user' | 'admin'>('guest')
  const [notifications, setNotifications] = useState<string[]>([])
  const [showModal, setShowModal] = useState(false)
  const [loadingState, setLoadingState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  // Simulate adding a notification
  const addNotification = () => {
    setNotifications([...notifications, \`Notification \${notifications.length + 1}\`])
  }

  // Simulate loading
  const simulateLoading = () => {
    setLoadingState('loading')
    setTimeout(() => {
      setLoadingState(Math.random() > 0.3 ? 'success' : 'error')
    }, 2000)
  }

  return (
    <LessonLayout title="Conditional Rendering" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>
      <div>
      <p>
        In React, you can render different UI based on conditions. There are several patterns for
        conditional rendering, each with its own use case.
      </p>

      {/* Section 1: If-Else with Variables */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Pattern 1: If-Else with Variables</h2>
        <p>Use regular JavaScript if-else statements before the return to decide what to render.</p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Login Status:</h3>
          <button
            onClick={() => setIsLoggedIn(!isLoggedIn)}
            style={{
              padding: 'var(--space-3) var(--space-6)',
              background: isLoggedIn ? 'var(--color-error)' : 'var(--color-success)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              marginBottom: 'var(--space-4)',
            }}
          >
            {isLoggedIn ? 'Logout' : 'Login'}
          </button>

          <LoginStatus isLoggedIn={isLoggedIn} />

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function LoginStatus({ isLoggedIn }: { isLoggedIn: boolean }) {
  // Use if-else before return
  if (isLoggedIn) {
    return <h3>Welcome back!</h3>;
  } else {
    return <h3>Please log in to continue</h3>;
  }
}\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 2: Ternary Operator */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Pattern 2: Ternary Operator (? :)</h2>
        <p>
          The most common pattern for inline conditional rendering. Use when you have two
          alternatives.
        </p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>User Role:</h3>
          <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
            <button
              onClick={() => setUserRole('guest')}
              style={{
                padding: 'var(--space-2) var(--space-4)',
                background: userRole === 'guest' ? 'var(--color-primary-500)' : 'var(--bg-tertiary)',
                color: userRole === 'guest' ? 'white' : 'var(--text-primary)',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
              }}
            >
              Guest
            </button>
            <button
              onClick={() => setUserRole('user')}
              style={{
                padding: 'var(--space-2) var(--space-4)',
                background: userRole === 'user' ? 'var(--color-primary-500)' : 'var(--bg-tertiary)',
                color: userRole === 'user' ? 'white' : 'var(--text-primary)',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
              }}
            >
              User
            </button>
            <button
              onClick={() => setUserRole('admin')}
              style={{
                padding: 'var(--space-2) var(--space-4)',
                background: userRole === 'admin' ? 'var(--color-primary-500)' : 'var(--bg-tertiary)',
                color: userRole === 'admin' ? 'white' : 'var(--text-primary)',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
              }}
            >
              Admin
            </button>
          </div>

          <div
            style={{
              padding: 'var(--space-4)',
              background: 'var(--bg-tertiary)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            {userRole === 'admin' ? (
              <p style={{ color: 'var(--color-accent-600)', fontWeight: 'bold' }}>
                Admin Dashboard Access
              </p>
            ) : (
              <p style={{ color: 'var(--text-secondary)' }}>Limited Access</p>
            )}
          </div>

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`// Ternary operator: condition ? true : false
{userRole === 'admin' ? (
  <p>Admin Dashboard Access</p>
) : (
  <p>Limited Access</p>
)}\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 3: Logical AND (&&) */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Pattern 3: Logical AND (&&)</h2>
        <p>
          Use <code>&&</code> when you only want to render something if a condition is true (no
          else case).
        </p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Notifications:</h3>
          <button
            onClick={addNotification}
            style={{
              padding: 'var(--space-3) var(--space-6)',
              background: 'var(--color-primary-500)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              marginBottom: 'var(--space-4)',
            }}
          >
            Add Notification
          </button>

          {notifications.length > 0 && (
            <div
              style={{
                background: 'var(--color-warning)',
                color: 'white',
                padding: 'var(--space-4)',
                borderRadius: 'var(--radius-md)',
                marginBottom: 'var(--space-4)',
              }}
            >
              <p style={{ fontWeight: 'bold', marginBottom: 'var(--space-2)' }}>
                You have {notifications.length} notification(s)!
              </p>
              <ul style={{ paddingLeft: 'var(--space-6)' }}>
                {notifications.map((notif, index) => (
                  <li key={index} style={{ color: 'white' }}>
                    {notif}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {notifications.length === 0 && (
            <p style={{ color: 'var(--text-tertiary)' }}>No notifications</p>
          )}

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`// Only renders if condition is true
{notifications.length > 0 && (
  <div>
    You have {notifications.length} notifications!
  </div>
)}

// Common pattern for empty states
{notifications.length === 0 && (
  <p>No notifications</p>
)}\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 4: Switch/Case Pattern */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Pattern 4: Switch/Case for Multiple Conditions</h2>
        <p>When you have multiple conditions, use a switch statement or object mapping.</p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Loading States:</h3>
          <button
            onClick={simulateLoading}
            disabled={loadingState === 'loading'}
            style={{
              padding: 'var(--space-3) var(--space-6)',
              background:
                loadingState === 'loading' ? 'var(--color-gray-400)' : 'var(--color-primary-500)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              cursor: loadingState === 'loading' ? 'not-allowed' : 'pointer',
              marginBottom: 'var(--space-4)',
            }}
          >
            {loadingState === 'loading' ? 'Loading...' : 'Fetch Data'}
          </button>

          <LoadingStateDisplay state={loadingState} />

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function LoadingStateDisplay({ state }) {
  switch (state) {
    case 'loading':
      return <Spinner />;
    case 'success':
      return <SuccessMessage />;
    case 'error':
      return <ErrorMessage />;
    default:
      return <IdleState />;
  }
}\`}</code>
          </pre>
        </div>
      </section>

      {/* Section 5: Null/Undefined for No Render */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Pattern 5: Return null to Render Nothing</h2>
        <p>
          Components can return <code>null</code> to render nothing. This is useful for conditional
          components.
        </p>

        <div
          style={{
            background: 'var(--bg-secondary)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3>Modal Example:</h3>
          <button
            onClick={() => setShowModal(!showModal)}
            style={{
              padding: 'var(--space-3) var(--space-6)',
              background: 'var(--color-accent-500)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              marginBottom: 'var(--space-4)',
            }}
          >
            {showModal ? 'Hide' : 'Show'} Modal
          </button>

          <Modal isOpen={showModal} onClose={() => setShowModal(false)} />

          <pre style={{ marginTop: 'var(--space-4)' }}>
            <code>{\`function Modal({ isOpen, onClose }) {
  // Return null if not open - renders nothing
  if (!isOpen) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}\`}</code>
          </pre>
        </div>
      </section>

      {/* Best Practices */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h2>Best Practices</h2>

        <div
          style={{
            background: 'var(--color-info)',
            color: 'white',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-4)',
          }}
        >
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>
            Do's and Don'ts
          </h3>
          <ul style={{ paddingLeft: 'var(--space-6)' }}>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Use <code>&&</code> for simple show/hide
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Use ternary for two alternatives
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Use switch/case for multiple conditions
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Avoid deeply nested ternaries (hard to read)
            </li>
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
              Don't use <code>&&</code> with numbers (0 will render!)
            </li>
            <li style={{ color: 'white' }}>
              Extract complex conditions into separate components
            </li>
          </ul>
        </div>
      </section>

      {/* Key Takeaways */}
      <section>
        <h2>Key Takeaways</h2>
        <ul>
          <li>
            Use <code>if-else</code> statements before return for complex logic
          </li>
          <li>
            Use ternary operator <code>? :</code> for inline two-way conditions
          </li>
          <li>
            Use logical AND <code>&&</code> for simple show/hide (one condition)
          </li>
          <li>
            Use <code>switch</code> statements or object mapping for multiple conditions
          </li>
          <li>
            Return <code>null</code> to render nothing
          </li>
          <li>Keep conditional rendering simple and readable</li>
          <li>Extract complex conditions into separate components</li>
        </ul>
      </section>
      </div>
    </LessonLayout>
  )
}

// Helper components used in examples

function LoginStatus({ isLoggedIn }: { isLoggedIn: boolean }) {
  if (isLoggedIn) {
    return (
      <div
        style={{
          padding: 'var(--space-4)',
          background: 'var(--color-success)',
          color: 'white',
          borderRadius: 'var(--radius-md)',
        }}
      >
        <h3 style={{ color: 'white' }}>Welcome back!</h3>
        <p style={{ color: 'white' }}>You are logged in</p>
      </div>
    )
  } else {
    return (
      <div
        style={{
          padding: 'var(--space-4)',
          background: 'var(--bg-tertiary)',
          borderRadius: 'var(--radius-md)',
        }}
      >
        <h3>Please log in to continue</h3>
      </div>
    )
  }
}

function LoadingStateDisplay({ state }: { state: 'idle' | 'loading' | 'success' | 'error' }) {
  switch (state) {
    case 'loading':
      return (
        <div
          style={{
            padding: 'var(--space-4)',
            background: 'var(--color-info)',
            color: 'white',
            borderRadius: 'var(--radius-md)',
            textAlign: 'center',
          }}
        >
          <p style={{ color: 'white' }}>Loading data...</p>
        </div>
      )
    case 'success':
      return (
        <div
          style={{
            padding: 'var(--space-4)',
            background: 'var(--color-success)',
            color: 'white',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <p style={{ color: 'white' }}>Data loaded successfully!</p>
        </div>
      )
    case 'error':
      return (
        <div
          style={{
            padding: 'var(--space-4)',
            background: 'var(--color-error)',
            color: 'white',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <p style={{ color: 'white' }}>Error loading data. Please try again.</p>
        </div>
      )
    default:
      return (
        <div
          style={{
            padding: 'var(--space-4)',
            background: 'var(--bg-tertiary)',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <p style={{ color: 'var(--text-tertiary)' }}>Click the button to fetch data</p>
        </div>
      )
  }
}

function Modal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  // Return null if modal is not open
  if (!isOpen) return null

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'var(--bg-primary)',
          padding: 'var(--space-8)',
          borderRadius: 'var(--radius-lg)',
          maxWidth: '500px',
          boxShadow: 'var(--shadow-xl)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 style={{ marginBottom: 'var(--space-4)' }}>Modal Dialog</h3>
        <p style={{ marginBottom: 'var(--space-6)' }}>
          This modal demonstrates conditional rendering with <code>return null</code>. When{' '}
          <code>isOpen</code> is false, the component returns null and renders nothing.
        </p>
        <button
          onClick={onClose}
          style={{
            padding: 'var(--space-3) var(--space-6)',
            background: 'var(--color-primary-500)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
          }}
        >
          Close Modal
        </button>
      </div>
    </div>
  )
}
`,b=[{id:"and-zero-bug",label:"Before — `count && <List />`",description:"The classic React gotcha: `0 && <X />` evaluates to `0`, and React renders the number 0 instead of nothing. Open the preview — when count is 0 you'll see a stray '0' on screen.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [count, setCount] = useState(0)

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Notification Badge</h2>
            <button onClick={() => setCount(c => c + 1)}>Add notification</button>
            <button onClick={() => setCount(0)} style={{ marginLeft: 8 }}>Clear</button>

            <p>You have:</p>
            {/* BUG: count is a number — when 0, React renders the literal "0" */}
            {count && <strong>{count} unread message{count > 1 ? 's' : ''}</strong>}
        </div>
    )
}
`}],entryFile:"App.tsx",height:240},{id:"comparison-fix",label:"After — explicit comparison",description:"Cast to a boolean with an explicit comparison or a ternary. Both make the intent obvious and avoid leaking falsy values into the DOM.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [count, setCount] = useState(0)

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Notification Badge</h2>
            <button onClick={() => setCount(c => c + 1)}>Add notification</button>
            <button onClick={() => setCount(0)} style={{ marginLeft: 8 }}>Clear</button>

            <p>You have:</p>
            {count > 0 && <strong>{count} unread message{count > 1 ? 's' : ''}</strong>}
            {count === 0 && <em>No new messages</em>}
        </div>
    )
}
`}],entryFile:"App.tsx",height:240},{id:"patterns",label:"Patterns showcase",description:"A broader tour of conditional patterns: ternary, switch-via-component, guarded fragments. Keep this one open while reading the lesson.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

function StatusMessage({ status }: { status: Status }) {
    switch (status) {
        case 'loading':
            return <p style={{ color: '#2563eb' }}>Loading...</p>
        case 'success':
            return <p style={{ color: '#16a34a' }}>Data loaded successfully!</p>
        case 'error':
            return <p style={{ color: '#dc2626' }}>Something went wrong.</p>
        default:
            return <p style={{ color: 'var(--pg-muted)' }}>Click "Fetch" to load data.</p>
    }
}

export default function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [items, setItems] = useState<string[]>([])
    const [status, setStatus] = useState<Status>('idle')

    const addItem = () => {
        setItems(prev => [...prev, \`Item \${prev.length + 1}\`])
    }

    const fetchData = () => {
        setStatus('loading')
        setTimeout(() => {
            setStatus(Math.random() > 0.3 ? 'success' : 'error')
        }, 1500)
    }

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Conditional Rendering</h2>

            {/* Ternary */}
            <section style={{ marginBottom: 20 }}>
                <h3>Ternary Operator</h3>
                <button
                    onClick={() => setIsLoggedIn(v => !v)}
                    style={{ padding: '8px 16px', marginBottom: 8 }}
                >
                    {isLoggedIn ? 'Log out' : 'Log in'}
                </button>
                {isLoggedIn ? (
                    <p style={{ color: '#16a34a' }}>Welcome back! You are logged in.</p>
                ) : (
                    <p style={{ color: 'var(--pg-muted)' }}>Please log in to continue.</p>
                )}
            </section>

            {/* Logical AND */}
            <section style={{ marginBottom: 20 }}>
                <h3>Logical AND (&&)</h3>
                <button onClick={addItem} style={{ padding: '8px 16px', marginBottom: 8 }}>
                    Add Item
                </button>
                {items.length > 0 && (
                    <ul>
                        {items.map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ul>
                )}
                {items.length === 0 && (
                    <p style={{ color: '#999' }}>No items yet. Click the button above.</p>
                )}
            </section>

            {/* Switch pattern */}
            <section>
                <h3>Switch / Multiple States</h3>
                <button
                    onClick={fetchData}
                    disabled={status === 'loading'}
                    style={{ padding: '8px 16px', marginBottom: 8 }}
                >
                    {status === 'loading' ? 'Fetching...' : 'Fetch Data'}
                </button>
                <StatusMessage status={status} />
            </section>
        </div>
    )
}
`}],entryFile:"App.tsx",height:400}];function L(){const[e,s]=a.useState(!1),[t,i]=a.useState("guest"),[o,u]=a.useState([]),[d,c]=a.useState(!1),[r,l]=a.useState("idle"),p=()=>{u([...o,`Notification ${o.length+1}`])},g=()=>{l("loading"),setTimeout(()=>{l(Math.random()>.3?"success":"error")},2e3)};return n.jsx(v,{title:"Conditional Rendering",playgroundVariants:b,sourceCode:y,children:n.jsxs("div",{children:[n.jsx("p",{children:"In React, you can render different UI based on conditions. There are several patterns for conditional rendering, each with its own use case."}),n.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[n.jsx("h2",{children:"Pattern 1: If-Else with Variables"}),n.jsx("p",{children:"Use regular JavaScript if-else statements before the return to decide what to render."}),n.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[n.jsx("h3",{children:"Login Status:"}),n.jsx("button",{onClick:()=>s(!e),style:{padding:"var(--space-3) var(--space-6)",background:e?"var(--color-error)":"var(--color-success)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:e?"Logout":"Login"}),n.jsx(f,{isLoggedIn:e}),n.jsx("pre",{style:{marginTop:"var(--space-4)"},children:n.jsx("code",{children:`function LoginStatus({ isLoggedIn }: { isLoggedIn: boolean }) {
  // Use if-else before return
  if (isLoggedIn) {
    return <h3>Welcome back!</h3>;
  } else {
    return <h3>Please log in to continue</h3>;
  }
}`})})]})]}),n.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[n.jsx("h2",{children:"Pattern 2: Ternary Operator (? :)"}),n.jsx("p",{children:"The most common pattern for inline conditional rendering. Use when you have two alternatives."}),n.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[n.jsx("h3",{children:"User Role:"}),n.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-4)"},children:[n.jsx("button",{onClick:()=>i("guest"),style:{padding:"var(--space-2) var(--space-4)",background:t==="guest"?"var(--color-primary-500)":"var(--bg-tertiary)",color:t==="guest"?"white":"var(--text-primary)",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Guest"}),n.jsx("button",{onClick:()=>i("user"),style:{padding:"var(--space-2) var(--space-4)",background:t==="user"?"var(--color-primary-500)":"var(--bg-tertiary)",color:t==="user"?"white":"var(--text-primary)",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"User"}),n.jsx("button",{onClick:()=>i("admin"),style:{padding:"var(--space-2) var(--space-4)",background:t==="admin"?"var(--color-primary-500)":"var(--bg-tertiary)",color:t==="admin"?"white":"var(--text-primary)",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Admin"})]}),n.jsx("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:t==="admin"?n.jsx("p",{style:{color:"var(--color-accent-600)",fontWeight:"bold"},children:"Admin Dashboard Access"}):n.jsx("p",{style:{color:"var(--text-secondary)"},children:"Limited Access"})}),n.jsx("pre",{style:{marginTop:"var(--space-4)"},children:n.jsx("code",{children:`// Ternary operator: condition ? true : false
{userRole === 'admin' ? (
  <p>Admin Dashboard Access</p>
) : (
  <p>Limited Access</p>
)}`})})]})]}),n.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[n.jsx("h2",{children:"Pattern 3: Logical AND (&&)"}),n.jsxs("p",{children:["Use ",n.jsx("code",{children:"&&"})," when you only want to render something if a condition is true (no else case)."]}),n.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[n.jsx("h3",{children:"Notifications:"}),n.jsx("button",{onClick:p,style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:"Add Notification"}),o.length>0&&n.jsxs("div",{style:{background:"var(--color-warning)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-4)"},children:[n.jsxs("p",{style:{fontWeight:"bold",marginBottom:"var(--space-2)"},children:["You have ",o.length," notification(s)!"]}),n.jsx("ul",{style:{paddingLeft:"var(--space-6)"},children:o.map((h,m)=>n.jsx("li",{style:{color:"white"},children:h},m))})]}),o.length===0&&n.jsx("p",{style:{color:"var(--text-tertiary)"},children:"No notifications"}),n.jsx("pre",{style:{marginTop:"var(--space-4)"},children:n.jsx("code",{children:`// Only renders if condition is true
{notifications.length > 0 && (
  <div>
    You have {notifications.length} notifications!
  </div>
)}

// Common pattern for empty states
{notifications.length === 0 && (
  <p>No notifications</p>
)}`})})]})]}),n.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[n.jsx("h2",{children:"Pattern 4: Switch/Case for Multiple Conditions"}),n.jsx("p",{children:"When you have multiple conditions, use a switch statement or object mapping."}),n.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[n.jsx("h3",{children:"Loading States:"}),n.jsx("button",{onClick:g,disabled:r==="loading",style:{padding:"var(--space-3) var(--space-6)",background:r==="loading"?"var(--color-gray-400)":"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:r==="loading"?"not-allowed":"pointer",marginBottom:"var(--space-4)"},children:r==="loading"?"Loading...":"Fetch Data"}),n.jsx(x,{state:r}),n.jsx("pre",{style:{marginTop:"var(--space-4)"},children:n.jsx("code",{children:`function LoadingStateDisplay({ state }) {
  switch (state) {
    case 'loading':
      return <Spinner />;
    case 'success':
      return <SuccessMessage />;
    case 'error':
      return <ErrorMessage />;
    default:
      return <IdleState />;
  }
}`})})]})]}),n.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[n.jsx("h2",{children:"Pattern 5: Return null to Render Nothing"}),n.jsxs("p",{children:["Components can return ",n.jsx("code",{children:"null"})," to render nothing. This is useful for conditional components."]}),n.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[n.jsx("h3",{children:"Modal Example:"}),n.jsxs("button",{onClick:()=>c(!d),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:[d?"Hide":"Show"," Modal"]}),n.jsx(w,{isOpen:d,onClose:()=>c(!1)}),n.jsx("pre",{style:{marginTop:"var(--space-4)"},children:n.jsx("code",{children:`function Modal({ isOpen, onClose }) {
  // Return null if not open - renders nothing
  if (!isOpen) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}`})})]})]}),n.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[n.jsx("h2",{children:"Best Practices"}),n.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[n.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Do's and Don'ts"}),n.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[n.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:["Use ",n.jsx("code",{children:"&&"})," for simple show/hide"]}),n.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Use ternary for two alternatives"}),n.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Use switch/case for multiple conditions"}),n.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Avoid deeply nested ternaries (hard to read)"}),n.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:["Don't use ",n.jsx("code",{children:"&&"})," with numbers (0 will render!)"]}),n.jsx("li",{style:{color:"white"},children:"Extract complex conditions into separate components"})]})]})]}),n.jsxs("section",{children:[n.jsx("h2",{children:"Key Takeaways"}),n.jsxs("ul",{children:[n.jsxs("li",{children:["Use ",n.jsx("code",{children:"if-else"})," statements before return for complex logic"]}),n.jsxs("li",{children:["Use ternary operator ",n.jsx("code",{children:"? :"})," for inline two-way conditions"]}),n.jsxs("li",{children:["Use logical AND ",n.jsx("code",{children:"&&"})," for simple show/hide (one condition)"]}),n.jsxs("li",{children:["Use ",n.jsx("code",{children:"switch"})," statements or object mapping for multiple conditions"]}),n.jsxs("li",{children:["Return ",n.jsx("code",{children:"null"})," to render nothing"]}),n.jsx("li",{children:"Keep conditional rendering simple and readable"}),n.jsx("li",{children:"Extract complex conditions into separate components"})]})]})]})})}function f({isLoggedIn:e}){return e?n.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:[n.jsx("h3",{style:{color:"white"},children:"Welcome back!"}),n.jsx("p",{style:{color:"white"},children:"You are logged in"})]}):n.jsx("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:n.jsx("h3",{children:"Please log in to continue"})})}function x({state:e}){switch(e){case"loading":return n.jsx("div",{style:{padding:"var(--space-4)",background:"var(--color-info)",color:"white",borderRadius:"var(--radius-md)",textAlign:"center"},children:n.jsx("p",{style:{color:"white"},children:"Loading data..."})});case"success":return n.jsx("div",{style:{padding:"var(--space-4)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:n.jsx("p",{style:{color:"white"},children:"Data loaded successfully!"})});case"error":return n.jsx("div",{style:{padding:"var(--space-4)",background:"var(--color-error)",color:"white",borderRadius:"var(--radius-md)"},children:n.jsx("p",{style:{color:"white"},children:"Error loading data. Please try again."})});default:return n.jsx("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:n.jsx("p",{style:{color:"var(--text-tertiary)"},children:"Click the button to fetch data"})})}}function w({isOpen:e,onClose:s}){return e?n.jsx("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0, 0, 0, 0.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3},onClick:s,children:n.jsxs("div",{style:{background:"var(--bg-primary)",padding:"var(--space-8)",borderRadius:"var(--radius-lg)",maxWidth:"500px",boxShadow:"var(--shadow-xl)"},onClick:t=>t.stopPropagation(),children:[n.jsx("h3",{style:{marginBottom:"var(--space-4)"},children:"Modal Dialog"}),n.jsxs("p",{style:{marginBottom:"var(--space-6)"},children:["This modal demonstrates conditional rendering with ",n.jsx("code",{children:"return null"}),". When"," ",n.jsx("code",{children:"isOpen"})," is false, the component returns null and renders nothing."]}),n.jsx("button",{onClick:s,style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Close Modal"})]})}):null}export{L as default,b as playgroundVariants};
//# sourceMappingURL=ConditionalRendering-Drjav1-3.js.map
