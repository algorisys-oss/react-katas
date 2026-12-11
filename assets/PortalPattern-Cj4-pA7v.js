import{j as r,r as t,a}from"./react-vendor-olMRkPl8.js";import{L as s}from"./lesson-layout-NT7USJ6a.js";import{D as d}from"./diagram-k6dL6BqA.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";function l(){return r.jsxs(d,{title:"Portal — React tree stays, DOM tree diverges",caption:"<Modal> is still a child of <Page> in the React tree (so context, refs, event bubbling all behave normally), but its DOM node is mounted under document.body — escaping the parent's overflow:hidden clipping.",viewBox:"0 0 720 320",children:[r.jsx("text",{x:"30",y:"40",className:"label-muted",children:"REACT TREE"}),r.jsx("rect",{x:"30",y:"60",width:"280",height:"220",rx:"10",className:"box"}),r.jsx("text",{x:"46",y:"84",className:"label",children:"<App>"}),r.jsx("rect",{x:"50",y:"98",width:"240",height:"170",rx:"6",className:"box"}),r.jsx("text",{x:"66",y:"120",className:"label",children:"<Page>"}),r.jsx("rect",{x:"70",y:"134",width:"200",height:"120",rx:"6",className:"box-muted"}),r.jsxs("text",{x:"86",y:"156",className:"label",children:["<Card>"," ",r.jsx("tspan",{className:"label-mono",children:"overflow: hidden"})]}),r.jsx("rect",{x:"90",y:"172",width:"160",height:"68",rx:"6",className:"box-accent"}),r.jsx("text",{x:"108",y:"196",className:"label",children:"<Modal />"}),r.jsx("text",{x:"108",y:"216",className:"label-mono",children:"createPortal()"}),r.jsx("text",{x:"108",y:"232",className:"label-mono",children:"children pass-through"}),r.jsx("path",{d:"M 250 206 C 360 206, 380 206, 410 80",className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"}),r.jsx("text",{x:"410",y:"40",className:"label-muted",children:"DOM TREE"}),r.jsx("rect",{x:"410",y:"60",width:"280",height:"220",rx:"10",className:"box"}),r.jsx("text",{x:"426",y:"84",className:"label",children:"<body>"}),r.jsx("rect",{x:"430",y:"98",width:"240",height:"100",rx:"6",className:"box"}),r.jsx("text",{x:"446",y:"120",className:"label-mono",children:'<div id="root">'}),r.jsx("text",{x:"446",y:"138",className:"label-mono",children:"  App / Page / Card …"}),r.jsx("text",{x:"446",y:"156",className:"label-mono",children:"  (no Modal here)"}),r.jsx("text",{x:"446",y:"186",className:"label-mono",children:"</div>"}),r.jsx("rect",{x:"430",y:"208",width:"240",height:"60",rx:"6",className:"box-accent"}),r.jsx("text",{x:"446",y:"230",className:"label-mono",children:"<div>"}),r.jsx("text",{x:"446",y:"248",className:"label",children:"  Modal renders here"}),r.jsx("text",{x:"446",y:"262",className:"label-mono",children:"</div>"}),r.jsx("text",{x:"360",y:"304",textAnchor:"middle",className:"label-muted",children:"Same component instance — different mount point"})]})}const c=`import { createPortal } from 'react-dom'\r
import { useState } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import { PortalDiagram } from '@components/diagrams'\r
\r
import sourceCode from './PortalPattern.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
  {\r
    id: 'clipped',\r
    label: 'Before — modal clipped by parent',\r
    description:\r
      "The modal is rendered inside a parent that has overflow:hidden (or transform/contain) — so the modal gets clipped, can't escape its container, and z-index doesn't help.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [open, setOpen] = useState(false)\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Modal trapped inside an overflow:hidden parent</h2>\r
            <p>The card below has overflow:hidden — see how the modal gets clipped.</p>\r
            <div style={{\r
                position: 'relative',\r
                overflow: 'hidden',\r
                border: '2px dashed var(--pg-card-border)',\r
                borderRadius: 8,\r
                padding: 16,\r
                height: 160,\r
                background: 'var(--pg-card)',\r
            }}>\r
                <button onClick={() => setOpen(true)}>Open modal</button>\r
                {open && (\r
                    <div style={{\r
                        position: 'absolute',\r
                        inset: 0,\r
                        background: 'rgba(0,0,0,0.4)',\r
                        display: 'flex',\r
                        alignItems: 'center',\r
                        justifyContent: 'center',\r
                        zIndex: 999,\r
                    }}>\r
                        <div style={{ padding: 24, background: 'var(--pg-card)', color: 'var(--pg-card-text)', border: '1px solid var(--pg-card-border)', borderRadius: 6, minWidth: 220 }}>\r
                            <p>I'm clipped to my parent.</p>\r
                            <button onClick={() => setOpen(false)}>Close</button>\r
                        </div>\r
                    </div>\r
                )}\r
            </div>\r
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
    id: 'portal',\r
    label: 'After — createPortal',\r
    description:\r
      'createPortal renders the modal into document.body, escaping the overflow:hidden context. React still treats it as a child for events and context, but the DOM tree is detached.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState } from 'react'\r
import { createPortal } from 'react-dom'\r
\r
export default function App() {\r
    const [open, setOpen] = useState(false)\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Modal escapes via portal</h2>\r
            <div style={{\r
                position: 'relative',\r
                overflow: 'hidden',\r
                border: '2px dashed var(--pg-card-border)',\r
                borderRadius: 8,\r
                padding: 16,\r
                height: 160,\r
                background: 'var(--pg-card)',\r
            }}>\r
                <button onClick={() => setOpen(true)}>Open modal</button>\r
                {open && createPortal(\r
                    <div style={{\r
                        position: 'fixed',\r
                        inset: 0,\r
                        background: 'rgba(0,0,0,0.4)',\r
                        display: 'flex',\r
                        alignItems: 'center',\r
                        justifyContent: 'center',\r
                        zIndex: 999,\r
                    }}>\r
                        <div style={{ padding: 24, background: 'var(--pg-card)', color: 'var(--pg-card-text)', border: '1px solid var(--pg-card-border)', borderRadius: 6, minWidth: 220 }}>\r
                            <p>I'm rendered into document.body!</p>\r
                            <button onClick={() => setOpen(false)}>Close</button>\r
                        </div>\r
                    </div>,\r
                    document.body\r
                )}\r
            </div>\r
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
    label: 'Original demo',\r
    description: "The kata's original portal demo with multiple uses.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState } from 'react'\r
import { createPortal } from 'react-dom'\r
\r
function Modal({ onClose }: { onClose: () => void }) {\r
    return createPortal(\r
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
                    background: 'var(--pg-card)',\r
                    padding: 24,\r
                    borderRadius: 8,\r
                    maxWidth: 400,\r
                    width: '90%',\r
                }}\r
                onClick={(e) => e.stopPropagation()}\r
            >\r
                <h2 style={{ marginTop: 0 }}>Modal Dialog</h2>\r
                <p>This modal is rendered using <code>createPortal</code>!</p>\r
                <p style={{ color: 'var(--pg-muted)', fontSize: 14 }}>\r
                    It is rendered at the document body, outside the normal component hierarchy.\r
                    Click the overlay or the button below to close.\r
                </p>\r
                <button\r
                    onClick={onClose}\r
                    style={{\r
                        padding: '8px 16px',\r
                        background: '#3b82f6',\r
                        color: 'white',\r
                        border: 'none',\r
                        borderRadius: 6,\r
                        cursor: 'pointer',\r
                    }}\r
                >\r
                    Close\r
                </button>\r
            </div>\r
        </div>,\r
        document.body\r
    )\r
}\r
\r
export default function App() {\r
    const [showModal, setShowModal] = useState(false)\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Portal Pattern: Modal</h2>\r
            <p>Click the button to open a modal rendered via <code>createPortal</code>.</p>\r
            <div style={{ overflow: 'hidden', border: '2px dashed #d1d5db', padding: 16, borderRadius: 8 }}>\r
                <p style={{ color: 'var(--pg-muted)', fontSize: 14 }}>\r
                    This container has <code>overflow: hidden</code>, but the modal escapes it using a portal.\r
                </p>\r
                <button\r
                    onClick={() => setShowModal(true)}\r
                    style={{\r
                        padding: '8px 24px',\r
                        background: '#3b82f6',\r
                        color: 'white',\r
                        border: 'none',\r
                        borderRadius: 6,\r
                        cursor: 'pointer',\r
                        fontSize: 14,\r
                    }}\r
                >\r
                    Open Modal\r
                </button>\r
            </div>\r
            {showModal && <Modal onClose={() => setShowModal(false)} />}\r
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
export default function PortalPattern() {\r
  const [showModal, setShowModal] = useState(false)\r
  const [showTooltip, setShowTooltip] = useState(false)\r
\r
  return (\r
    <LessonLayout title="Portal Pattern" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <div>\r
        <p>\r
          Portals provide a way to render children into a DOM node that exists outside the parent\r
          component's DOM hierarchy. Perfect for modals, tooltips, and dropdowns!\r
        </p>\r
\r
        <PortalDiagram />\r
\r
        {/* Section 1: What are Portals */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>What are Portals?</h2>\r
          <p>\r
            Portals let you render a component's children into a different part of the DOM tree.\r
          </p>\r
\r
          <pre>\r
            <code>{\`import { createPortal } from 'react-dom';\r
\r
      function Modal({ children }) {\r
      return createPortal(\r
          children,\r
          document.getElementById('modal-root')\r
      );\r
      }\`}</code>\r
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Why Use Portals?</h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Escape parent's overflow: hidden\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Escape parent's z-index stacking\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Render modals at document root\r
              </li>\r
              <li style={{ color: 'white' }}>Better accessibility for overlays</li>\r
            </ul>\r
          </div>\r
        </section>\r
\r
        {/* Section 2: Modal Example */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Example: Modal Dialog</h2>\r
\r
          <div\r
            style={{\r
              background: 'var(--bg-secondary)',\r
              padding: 'var(--space-6)',\r
              borderRadius: 'var(--radius-lg)',\r
              marginTop: 'var(--space-4)',\r
            }}\r
          >\r
            <h3>Interactive Modal:</h3>\r
            <button\r
              onClick={() => setShowModal(true)}\r
              style={{\r
                padding: 'var(--space-3) var(--space-6)',\r
                background: 'var(--color-primary-500)',\r
                color: 'white',\r
                border: 'none',\r
                borderRadius: 'var(--radius-md)',\r
                cursor: 'pointer',\r
              }}\r
            >\r
              Open Modal\r
            </button>\r
\r
            {showModal && <Modal onClose={() => setShowModal(false)} />}\r
\r
            <pre style={{ marginTop: 'var(--space-4)' }}>\r
              <code>{\`function Modal({ onClose, children }) {\r
      return createPortal(\r
          <div className="modal-overlay" onClick={onClose}>\r
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>\r
              {children}\r
              <button onClick={onClose}>Close</button>\r
          </div>\r
          </div>,\r
          document.body\r
      );\r
      }\`}</code>\r
            </pre>\r
          </div>\r
        </section>\r
\r
        {/* Section 3: Event Bubbling */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Event Bubbling with Portals</h2>\r
          <p>\r
            Even though portals render outside the parent DOM, events still bubble up through the\r
            React tree!\r
          </p>\r
\r
          <pre>\r
            <code>{\`function Parent() {\r
      const handleClick = () => {\r
          console.log('Clicked in portal!');\r
      };\r
\r
      return (\r
          <div onClick={handleClick}>\r
          <Portal>\r
              <button>Click me</button>\r
              {/* Click bubbles to Parent! */}\r
          </Portal>\r
          </div>\r
      );\r
      }\`}</code>\r
          </pre>\r
        </section>\r
\r
        {/* Section 4: Common Use Cases */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Common Use Cases</h2>\r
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Perfect For:</h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <strong>Modals/Dialogs</strong> - Overlay entire page\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <strong>Tooltips</strong> - Escape overflow constraints\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <strong>Dropdowns</strong> - Render above other content\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                <strong>Toast notifications</strong> - Fixed positioning\r
              </li>\r
              <li style={{ color: 'white' }}>\r
                <strong>Context menus</strong> - Absolute positioning\r
              </li>\r
            </ul>\r
          </div>\r
        </section>\r
\r
        {/* Section 5: Tooltip Example */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Example: Tooltip</h2>\r
\r
          <div\r
            style={{\r
              background: 'var(--bg-secondary)',\r
              padding: 'var(--space-6)',\r
              borderRadius: 'var(--radius-lg)',\r
              marginTop: 'var(--space-4)',\r
            }}\r
          >\r
            <button\r
              onMouseEnter={() => setShowTooltip(true)}\r
              onMouseLeave={() => setShowTooltip(false)}\r
              style={{\r
                padding: 'var(--space-3) var(--space-6)',\r
                background: 'var(--color-accent-500)',\r
                color: 'white',\r
                border: 'none',\r
                borderRadius: 'var(--radius-md)',\r
                cursor: 'pointer',\r
              }}\r
            >\r
              Hover for Tooltip\r
            </button>\r
\r
            {showTooltip && (\r
              <Tooltip>\r
                This is a tooltip rendered via portal!\r
              </Tooltip>\r
            )}\r
          </div>\r
        </section>\r
\r
        {/* Key Takeaways */}\r
        <section>\r
          <h2>Key Takeaways</h2>\r
          <ul>\r
            <li>\r
              Portals render children outside parent DOM hierarchy\r
            </li>\r
            <li>\r
              Use <code>createPortal(children, domNode)</code>\r
            </li>\r
            <li>Perfect for modals, tooltips, and overlays</li>\r
            <li>Events still bubble through React tree</li>\r
            <li>Escape parent's CSS constraints (overflow, z-index)</li>\r
            <li>Improves accessibility for overlay components</li>\r
          </ul>\r
        </section>\r
      </div>\r
    </LessonLayout>\r
  )\r
}\r
\r
// Modal component using portal\r
function Modal({ onClose }: { onClose: () => void }) {\r
  return createPortal(\r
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
          background: 'var(--pg-card)',\r
          padding: 'var(--space-6)',\r
          borderRadius: 'var(--radius-lg)',\r
          maxWidth: '500px',\r
          width: '90%',\r
        }}\r
        onClick={(e) => e.stopPropagation()}\r
      >\r
        <h2>Modal Dialog</h2>\r
        <p>This modal is rendered using a portal!</p>\r
        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>\r
          It's rendered at the document root, outside the normal component hierarchy.\r
        </p>\r
        <button\r
          onClick={onClose}\r
          style={{\r
            marginTop: 'var(--space-4)',\r
            padding: 'var(--space-2) var(--space-4)',\r
            background: 'var(--color-primary-500)',\r
            color: 'white',\r
            border: 'none',\r
            borderRadius: 'var(--radius-md)',\r
            cursor: 'pointer',\r
          }}\r
        >\r
          Close\r
        </button>\r
      </div>\r
    </div>,\r
    document.body\r
  )\r
}\r
\r
// Tooltip component using portal\r
function Tooltip({ children }: { children: React.ReactNode }) {\r
  return createPortal(\r
    <div\r
      style={{\r
        position: 'fixed',\r
        top: '50%',\r
        left: '50%',\r
        transform: 'translate(-50%, -50%)',\r
        background: 'var(--color-gray-800)',\r
        color: 'white',\r
        padding: 'var(--space-3)',\r
        borderRadius: 'var(--radius-md)',\r
        fontSize: 'var(--font-size-sm)',\r
        zIndex: 1000,\r
        pointerEvents: 'none',\r
      }}\r
    >\r
      {children}\r
    </div>,\r
    document.body\r
  )\r
}\r
`,p=[{id:"clipped",label:"Before — modal clipped by parent",description:"The modal is rendered inside a parent that has overflow:hidden (or transform/contain) — so the modal gets clipped, can't escape its container, and z-index doesn't help.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [open, setOpen] = useState(false)

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Modal trapped inside an overflow:hidden parent</h2>
            <p>The card below has overflow:hidden — see how the modal gets clipped.</p>
            <div style={{
                position: 'relative',
                overflow: 'hidden',
                border: '2px dashed var(--pg-card-border)',
                borderRadius: 8,
                padding: 16,
                height: 160,
                background: 'var(--pg-card)',
            }}>
                <button onClick={() => setOpen(true)}>Open modal</button>
                {open && (
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'rgba(0,0,0,0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 999,
                    }}>
                        <div style={{ padding: 24, background: 'var(--pg-card)', color: 'var(--pg-card-text)', border: '1px solid var(--pg-card-border)', borderRadius: 6, minWidth: 220 }}>
                            <p>I'm clipped to my parent.</p>
                            <button onClick={() => setOpen(false)}>Close</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
`}],entryFile:"App.tsx",height:320},{id:"portal",label:"After — createPortal",description:"createPortal renders the modal into document.body, escaping the overflow:hidden context. React still treats it as a child for events and context, but the DOM tree is detached.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'
import { createPortal } from 'react-dom'

export default function App() {
    const [open, setOpen] = useState(false)

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Modal escapes via portal</h2>
            <div style={{
                position: 'relative',
                overflow: 'hidden',
                border: '2px dashed var(--pg-card-border)',
                borderRadius: 8,
                padding: 16,
                height: 160,
                background: 'var(--pg-card)',
            }}>
                <button onClick={() => setOpen(true)}>Open modal</button>
                {open && createPortal(
                    <div style={{
                        position: 'fixed',
                        inset: 0,
                        background: 'rgba(0,0,0,0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 999,
                    }}>
                        <div style={{ padding: 24, background: 'var(--pg-card)', color: 'var(--pg-card-text)', border: '1px solid var(--pg-card-border)', borderRadius: 6, minWidth: 220 }}>
                            <p>I'm rendered into document.body!</p>
                            <button onClick={() => setOpen(false)}>Close</button>
                        </div>
                    </div>,
                    document.body
                )}
            </div>
        </div>
    )
}
`}],entryFile:"App.tsx",height:320},{id:"rich",label:"Original demo",description:"The kata's original portal demo with multiple uses.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'
import { createPortal } from 'react-dom'

function Modal({ onClose }: { onClose: () => void }) {
    return createPortal(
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
                    background: 'var(--pg-card)',
                    padding: 24,
                    borderRadius: 8,
                    maxWidth: 400,
                    width: '90%',
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <h2 style={{ marginTop: 0 }}>Modal Dialog</h2>
                <p>This modal is rendered using <code>createPortal</code>!</p>
                <p style={{ color: 'var(--pg-muted)', fontSize: 14 }}>
                    It is rendered at the document body, outside the normal component hierarchy.
                    Click the overlay or the button below to close.
                </p>
                <button
                    onClick={onClose}
                    style={{
                        padding: '8px 16px',
                        background: '#3b82f6',
                        color: 'white',
                        border: 'none',
                        borderRadius: 6,
                        cursor: 'pointer',
                    }}
                >
                    Close
                </button>
            </div>
        </div>,
        document.body
    )
}

export default function App() {
    const [showModal, setShowModal] = useState(false)

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Portal Pattern: Modal</h2>
            <p>Click the button to open a modal rendered via <code>createPortal</code>.</p>
            <div style={{ overflow: 'hidden', border: '2px dashed #d1d5db', padding: 16, borderRadius: 8 }}>
                <p style={{ color: 'var(--pg-muted)', fontSize: 14 }}>
                    This container has <code>overflow: hidden</code>, but the modal escapes it using a portal.
                </p>
                <button
                    onClick={() => setShowModal(true)}
                    style={{
                        padding: '8px 24px',
                        background: '#3b82f6',
                        color: 'white',
                        border: 'none',
                        borderRadius: 6,
                        cursor: 'pointer',
                        fontSize: 14,
                    }}
                >
                    Open Modal
                </button>
            </div>
            {showModal && <Modal onClose={() => setShowModal(false)} />}
        </div>
    )
}
`}],entryFile:"App.tsx",height:400}];function y(){const[e,n]=t.useState(!1),[i,o]=t.useState(!1);return r.jsx(s,{title:"Portal Pattern",playgroundVariants:p,sourceCode:c,children:r.jsxs("div",{children:[r.jsx("p",{children:"Portals provide a way to render children into a DOM node that exists outside the parent component's DOM hierarchy. Perfect for modals, tooltips, and dropdowns!"}),r.jsx(l,{}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"What are Portals?"}),r.jsx("p",{children:"Portals let you render a component's children into a different part of the DOM tree."}),r.jsx("pre",{children:r.jsx("code",{children:`import { createPortal } from 'react-dom';

      function Modal({ children }) {
      return createPortal(
          children,
          document.getElementById('modal-root')
      );
      }`})}),r.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Why Use Portals?"}),r.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Escape parent's overflow: hidden"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Escape parent's z-index stacking"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Render modals at document root"}),r.jsx("li",{style:{color:"white"},children:"Better accessibility for overlays"})]})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Example: Modal Dialog"}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Interactive Modal:"}),r.jsx("button",{onClick:()=>n(!0),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Open Modal"}),e&&r.jsx(h,{onClose:()=>n(!1)}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`function Modal({ onClose, children }) {
      return createPortal(
          <div className="modal-overlay" onClick={onClose}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              {children}
              <button onClick={onClose}>Close</button>
          </div>
          </div>,
          document.body
      );
      }`})})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Event Bubbling with Portals"}),r.jsx("p",{children:"Even though portals render outside the parent DOM, events still bubble up through the React tree!"}),r.jsx("pre",{children:r.jsx("code",{children:`function Parent() {
      const handleClick = () => {
          console.log('Clicked in portal!');
      };

      return (
          <div onClick={handleClick}>
          <Portal>
              <button>Click me</button>
              {/* Click bubbles to Parent! */}
          </Portal>
          </div>
      );
      }`})})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Common Use Cases"}),r.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Perfect For:"}),r.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Modals/Dialogs"})," - Overlay entire page"]}),r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Tooltips"})," - Escape overflow constraints"]}),r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Dropdowns"})," - Render above other content"]}),r.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[r.jsx("strong",{children:"Toast notifications"})," - Fixed positioning"]}),r.jsxs("li",{style:{color:"white"},children:[r.jsx("strong",{children:"Context menus"})," - Absolute positioning"]})]})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Example: Tooltip"}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("button",{onMouseEnter:()=>o(!0),onMouseLeave:()=>o(!1),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Hover for Tooltip"}),i&&r.jsx(u,{children:"This is a tooltip rendered via portal!"})]})]}),r.jsxs("section",{children:[r.jsx("h2",{children:"Key Takeaways"}),r.jsxs("ul",{children:[r.jsx("li",{children:"Portals render children outside parent DOM hierarchy"}),r.jsxs("li",{children:["Use ",r.jsx("code",{children:"createPortal(children, domNode)"})]}),r.jsx("li",{children:"Perfect for modals, tooltips, and overlays"}),r.jsx("li",{children:"Events still bubble through React tree"}),r.jsx("li",{children:"Escape parent's CSS constraints (overflow, z-index)"}),r.jsx("li",{children:"Improves accessibility for overlay components"})]})]})]})})}function h({onClose:e}){return a.createPortal(r.jsx("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0, 0, 0, 0.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3},onClick:e,children:r.jsxs("div",{style:{background:"var(--pg-card)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",maxWidth:"500px",width:"90%"},onClick:n=>n.stopPropagation(),children:[r.jsx("h2",{children:"Modal Dialog"}),r.jsx("p",{children:"This modal is rendered using a portal!"}),r.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"It's rendered at the document root, outside the normal component hierarchy."}),r.jsx("button",{onClick:e,style:{marginTop:"var(--space-4)",padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Close"})]})}),document.body)}function u({children:e}){return a.createPortal(r.jsx("div",{style:{position:"fixed",top:"50%",left:"50%",transform:"translate(-50%, -50%)",background:"var(--color-gray-800)",color:"white",padding:"var(--space-3)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-sm)",zIndex:1e3,pointerEvents:"none"},children:e}),document.body)}export{y as default,p as playgroundVariants};
//# sourceMappingURL=PortalPattern-Cj4-pA7v.js.map
