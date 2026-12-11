import{j as r,r as n,a as f}from"./react-vendor-olMRkPl8.js";import{L as x}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const m=`import React, { useState, createContext, useContext, useCallback, useEffect } from 'react'\r
import { createPortal } from 'react-dom'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundConfig } from '@components/playground'\r
import sourceCode from './ToastSystem.tsx?raw'\r
\r
// --- Types ---\r
type ToastType = 'success' | 'error' | 'info' | 'warning'\r
\r
interface Toast {\r
    id: number\r
    message: string\r
    type: ToastType\r
}\r
\r
interface ToastContextValue {\r
    addToast: (message: string, type?: ToastType, duration?: number) => void\r
    removeToast: (id: number) => void\r
}\r
\r
// --- Context ---\r
const ToastContext = createContext<ToastContextValue | null>(null)\r
\r
// --- Components ---\r
\r
// 1. ToastItem: The individual notification card\r
const ToastItem = ({ toast, onClose }: { toast: Toast; onClose: () => void }) => {\r
    useEffect(() => {\r
        // Animation effect could go here\r
        return () => { }\r
    }, [])\r
\r
    const bgColors = {\r
        success: '#4caf50',\r
        error: '#f44336',\r
        info: '#2196f3',\r
        warning: '#ff9800',\r
    }\r
\r
    return (\r
        <div style={{\r
            background: bgColors[toast.type],\r
            color: '#fff',\r
            padding: '12px 20px',\r
            borderRadius: '4px',\r
            marginTop: '10px',\r
            boxShadow: '0 3px 6px rgba(0,0,0,0.16)',\r
            display: 'flex',\r
            alignItems: 'center',\r
            justifyContent: 'space-between',\r
            minWidth: '250px',\r
            animation: 'slideIn 0.3s ease-out forwards',\r
            position: 'relative',\r
        }}>\r
            <span>{toast.message}</span>\r
            <button\r
                onClick={onClose}\r
                style={{\r
                    background: 'transparent',\r
                    border: 'none',\r
                    color: 'white',\r
                    marginLeft: '15px',\r
                    cursor: 'pointer',\r
                    fontSize: '16px',\r
                    fontWeight: 'bold'\r
                }}\r
            >\r
                ×\r
            </button>\r
            <style>{\`\r
        @keyframes slideIn {\r
          from { transform: translateX(100%); opacity: 0; }\r
          to { transform: translateX(0); opacity: 1; }\r
        }\r
      \`}</style>\r
        </div>\r
    )\r
}\r
\r
// 2. ToastContainer: Renders the lists of toasts (using Portal)\r
// We use a Portal so the stacking context is at the body level, ensuring it's always on top.\r
const ToastContainer = ({ toasts, removeToast }: { toasts: Toast[]; removeToast: (id: number) => void }) => {\r
    return createPortal(\r
        <div style={{\r
            position: 'fixed',\r
            top: '20px',\r
            right: '20px',\r
            zIndex: 9999,\r
            display: 'flex',\r
            flexDirection: 'column',\r
            alignItems: 'flex-end',\r
        }}>\r
            {toasts.map(toast => (\r
                <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />\r
            ))}\r
        </div>,\r
        document.body\r
    )\r
}\r
\r
// 3. Provider: Manages state\r
let idCounter = 0\r
\r
export const ToastProvider = ({ children }: { children: React.ReactNode }) => {\r
    const [toasts, setToasts] = useState<Toast[]>([])\r
\r
    const removeToast = useCallback((id: number) => {\r
        setToasts(prev => prev.filter(t => t.id !== id))\r
    }, [])\r
\r
    const addToast = useCallback((message: string, type: ToastType = 'info', duration = 3000) => {\r
        const id = ++idCounter\r
        setToasts(prev => [...prev, { id, message, type }])\r
\r
        if (duration) {\r
            setTimeout(() => {\r
                removeToast(id)\r
            }, duration)\r
        }\r
    }, [removeToast])\r
\r
    return (\r
        <ToastContext.Provider value={{ addToast, removeToast }}>\r
            {children}\r
            <ToastContainer toasts={toasts} removeToast={removeToast} />\r
        </ToastContext.Provider>\r
    )\r
}\r
\r
// --- Hook ---\r
export const useToast = () => {\r
    const context = useContext(ToastContext)\r
    if (!context) {\r
        throw new Error('useToast must be used within a ToastProvider')\r
    }\r
    return context\r
}\r
\r
// --- Demo Component ---\r
const ToastDemo = () => {\r
    const { addToast } = useToast()\r
\r
    return (\r
        <div>\r
            <h3>Try it out</h3>\r
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>\r
                <button onClick={() => addToast('Success! Operation completed.', 'success')} style={{ padding: '8px 16px', background: '#4caf50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>\r
                    Show Success\r
                </button>\r
                <button onClick={() => addToast('Error! Something went wrong.', 'error')} style={{ padding: '8px 16px', background: '#f44336', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>\r
                    Show Error\r
                </button>\r
                <button onClick={() => addToast('Did you know? React Portals are cool.', 'info', 5000)} style={{ padding: '8px 16px', background: '#2196f3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>\r
                    Show Info (5s)\r
                </button>\r
                <button onClick={() => addToast('Warning! Check your input.', 'warning')} style={{ padding: '8px 16px', background: '#ff9800', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>\r
                    Show Warning\r
                </button>\r
            </div>\r
        </div>\r
    )\r
}\r
\r
// --- Playground Config ---\r
export const playgroundConfig: PlaygroundConfig = {\r
    files: [\r
        {\r
            name: 'App.tsx',\r
            language: 'tsx',\r
            code: \`import { useState } from 'react'\r
import { ToastProvider, useToast } from './ToastProvider'\r
\r
function ToastDemo() {\r
    const { addToast } = useToast()\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Toast / Notification System</h2>\r
            <p>Click the buttons to trigger toast notifications.</p>\r
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>\r
                <button\r
                    onClick={() => addToast('Success! Operation completed.', 'success')}\r
                    style={{ padding: '8px 16px', background: '#4caf50', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}\r
                >\r
                    Success\r
                </button>\r
                <button\r
                    onClick={() => addToast('Error! Something went wrong.', 'error')}\r
                    style={{ padding: '8px 16px', background: '#f44336', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}\r
                >\r
                    Error\r
                </button>\r
                <button\r
                    onClick={() => addToast('Did you know? Portals are cool.', 'info', 5000)}\r
                    style={{ padding: '8px 16px', background: '#2196f3', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}\r
                >\r
                    Info (5s)\r
                </button>\r
                <button\r
                    onClick={() => addToast('Warning! Check your input.', 'warning')}\r
                    style={{ padding: '8px 16px', background: '#ff9800', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}\r
                >\r
                    Warning\r
                </button>\r
            </div>\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    return (\r
        <ToastProvider>\r
            <ToastDemo />\r
        </ToastProvider>\r
    )\r
}\r
\`,\r
        },\r
        {\r
            name: 'ToastProvider.tsx',\r
            language: 'tsx',\r
            code: \`import { useState, createContext, useContext, useCallback, useEffect } from 'react'\r
import { createPortal } from 'react-dom'\r
\r
type ToastType = 'success' | 'error' | 'info' | 'warning'\r
\r
interface Toast {\r
    id: number\r
    message: string\r
    type: ToastType\r
}\r
\r
interface ToastContextValue {\r
    addToast: (message: string, type?: ToastType, duration?: number) => void\r
    removeToast: (id: number) => void\r
}\r
\r
const ToastContext = createContext<ToastContextValue | null>(null)\r
\r
const bgColors: Record<ToastType, string> = {\r
    success: '#4caf50',\r
    error: '#f44336',\r
    info: '#2196f3',\r
    warning: '#ff9800',\r
}\r
\r
function ToastItem({ toast, onClose }: { toast: Toast; onClose: () => void }) {\r
    return (\r
        <div style={{\r
            background: bgColors[toast.type],\r
            color: '#fff',\r
            padding: '12px 20px',\r
            borderRadius: 4,\r
            marginTop: 10,\r
            boxShadow: '0 3px 6px rgba(0,0,0,0.16)',\r
            display: 'flex',\r
            alignItems: 'center',\r
            justifyContent: 'space-between',\r
            minWidth: 250,\r
            animation: 'toastSlideIn 0.3s ease-out forwards',\r
        }}>\r
            <span>{toast.message}</span>\r
            <button\r
                onClick={onClose}\r
                style={{\r
                    background: 'transparent',\r
                    border: 'none',\r
                    color: 'white',\r
                    marginLeft: 15,\r
                    cursor: 'pointer',\r
                    fontSize: 16,\r
                    fontWeight: 'bold',\r
                }}\r
            >\r
                x\r
            </button>\r
            <style>{\\\`\r
                @keyframes toastSlideIn {\r
                    from { transform: translateX(100%); opacity: 0; }\r
                    to { transform: translateX(0); opacity: 1; }\r
                }\r
            \\\`}</style>\r
        </div>\r
    )\r
}\r
\r
function ToastContainer({ toasts, removeToast }: { toasts: Toast[]; removeToast: (id: number) => void }) {\r
    return createPortal(\r
        <div style={{\r
            position: 'fixed',\r
            top: 20,\r
            right: 20,\r
            zIndex: 9999,\r
            display: 'flex',\r
            flexDirection: 'column' as const,\r
            alignItems: 'flex-end',\r
        }}>\r
            {toasts.map(toast => (\r
                <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />\r
            ))}\r
        </div>,\r
        document.body\r
    )\r
}\r
\r
let idCounter = 0\r
\r
export function ToastProvider({ children }: { children: React.ReactNode }) {\r
    const [toasts, setToasts] = useState<Toast[]>([])\r
\r
    const removeToast = useCallback((id: number) => {\r
        setToasts(prev => prev.filter(t => t.id !== id))\r
    }, [])\r
\r
    const addToast = useCallback((message: string, type: ToastType = 'info', duration = 3000) => {\r
        const id = ++idCounter\r
        setToasts(prev => [...prev, { id, message, type }])\r
        if (duration) {\r
            setTimeout(() => removeToast(id), duration)\r
        }\r
    }, [removeToast])\r
\r
    return (\r
        <ToastContext.Provider value={{ addToast, removeToast }}>\r
            {children}\r
            <ToastContainer toasts={toasts} removeToast={removeToast} />\r
        </ToastContext.Provider>\r
    )\r
}\r
\r
export function useToast() {\r
    const context = useContext(ToastContext)\r
    if (!context) throw new Error('useToast must be used within a ToastProvider')\r
    return context\r
}\r
\`,\r
        },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 400,\r
}\r
\r
// --- Main Lesson Component ---\r
export default function ToastSystem() {\r
    return (\r
        <ToastProvider>\r
            <LessonLayout title="Toast / Notification System" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>\r
                <p>\r
                    A modular notification system using <strong>Context</strong> for state and <strong>Portals</strong> for rendering.\r
                </p>\r
                <p>\r
                    This approach allows you to trigger toasts from anywhere in your component tree without worrying about layout stacking contexts (z-index issues),\r
                    as the toasts are rendered directly into the <code>document.body</code>.\r
                </p>\r
\r
                <div style={{ padding: '20px', border: '1px solid var(--border-color)', borderRadius: '8px', background: 'var(--bg-secondary)', margin: '20px 0' }}>\r
                    <ToastDemo />\r
                </div>\r
\r
                <div style={{ marginTop: 40, padding: 20, background: 'var(--bg-tertiary)', borderRadius: 8 }}>\r
                    <h3>Under the Hood: React Portal</h3>\r
                    <p>\r
                        The <code>ToastContainer</code> is rendered using <code>createPortal</code>. This logically keeps it in the React tree (so context works)\r
                        but physically renders it at the end of the DOM body.\r
                    </p>\r
                    <pre style={{ margin: 0 }}>{\`const ToastContainer = ({ toasts }) => {\r
  return createPortal(\r
    <div className="fixed-toast-container">\r
      {toasts.map(t => <ToastItem key={t.id} {...t} />)}\r
    </div>,\r
    document.body // Appended to <body>\r
  )\r
}\`}</pre>\r
                </div>\r
            </LessonLayout>\r
        </ToastProvider>\r
    )\r
}\r
`,u=n.createContext(null),T=({toast:t,onClose:e})=>{n.useEffect(()=>()=>{},[]);const o={success:"#4caf50",error:"#f44336",info:"#2196f3",warning:"#ff9800"};return r.jsxs("div",{style:{background:o[t.type],color:"#fff",padding:"12px 20px",borderRadius:"4px",marginTop:"10px",boxShadow:"0 3px 6px rgba(0,0,0,0.16)",display:"flex",alignItems:"center",justifyContent:"space-between",minWidth:"250px",animation:"slideIn 0.3s ease-out forwards",position:"relative"},children:[r.jsx("span",{children:t.message}),r.jsx("button",{onClick:e,style:{background:"transparent",border:"none",color:"white",marginLeft:"15px",cursor:"pointer",fontSize:"16px",fontWeight:"bold"},children:"×"}),r.jsx("style",{children:`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `})]})},g=({toasts:t,removeToast:e})=>f.createPortal(r.jsx("div",{style:{position:"fixed",top:"20px",right:"20px",zIndex:9999,display:"flex",flexDirection:"column",alignItems:"flex-end"},children:t.map(o=>r.jsx(T,{toast:o,onClose:()=>e(o.id)},o.id))}),document.body);let b=0;const y=({children:t})=>{const[e,o]=n.useState([]),s=n.useCallback(i=>{o(d=>d.filter(a=>a.id!==i))},[]),l=n.useCallback((i,d="info",a=3e3)=>{const c=++b;o(p=>[...p,{id:c,message:i,type:d}]),a&&setTimeout(()=>{s(c)},a)},[s]);return r.jsxs(u.Provider,{value:{addToast:l,removeToast:s},children:[t,r.jsx(g,{toasts:e,removeToast:s})]})},h=()=>{const t=n.useContext(u);if(!t)throw new Error("useToast must be used within a ToastProvider");return t},v=()=>{const{addToast:t}=h();return r.jsxs("div",{children:[r.jsx("h3",{children:"Try it out"}),r.jsxs("div",{style:{display:"flex",gap:"10px",flexWrap:"wrap"},children:[r.jsx("button",{onClick:()=>t("Success! Operation completed.","success"),style:{padding:"8px 16px",background:"#4caf50",color:"white",border:"none",borderRadius:"4px",cursor:"pointer"},children:"Show Success"}),r.jsx("button",{onClick:()=>t("Error! Something went wrong.","error"),style:{padding:"8px 16px",background:"#f44336",color:"white",border:"none",borderRadius:"4px",cursor:"pointer"},children:"Show Error"}),r.jsx("button",{onClick:()=>t("Did you know? React Portals are cool.","info",5e3),style:{padding:"8px 16px",background:"#2196f3",color:"white",border:"none",borderRadius:"4px",cursor:"pointer"},children:"Show Info (5s)"}),r.jsx("button",{onClick:()=>t("Warning! Check your input.","warning"),style:{padding:"8px 16px",background:"#ff9800",color:"white",border:"none",borderRadius:"4px",cursor:"pointer"},children:"Show Warning"})]})]})},C={files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'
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
`}],entryFile:"App.tsx",height:400};function R(){return r.jsx(y,{children:r.jsxs(x,{title:"Toast / Notification System",playgroundConfig:C,sourceCode:m,children:[r.jsxs("p",{children:["A modular notification system using ",r.jsx("strong",{children:"Context"})," for state and ",r.jsx("strong",{children:"Portals"})," for rendering."]}),r.jsxs("p",{children:["This approach allows you to trigger toasts from anywhere in your component tree without worrying about layout stacking contexts (z-index issues), as the toasts are rendered directly into the ",r.jsx("code",{children:"document.body"}),"."]}),r.jsx("div",{style:{padding:"20px",border:"1px solid var(--border-color)",borderRadius:"8px",background:"var(--bg-secondary)",margin:"20px 0"},children:r.jsx(v,{})}),r.jsxs("div",{style:{marginTop:40,padding:20,background:"var(--bg-tertiary)",borderRadius:8},children:[r.jsx("h3",{children:"Under the Hood: React Portal"}),r.jsxs("p",{children:["The ",r.jsx("code",{children:"ToastContainer"})," is rendered using ",r.jsx("code",{children:"createPortal"}),". This logically keeps it in the React tree (so context works) but physically renders it at the end of the DOM body."]}),r.jsx("pre",{style:{margin:0},children:`const ToastContainer = ({ toasts }) => {
  return createPortal(
    <div className="fixed-toast-container">
      {toasts.map(t => <ToastItem key={t.id} {...t} />)}
    </div>,
    document.body // Appended to <body>
  )
}`})]})]})})}export{y as ToastProvider,R as default,C as playgroundConfig,h as useToast};
//# sourceMappingURL=ToastSystem-zhQl7nRf.js.map
