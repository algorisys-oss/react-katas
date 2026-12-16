import{j as e,r,a}from"./react-vendor-olMRkPl8.js";import{L as s}from"./lesson-layout-C1b7roRx.js";import{D as d}from"./diagram-D0Z9zeCF.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";function l(){return e.jsxs(d,{title:"Portal — React tree stays, DOM tree diverges",caption:"<Modal> is still a child of <Page> in the React tree (so context, refs, event bubbling all behave normally), but its DOM node is mounted under document.body — escaping the parent's overflow:hidden clipping.",viewBox:"0 0 720 320",children:[e.jsx("text",{x:"30",y:"40",className:"label-muted",children:"REACT TREE"}),e.jsx("rect",{x:"30",y:"60",width:"280",height:"220",rx:"10",className:"box"}),e.jsx("text",{x:"46",y:"84",className:"label",children:"<App>"}),e.jsx("rect",{x:"50",y:"98",width:"240",height:"170",rx:"6",className:"box"}),e.jsx("text",{x:"66",y:"120",className:"label",children:"<Page>"}),e.jsx("rect",{x:"70",y:"134",width:"200",height:"120",rx:"6",className:"box-muted"}),e.jsxs("text",{x:"86",y:"156",className:"label",children:["<Card>"," ",e.jsx("tspan",{className:"label-mono",children:"overflow: hidden"})]}),e.jsx("rect",{x:"90",y:"172",width:"160",height:"68",rx:"6",className:"box-accent"}),e.jsx("text",{x:"108",y:"196",className:"label",children:"<Modal />"}),e.jsx("text",{x:"108",y:"216",className:"label-mono",children:"createPortal()"}),e.jsx("text",{x:"108",y:"232",className:"label-mono",children:"children pass-through"}),e.jsx("path",{d:"M 250 206 C 360 206, 380 206, 410 80",className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"}),e.jsx("text",{x:"410",y:"40",className:"label-muted",children:"DOM TREE"}),e.jsx("rect",{x:"410",y:"60",width:"280",height:"220",rx:"10",className:"box"}),e.jsx("text",{x:"426",y:"84",className:"label",children:"<body>"}),e.jsx("rect",{x:"430",y:"98",width:"240",height:"100",rx:"6",className:"box"}),e.jsx("text",{x:"446",y:"120",className:"label-mono",children:'<div id="root">'}),e.jsx("text",{x:"446",y:"138",className:"label-mono",children:"  App / Page / Card …"}),e.jsx("text",{x:"446",y:"156",className:"label-mono",children:"  (no Modal here)"}),e.jsx("text",{x:"446",y:"186",className:"label-mono",children:"</div>"}),e.jsx("rect",{x:"430",y:"208",width:"240",height:"60",rx:"6",className:"box-accent"}),e.jsx("text",{x:"446",y:"230",className:"label-mono",children:"<div>"}),e.jsx("text",{x:"446",y:"248",className:"label",children:"  Modal renders here"}),e.jsx("text",{x:"446",y:"262",className:"label-mono",children:"</div>"}),e.jsx("text",{x:"360",y:"304",textAnchor:"middle",className:"label-muted",children:"Same component instance — different mount point"})]})}const c=`import { createPortal } from 'react-dom'
import { useState } from 'react'
import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundVariant } from '@components/playground'
import { PortalDiagram } from '@components/diagrams'

import sourceCode from './PortalPattern.tsx?raw'

export const playgroundVariants: PlaygroundVariant[] = [
  {
    id: 'clipped',
    label: 'Before — modal clipped by parent',
    description:
      "The modal is rendered inside a parent that has overflow:hidden (or transform/contain) — so the modal gets clipped, can't escape its container, and z-index doesn't help.",
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState } from 'react'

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
\`,
      },
    ],
    entryFile: 'App.tsx',
    height: 320,
  },
  {
    id: 'portal',
    label: 'After — createPortal',
    description:
      'createPortal renders the modal into document.body, escaping the overflow:hidden context. React still treats it as a child for events and context, but the DOM tree is detached.',
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState } from 'react'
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
\`,
      },
    ],
    entryFile: 'App.tsx',
    height: 320,
  },
  {
    id: 'rich',
    label: 'Original demo',
    description: "The kata's original portal demo with multiple uses.",
    files: [
      {
        name: 'App.tsx',
        language: 'tsx',
        code: \`import { useState } from 'react'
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
\`,
      },
    ],
    entryFile: 'App.tsx',
    height: 400,
  },
]

export default function PortalPattern() {
  const [showModal, setShowModal] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)

  return (
    <LessonLayout title="Portal Pattern" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>
      <div>
        <p>
          Portals provide a way to render children into a DOM node that exists outside the parent
          component's DOM hierarchy. Perfect for modals, tooltips, and dropdowns!
        </p>

        <PortalDiagram />

        {/* Section 1: What are Portals */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>What are Portals?</h2>
          <p>
            Portals let you render a component's children into a different part of the DOM tree.
          </p>

          <pre>
            <code>{\`import { createPortal } from 'react-dom';

      function Modal({ children }) {
      return createPortal(
          children,
          document.getElementById('modal-root')
      );
      }\`}</code>
          </pre>

          <div
            style={{
              background: 'var(--color-info)',
              color: 'white',
              padding: 'var(--space-4)',
              borderRadius: 'var(--radius-lg)',
              marginTop: 'var(--space-4)',
            }}
          >
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Why Use Portals?</h3>
            <ul style={{ paddingLeft: 'var(--space-6)' }}>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Escape parent's overflow: hidden
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Escape parent's z-index stacking
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                Render modals at document root
              </li>
              <li style={{ color: 'white' }}>Better accessibility for overlays</li>
            </ul>
          </div>
        </section>

        {/* Section 2: Modal Example */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>Example: Modal Dialog</h2>

          <div
            style={{
              background: 'var(--bg-secondary)',
              padding: 'var(--space-6)',
              borderRadius: 'var(--radius-lg)',
              marginTop: 'var(--space-4)',
            }}
          >
            <h3>Interactive Modal:</h3>
            <button
              onClick={() => setShowModal(true)}
              style={{
                padding: 'var(--space-3) var(--space-6)',
                background: 'var(--color-primary-500)',
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
              }}
            >
              Open Modal
            </button>

            {showModal && <Modal onClose={() => setShowModal(false)} />}

            <pre style={{ marginTop: 'var(--space-4)' }}>
              <code>{\`function Modal({ onClose, children }) {
      return createPortal(
          <div className="modal-overlay" onClick={onClose}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              {children}
              <button onClick={onClose}>Close</button>
          </div>
          </div>,
          document.body
      );
      }\`}</code>
            </pre>
          </div>
        </section>

        {/* Section 3: Event Bubbling */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>Event Bubbling with Portals</h2>
          <p>
            Even though portals render outside the parent DOM, events still bubble up through the
            React tree!
          </p>

          <pre>
            <code>{\`function Parent() {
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
      }\`}</code>
          </pre>
        </section>

        {/* Section 4: Common Use Cases */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>Common Use Cases</h2>

          <div
            style={{
              background: 'var(--color-success)',
              color: 'white',
              padding: 'var(--space-4)',
              borderRadius: 'var(--radius-lg)',
              marginTop: 'var(--space-4)',
            }}
          >
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Perfect For:</h3>
            <ul style={{ paddingLeft: 'var(--space-6)' }}>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                <strong>Modals/Dialogs</strong> - Overlay entire page
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                <strong>Tooltips</strong> - Escape overflow constraints
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                <strong>Dropdowns</strong> - Render above other content
              </li>
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>
                <strong>Toast notifications</strong> - Fixed positioning
              </li>
              <li style={{ color: 'white' }}>
                <strong>Context menus</strong> - Absolute positioning
              </li>
            </ul>
          </div>
        </section>

        {/* Section 5: Tooltip Example */}
        <section style={{ marginBottom: 'var(--space-8)' }}>
          <h2>Example: Tooltip</h2>

          <div
            style={{
              background: 'var(--bg-secondary)',
              padding: 'var(--space-6)',
              borderRadius: 'var(--radius-lg)',
              marginTop: 'var(--space-4)',
            }}
          >
            <button
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              style={{
                padding: 'var(--space-3) var(--space-6)',
                background: 'var(--color-accent-500)',
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
              }}
            >
              Hover for Tooltip
            </button>

            {showTooltip && (
              <Tooltip>
                This is a tooltip rendered via portal!
              </Tooltip>
            )}
          </div>
        </section>

        {/* Key Takeaways */}
        <section>
          <h2>Key Takeaways</h2>
          <ul>
            <li>
              Portals render children outside parent DOM hierarchy
            </li>
            <li>
              Use <code>createPortal(children, domNode)</code>
            </li>
            <li>Perfect for modals, tooltips, and overlays</li>
            <li>Events still bubble through React tree</li>
            <li>Escape parent's CSS constraints (overflow, z-index)</li>
            <li>Improves accessibility for overlay components</li>
          </ul>
        </section>
      </div>
    </LessonLayout>
  )
}

// Modal component using portal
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
          padding: 'var(--space-6)',
          borderRadius: 'var(--radius-lg)',
          maxWidth: '500px',
          width: '90%',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Modal Dialog</h2>
        <p>This modal is rendered using a portal!</p>
        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>
          It's rendered at the document root, outside the normal component hierarchy.
        </p>
        <button
          onClick={onClose}
          style={{
            marginTop: 'var(--space-4)',
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--color-primary-500)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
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

// Tooltip component using portal
function Tooltip({ children }: { children: React.ReactNode }) {
  return createPortal(
    <div
      style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        background: 'var(--color-gray-800)',
        color: 'white',
        padding: 'var(--space-3)',
        borderRadius: 'var(--radius-md)',
        fontSize: 'var(--font-size-sm)',
        zIndex: 1000,
        pointerEvents: 'none',
      }}
    >
      {children}
    </div>,
    document.body
  )
}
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
`}],entryFile:"App.tsx",height:400}];function y(){const[n,o]=r.useState(!1),[i,t]=r.useState(!1);return e.jsx(s,{title:"Portal Pattern",playgroundVariants:p,sourceCode:c,children:e.jsxs("div",{children:[e.jsx("p",{children:"Portals provide a way to render children into a DOM node that exists outside the parent component's DOM hierarchy. Perfect for modals, tooltips, and dropdowns!"}),e.jsx(l,{}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"What are Portals?"}),e.jsx("p",{children:"Portals let you render a component's children into a different part of the DOM tree."}),e.jsx("pre",{children:e.jsx("code",{children:`import { createPortal } from 'react-dom';

      function Modal({ children }) {
      return createPortal(
          children,
          document.getElementById('modal-root')
      );
      }`})}),e.jsxs("div",{style:{background:"var(--color-info)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Why Use Portals?"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Escape parent's overflow: hidden"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Escape parent's z-index stacking"}),e.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Render modals at document root"}),e.jsx("li",{style:{color:"white"},children:"Better accessibility for overlays"})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example: Modal Dialog"}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{children:"Interactive Modal:"}),e.jsx("button",{onClick:()=>o(!0),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Open Modal"}),n&&e.jsx(h,{onClose:()=>o(!1)}),e.jsx("pre",{style:{marginTop:"var(--space-4)"},children:e.jsx("code",{children:`function Modal({ onClose, children }) {
      return createPortal(
          <div className="modal-overlay" onClick={onClose}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              {children}
              <button onClick={onClose}>Close</button>
          </div>
          </div>,
          document.body
      );
      }`})})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Event Bubbling with Portals"}),e.jsx("p",{children:"Even though portals render outside the parent DOM, events still bubble up through the React tree!"}),e.jsx("pre",{children:e.jsx("code",{children:`function Parent() {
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
      }`})})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Common Use Cases"}),e.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Perfect For:"}),e.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Modals/Dialogs"})," - Overlay entire page"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Tooltips"})," - Escape overflow constraints"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Dropdowns"})," - Render above other content"]}),e.jsxs("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:[e.jsx("strong",{children:"Toast notifications"})," - Fixed positioning"]}),e.jsxs("li",{style:{color:"white"},children:[e.jsx("strong",{children:"Context menus"})," - Absolute positioning"]})]})]})]}),e.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[e.jsx("h2",{children:"Example: Tooltip"}),e.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[e.jsx("button",{onMouseEnter:()=>t(!0),onMouseLeave:()=>t(!1),style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-accent-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Hover for Tooltip"}),i&&e.jsx(u,{children:"This is a tooltip rendered via portal!"})]})]}),e.jsxs("section",{children:[e.jsx("h2",{children:"Key Takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Portals render children outside parent DOM hierarchy"}),e.jsxs("li",{children:["Use ",e.jsx("code",{children:"createPortal(children, domNode)"})]}),e.jsx("li",{children:"Perfect for modals, tooltips, and overlays"}),e.jsx("li",{children:"Events still bubble through React tree"}),e.jsx("li",{children:"Escape parent's CSS constraints (overflow, z-index)"}),e.jsx("li",{children:"Improves accessibility for overlay components"})]})]})]})})}function h({onClose:n}){return a.createPortal(e.jsx("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0, 0, 0, 0.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3},onClick:n,children:e.jsxs("div",{style:{background:"var(--pg-card)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",maxWidth:"500px",width:"90%"},onClick:o=>o.stopPropagation(),children:[e.jsx("h2",{children:"Modal Dialog"}),e.jsx("p",{children:"This modal is rendered using a portal!"}),e.jsx("p",{style:{color:"var(--text-tertiary)",fontSize:"var(--font-size-sm)"},children:"It's rendered at the document root, outside the normal component hierarchy."}),e.jsx("button",{onClick:n,style:{marginTop:"var(--space-4)",padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Close"})]})}),document.body)}function u({children:n}){return a.createPortal(e.jsx("div",{style:{position:"fixed",top:"50%",left:"50%",transform:"translate(-50%, -50%)",background:"var(--color-gray-800)",color:"white",padding:"var(--space-3)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-sm)",zIndex:1e3,pointerEvents:"none"},children:n}),document.body)}export{y as default,p as playgroundVariants};
//# sourceMappingURL=PortalPattern-DgRjyTOe.js.map
