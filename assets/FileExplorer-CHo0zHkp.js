import{r as s,j as e}from"./react-vendor-olMRkPl8.js";import{L as a}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const m=`import React, { useState } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundConfig } from '@components/playground'\r
import sourceCode from './FileExplorer.tsx?raw'\r
\r
// --- Types ---\r
interface FileNode {\r
    id: string\r
    name: string\r
    isFolder: boolean\r
    items: FileNode[]\r
}\r
\r
// --- Initial Data ---\r
const INITIAL_DATA: FileNode = {\r
    id: 'root',\r
    name: 'root',\r
    isFolder: true,\r
    items: [\r
        {\r
            id: '1',\r
            name: 'src',\r
            isFolder: true,\r
            items: [\r
                {\r
                    id: '2',\r
                    name: 'components',\r
                    isFolder: true,\r
                    items: [\r
                        { id: '3', name: 'Button.tsx', isFolder: false, items: [] },\r
                        { id: '4', name: 'Header.tsx', isFolder: false, items: [] },\r
                    ]\r
                },\r
                { id: '5', name: 'App.tsx', isFolder: false, items: [] },\r
                { id: '6', name: 'index.tsx', isFolder: false, items: [] },\r
                { id: '7', name: 'styles.css', isFolder: false, items: [] },\r
            ]\r
        },\r
        {\r
            id: '8',\r
            name: 'package.json',\r
            isFolder: false,\r
            items: []\r
        },\r
        {\r
            id: '9',\r
            name: 'tsconfig.json',\r
            isFolder: false,\r
            items: []\r
        },\r
    ]\r
}\r
\r
// --- Components ---\r
\r
interface TreeItemProps {\r
    node: FileNode\r
    depth?: number\r
}\r
\r
const TreeItem = ({ node, depth = 0 }: TreeItemProps) => {\r
    const [isOpen, setIsOpen] = useState(false)\r
\r
    const handleToggle = (e: React.MouseEvent) => {\r
        e.stopPropagation()\r
        if (node.isFolder) {\r
            setIsOpen(!isOpen)\r
        }\r
    }\r
\r
    return (\r
        <div style={{ paddingLeft: depth === 0 ? 0 : 15 }}>\r
            <div\r
                onClick={handleToggle}\r
                style={{\r
                    display: 'flex',\r
                    alignItems: 'center',\r
                    padding: '4px 8px',\r
                    cursor: 'pointer',\r
                    borderRadius: '4px',\r
                    backgroundColor: 'transparent',\r
                    userSelect: 'none',\r
                }}\r
                onMouseEnter={(e) => {\r
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)'\r
                }}\r
                onMouseLeave={(e) => {\r
                    e.currentTarget.style.backgroundColor = 'transparent'\r
                }}\r
            >\r
                <span style={{ marginRight: 5, fontSize: '1.2em' }}>\r
                    {node.isFolder ? (isOpen ? '\\u{1F4C2}' : '\\u{1F4C1}') : '\\u{1F4C4}'}\r
                </span>\r
                <span>{node.name}</span>\r
            </div>\r
\r
            {isOpen && node.items.length > 0 && (\r
                <div>\r
                    {node.items.map((child) => (\r
                        <TreeItem key={child.id} node={child} depth={depth + 1} />\r
                    ))}\r
                </div>\r
            )}\r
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
interface FileNode {\r
    id: string\r
    name: string\r
    isFolder: boolean\r
    items: FileNode[]\r
}\r
\r
const INITIAL_DATA: FileNode = {\r
    id: 'root',\r
    name: 'root',\r
    isFolder: true,\r
    items: [\r
        {\r
            id: '1',\r
            name: 'src',\r
            isFolder: true,\r
            items: [\r
                {\r
                    id: '2',\r
                    name: 'components',\r
                    isFolder: true,\r
                    items: [\r
                        { id: '3', name: 'Button.tsx', isFolder: false, items: [] },\r
                        { id: '4', name: 'Header.tsx', isFolder: false, items: [] },\r
                        { id: '10', name: 'Footer.tsx', isFolder: false, items: [] },\r
                    ],\r
                },\r
                {\r
                    id: '11',\r
                    name: 'hooks',\r
                    isFolder: true,\r
                    items: [\r
                        { id: '12', name: 'useAuth.ts', isFolder: false, items: [] },\r
                    ],\r
                },\r
                { id: '5', name: 'App.tsx', isFolder: false, items: [] },\r
                { id: '6', name: 'index.tsx', isFolder: false, items: [] },\r
                { id: '7', name: 'styles.css', isFolder: false, items: [] },\r
            ],\r
        },\r
        {\r
            id: '13',\r
            name: 'public',\r
            isFolder: true,\r
            items: [\r
                { id: '14', name: 'index.html', isFolder: false, items: [] },\r
                { id: '15', name: 'favicon.ico', isFolder: false, items: [] },\r
            ],\r
        },\r
        { id: '8', name: 'package.json', isFolder: false, items: [] },\r
        { id: '9', name: 'tsconfig.json', isFolder: false, items: [] },\r
        { id: '16', name: 'README.md', isFolder: false, items: [] },\r
    ],\r
}\r
\r
function TreeItem({ node, depth = 0, selectedId, onSelect }: {\r
    node: FileNode\r
    depth?: number\r
    selectedId: string | null\r
    onSelect: (id: string) => void\r
}) {\r
    const [isOpen, setIsOpen] = useState(false)\r
\r
    const handleClick = (e: React.MouseEvent) => {\r
        e.stopPropagation()\r
        if (node.isFolder) {\r
            setIsOpen(!isOpen)\r
        } else {\r
            onSelect(node.id)\r
        }\r
    }\r
\r
    const isSelected = node.id === selectedId && !node.isFolder\r
\r
    return (\r
        <div style={{ paddingLeft: depth === 0 ? 0 : 16 }}>\r
            <div\r
                onClick={handleClick}\r
                style={{\r
                    display: 'flex',\r
                    alignItems: 'center',\r
                    padding: '4px 8px',\r
                    cursor: 'pointer',\r
                    borderRadius: 4,\r
                    backgroundColor: isSelected ? '#e3f2fd' : 'transparent',\r
                    userSelect: 'none',\r
                }}\r
            >\r
                <span style={{ marginRight: 6, fontSize: '1.1em' }}>\r
                    {node.isFolder ? (isOpen ? '\\\\u{1F4C2}' : '\\\\u{1F4C1}') : '\\\\u{1F4C4}'}\r
                </span>\r
                <span style={{ fontWeight: isSelected ? 'bold' : 'normal' }}>\r
                    {node.name}\r
                </span>\r
            </div>\r
            {isOpen && node.items.length > 0 && (\r
                <div>\r
                    {node.items.map((child) => (\r
                        <TreeItem\r
                            key={child.id}\r
                            node={child}\r
                            depth={depth + 1}\r
                            selectedId={selectedId}\r
                            onSelect={onSelect}\r
                        />\r
                    ))}\r
                </div>\r
            )}\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    const [selectedId, setSelectedId] = useState<string | null>(null)\r
\r
    const findNode = (node: FileNode, id: string): FileNode | null => {\r
        if (node.id === id) return node\r
        for (const child of node.items) {\r
            const found = findNode(child, id)\r
            if (found) return found\r
        }\r
        return null\r
    }\r
\r
    const selectedNode = selectedId ? findNode(INITIAL_DATA, selectedId) : null\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>File Explorer</h2>\r
            <div style={{ display: 'flex', gap: 16 }}>\r
                <div style={{\r
                    width: 260,\r
                    border: '1px solid var(--pg-card-border)',\r
                    borderRadius: 8,\r
                    padding: 10,\r
                    background: 'var(--pg-card)',\r
                    minHeight: 300,\r
                }}>\r
                    {INITIAL_DATA.items.map((item) => (\r
                        <TreeItem\r
                            key={item.id}\r
                            node={item}\r
                            selectedId={selectedId}\r
                            onSelect={setSelectedId}\r
                        />\r
                    ))}\r
                </div>\r
                <div style={{\r
                    flex: 1,\r
                    border: '1px solid var(--pg-card-border)',\r
                    borderRadius: 8,\r
                    padding: 16,\r
                    background: 'var(--pg-card)',\r
                    minHeight: 300,\r
                    display: 'flex',\r
                    alignItems: 'center',\r
                    justifyContent: 'center',\r
                    color: 'var(--pg-muted)',\r
                }}>\r
                    {selectedNode\r
                        ? <div><strong>Selected:</strong> {selectedNode.name}</div>\r
                        : <div>Click a file to select it</div>\r
                    }\r
                </div>\r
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
export default function FileExplorer() {\r
    const [data] = useState<FileNode>(INITIAL_DATA)\r
\r
    return (\r
        <LessonLayout title="File Explorer (Recursive)" playgroundConfig={playgroundConfig} sourceCode={sourceCode}>\r
            <p>\r
                This component demonstrates recursive rendering of a tree structure.\r
                It's a common interview question to test knowledge of recursion and state management.\r
            </p>\r
\r
            <div style={{\r
                marginTop: 20,\r
                width: 300,\r
                border: '1px solid var(--border-color)',\r
                borderRadius: 8,\r
                padding: 10,\r
                background: 'var(--bg-secondary)',\r
                minHeight: 400\r
            }}>\r
                {/* We map the root items directly to simulate the top-level folder view */}\r
                {data.items.map(item => (\r
                    <TreeItem key={item.id} node={item} />\r
                ))}\r
            </div>\r
\r
            <div style={{ marginTop: 40, padding: 20, background: 'var(--bg-tertiary)', borderRadius: 8 }}>\r
                <h3>Under the Hood: Recursive Component</h3>\r
                <p>The key to this problem is a component that renders itself:</p>\r
                <div style={{ overflowX: 'auto' }}>\r
                    <pre style={{ margin: 0 }}>{\`const TreeItem = ({ node }) => {\r
  const [isOpen, setIsOpen] = useState(false)\r
\r
  return (\r
    <div>\r
      <div onClick={() => setIsOpen(!isOpen)}>\r
        {node.name}\r
      </div>\r
\r
      {/* Recursion happens here */}\r
      {isOpen && node.items.map(child => (\r
        <TreeItem key={child.id} node={child} />\r
      ))}\r
    </div>\r
  )\r
}\`}</pre>\r
                </div>\r
            </div>\r
        </LessonLayout>\r
    )\r
}\r
`,c={id:"root",name:"root",isFolder:!0,items:[{id:"1",name:"src",isFolder:!0,items:[{id:"2",name:"components",isFolder:!0,items:[{id:"3",name:"Button.tsx",isFolder:!1,items:[]},{id:"4",name:"Header.tsx",isFolder:!1,items:[]}]},{id:"5",name:"App.tsx",isFolder:!1,items:[]},{id:"6",name:"index.tsx",isFolder:!1,items:[]},{id:"7",name:"styles.css",isFolder:!1,items:[]}]},{id:"8",name:"package.json",isFolder:!1,items:[]},{id:"9",name:"tsconfig.json",isFolder:!1,items:[]}]},d=({node:r,depth:t=0})=>{const[i,o]=s.useState(!1),l=n=>{n.stopPropagation(),r.isFolder&&o(!i)};return e.jsxs("div",{style:{paddingLeft:t===0?0:15},children:[e.jsxs("div",{onClick:l,style:{display:"flex",alignItems:"center",padding:"4px 8px",cursor:"pointer",borderRadius:"4px",backgroundColor:"transparent",userSelect:"none"},onMouseEnter:n=>{n.currentTarget.style.backgroundColor="rgba(255, 255, 255, 0.05)"},onMouseLeave:n=>{n.currentTarget.style.backgroundColor="transparent"},children:[e.jsx("span",{style:{marginRight:5,fontSize:"1.2em"},children:r.isFolder?i?"📂":"📁":"📄"}),e.jsx("span",{children:r.name})]}),i&&r.items.length>0&&e.jsx("div",{children:r.items.map(n=>e.jsx(d,{node:n,depth:t+1},n.id))})]})},p={files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

interface FileNode {
    id: string
    name: string
    isFolder: boolean
    items: FileNode[]
}

const INITIAL_DATA: FileNode = {
    id: 'root',
    name: 'root',
    isFolder: true,
    items: [
        {
            id: '1',
            name: 'src',
            isFolder: true,
            items: [
                {
                    id: '2',
                    name: 'components',
                    isFolder: true,
                    items: [
                        { id: '3', name: 'Button.tsx', isFolder: false, items: [] },
                        { id: '4', name: 'Header.tsx', isFolder: false, items: [] },
                        { id: '10', name: 'Footer.tsx', isFolder: false, items: [] },
                    ],
                },
                {
                    id: '11',
                    name: 'hooks',
                    isFolder: true,
                    items: [
                        { id: '12', name: 'useAuth.ts', isFolder: false, items: [] },
                    ],
                },
                { id: '5', name: 'App.tsx', isFolder: false, items: [] },
                { id: '6', name: 'index.tsx', isFolder: false, items: [] },
                { id: '7', name: 'styles.css', isFolder: false, items: [] },
            ],
        },
        {
            id: '13',
            name: 'public',
            isFolder: true,
            items: [
                { id: '14', name: 'index.html', isFolder: false, items: [] },
                { id: '15', name: 'favicon.ico', isFolder: false, items: [] },
            ],
        },
        { id: '8', name: 'package.json', isFolder: false, items: [] },
        { id: '9', name: 'tsconfig.json', isFolder: false, items: [] },
        { id: '16', name: 'README.md', isFolder: false, items: [] },
    ],
}

function TreeItem({ node, depth = 0, selectedId, onSelect }: {
    node: FileNode
    depth?: number
    selectedId: string | null
    onSelect: (id: string) => void
}) {
    const [isOpen, setIsOpen] = useState(false)

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation()
        if (node.isFolder) {
            setIsOpen(!isOpen)
        } else {
            onSelect(node.id)
        }
    }

    const isSelected = node.id === selectedId && !node.isFolder

    return (
        <div style={{ paddingLeft: depth === 0 ? 0 : 16 }}>
            <div
                onClick={handleClick}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '4px 8px',
                    cursor: 'pointer',
                    borderRadius: 4,
                    backgroundColor: isSelected ? '#e3f2fd' : 'transparent',
                    userSelect: 'none',
                }}
            >
                <span style={{ marginRight: 6, fontSize: '1.1em' }}>
                    {node.isFolder ? (isOpen ? '\\u{1F4C2}' : '\\u{1F4C1}') : '\\u{1F4C4}'}
                </span>
                <span style={{ fontWeight: isSelected ? 'bold' : 'normal' }}>
                    {node.name}
                </span>
            </div>
            {isOpen && node.items.length > 0 && (
                <div>
                    {node.items.map((child) => (
                        <TreeItem
                            key={child.id}
                            node={child}
                            depth={depth + 1}
                            selectedId={selectedId}
                            onSelect={onSelect}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export default function App() {
    const [selectedId, setSelectedId] = useState<string | null>(null)

    const findNode = (node: FileNode, id: string): FileNode | null => {
        if (node.id === id) return node
        for (const child of node.items) {
            const found = findNode(child, id)
            if (found) return found
        }
        return null
    }

    const selectedNode = selectedId ? findNode(INITIAL_DATA, selectedId) : null

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>File Explorer</h2>
            <div style={{ display: 'flex', gap: 16 }}>
                <div style={{
                    width: 260,
                    border: '1px solid var(--pg-card-border)',
                    borderRadius: 8,
                    padding: 10,
                    background: 'var(--pg-card)',
                    minHeight: 300,
                }}>
                    {INITIAL_DATA.items.map((item) => (
                        <TreeItem
                            key={item.id}
                            node={item}
                            selectedId={selectedId}
                            onSelect={setSelectedId}
                        />
                    ))}
                </div>
                <div style={{
                    flex: 1,
                    border: '1px solid var(--pg-card-border)',
                    borderRadius: 8,
                    padding: 16,
                    background: 'var(--pg-card)',
                    minHeight: 300,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--pg-muted)',
                }}>
                    {selectedNode
                        ? <div><strong>Selected:</strong> {selectedNode.name}</div>
                        : <div>Click a file to select it</div>
                    }
                </div>
            </div>
        </div>
    )
}
`}],entryFile:"App.tsx",height:450};function F(){const[r]=s.useState(c);return e.jsxs(a,{title:"File Explorer (Recursive)",playgroundConfig:p,sourceCode:m,children:[e.jsx("p",{children:"This component demonstrates recursive rendering of a tree structure. It's a common interview question to test knowledge of recursion and state management."}),e.jsx("div",{style:{marginTop:20,width:300,border:"1px solid var(--border-color)",borderRadius:8,padding:10,background:"var(--bg-secondary)",minHeight:400},children:r.items.map(t=>e.jsx(d,{node:t},t.id))}),e.jsxs("div",{style:{marginTop:40,padding:20,background:"var(--bg-tertiary)",borderRadius:8},children:[e.jsx("h3",{children:"Under the Hood: Recursive Component"}),e.jsx("p",{children:"The key to this problem is a component that renders itself:"}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsx("pre",{style:{margin:0},children:`const TreeItem = ({ node }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div>
      <div onClick={() => setIsOpen(!isOpen)}>
        {node.name}
      </div>

      {/* Recursion happens here */}
      {isOpen && node.items.map(child => (
        <TreeItem key={child.id} node={child} />
      ))}
    </div>
  )
}`})})]})]})}export{F as default,p as playgroundConfig};
//# sourceMappingURL=FileExplorer-CHo0zHkp.js.map
