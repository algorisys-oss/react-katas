import{r as a,j as r}from"./react-vendor-olMRkPl8.js";import{L as v}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const y=`import { useState } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import sourceCode from './ConditionalRendering.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
    {\r
        id: 'and-zero-bug',\r
        label: 'Before — \`count && <List />\`',\r
        description:\r
            "The classic React gotcha: \`0 && <X />\` evaluates to \`0\`, and React renders the number 0 instead of nothing. Open the preview — when count is 0 you'll see a stray '0' on screen.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [count, setCount] = useState(0)\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Notification Badge</h2>\r
            <button onClick={() => setCount(c => c + 1)}>Add notification</button>\r
            <button onClick={() => setCount(0)} style={{ marginLeft: 8 }}>Clear</button>\r
\r
            <p>You have:</p>\r
            {/* BUG: count is a number — when 0, React renders the literal "0" */}\r
            {count && <strong>{count} unread message{count > 1 ? 's' : ''}</strong>}\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 240,\r
    },\r
    {\r
        id: 'comparison-fix',\r
        label: 'After — explicit comparison',\r
        description:\r
            'Cast to a boolean with an explicit comparison or a ternary. Both make the intent obvious and avoid leaking falsy values into the DOM.',\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [count, setCount] = useState(0)\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Notification Badge</h2>\r
            <button onClick={() => setCount(c => c + 1)}>Add notification</button>\r
            <button onClick={() => setCount(0)} style={{ marginLeft: 8 }}>Clear</button>\r
\r
            <p>You have:</p>\r
            {count > 0 && <strong>{count} unread message{count > 1 ? 's' : ''}</strong>}\r
            {count === 0 && <em>No new messages</em>}\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 240,\r
    },\r
    {\r
        id: 'patterns',\r
        label: 'Patterns showcase',\r
        description:\r
            'A broader tour of conditional patterns: ternary, switch-via-component, guarded fragments. Keep this one open while reading the lesson.',\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState } from 'react'\r
\r
type Status = 'idle' | 'loading' | 'success' | 'error'\r
\r
function StatusMessage({ status }: { status: Status }) {\r
    switch (status) {\r
        case 'loading':\r
            return <p style={{ color: '#2563eb' }}>Loading...</p>\r
        case 'success':\r
            return <p style={{ color: '#16a34a' }}>Data loaded successfully!</p>\r
        case 'error':\r
            return <p style={{ color: '#dc2626' }}>Something went wrong.</p>\r
        default:\r
            return <p style={{ color: 'var(--pg-muted)' }}>Click "Fetch" to load data.</p>\r
    }\r
}\r
\r
export default function App() {\r
    const [isLoggedIn, setIsLoggedIn] = useState(false)\r
    const [items, setItems] = useState<string[]>([])\r
    const [status, setStatus] = useState<Status>('idle')\r
\r
    const addItem = () => {\r
        setItems(prev => [...prev, \\\`Item \\\${prev.length + 1}\\\`])\r
    }\r
\r
    const fetchData = () => {\r
        setStatus('loading')\r
        setTimeout(() => {\r
            setStatus(Math.random() > 0.3 ? 'success' : 'error')\r
        }, 1500)\r
    }\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Conditional Rendering</h2>\r
\r
            {/* Ternary */}\r
            <section style={{ marginBottom: 20 }}>\r
                <h3>Ternary Operator</h3>\r
                <button\r
                    onClick={() => setIsLoggedIn(v => !v)}\r
                    style={{ padding: '8px 16px', marginBottom: 8 }}\r
                >\r
                    {isLoggedIn ? 'Log out' : 'Log in'}\r
                </button>\r
                {isLoggedIn ? (\r
                    <p style={{ color: '#16a34a' }}>Welcome back! You are logged in.</p>\r
                ) : (\r
                    <p style={{ color: 'var(--pg-muted)' }}>Please log in to continue.</p>\r
                )}\r
            </section>\r
\r
            {/* Logical AND */}\r
            <section style={{ marginBottom: 20 }}>\r
                <h3>Logical AND (&&)</h3>\r
                <button onClick={addItem} style={{ padding: '8px 16px', marginBottom: 8 }}>\r
                    Add Item\r
                </button>\r
                {items.length > 0 && (\r
                    <ul>\r
                        {items.map((item, i) => (\r
                            <li key={i}>{item}</li>\r
                        ))}\r
                    </ul>\r
                )}\r
                {items.length === 0 && (\r
                    <p style={{ color: '#999' }}>No items yet. Click the button above.</p>\r
                )}\r
            </section>\r
\r
            {/* Switch pattern */}\r
            <section>\r
                <h3>Switch / Multiple States</h3>\r
                <button\r
                    onClick={fetchData}\r
                    disabled={status === 'loading'}\r
                    style={{ padding: '8px 16px', marginBottom: 8 }}\r
                >\r
                    {status === 'loading' ? 'Fetching...' : 'Fetch Data'}\r
                </button>\r
                <StatusMessage status={status} />\r
            </section>\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 400,\r
    },\r
]\r
\r
export default function ConditionalRendering() {\r
  const [isLoggedIn, setIsLoggedIn] = useState(false)\r
  const [userRole, setUserRole] = useState<'guest' | 'user' | 'admin'>('guest')\r
  const [notifications, setNotifications] = useState<string[]>([])\r
  const [showModal, setShowModal] = useState(false)\r
  const [loadingState, setLoadingState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')\r
\r
  // Simulate adding a notification\r
  const addNotification = () => {\r
    setNotifications([...notifications, \`Notification \${notifications.length + 1}\`])\r
  }\r
\r
  // Simulate loading\r
  const simulateLoading = () => {\r
    setLoadingState('loading')\r
    setTimeout(() => {\r
      setLoadingState(Math.random() > 0.3 ? 'success' : 'error')\r
    }, 2000)\r
  }\r
\r
  return (\r
    <LessonLayout title="Conditional Rendering" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <div>\r
      <p>\r
        In React, you can render different UI based on conditions. There are several patterns for\r
        conditional rendering, each with its own use case.\r
      </p>\r
\r
      {/* Section 1: If-Else with Variables */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Pattern 1: If-Else with Variables</h2>\r
        <p>Use regular JavaScript if-else statements before the return to decide what to render.</p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Login Status:</h3>\r
          <button\r
            onClick={() => setIsLoggedIn(!isLoggedIn)}\r
            style={{\r
              padding: 'var(--space-3) var(--space-6)',\r
              background: isLoggedIn ? 'var(--color-error)' : 'var(--color-success)',\r
              color: 'white',\r
              border: 'none',\r
              borderRadius: 'var(--radius-md)',\r
              cursor: 'pointer',\r
              marginBottom: 'var(--space-4)',\r
            }}\r
          >\r
            {isLoggedIn ? 'Logout' : 'Login'}\r
          </button>\r
\r
          <LoginStatus isLoggedIn={isLoggedIn} />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function LoginStatus({ isLoggedIn }: { isLoggedIn: boolean }) {\r
  // Use if-else before return\r
  if (isLoggedIn) {\r
    return <h3>Welcome back!</h3>;\r
  } else {\r
    return <h3>Please log in to continue</h3>;\r
  }\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 2: Ternary Operator */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Pattern 2: Ternary Operator (? :)</h2>\r
        <p>\r
          The most common pattern for inline conditional rendering. Use when you have two\r
          alternatives.\r
        </p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>User Role:</h3>\r
          <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>\r
            <button\r
              onClick={() => setUserRole('guest')}\r
              style={{\r
                padding: 'var(--space-2) var(--space-4)',\r
                background: userRole === 'guest' ? 'var(--color-primary-500)' : 'var(--bg-tertiary)',\r
                color: userRole === 'guest' ? 'white' : 'var(--text-primary)',\r
                border: 'none',\r
                borderRadius: 'var(--radius-md)',\r
                cursor: 'pointer',\r
              }}\r
            >\r
              Guest\r
            </button>\r
            <button\r
              onClick={() => setUserRole('user')}\r
              style={{\r
                padding: 'var(--space-2) var(--space-4)',\r
                background: userRole === 'user' ? 'var(--color-primary-500)' : 'var(--bg-tertiary)',\r
                color: userRole === 'user' ? 'white' : 'var(--text-primary)',\r
                border: 'none',\r
                borderRadius: 'var(--radius-md)',\r
                cursor: 'pointer',\r
              }}\r
            >\r
              User\r
            </button>\r
            <button\r
              onClick={() => setUserRole('admin')}\r
              style={{\r
                padding: 'var(--space-2) var(--space-4)',\r
                background: userRole === 'admin' ? 'var(--color-primary-500)' : 'var(--bg-tertiary)',\r
                color: userRole === 'admin' ? 'white' : 'var(--text-primary)',\r
                border: 'none',\r
                borderRadius: 'var(--radius-md)',\r
                cursor: 'pointer',\r
              }}\r
            >\r
              Admin\r
            </button>\r
          </div>\r
\r
          <div\r
            style={{\r
              padding: 'var(--space-4)',\r
              background: 'var(--bg-tertiary)',\r
              borderRadius: 'var(--radius-md)',\r
            }}\r
          >\r
            {userRole === 'admin' ? (\r
              <p style={{ color: 'var(--color-accent-600)', fontWeight: 'bold' }}>\r
                Admin Dashboard Access\r
              </p>\r
            ) : (\r
              <p style={{ color: 'var(--text-secondary)' }}>Limited Access</p>\r
            )}\r
          </div>\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`// Ternary operator: condition ? true : false\r
{userRole === 'admin' ? (\r
  <p>Admin Dashboard Access</p>\r
) : (\r
  <p>Limited Access</p>\r
)}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 3: Logical AND (&&) */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Pattern 3: Logical AND (&&)</h2>\r
        <p>\r
          Use <code>&&</code> when you only want to render something if a condition is true (no\r
          else case).\r
        </p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Notifications:</h3>\r
          <button\r
            onClick={addNotification}\r
            style={{\r
              padding: 'var(--space-3) var(--space-6)',\r
              background: 'var(--color-primary-500)',\r
              color: 'white',\r
              border: 'none',\r
              borderRadius: 'var(--radius-md)',\r
              cursor: 'pointer',\r
              marginBottom: 'var(--space-4)',\r
            }}\r
          >\r
            Add Notification\r
          </button>\r
\r
          {notifications.length > 0 && (\r
            <div\r
              style={{\r
                background: 'var(--color-warning)',\r
                color: 'white',\r
                padding: 'var(--space-4)',\r
                borderRadius: 'var(--radius-md)',\r
                marginBottom: 'var(--space-4)',\r
              }}\r
            >\r
              <p style={{ fontWeight: 'bold', marginBottom: 'var(--space-2)' }}>\r
                You have {notifications.length} notification(s)!\r
              </p>\r
              <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
                {notifications.map((notif, index) => (\r
                  <li key={index} style={{ color: 'white' }}>\r
                    {notif}\r
                  </li>\r
                ))}\r
              </ul>\r
            </div>\r
          )}\r
\r
          {notifications.length === 0 && (\r
            <p style={{ color: 'var(--text-tertiary)' }}>No notifications</p>\r
          )}\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`// Only renders if condition is true\r
{notifications.length > 0 && (\r
  <div>\r
    You have {notifications.length} notifications!\r
  </div>\r
)}\r
\r
// Common pattern for empty states\r
{notifications.length === 0 && (\r
  <p>No notifications</p>\r
)}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 4: Switch/Case Pattern */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Pattern 4: Switch/Case for Multiple Conditions</h2>\r
        <p>When you have multiple conditions, use a switch statement or object mapping.</p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Loading States:</h3>\r
          <button\r
            onClick={simulateLoading}\r
            disabled={loadingState === 'loading'}\r
            style={{\r
              padding: 'var(--space-3) var(--space-6)',\r
              background:\r
                loadingState === 'loading' ? 'var(--color-gray-400)' : 'var(--color-primary-500)',\r
              color: 'white',\r
              border: 'none',\r
              borderRadius: 'var(--radius-md)',\r
              cursor: loadingState === 'loading' ? 'not-allowed' : 'pointer',\r
              marginBottom: 'var(--space-4)',\r
            }}\r
          >\r
            {loadingState === 'loading' ? 'Loading...' : 'Fetch Data'}\r
          </button>\r
\r
          <LoadingStateDisplay state={loadingState} />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function LoadingStateDisplay({ state }) {\r
  switch (state) {\r
    case 'loading':\r
      return <Spinner />;\r
    case 'success':\r
      return <SuccessMessage />;\r
    case 'error':\r
      return <ErrorMessage />;\r
    default:\r
      return <IdleState />;\r
  }\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Section 5: Null/Undefined for No Render */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Pattern 5: Return null to Render Nothing</h2>\r
        <p>\r
          Components can return <code>null</code> to render nothing. This is useful for conditional\r
          components.\r
        </p>\r
\r
        <div\r
          style={{\r
            background: 'var(--bg-secondary)',\r
            padding: 'var(--space-6)',\r
            borderRadius: 'var(--radius-lg)',\r
            marginTop: 'var(--space-4)',\r
          }}\r
        >\r
          <h3>Modal Example:</h3>\r
          <button\r
            onClick={() => setShowModal(!showModal)}\r
            style={{\r
              padding: 'var(--space-3) var(--space-6)',\r
              background: 'var(--color-accent-500)',\r
              color: 'white',\r
              border: 'none',\r
              borderRadius: 'var(--radius-md)',\r
              cursor: 'pointer',\r
              marginBottom: 'var(--space-4)',\r
            }}\r
          >\r
            {showModal ? 'Hide' : 'Show'} Modal\r
          </button>\r
\r
          <Modal isOpen={showModal} onClose={() => setShowModal(false)} />\r
\r
          <pre style={{ marginTop: 'var(--space-4)' }}>\r
            <code>{\`function Modal({ isOpen, onClose }) {\r
  // Return null if not open - renders nothing\r
  if (!isOpen) return null;\r
\r
  return (\r
    <div className="modal">\r
      <div className="modal-content">\r
        <button onClick={onClose}>Close</button>\r
      </div>\r
    </div>\r
  );\r
}\`}</code>\r
          </pre>\r
        </div>\r
      </section>\r
\r
      {/* Best Practices */}\r
      <section style={{ marginBottom: 'var(--space-8)' }}>\r
        <h2>Best Practices</h2>\r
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
          <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>\r
            Do's and Don'ts\r
          </h3>\r
          <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Use <code>&&</code> for simple show/hide\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Use ternary for two alternatives\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Use switch/case for multiple conditions\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Avoid deeply nested ternaries (hard to read)\r
            </li>\r
            <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
              Don't use <code>&&</code> with numbers (0 will render!)\r
            </li>\r
            <li style={{ color: 'white' }}>\r
              Extract complex conditions into separate components\r
            </li>\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* Key Takeaways */}\r
      <section>\r
        <h2>Key Takeaways</h2>\r
        <ul>\r
          <li>\r
            Use <code>if-else</code> statements before return for complex logic\r
          </li>\r
          <li>\r
            Use ternary operator <code>? :</code> for inline two-way conditions\r
          </li>\r
          <li>\r
            Use logical AND <code>&&</code> for simple show/hide (one condition)\r
          </li>\r
          <li>\r
            Use <code>switch</code> statements or object mapping for multiple conditions\r
          </li>\r
          <li>\r
            Return <code>null</code> to render nothing\r
          </li>\r
          <li>Keep conditional rendering simple and readable</li>\r
          <li>Extract complex conditions into separate components</li>\r
        </ul>\r
      </section>\r
      </div>\r
    </LessonLayout>\r
  )\r
}\r
\r
// Helper components used in examples\r
\r
function LoginStatus({ isLoggedIn }: { isLoggedIn: boolean }) {\r
  if (isLoggedIn) {\r
    return (\r
      <div\r
        style={{\r
          padding: 'var(--space-4)',\r
          background: 'var(--color-success)',\r
          color: 'white',\r
          borderRadius: 'var(--radius-md)',\r
        }}\r
      >\r
        <h3 style={{ color: 'white' }}>Welcome back!</h3>\r
        <p style={{ color: 'white' }}>You are logged in</p>\r
      </div>\r
    )\r
  } else {\r
    return (\r
      <div\r
        style={{\r
          padding: 'var(--space-4)',\r
          background: 'var(--bg-tertiary)',\r
          borderRadius: 'var(--radius-md)',\r
        }}\r
      >\r
        <h3>Please log in to continue</h3>\r
      </div>\r
    )\r
  }\r
}\r
\r
function LoadingStateDisplay({ state }: { state: 'idle' | 'loading' | 'success' | 'error' }) {\r
  switch (state) {\r
    case 'loading':\r
      return (\r
        <div\r
          style={{\r
            padding: 'var(--space-4)',\r
            background: 'var(--color-info)',\r
            color: 'white',\r
            borderRadius: 'var(--radius-md)',\r
            textAlign: 'center',\r
          }}\r
        >\r
          <p style={{ color: 'white' }}>Loading data...</p>\r
        </div>\r
      )\r
    case 'success':\r
      return (\r
        <div\r
          style={{\r
            padding: 'var(--space-4)',\r
            background: 'var(--color-success)',\r
            color: 'white',\r
            borderRadius: 'var(--radius-md)',\r
          }}\r
        >\r
          <p style={{ color: 'white' }}>Data loaded successfully!</p>\r
        </div>\r
      )\r
    case 'error':\r
      return (\r
        <div\r
          style={{\r
            padding: 'var(--space-4)',\r
            background: 'var(--color-error)',\r
            color: 'white',\r
            borderRadius: 'var(--radius-md)',\r
          }}\r
        >\r
          <p style={{ color: 'white' }}>Error loading data. Please try again.</p>\r
        </div>\r
      )\r
    default:\r
      return (\r
        <div\r
          style={{\r
            padding: 'var(--space-4)',\r
            background: 'var(--bg-tertiary)',\r
            borderRadius: 'var(--radius-md)',\r
          }}\r
        >\r
          <p style={{ color: 'var(--text-tertiary)' }}>Click the button to fetch data</p>\r
        </div>\r
      )\r
  }\r
}\r
\r
function Modal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {\r
  // Return null if modal is not open\r
  if (!isOpen) return null\r
\r
  return (\r
    <div\r
      style={{\r
        position: 'fixed',\r
        top: 0,\r
        left: 0,\r
        right: 0,\r
        bottom: 0,\r
        background: 'rgba(0, 0, 0, 0.5)',\r
        display: 'flex',\r
        alignItems: 'center',\r
        justifyContent: 'center',\r
        zIndex: 1000,\r
      }}\r
      onClick={onClose}\r
    >\r
      <div\r
        style={{\r
          background: 'var(--bg-primary)',\r
          padding: 'var(--space-8)',\r
          borderRadius: 'var(--radius-lg)',\r
          maxWidth: '500px',\r
          boxShadow: 'var(--shadow-xl)',\r
        }}\r
        onClick={(e) => e.stopPropagation()}\r
      >\r
        <h3 style={{ marginBottom: 'var(--space-4)' }}>Modal Dialog</h3>\r
        <p style={{ marginBottom: 'var(--space-6)' }}>\r
          This modal demonstrates conditional rendering with <code>return null</code>. When{' '}\r
          <code>isOpen</code> is false, the component returns null and renders nothing.\r
        </p>\r
        <button\r
          onClick={onClose}\r
          style={{\r
            padding: 'var(--space-3) var(--space-6)',\r
            background: 'var(--color-primary-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          Close Modal\r
        </button>\r
      </div>\r
    </div>\r
  )\r
}\r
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
`}],entryFile:"App.tsx",height:400}];function L(){const[n,s]=a.useState(!1),[e,i]=a.useState("guest"),[t,u]=a.useState([]),[d,c]=a.useState(!1),[o,l]=a.useState("idle"),p=()=>{u([...t,`Notification ${t.length+1}`])},g=()=>{l("loading"),setTimeout(()=>{l(Math.random()>.3?"success":"error")},2e3)};return r.jsx(v,{title:"Conditional Rendering",playgroundVariants:b,sourceCode:y,children:r.jsxs("div",{children:[r.jsx("p",{children:"In React, you can render different UI based on conditions. There are several patterns for conditional rendering, each with its own use case."}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Pattern 1: If-Else with Variables"}),r.jsx("p",{children:"Use regular JavaScript if-else statements before the return to decide what to render."}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Login Status:"}),r.jsx("button",{onClick:()=>s(!n),style:{padding:"var(--space-3) var(--space-6)",background:n?"var(--color-error)":"var(--color-success)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:n?"Logout":"Login"}),r.jsx(f,{isLoggedIn:n}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`function LoginStatus({ isLoggedIn }: { isLoggedIn: boolean }) {
  // Use if-else before return
  if (isLoggedIn) {
    return <h3>Welcome back!</h3>;
  } else {
    return <h3>Please log in to continue</h3>;
  }
}`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Pattern 2: Ternary Operator (? :)"}),r.jsx("p",{children:"The most common pattern for inline conditional rendering. Use when you have two alternatives."}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"User Role:"}),r.jsxs("div",{style:{display:"flex",gap:"var(--space-2)",marginBottom:"var(--space-4)"},children:[r.jsx("button",{onClick:()=>i("guest"),style:{padding:"var(--space-2) var(--space-4)",background:e==="guest"?"var(--color-primary-500)":"var(--bg-tertiary)",color:e==="guest"?"white":"var(--text-primary)",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Guest"}),r.jsx("button",{onClick:()=>i("user"),style:{padding:"var(--space-2) var(--space-4)",background:e==="user"?"var(--color-primary-500)":"var(--bg-tertiary)",color:e==="user"?"white":"var(--text-primary)",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"User"}),r.jsx("button",{onClick:()=>i("admin"),style:{padding:"var(--space-2) var(--space-4)",background:e==="admin"?"var(--color-primary-500)":"var(--bg-tertiary)",color:e==="admin"?"white":"var(--text-primary)",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Admin"})]}),r.jsx("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:e==="admin"?r.jsx("p",{style:{color:"var(--color-accent-600)",fontWeight:"bold"},children:"Admin Dashboard Access"}):r.jsx("p",{style:{color:"var(--text-secondary)"},children:"Limited Access"})}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`// Ternary operator: condition ? true : false
{userRole === 'admin' ? (
  <p>Admin Dashboard Access</p>
) : (
  <p>Limited Access</p>
)}`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Pattern 3: Logical AND (&&)"}),r.jsxs("p",{children:["Use ",r.jsx("code",{children:"&&"})," when you only want to render something if a condition is true (no else case)."]}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Notifications:"}),r.jsx("button",{onClick:p,style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:"Add Notification"}),t.length>0&&r.jsxs("div",{style:{background:"var(--color-warning)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-md)",marginBottom:"var(--space-4)"},children:[r.jsxs("p",{style:{fontWeight:"bold",marginBottom:"var(--space-2)"},children:["You have ",t.length," notification(s)!"]}),r.jsx("ul",{style:{paddingLeft:"var(--space-6)"},children:t.map((h,m)=>r.jsx("li",{style:{color:"white"},children:h},m))})]}),t.length===0&&r.jsx("p",{style:{color:"var(--text-tertiary)"},children:"No notifications"}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`// Only renders if condition is true
{notifications.length > 0 && (
  <div>
    You have {notifications.length} notifications!
  </div>
)}

// Common pattern for empty states
{notifications.length === 0 && (
  <p>No notifications</p>
)}`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Pattern 4: Switch/Case for Multiple Conditions"}),r.jsx("p",{children:"When you have multiple conditions, use a switch statement or object mapping."}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Loading States:"}),r.jsx("button",{onClick:g,disabled:o==="loading",style:{padding:"var(--space-3) var(--space-6)",background:o==="loading"?"var(--color-gray-400)":"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:o==="loading"?"not-allowed":"pointer",marginBottom:"var(--space-4)"},children:o==="loading"?"Loading...":"Fetch Data"}),r.jsx(x,{state:o}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`function LoadingStateDisplay({ state }) {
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
}`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Pattern 5: Return null to Render Nothing"}),r.jsxs("p",{children:["Components can return ",r.jsx("code",{children:"null"})," to render nothing. This is useful for conditional components."]}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Modal Example:"}),r.jsxs("button",{onClick:()=>c(!d),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",marginBottom:"var(--space-4)"},children:[d?"Hide":"Show"," Modal"]}),r.jsx(w,{isOpen:d,onClose:()=>c(!1)}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`function Modal({ isOpen, onClose }) {
  // Return null if not open - renders nothing
  if (!isOpen) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Best Practices"}),r.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Do's and Don'ts"}),r.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:["Use ",r.jsx("code",{children:"&&"})," for simple show/hide"]}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Use ternary for two alternatives"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Use switch/case for multiple conditions"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Avoid deeply nested ternaries (hard to read)"}),r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:["Don't use ",r.jsx("code",{children:"&&"})," with numbers (0 will render!)"]}),r.jsx("li",{style:{color:"white"},children:"Extract complex conditions into separate components"})]})]})]}),r.jsxs("section",{children:[r.jsx("h2",{children:"Key Takeaways"}),r.jsxs("ul",{children:[r.jsxs("li",{children:["Use ",r.jsx("code",{children:"if-else"})," statements before return for complex logic"]}),r.jsxs("li",{children:["Use ternary operator ",r.jsx("code",{children:"? :"})," for inline two-way conditions"]}),r.jsxs("li",{children:["Use logical AND ",r.jsx("code",{children:"&&"})," for simple show/hide (one condition)"]}),r.jsxs("li",{children:["Use ",r.jsx("code",{children:"switch"})," statements or object mapping for multiple conditions"]}),r.jsxs("li",{children:["Return ",r.jsx("code",{children:"null"})," to render nothing"]}),r.jsx("li",{children:"Keep conditional rendering simple and readable"}),r.jsx("li",{children:"Extract complex conditions into separate components"})]})]})]})})}function f({isLoggedIn:n}){return n?r.jsxs("div",{style:{padding:"var(--space-4)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:[r.jsx("h3",{style:{color:"white"},children:"Welcome back!"}),r.jsx("p",{style:{color:"white"},children:"You are logged in"})]}):r.jsx("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:r.jsx("h3",{children:"Please log in to continue"})})}function x({state:n}){switch(n){case"loading":return r.jsx("div",{style:{padding:"var(--space-4)",background:"var(--color-info)",color:"white",borderRadius:"var(--radius-md)",textAlign:"center"},children:r.jsx("p",{style:{color:"white"},children:"Loading data..."})});case"success":return r.jsx("div",{style:{padding:"var(--space-4)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:r.jsx("p",{style:{color:"white"},children:"Data loaded successfully!"})});case"error":return r.jsx("div",{style:{padding:"var(--space-4)",background:"var(--color-error)",color:"white",borderRadius:"var(--radius-md)"},children:r.jsx("p",{style:{color:"white"},children:"Error loading data. Please try again."})});default:return r.jsx("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:r.jsx("p",{style:{color:"var(--text-tertiary)"},children:"Click the button to fetch data"})})}}function w({isOpen:n,onClose:s}){return n?r.jsx("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0, 0, 0, 0.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3},onClick:s,children:r.jsxs("div",{style:{background:"var(--bg-primary)",padding:"var(--space-8)",borderRadius:"var(--radius-lg)",maxWidth:"500px",boxShadow:"var(--shadow-xl)"},onClick:e=>e.stopPropagation(),children:[r.jsx("h3",{style:{marginBottom:"var(--space-4)"},children:"Modal Dialog"}),r.jsxs("p",{style:{marginBottom:"var(--space-6)"},children:["This modal demonstrates conditional rendering with ",r.jsx("code",{children:"return null"}),". When"," ",r.jsx("code",{children:"isOpen"})," is false, the component returns null and renders nothing."]}),r.jsx("button",{onClick:s,style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Close Modal"})]})}):null}export{L as default,b as playgroundVariants};
//# sourceMappingURL=ConditionalRendering-C1UudFRr.js.map
