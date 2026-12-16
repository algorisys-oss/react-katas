import{j as t,r as e,a as f}from"./react-vendor-olMRkPl8.js";import{L as x}from"./lesson-layout-C1b7roRx.js";import"./playground-runtime-BRBIY9uN.js";import"./index-8HihAo3n.js";const m=`import React, { useState, createContext, useContext, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { LessonLayout } from '@components/lesson-layout'
import type { PlaygroundConfig } from '@components/playground'
import sourceCode from './ToastSystem.tsx?raw'

// --- Types ---
type ToastType = 'success' | 'error' | 'info' | 'warning'

interface Toast {
    id: number
    message: string
    type: ToastType
}

interface ToastContextValue {
    addToast: (message: string, type?: ToastType, duration?: number) => void
    removeToast: (id: number) => void
}

// --- Context ---
const ToastContext = createContext<ToastContextValue | null>(null)

// --- Components ---

// 1. ToastItem: The individual notification card
const ToastItem = ({ toast, onClose }: { toast: Toast; onClose: () => void }) => {
    useEffect(() => {
        // Animation effect could go here
        return () => { }
    }, [])

    const bgColors = {
        success: '#4caf50',
        error: '#f44336',
        info: '#2196f3',
        warning: '#ff9800',
    }

    return (
        <div style={{
            background: bgColors[toast.type],
            color: '#fff',
            padding: '12px 20px',
            borderRadius: '4px',
            marginTop: '10px',
            boxShadow: '0 3px 6px rgba(0,0,0,0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minWidth: '250px',
            animation: 'slideIn 0.3s ease-out forwards',
            position: 'relative',
        }}>
            <span>{toast.message}</span>
            <button
                onClick={onClose}
                style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'white',
                    marginLeft: '15px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: 'bold'
                }}
            >
                ×
            </button>
            <style>{\`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      \`}</style>
        </div>
    )
}

// 2. ToastContainer: Renders the lists of toasts (using Portal)
// We use a Portal so the stacking context is at the body level, ensuring it's always on top.
const ToastContainer = ({ toasts, removeToast }: { toasts: Toast[]; removeToast: (id: number) => void }) => {
    return createPortal(
        <div style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
        }}>
            {toasts.map(toast => (
                <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
            ))}
        </div>,
        document.body
    )
}

// 3. Provider: Manages state
let idCounter = 0

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
    const [toasts, setToasts] = useState<Toast[]>([])

    const removeToast = useCallback((id: number) => {
        setToasts(prev => prev.filter(t => t.id !== id))
    }, [])

    const addToast = useCallback((message: string, type: ToastType = 'info', duration = 3000) => {
        const id = ++idCounter
        setToasts(prev => [...prev, { id, message, type }])

        if (duration) {
            setTimeout(() => {
                removeToast(id)
            }, duration)
        }
    }, [removeToast])

    return (
        <ToastContext.Provider value={{ addToast, removeToast }}>
            {children}
            <ToastContainer toasts={toasts} removeToast={removeToast} />
        </ToastContext.Provider>
    )
}

// --- Hook ---
export const useToast = () => {
    const context = useContext(ToastContext)
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider')
    }
    return context
}

// --- Demo Component ---
const ToastDemo = () => {
    const { addToast } = useToast()

    return (
        <div>
            <h3>Try it out</h3>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button onClick={() => addToast('Success! Operation completed.', 'success')} style={{ padding: '8px 16px', background: '#4caf50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Show Success
                </button>
                <button onClick={() => addToast('Error! Something went wrong.', 'error')} style={{ padding: '8px 16px', background: '#f44336', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Show Error
                </button>
                <button onClick={() => addToast('Did you know? React Portals are cool.', 'info', 5000)} style={{ padding: '8px 16px', background: '#2196f3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Show Info (5s)
                </button>
                <button onClick={() => addToast('Warning! Check your input.', 'warning')} style={{ padding: '8px 16px', background: '#ff9800', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Show Warning
                </button>
            </div>
        </div>
    )
}

// --- Playground Config ---
export const playgroundConfig: PlaygroundConfig = {
    files: [
        {
            name: 'App.tsx',
            language: 'tsx',
            code: \`import { useState } from 'react'
import { ToastProvider, useToast } from './ToastProvider'

function ToastDemo() {
    const { addToast } = useToast()

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Toast / Notification System</h2>
            <p>Click the buttons to trigger toast notifications.</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
                <button
                    onClick={() => addToast('Success! Operation completed.', 'success')}
                    style={{ padding: '8px 16px', background: '#4caf50', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
                >
                    Success
                </button>
                <button
                    onClick={() => addToast('Error! Something went wrong.', 'error')}
                    style={{ padding: '8px 16px', background: '#f44336', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
                >
                    Error
                </button>
                <button
                    onClick={() => addToast('Did you know? Portals are cool.', 'info', 5000)}
                    style={{ padding: '8px 16px', background: '#2196f3', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
                >
                    Info (5s)
                </button>
                <button
                    onClick={() => addToast('Warning! Check your input.', 'warning')}
                    style={{ padding: '8px 16px', background: '#ff9800', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
                >
                    Warning
                </button>
            </div>
        </div>
    )
}

export default function App() {
    return (
        <ToastProvider>
            <ToastDemo />
        </ToastProvider>
    )
}
\`,
        },
        {
            name: 'ToastProvider.tsx',
            language: 'tsx',
            code: \`import { useState, createContext, useContext, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'

type ToastType = 'success' | 'error' | 'info' | 'warning'

interface Toast {
    id: number
    message: string
    type: ToastType
}

interface ToastContextValue {
    addToast: (message: string, type?: ToastType, duration?: number) => void
    removeToast: (id: number) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const bgColors: Record<ToastType, string> = {
    success: '#4caf50',
    error: '#f44336',
    info: '#2196f3',
    warning: '#ff9800',
}

function ToastItem({ toast, onClose }: { toast: Toast; onClose: () => void }) {
    return (
        <div style={{
            background: bgColors[toast.type],
            color: '#fff',
            padding: '12px 20px',
            borderRadius: 4,
            marginTop: 10,
            boxShadow: '0 3px 6px rgba(0,0,0,0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minWidth: 250,
            animation: 'toastSlideIn 0.3s ease-out forwards',
        }}>
            <span>{toast.message}</span>
            <button
                onClick={onClose}
                style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'white',
                    marginLeft: 15,
                    cursor: 'pointer',
                    fontSize: 16,
                    fontWeight: 'bold',
                }}
            >
                x
            </button>
            <style>{\\\`
                @keyframes toastSlideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            \\\`}</style>
        </div>
    )
}

function ToastContainer({ toasts, removeToast }: { toasts: Toast[]; removeToast: (id: number) => void }) {
    return createPortal(
        <div style={{
            position: 'fixed',
            top: 20,
            right: 20,
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column' as const,
            alignItems: 'flex-end',
        }}>
            {toasts.map(toast => (
                <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
            ))}
        </div>,
        document.body
    )
}

let idCounter = 0

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([])

    const removeToast = useCallback((id: number) => {
        setToasts(prev => prev.filter(t => t.id !== id))
    }, [])

    const addToast = useCallback((message: string, type: ToastType = 'info', duration = 3000) => {
        const id = ++idCounter
        setToasts(prev => [...prev, { id, message, type }])
        if (duration) {
            setTimeout(() => removeToast(id), duration)
        }
    }, [removeToast])

    return (
        <ToastContext.Provider value={{ addToast, removeToast }}>
            {children}
            <ToastContainer toasts={toasts} removeToast={removeToast} />
        </ToastContext.Provider>
    )
}

export function useToast() {
    const context = useContext(ToastContext)
    if (!context) throw new Error('useToast must be used within a ToastProvider')
    return context
}
\`,
        },
    ],
    entryFile: 'App.tsx',
    height: 400,
}

// --- Main Lesson Component ---
export default function ToastSystem() {
    return (
        <ToastProvider>
            <LessonLayout title="Toast / Notification System" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>
                <p>
                    A modular notification system using <strong>Context</strong> for state and <strong>Portals</strong> for rendering.
                </p>
                <p>
                    This approach allows you to trigger toasts from anywhere in your component tree without worrying about layout stacking contexts (z-index issues),
                    as the toasts are rendered directly into the <code>document.body</code>.
                </p>

                <div style={{ padding: '20px', border: '1px solid var(--border-color)', borderRadius: '8px', background: 'var(--bg-secondary)', margin: '20px 0' }}>
                    <ToastDemo />
                </div>

                <div style={{ marginTop: 40, padding: 20, background: 'var(--bg-tertiary)', borderRadius: 8 }}>
                    <h3>Under the Hood: React Portal</h3>
                    <p>
                        The <code>ToastContainer</code> is rendered using <code>createPortal</code>. This logically keeps it in the React tree (so context works)
                        but physically renders it at the end of the DOM body.
                    </p>
                    <pre style={{ margin: 0 }}>{\`const ToastContainer = ({ toasts }) => {
  return createPortal(
    <div className="fixed-toast-container">
      {toasts.map(t => <ToastItem key={t.id} {...t} />)}
    </div>,
    document.body // Appended to <body>
  )
}\`}</pre>
                </div>
            </LessonLayout>
        </ToastProvider>
    )
}
`,u=e.createContext(null),T=({toast:o,onClose:r})=>{e.useEffect(()=>()=>{},[]);const n={success:"#4caf50",error:"#f44336",info:"#2196f3",warning:"#ff9800"};return t.jsxs("div",{style:{background:n[o.type],color:"#fff",padding:"12px 20px",borderRadius:"4px",marginTop:"10px",boxShadow:"0 3px 6px rgba(0,0,0,0.16)",display:"flex",alignItems:"center",justifyContent:"space-between",minWidth:"250px",animation:"slideIn 0.3s ease-out forwards",position:"relative"},children:[t.jsx("span",{children:o.message}),t.jsx("button",{onClick:r,style:{background:"transparent",border:"none",color:"white",marginLeft:"15px",cursor:"pointer",fontSize:"16px",fontWeight:"bold"},children:"×"}),t.jsx("style",{children:`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `})]})},g=({toasts:o,removeToast:r})=>f.createPortal(t.jsx("div",{style:{position:"fixed",top:"20px",right:"20px",zIndex:9999,display:"flex",flexDirection:"column",alignItems:"flex-end"},children:o.map(n=>t.jsx(T,{toast:n,onClose:()=>r(n.id)},n.id))}),document.body);let b=0;const y=({children:o})=>{const[r,n]=e.useState([]),s=e.useCallback(i=>{n(d=>d.filter(a=>a.id!==i))},[]),l=e.useCallback((i,d="info",a=3e3)=>{const c=++b;n(p=>[...p,{id:c,message:i,type:d}]),a&&setTimeout(()=>{s(c)},a)},[s]);return t.jsxs(u.Provider,{value:{addToast:l,removeToast:s},children:[o,t.jsx(g,{toasts:r,removeToast:s})]})},h=()=>{const o=e.useContext(u);if(!o)throw new Error("useToast must be used within a ToastProvider");return o},v=()=>{const{addToast:o}=h();return t.jsxs("div",{children:[t.jsx("h3",{children:"Try it out"}),t.jsxs("div",{style:{display:"flex",gap:"10px",flexWrap:"wrap"},children:[t.jsx("button",{onClick:()=>o("Success! Operation completed.","success"),style:{padding:"8px 16px",background:"#4caf50",color:"white",border:"none",borderRadius:"4px",cursor:"pointer"},children:"Show Success"}),t.jsx("button",{onClick:()=>o("Error! Something went wrong.","error"),style:{padding:"8px 16px",background:"#f44336",color:"white",border:"none",borderRadius:"4px",cursor:"pointer"},children:"Show Error"}),t.jsx("button",{onClick:()=>o("Did you know? React Portals are cool.","info",5e3),style:{padding:"8px 16px",background:"#2196f3",color:"white",border:"none",borderRadius:"4px",cursor:"pointer"},children:"Show Info (5s)"}),t.jsx("button",{onClick:()=>o("Warning! Check your input.","warning"),style:{padding:"8px 16px",background:"#ff9800",color:"white",border:"none",borderRadius:"4px",cursor:"pointer"},children:"Show Warning"})]})]})},C={files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'
import { ToastProvider, useToast } from './ToastProvider'

function ToastDemo() {
    const { addToast } = useToast()

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Toast / Notification System</h2>
            <p>Click the buttons to trigger toast notifications.</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
                <button
                    onClick={() => addToast('Success! Operation completed.', 'success')}
                    style={{ padding: '8px 16px', background: '#4caf50', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
                >
                    Success
                </button>
                <button
                    onClick={() => addToast('Error! Something went wrong.', 'error')}
                    style={{ padding: '8px 16px', background: '#f44336', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
                >
                    Error
                </button>
                <button
                    onClick={() => addToast('Did you know? Portals are cool.', 'info', 5000)}
                    style={{ padding: '8px 16px', background: '#2196f3', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
                >
                    Info (5s)
                </button>
                <button
                    onClick={() => addToast('Warning! Check your input.', 'warning')}
                    style={{ padding: '8px 16px', background: '#ff9800', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
                >
                    Warning
                </button>
            </div>
        </div>
    )
}

export default function App() {
    return (
        <ToastProvider>
            <ToastDemo />
        </ToastProvider>
    )
}
`},{name:"ToastProvider.tsx",language:"tsx",code:`import { useState, createContext, useContext, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'

type ToastType = 'success' | 'error' | 'info' | 'warning'

interface Toast {
    id: number
    message: string
    type: ToastType
}

interface ToastContextValue {
    addToast: (message: string, type?: ToastType, duration?: number) => void
    removeToast: (id: number) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const bgColors: Record<ToastType, string> = {
    success: '#4caf50',
    error: '#f44336',
    info: '#2196f3',
    warning: '#ff9800',
}

function ToastItem({ toast, onClose }: { toast: Toast; onClose: () => void }) {
    return (
        <div style={{
            background: bgColors[toast.type],
            color: '#fff',
            padding: '12px 20px',
            borderRadius: 4,
            marginTop: 10,
            boxShadow: '0 3px 6px rgba(0,0,0,0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minWidth: 250,
            animation: 'toastSlideIn 0.3s ease-out forwards',
        }}>
            <span>{toast.message}</span>
            <button
                onClick={onClose}
                style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'white',
                    marginLeft: 15,
                    cursor: 'pointer',
                    fontSize: 16,
                    fontWeight: 'bold',
                }}
            >
                x
            </button>
            <style>{\`
                @keyframes toastSlideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            \`}</style>
        </div>
    )
}

function ToastContainer({ toasts, removeToast }: { toasts: Toast[]; removeToast: (id: number) => void }) {
    return createPortal(
        <div style={{
            position: 'fixed',
            top: 20,
            right: 20,
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column' as const,
            alignItems: 'flex-end',
        }}>
            {toasts.map(toast => (
                <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
            ))}
        </div>,
        document.body
    )
}

let idCounter = 0

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([])

    const removeToast = useCallback((id: number) => {
        setToasts(prev => prev.filter(t => t.id !== id))
    }, [])

    const addToast = useCallback((message: string, type: ToastType = 'info', duration = 3000) => {
        const id = ++idCounter
        setToasts(prev => [...prev, { id, message, type }])
        if (duration) {
            setTimeout(() => removeToast(id), duration)
        }
    }, [removeToast])

    return (
        <ToastContext.Provider value={{ addToast, removeToast }}>
            {children}
            <ToastContainer toasts={toasts} removeToast={removeToast} />
        </ToastContext.Provider>
    )
}

export function useToast() {
    const context = useContext(ToastContext)
    if (!context) throw new Error('useToast must be used within a ToastProvider')
    return context
}
`}],entryFile:"App.tsx",height:400};function R(){return t.jsx(y,{children:t.jsxs(x,{title:"Toast / Notification System",playgroundConfig:C,sourceCode:m,children:[t.jsxs("p",{children:["A modular notification system using ",t.jsx("strong",{children:"Context"})," for state and ",t.jsx("strong",{children:"Portals"})," for rendering."]}),t.jsxs("p",{children:["This approach allows you to trigger toasts from anywhere in your component tree without worrying about layout stacking contexts (z-index issues), as the toasts are rendered directly into the ",t.jsx("code",{children:"document.body"}),"."]}),t.jsx("div",{style:{padding:"20px",border:"1px solid var(--border-color)",borderRadius:"8px",background:"var(--bg-secondary)",margin:"20px 0"},children:t.jsx(v,{})}),t.jsxs("div",{style:{marginTop:40,padding:20,background:"var(--bg-tertiary)",borderRadius:8},children:[t.jsx("h3",{children:"Under the Hood: React Portal"}),t.jsxs("p",{children:["The ",t.jsx("code",{children:"ToastContainer"})," is rendered using ",t.jsx("code",{children:"createPortal"}),". This logically keeps it in the React tree (so context works) but physically renders it at the end of the DOM body."]}),t.jsx("pre",{style:{margin:0},children:`const ToastContainer = ({ toasts }) => {
  return createPortal(
    <div className="fixed-toast-container">
      {toasts.map(t => <ToastItem key={t.id} {...t} />)}
    </div>,
    document.body // Appended to <body>
  )
}`})]})]})})}export{y as ToastProvider,R as default,C as playgroundConfig,h as useToast};
//# sourceMappingURL=ToastSystem-X-AZvS--.js.map
