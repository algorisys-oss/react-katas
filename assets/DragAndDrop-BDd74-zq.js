import{r as c,j as t}from"./react-vendor-olMRkPl8.js";import{L as f}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const h=`import { useState, DragEvent } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundConfig } from '@components/playground'\r
import sourceCode from './DragAndDrop.tsx?raw'\r
\r
// --- Types ---\r
type Status = 'todo' | 'doing' | 'done'\r
\r
interface Task {\r
    id: string\r
    content: string\r
    status: Status\r
}\r
\r
// --- Initial Data ---\r
const INITIAL_TASKS: Task[] = [\r
    { id: '1', content: 'Plan the UI', status: 'done' },\r
    { id: '2', content: 'Set up Vite project', status: 'done' },\r
    { id: '3', content: 'Implement Drag & Drop', status: 'doing' },\r
    { id: '4', content: 'Write documentation', status: 'todo' },\r
    { id: '5', content: 'Fix bugs', status: 'todo' },\r
]\r
\r
// --- Sub-Components ---\r
\r
interface ColumnProps {\r
    title: string\r
    status: Status\r
    tasks: Task[]\r
    onDragOver: (e: DragEvent<HTMLDivElement>) => void\r
    onDrop: (e: DragEvent<HTMLDivElement>, status: Status) => void\r
    onDragStart: (e: DragEvent<HTMLDivElement>, id: string) => void\r
}\r
\r
const Column = ({ title, status, tasks, onDragOver, onDrop, onDragStart }: ColumnProps) => {\r
    return (\r
        <div\r
            onDragOver={onDragOver}\r
            onDrop={(e) => onDrop(e, status)}\r
            style={{\r
                flex: 1,\r
                minWidth: 250,\r
                background: 'var(--bg-secondary)',\r
                borderRadius: 8,\r
                padding: 10,\r
                display: 'flex',\r
                flexDirection: 'column',\r
                gap: 10\r
            }}\r
        >\r
            <h3 style={{\r
                margin: 0,\r
                paddingBottom: 10,\r
                borderBottom: '1px solid var(--border-color)',\r
                fontSize: 16,\r
                textTransform: 'uppercase',\r
                letterSpacing: 1,\r
                color: 'var(--text-secondary)'\r
            }}>\r
                {title} <span style={{ fontSize: 12, opacity: 0.7 }}>({tasks.length})</span>\r
            </h3>\r
\r
            <div style={{ flex: 1, minHeight: 100 }}>\r
                {tasks.map(task => (\r
                    <Card key={task.id} task={task} onDragStart={onDragStart} />\r
                ))}\r
                {tasks.length === 0 && (\r
                    <div style={{\r
                        height: '100%',\r
                        display: 'flex',\r
                        alignItems: 'center',\r
                        justifyContent: 'center',\r
                        color: 'var(--text-tertiary)',\r
                        fontSize: 14,\r
                        fontStyle: 'italic'\r
                    }}>\r
                        Drop here\r
                    </div>\r
                )}\r
            </div>\r
        </div>\r
    )\r
}\r
\r
const Card = ({ task, onDragStart }: { task: Task, onDragStart: (e: DragEvent<HTMLDivElement>, id: string) => void }) => {\r
    return (\r
        <div\r
            draggable\r
            onDragStart={(e) => onDragStart(e, task.id)}\r
            style={{\r
                background: 'var(--bg-primary)',\r
                padding: '12px',\r
                borderRadius: 4,\r
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',\r
                cursor: 'grab',\r
                border: '1px solid var(--border-color)'\r
            }}\r
        >\r
            {task.content}\r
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
\r
type Status = 'todo' | 'doing' | 'done'\r
\r
interface Task {\r
    id: string\r
    content: string\r
    status: Status\r
}\r
\r
const INITIAL_TASKS: Task[] = [\r
    { id: '1', content: 'Plan the UI', status: 'done' },\r
    { id: '2', content: 'Set up Vite project', status: 'done' },\r
    { id: '3', content: 'Implement Drag & Drop', status: 'doing' },\r
    { id: '4', content: 'Write documentation', status: 'todo' },\r
    { id: '5', content: 'Fix bugs', status: 'todo' },\r
    { id: '6', content: 'Add unit tests', status: 'todo' },\r
]\r
\r
function Card({ task, onDragStart }: {\r
    task: Task\r
    onDragStart: (e: React.DragEvent, id: string) => void\r
}) {\r
    return (\r
        <div\r
            draggable\r
            onDragStart={(e) => onDragStart(e, task.id)}\r
            style={{\r
                background: 'var(--pg-card)',\r
                padding: 12,\r
                borderRadius: 4,\r
                boxShadow: '0 1px 3px rgba(0,0,0,0.12)',\r
                cursor: 'grab',\r
                border: '1px solid #e0e0e0',\r
                marginBottom: 8,\r
            }}\r
        >\r
            {task.content}\r
        </div>\r
    )\r
}\r
\r
function Column({ title, status, tasks, onDragOver, onDrop, onDragStart }: {\r
    title: string\r
    status: Status\r
    tasks: Task[]\r
    onDragOver: (e: React.DragEvent) => void\r
    onDrop: (e: React.DragEvent, status: Status) => void\r
    onDragStart: (e: React.DragEvent, id: string) => void\r
}) {\r
    return (\r
        <div\r
            onDragOver={onDragOver}\r
            onDrop={(e) => onDrop(e, status)}\r
            style={{\r
                flex: 1,\r
                minWidth: 180,\r
                background: '#f5f5f5',\r
                borderRadius: 8,\r
                padding: 12,\r
                display: 'flex',\r
                flexDirection: 'column' as const,\r
            }}\r
        >\r
            <h3 style={{\r
                margin: 0,\r
                paddingBottom: 8,\r
                borderBottom: '2px solid #ddd',\r
                fontSize: 14,\r
                textTransform: 'uppercase',\r
                letterSpacing: 1,\r
                color: 'var(--pg-muted)',\r
                marginBottom: 10,\r
            }}>\r
                {title} ({tasks.length})\r
            </h3>\r
            <div style={{ flex: 1, minHeight: 80 }}>\r
                {tasks.map(task => (\r
                    <Card key={task.id} task={task} onDragStart={onDragStart} />\r
                ))}\r
                {tasks.length === 0 && (\r
                    <div style={{\r
                        height: 80,\r
                        display: 'flex',\r
                        alignItems: 'center',\r
                        justifyContent: 'center',\r
                        color: '#aaa',\r
                        fontSize: 14,\r
                        fontStyle: 'italic',\r
                        border: '2px dashed #ddd',\r
                        borderRadius: 4,\r
                    }}>\r
                        Drop here\r
                    </div>\r
                )}\r
            </div>\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS)\r
    const [draggedId, setDraggedId] = useState<string | null>(null)\r
\r
    const handleDragStart = (e: React.DragEvent, taskId: string) => {\r
        setDraggedId(taskId)\r
        e.dataTransfer.setData('text/plain', taskId)\r
        e.dataTransfer.effectAllowed = 'move'\r
    }\r
\r
    const handleDragOver = (e: React.DragEvent) => {\r
        e.preventDefault()\r
    }\r
\r
    const handleDrop = (e: React.DragEvent, targetStatus: Status) => {\r
        e.preventDefault()\r
        if (draggedId) {\r
            setTasks(prev => prev.map(t =>\r
                t.id === draggedId ? { ...t, status: targetStatus } : t\r
            ))\r
            setDraggedId(null)\r
        }\r
    }\r
\r
    const columns: { title: string; status: Status }[] = [\r
        { title: 'To Do', status: 'todo' },\r
        { title: 'In Progress', status: 'doing' },\r
        { title: 'Done', status: 'done' },\r
    ]\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Kanban Board</h2>\r
            <p style={{ color: 'var(--pg-muted)', marginBottom: 16 }}>\r
                Drag cards between columns to change their status.\r
            </p>\r
            <div style={{ display: 'flex', gap: 16 }}>\r
                {columns.map(col => (\r
                    <Column\r
                        key={col.status}\r
                        title={col.title}\r
                        status={col.status}\r
                        tasks={tasks.filter(t => t.status === col.status)}\r
                        onDragOver={handleDragOver}\r
                        onDrop={handleDrop}\r
                        onDragStart={handleDragStart}\r
                    />\r
                ))}\r
            </div>\r
        </div>\r
    )\r
}\r
\`,\r
        },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 450,\r
}\r
\r
// --- Main Component ---\r
export default function DragAndDrop() {\r
    const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS)\r
    const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null)\r
\r
    // --- DnD Handlers ---\r
\r
    // 1. Started dragging a card\r
    const handleDragStart = (e: DragEvent<HTMLDivElement>, taskId: string) => {\r
        setDraggedTaskId(taskId)\r
        // Required for Firefox\r
        e.dataTransfer.setData('text/plain', taskId)\r
        e.dataTransfer.effectAllowed = 'move'\r
    }\r
\r
    // 2. Dragging over a drop zone (column)\r
    const handleDragOver = (e: DragEvent<HTMLDivElement>) => {\r
        // Essential: Prevent default to allow dropping\r
        e.preventDefault()\r
    }\r
\r
    // 3. Dropped into a column\r
    const handleDrop = (e: DragEvent<HTMLDivElement>, targetStatus: Status) => {\r
        e.preventDefault()\r
\r
        if (draggedTaskId) {\r
            setTasks(prev => prev.map(t =>\r
                t.id === draggedTaskId ? { ...t, status: targetStatus } : t\r
            ))\r
            setDraggedTaskId(null)\r
        }\r
    }\r
\r
    // Filter tasks for each column\r
    const todoTasks = tasks.filter(t => t.status === 'todo')\r
    const doingTasks = tasks.filter(t => t.status === 'doing')\r
    const doneTasks = tasks.filter(t => t.status === 'done')\r
\r
    return (\r
        <LessonLayout title="Drag & Drop (Kanban Board)" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>\r
            <p>\r
                A Kanban board implemented using the <strong>Native HTML5 Drag and Drop API</strong>.\r
                Drag cards between columns to update their status.\r
            </p>\r
\r
            <div style={{\r
                display: 'flex',\r
                gap: '20px',\r
                overflowX: 'auto',\r
                paddingBottom: '20px'\r
            }}>\r
                <Column\r
                    title="To Do"\r
                    status="todo"\r
                    tasks={todoTasks}\r
                    onDragOver={handleDragOver}\r
                    onDrop={handleDrop}\r
                    onDragStart={handleDragStart}\r
                />\r
                <Column\r
                    title="In Progress"\r
                    status="doing"\r
                    tasks={doingTasks}\r
                    onDragOver={handleDragOver}\r
                    onDrop={handleDrop}\r
                    onDragStart={handleDragStart}\r
                />\r
                <Column\r
                    title="Done"\r
                    status="done"\r
                    tasks={doneTasks}\r
                    onDragOver={handleDragOver}\r
                    onDrop={handleDrop}\r
                    onDragStart={handleDragStart}\r
                />\r
            </div>\r
\r
            <div style={{ marginTop: 40, padding: 20, background: 'var(--bg-tertiary)', borderRadius: 8 }}>\r
                <h3>Under the Hood: HTML5 DnD</h3>\r
                <p>The native API requires 3 key events:</p>\r
                <ul style={{ paddingLeft: 20 }}>\r
                    <li><code>draggable="true"</code> + <code>onDragStart</code> on the Item.</li>\r
                    <li><code>onDragOver</code>: Must call <code>e.preventDefault()</code> to allow dropping.</li>\r
                    <li><code>onDrop</code>: Where state update happens.</li>\r
                </ul>\r
            </div>\r
        </LessonLayout>\r
    )\r
}\r
`,S=[{id:"1",content:"Plan the UI",status:"done"},{id:"2",content:"Set up Vite project",status:"done"},{id:"3",content:"Implement Drag & Drop",status:"doing"},{id:"4",content:"Write documentation",status:"todo"},{id:"5",content:"Fix bugs",status:"todo"}],u=({title:e,status:s,tasks:a,onDragOver:i,onDrop:n,onDragStart:d})=>t.jsxs("div",{onDragOver:i,onDrop:o=>n(o,s),style:{flex:1,minWidth:250,background:"var(--bg-secondary)",borderRadius:8,padding:10,display:"flex",flexDirection:"column",gap:10},children:[t.jsxs("h3",{style:{margin:0,paddingBottom:10,borderBottom:"1px solid var(--border-color)",fontSize:16,textTransform:"uppercase",letterSpacing:1,color:"var(--text-secondary)"},children:[e," ",t.jsxs("span",{style:{fontSize:12,opacity:.7},children:["(",a.length,")"]})]}),t.jsxs("div",{style:{flex:1,minHeight:100},children:[a.map(o=>t.jsx(k,{task:o,onDragStart:d},o.id)),a.length===0&&t.jsx("div",{style:{height:"100%",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--text-tertiary)",fontSize:14,fontStyle:"italic"},children:"Drop here"})]})]}),k=({task:e,onDragStart:s})=>t.jsx("div",{draggable:!0,onDragStart:a=>s(a,e.id),style:{background:"var(--bg-primary)",padding:"12px",borderRadius:4,boxShadow:"0 1px 3px rgba(0,0,0,0.1)",cursor:"grab",border:"1px solid var(--border-color)"},children:e.content}),x={files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

type Status = 'todo' | 'doing' | 'done'

interface Task {
    id: string
    content: string
    status: Status
}

const INITIAL_TASKS: Task[] = [
    { id: '1', content: 'Plan the UI', status: 'done' },
    { id: '2', content: 'Set up Vite project', status: 'done' },
    { id: '3', content: 'Implement Drag & Drop', status: 'doing' },
    { id: '4', content: 'Write documentation', status: 'todo' },
    { id: '5', content: 'Fix bugs', status: 'todo' },
    { id: '6', content: 'Add unit tests', status: 'todo' },
]

function Card({ task, onDragStart }: {
    task: Task
    onDragStart: (e: React.DragEvent, id: string) => void
}) {
    return (
        <div
            draggable
            onDragStart={(e) => onDragStart(e, task.id)}
            style={{
                background: 'var(--pg-card)',
                padding: 12,
                borderRadius: 4,
                boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
                cursor: 'grab',
                border: '1px solid #e0e0e0',
                marginBottom: 8,
            }}
        >
            {task.content}
        </div>
    )
}

function Column({ title, status, tasks, onDragOver, onDrop, onDragStart }: {
    title: string
    status: Status
    tasks: Task[]
    onDragOver: (e: React.DragEvent) => void
    onDrop: (e: React.DragEvent, status: Status) => void
    onDragStart: (e: React.DragEvent, id: string) => void
}) {
    return (
        <div
            onDragOver={onDragOver}
            onDrop={(e) => onDrop(e, status)}
            style={{
                flex: 1,
                minWidth: 180,
                background: '#f5f5f5',
                borderRadius: 8,
                padding: 12,
                display: 'flex',
                flexDirection: 'column' as const,
            }}
        >
            <h3 style={{
                margin: 0,
                paddingBottom: 8,
                borderBottom: '2px solid #ddd',
                fontSize: 14,
                textTransform: 'uppercase',
                letterSpacing: 1,
                color: 'var(--pg-muted)',
                marginBottom: 10,
            }}>
                {title} ({tasks.length})
            </h3>
            <div style={{ flex: 1, minHeight: 80 }}>
                {tasks.map(task => (
                    <Card key={task.id} task={task} onDragStart={onDragStart} />
                ))}
                {tasks.length === 0 && (
                    <div style={{
                        height: 80,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#aaa',
                        fontSize: 14,
                        fontStyle: 'italic',
                        border: '2px dashed #ddd',
                        borderRadius: 4,
                    }}>
                        Drop here
                    </div>
                )}
            </div>
        </div>
    )
}

export default function App() {
    const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS)
    const [draggedId, setDraggedId] = useState<string | null>(null)

    const handleDragStart = (e: React.DragEvent, taskId: string) => {
        setDraggedId(taskId)
        e.dataTransfer.setData('text/plain', taskId)
        e.dataTransfer.effectAllowed = 'move'
    }

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
    }

    const handleDrop = (e: React.DragEvent, targetStatus: Status) => {
        e.preventDefault()
        if (draggedId) {
            setTasks(prev => prev.map(t =>
                t.id === draggedId ? { ...t, status: targetStatus } : t
            ))
            setDraggedId(null)
        }
    }

    const columns: { title: string; status: Status }[] = [
        { title: 'To Do', status: 'todo' },
        { title: 'In Progress', status: 'doing' },
        { title: 'Done', status: 'done' },
    ]

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Kanban Board</h2>
            <p style={{ color: 'var(--pg-muted)', marginBottom: 16 }}>
                Drag cards between columns to change their status.
            </p>
            <div style={{ display: 'flex', gap: 16 }}>
                {columns.map(col => (
                    <Column
                        key={col.status}
                        title={col.title}
                        status={col.status}
                        tasks={tasks.filter(t => t.status === col.status)}
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                        onDragStart={handleDragStart}
                    />
                ))}
            </div>
        </div>
    )
}
`}],entryFile:"App.tsx",height:450};function j(){const[e,s]=c.useState(S),[a,i]=c.useState(null),n=(r,l)=>{i(l),r.dataTransfer.setData("text/plain",l),r.dataTransfer.effectAllowed="move"},d=r=>{r.preventDefault()},o=(r,l)=>{r.preventDefault(),a&&(s(m=>m.map(g=>g.id===a?{...g,status:l}:g)),i(null))},p=e.filter(r=>r.status==="todo"),D=e.filter(r=>r.status==="doing"),v=e.filter(r=>r.status==="done");return t.jsxs(f,{title:"Drag & Drop (Kanban Board)",playgroundConfig:x,sourceCode:h,children:[t.jsxs("p",{children:["A Kanban board implemented using the ",t.jsx("strong",{children:"Native HTML5 Drag and Drop API"}),". Drag cards between columns to update their status."]}),t.jsxs("div",{style:{display:"flex",gap:"20px",overflowX:"auto",paddingBottom:"20px"},children:[t.jsx(u,{title:"To Do",status:"todo",tasks:p,onDragOver:d,onDrop:o,onDragStart:n}),t.jsx(u,{title:"In Progress",status:"doing",tasks:D,onDragOver:d,onDrop:o,onDragStart:n}),t.jsx(u,{title:"Done",status:"done",tasks:v,onDragOver:d,onDrop:o,onDragStart:n})]}),t.jsxs("div",{style:{marginTop:40,padding:20,background:"var(--bg-tertiary)",borderRadius:8},children:[t.jsx("h3",{children:"Under the Hood: HTML5 DnD"}),t.jsx("p",{children:"The native API requires 3 key events:"}),t.jsxs("ul",{style:{paddingLeft:20},children:[t.jsxs("li",{children:[t.jsx("code",{children:'draggable="true"'})," + ",t.jsx("code",{children:"onDragStart"})," on the Item."]}),t.jsxs("li",{children:[t.jsx("code",{children:"onDragOver"}),": Must call ",t.jsx("code",{children:"e.preventDefault()"})," to allow dropping."]}),t.jsxs("li",{children:[t.jsx("code",{children:"onDrop"}),": Where state update happens."]})]})]})]})}export{j as default,x as playgroundConfig};
//# sourceMappingURL=DragAndDrop-BDd74-zq.js.map
