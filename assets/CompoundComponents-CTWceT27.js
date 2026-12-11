import{j as n,r as t}from"./react-vendor-olMRkPl8.js";import{L as p}from"./lesson-layout-NT7USJ6a.js";import{D as u}from"./diagram-k6dL6BqA.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";function x(){return n.jsxs(u,{title:"Compound Components — Context flow",caption:"The parent owns shared state and exposes it through Context. Named children subscribe via useContext, so the consumer composes structure freely without prop-drilling.",viewBox:"0 0 720 300",children:[n.jsx("rect",{x:"20",y:"40",width:"680",height:"240",rx:"10",className:"box-accent"}),n.jsx("text",{x:"40",y:"68",className:"label",children:"<Accordion>"}),n.jsx("text",{x:"40",y:"86",className:"label-mono",children:"openIndex · setOpenIndex"}),n.jsx("text",{x:"40",y:"104",className:"label-accent",children:"CONTEXT.PROVIDER"}),[120,320,520].map((e,r)=>n.jsxs("g",{children:[n.jsx("rect",{x:e,y:"130",width:"180",height:"120",rx:"8",className:"box"}),n.jsx("text",{x:e+14,y:"154",className:"label",children:"<Accordion.Item>"}),n.jsx("rect",{x:e+14,y:"172",width:"152",height:"28",rx:"4",className:"box-muted"}),n.jsx("text",{x:e+24,y:"190",className:"label-mono",children:"<Header>"}),n.jsx("rect",{x:e+14,y:"208",width:"152",height:"28",rx:"4",className:"box-muted"}),n.jsx("text",{x:e+24,y:"226",className:"label-mono",children:"<Panel>"})]},r)),[210,410,610].map((e,r)=>n.jsx("path",{d:`M 360 110 Q 360 120, ${e} 130`,className:"arrow-accent",markerEnd:"url(#arrowhead-accent)"},r)),n.jsx("text",{x:"360",y:"276",textAnchor:"middle",className:"label-muted",children:"useContext reads shared state — no props needed"})]})}const m=`import { createContext, useContext, useState, ReactNode } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import { CompoundComponentsDiagram } from '@components/diagrams'\r
\r
import sourceCode from './CompoundComponents.tsx?raw'\r
\r
// Compound component pattern example\r
const AccordionContext = createContext<{\r
  openIndex: number | null\r
  setOpenIndex: (index: number | null) => void\r
} | null>(null)\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
  {\r
    id: 'prop-explosion',\r
    label: 'Before — prop explosion',\r
    description:\r
      'A monolithic Accordion takes the entire structure as data props (items + renderHeader + renderPanel). The API balloons every time someone needs control over a sub-part.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { useState } from 'react'\r
\r
interface Item { id: string; title: string; body: string }\r
\r
function Accordion({\r
    items,\r
    activeId,\r
    onChange,\r
    renderHeader,\r
    renderBody,\r
}: {\r
    items: Item[]\r
    activeId: string | null\r
    onChange: (id: string | null) => void\r
    renderHeader?: (item: Item) => React.ReactNode\r
    renderBody?: (item: Item) => React.ReactNode\r
}) {\r
    return (\r
        <div style={{ border: '1px solid var(--pg-card-border)', borderRadius: 6 }}>\r
            {items.map(item => (\r
                <div key={item.id} style={{ borderTop: '1px solid var(--pg-card-border)' }}>\r
                    <button\r
                        onClick={() => onChange(item.id === activeId ? null : item.id)}\r
                        style={{ display: 'block', width: '100%', padding: 12, textAlign: 'left', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--pg-card-text)' }}\r
                    >\r
                        {renderHeader ? renderHeader(item) : item.title}\r
                    </button>\r
                    {item.id === activeId && (\r
                        <div style={{ padding: 12, background: 'var(--pg-card)' }}>\r
                            {renderBody ? renderBody(item) : item.body}\r
                        </div>\r
                    )}\r
                </div>\r
            ))}\r
        </div>\r
    )\r
}\r
\r
export default function App() {\r
    const [activeId, setActiveId] = useState<string | null>(null)\r
    const items = [\r
        { id: 'a', title: 'Section A', body: 'Body A' },\r
        { id: 'b', title: 'Section B', body: 'Body B' },\r
    ]\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Prop-driven Accordion</h2>\r
            <Accordion items={items} activeId={activeId} onChange={setActiveId} />\r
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
    id: 'compound',\r
    label: 'After — compound API',\r
    description:\r
      "Expose the structure as <Accordion><Accordion.Item><Accordion.Header /><Accordion.Panel /></Accordion.Item></Accordion>. Shared state lives in Context. The consumer arranges the parts however they like — no new props needed.",\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { createContext, useContext, useState, ReactNode } from 'react'\r
\r
interface Ctx { activeId: string | null; setActiveId: (id: string | null) => void }\r
const AccordionCtx = createContext<Ctx | null>(null)\r
function useAccordion() {\r
    const ctx = useContext(AccordionCtx)\r
    if (!ctx) throw new Error('Accordion.* must be used inside <Accordion>')\r
    return ctx\r
}\r
const ItemCtx = createContext<string>('')\r
\r
function Accordion({ children }: { children: ReactNode }) {\r
    const [activeId, setActiveId] = useState<string | null>(null)\r
    return (\r
        <AccordionCtx.Provider value={{ activeId, setActiveId }}>\r
            <div style={{ border: '1px solid var(--pg-card-border)', borderRadius: 6 }}>{children}</div>\r
        </AccordionCtx.Provider>\r
    )\r
}\r
function Item({ id, children }: { id: string; children: ReactNode }) {\r
    return <ItemCtx.Provider value={id}><div style={{ borderTop: '1px solid var(--pg-card-border)' }}>{children}</div></ItemCtx.Provider>\r
}\r
function Header({ children }: { children: ReactNode }) {\r
    const { activeId, setActiveId } = useAccordion()\r
    const id = useContext(ItemCtx)\r
    return (\r
        <button\r
            onClick={() => setActiveId(id === activeId ? null : id)}\r
            style={{ display: 'block', width: '100%', padding: 12, textAlign: 'left', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--pg-card-text)' }}\r
        >\r
            {children}\r
        </button>\r
    )\r
}\r
function Panel({ children }: { children: ReactNode }) {\r
    const { activeId } = useAccordion()\r
    const id = useContext(ItemCtx)\r
    if (id !== activeId) return null\r
    return <div style={{ padding: 12, background: 'var(--pg-card)' }}>{children}</div>\r
}\r
Accordion.Item = Item\r
Accordion.Header = Header\r
Accordion.Panel = Panel\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Compound Accordion</h2>\r
            <Accordion>\r
                <Accordion.Item id="a">\r
                    <Accordion.Header>Section A</Accordion.Header>\r
                    <Accordion.Panel>Body A</Accordion.Panel>\r
                </Accordion.Item>\r
                <Accordion.Item id="b">\r
                    <Accordion.Header>Section B</Accordion.Header>\r
                    <Accordion.Panel>Body B</Accordion.Panel>\r
                </Accordion.Item>\r
            </Accordion>\r
        </div>\r
    )\r
}\r
\`,\r
      },\r
    ],\r
    entryFile: 'App.tsx',\r
    height: 360,\r
  },\r
  {\r
    id: 'original',\r
    label: 'Original demo',\r
    description: 'The kata\\'s original Accordion playground.',\r
    files: [\r
      {\r
        name: 'App.tsx',\r
        language: 'tsx',\r
        code: \`import { Accordion, AccordionItem, AccordionHeader, AccordionPanel } from './Accordion'\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Compound Components: Accordion</h2>\r
            <p>Click the headers to toggle panels. Only one panel is open at a time.</p>\r
            <Accordion>\r
                <AccordionItem index={0}>\r
                    <AccordionHeader>What is React?</AccordionHeader>\r
                    <AccordionPanel>\r
                        React is a JavaScript library for building user interfaces.\r
                    </AccordionPanel>\r
                </AccordionItem>\r
                <AccordionItem index={1}>\r
                    <AccordionHeader>What are Compound Components?</AccordionHeader>\r
                    <AccordionPanel>\r
                        Components that work together to share state and provide a flexible API.\r
                    </AccordionPanel>\r
                </AccordionItem>\r
                <AccordionItem index={2}>\r
                    <AccordionHeader>Why use this pattern?</AccordionHeader>\r
                    <AccordionPanel>\r
                        It provides flexibility and a clean, declarative API for complex components.\r
                    </AccordionPanel>\r
                </AccordionItem>\r
            </Accordion>\r
        </div>\r
    )\r
}\r
\`,\r
    },\r
    {\r
      name: 'Accordion.tsx',\r
      language: 'tsx',\r
      code: \`import { createContext, useContext, useState, ReactNode } from 'react'\r
\r
const AccordionContext = createContext<{\r
    openIndex: number | null\r
    setOpenIndex: (index: number | null) => void\r
} | null>(null)\r
\r
const AccordionItemContext = createContext<{ index: number } | null>(null)\r
\r
export function Accordion({ children }: { children: ReactNode }) {\r
    const [openIndex, setOpenIndex] = useState<number | null>(null)\r
\r
    return (\r
        <AccordionContext.Provider value={{ openIndex, setOpenIndex }}>\r
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>\r
                {children}\r
            </div>\r
        </AccordionContext.Provider>\r
    )\r
}\r
\r
export function AccordionItem({ index, children }: { index: number; children: ReactNode }) {\r
    return (\r
        <AccordionItemContext.Provider value={{ index }}>\r
            <div>{children}</div>\r
        </AccordionItemContext.Provider>\r
    )\r
}\r
\r
export function AccordionHeader({ children }: { children: ReactNode }) {\r
    const context = useContext(AccordionContext)\r
    const itemContext = useContext(AccordionItemContext)\r
\r
    if (!context) throw new Error('AccordionHeader must be used within Accordion')\r
    if (!itemContext) throw new Error('AccordionHeader must be used within AccordionItem')\r
\r
    const { index } = itemContext\r
\r
    return (\r
        <button\r
            onClick={() => context.setOpenIndex(context.openIndex === index ? null : index)}\r
            style={{\r
                padding: 12,\r
                background: '#3b82f6',\r
                color: 'white',\r
                border: 'none',\r
                borderRadius: 6,\r
                cursor: 'pointer',\r
                textAlign: 'left',\r
                width: '100%',\r
                fontSize: 14,\r
            }}\r
        >\r
            {children}\r
        </button>\r
    )\r
}\r
\r
export function AccordionPanel({ children }: { children: ReactNode }) {\r
    const context = useContext(AccordionContext)\r
    const itemContext = useContext(AccordionItemContext)\r
\r
    if (!context) throw new Error('AccordionPanel must be used within Accordion')\r
    if (!itemContext) throw new Error('AccordionPanel must be used within AccordionItem')\r
\r
    const { index } = itemContext\r
\r
    if (context.openIndex !== index) return null\r
\r
    return (\r
        <div style={{ padding: 16, background: 'var(--pg-card)', color: 'var(--pg-card-text)', borderRadius: 6 }}>\r
            {children}\r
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
export default function CompoundComponents() {\r
  return (\r
    <LessonLayout title="Compound Components" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
      <div>\r
        <p>\r
          Compound components work together to form a complete UI. They share implicit state and\r
          provide a flexible, declarative API.\r
        </p>\r
\r
        <CompoundComponentsDiagram />\r
\r
        {/* Section 1: What are Compound Components */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>What are Compound Components?</h2>\r
          <p>\r
            Components that work together, sharing state implicitly through context. Think of HTML\r
            elements like <code>&lt;select&gt;</code> and <code>&lt;option&gt;</code>.\r
          </p>\r
\r
          <pre>\r
            <code>{\`// Compound component API\r
      <Accordion>\r
      <Accordion.Item>\r
          <Accordion.Header>Section 1</Accordion.Header>\r
          <Accordion.Panel>Content 1</Accordion.Panel>\r
      </Accordion.Item>\r
      <Accordion.Item>\r
          <Accordion.Header>Section 2</Accordion.Header>\r
          <Accordion.Panel>Content 2</Accordion.Panel>\r
      </Accordion.Item>\r
      </Accordion>\`}</code>\r
          </pre>\r
        </section>\r
\r
        {/* Section 2: Benefits */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Benefits</h2>\r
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
            <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Advantages:</h3>\r
            <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Flexible and expressive API\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Separation of concerns\r
              </li>\r
              <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                Implicit state sharing\r
              </li>\r
              <li style={{ color: 'white' }}>Easy to understand and maintain</li>\r
            </ul>\r
          </div>\r
        </section>\r
\r
        {/* Section 3: Example - Accordion */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>Example: Accordion Component</h2>\r
\r
          <div\r
            style={{\r
              background: 'var(--bg-secondary)',\r
              padding: 'var(--space-6)',\r
              borderRadius: 'var(--radius-lg)',\r
              marginTop: 'var(--space-4)',\r
            }}\r
          >\r
            <h3>Interactive Demo:</h3>\r
            <Accordion>\r
              <AccordionItem index={0}>\r
                <AccordionHeader>What is React?</AccordionHeader>\r
                <AccordionPanel>\r
                  React is a JavaScript library for building user interfaces.\r
                </AccordionPanel>\r
              </AccordionItem>\r
              <AccordionItem index={1}>\r
                <AccordionHeader>What are Compound Components?</AccordionHeader>\r
                <AccordionPanel>\r
                  Components that work together to share state and provide a flexible API.\r
                </AccordionPanel>\r
              </AccordionItem>\r
              <AccordionItem index={2}>\r
                <AccordionHeader>Why use this pattern?</AccordionHeader>\r
                <AccordionPanel>\r
                  It provides flexibility and a clean, declarative API for complex components.\r
                </AccordionPanel>\r
              </AccordionItem>\r
            </Accordion>\r
\r
            <pre style={{ marginTop: 'var(--space-4)' }}>\r
              <code>{\`// Implementation\r
      const AccordionContext = createContext(null);\r
\r
      function Accordion({ children }) {\r
      const [openIndex, setOpenIndex] = useState(null);\r
\r
      return (\r
          <AccordionContext.Provider value={{ openIndex, setOpenIndex }}>\r
          <div>{children}</div>\r
          </AccordionContext.Provider>\r
      );\r
      }\r
\r
      function AccordionItem({ index, children }) {\r
      return <div>{children}</div>;\r
      }\r
\r
      function AccordionHeader({ children }) {\r
      const { openIndex, setOpenIndex } = useContext(AccordionContext);\r
      const index = /* get from parent */;\r
\r
      return (\r
          <button onClick={() => setOpenIndex(openIndex === index ? null : index)}>\r
          {children}\r
          </button>\r
      );\r
      }\r
\r
      function AccordionPanel({ children }) {\r
      const { openIndex } = useContext(AccordionContext);\r
      const index = /* get from parent */;\r
\r
      if (openIndex !== index) return null;\r
      return <div>{children}</div>;\r
      }\`}</code>\r
            </pre>\r
\r
            <h3 style={{ marginTop: 'var(--space-6)', marginBottom: 'var(--space-3)' }}>\r
              How it Works:\r
            </h3>\r
            <p>The parent \`Accordion\` holds the state, and children communicate via Context:</p>\r
\r
            <h4 style={{ marginTop: 'var(--space-4)' }}>1. Implicit State Sharing</h4>\r
            <pre>\r
              <code>{\`const AccordionContext = createContext<{\r
      openIndex: number | null\r
      setOpenIndex: (index: number | null) => void\r
      } | null>(null)\`}</code>\r
            </pre>\r
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>\r
              The <code>Accordion</code> component provides this context to all children.\r
            </p>\r
\r
            <h4 style={{ marginTop: 'var(--space-4)' }}>2. Toggling State (Header)</h4>\r
            <pre>\r
              <code>{\`// Inside AccordionHeader\r
      const { openIndex, setOpenIndex } = useContext(AccordionContext);\r
\r
      // Toggle logic: if already open, close it (null), otherwise open this index\r
      onClick={() => setOpenIndex(openIndex === index ? null : index)}\`}</code>\r
            </pre>\r
\r
            <h4 style={{ marginTop: 'var(--space-4)' }}>3. Conditional Rendering (Panel)</h4>\r
            <pre>\r
              <code>{\`// Inside AccordionPanel\r
      const { openIndex } = useContext(AccordionContext);\r
\r
      // Only render children if this panel is the open one\r
      if (openIndex !== index) return null;\r
      return <div>{children}</div>;\`}</code>\r
            </pre>\r
          </div>\r
        </section>\r
\r
        {/* When NOT to use */}\r
        <section style={{ marginBottom: 'var(--space-8)' }}>\r
          <h2>When NOT to Use Compound Components</h2>\r
          <p>\r
            Compound components are not free. Each part adds API surface, learning curve,\r
            and Provider/Consumer machinery. Reach for them only when the structure is\r
            actually variable. Specifically, prefer plain props when:\r
          </p>\r
          <ul>\r
            <li>\r
              <strong>The structure is fixed.</strong> A <code>{'<PageHeader title="..." actions={...} />'}</code>\r
              that always renders the same shape doesn't benefit from a compound API. The named slots\r
              pattern (or just props) is simpler.\r
            </li>\r
            <li>\r
              <strong>Consumers never want to reorder, omit, or repeat parts.</strong> If every\r
              consumer of <code>&lt;Card&gt;</code> always uses Header / Body / Footer in that order,\r
              named slots beat compound hierarchy.\r
            </li>\r
            <li>\r
              <strong>You need strong type checks on combinations.</strong> Compound APIs let consumers\r
              place <code>&lt;Tabs.Panel&gt;</code> outside <code>&lt;Tabs&gt;</code> — TypeScript can't prevent\r
              that. Runtime hierarchy errors help, but a single component with a discriminated-union\r
              prop catches more at compile time.\r
            </li>\r
            <li>\r
              <strong>The component is single-use and unlikely to be reused.</strong> The Context +\r
              hook + named subcomponents overhead pays back across many call sites; for a one-off\r
              UI it's just ceremony.\r
            </li>\r
            <li>\r
              <strong>Performance is sensitive and the tree is deep.</strong> Each compound part is\r
              its own component subscribing to Context. For shallow trees the cost is invisible;\r
              for deeply nested compound subcomponents on a hot path, profile before assuming\r
              this is the right shape.\r
            </li>\r
          </ul>\r
          <p>\r
            Rule of thumb: start with props. Reach for the compound pattern when the second\r
            consumer asks to lay out the parts differently.\r
          </p>\r
        </section>\r
\r
        {/* Key Takeaways */}\r
        <section>\r
          <h2>Key Takeaways</h2>\r
          <ul>\r
            <li>Compound components share state through context</li>\r
            <li>Provides flexible, declarative API</li>\r
            <li>Components work together as a cohesive unit</li>\r
            <li>Great for complex UI patterns (tabs, accordions, menus)</li>\r
            <li>Use them when consumers actually want to compose structure — not when the layout is fixed</li>\r
          </ul>\r
        </section>\r
      </div>\r
    </LessonLayout>\r
  )\r
}\r
\r
// Accordion implementation\r
\r
// Context for individual accordion items to share their index\r
const AccordionItemContext = createContext<{ index: number } | null>(null)\r
\r
function Accordion({ children }: { children: ReactNode }) {\r
  const [openIndex, setOpenIndex] = useState<number | null>(null)\r
\r
  return (\r
    <AccordionContext.Provider value={{ openIndex, setOpenIndex }}>\r
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>\r
        {children}\r
      </div>\r
    </AccordionContext.Provider>\r
  )\r
}\r
\r
function AccordionItem({ index, children }: { index: number; children: ReactNode }) {\r
  return (\r
    <AccordionItemContext.Provider value={{ index }}>\r
      <div>{children}</div>\r
    </AccordionItemContext.Provider>\r
  )\r
}\r
\r
function AccordionHeader({ children }: { children: ReactNode }) {\r
  const context = useContext(AccordionContext)\r
  const itemContext = useContext(AccordionItemContext)\r
\r
  if (!context) throw new Error('AccordionHeader must be used within Accordion')\r
  if (!itemContext) throw new Error('AccordionHeader must be used within AccordionItem')\r
\r
  const { index } = itemContext\r
\r
  return (\r
    <button\r
      onClick={() => context.setOpenIndex(context.openIndex === index ? null : index)}\r
      style={{\r
        padding: 'var(--space-3)',\r
        background: 'var(--color-primary-500)',\r
        color: 'white',\r
        border: 'none',\r
        borderRadius: 'var(--radius-md)',\r
        cursor: 'pointer',\r
        textAlign: 'left',\r
        width: '100%',\r
      }}\r
    >\r
      {children}\r
    </button>\r
  )\r
}\r
\r
function AccordionPanel({ children }: { children: ReactNode }) {\r
  const context = useContext(AccordionContext)\r
  const itemContext = useContext(AccordionItemContext)\r
\r
  if (!context) throw new Error('AccordionPanel must be used within Accordion')\r
  if (!itemContext) throw new Error('AccordionPanel must be used within AccordionItem')\r
\r
  const { index } = itemContext\r
\r
  if (context.openIndex !== index) return null\r
\r
  return (\r
    <div\r
      style={{\r
        padding: 'var(--space-4)',\r
        background: 'var(--bg-tertiary)',\r
        borderRadius: 'var(--radius-md)',\r
      }}\r
    >\r
      {children}\r
    </div>\r
  )\r
}\r
`,s=t.createContext(null),h=[{id:"prop-explosion",label:"Before — prop explosion",description:"A monolithic Accordion takes the entire structure as data props (items + renderHeader + renderPanel). The API balloons every time someone needs control over a sub-part.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

interface Item { id: string; title: string; body: string }

function Accordion({
    items,
    activeId,
    onChange,
    renderHeader,
    renderBody,
}: {
    items: Item[]
    activeId: string | null
    onChange: (id: string | null) => void
    renderHeader?: (item: Item) => React.ReactNode
    renderBody?: (item: Item) => React.ReactNode
}) {
    return (
        <div style={{ border: '1px solid var(--pg-card-border)', borderRadius: 6 }}>
            {items.map(item => (
                <div key={item.id} style={{ borderTop: '1px solid var(--pg-card-border)' }}>
                    <button
                        onClick={() => onChange(item.id === activeId ? null : item.id)}
                        style={{ display: 'block', width: '100%', padding: 12, textAlign: 'left', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--pg-card-text)' }}
                    >
                        {renderHeader ? renderHeader(item) : item.title}
                    </button>
                    {item.id === activeId && (
                        <div style={{ padding: 12, background: 'var(--pg-card)' }}>
                            {renderBody ? renderBody(item) : item.body}
                        </div>
                    )}
                </div>
            ))}
        </div>
    )
}

export default function App() {
    const [activeId, setActiveId] = useState<string | null>(null)
    const items = [
        { id: 'a', title: 'Section A', body: 'Body A' },
        { id: 'b', title: 'Section B', body: 'Body B' },
    ]
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Prop-driven Accordion</h2>
            <Accordion items={items} activeId={activeId} onChange={setActiveId} />
        </div>
    )
}
`}],entryFile:"App.tsx",height:320},{id:"compound",label:"After — compound API",description:"Expose the structure as <Accordion><Accordion.Item><Accordion.Header /><Accordion.Panel /></Accordion.Item></Accordion>. Shared state lives in Context. The consumer arranges the parts however they like — no new props needed.",files:[{name:"App.tsx",language:"tsx",code:`import { createContext, useContext, useState, ReactNode } from 'react'

interface Ctx { activeId: string | null; setActiveId: (id: string | null) => void }
const AccordionCtx = createContext<Ctx | null>(null)
function useAccordion() {
    const ctx = useContext(AccordionCtx)
    if (!ctx) throw new Error('Accordion.* must be used inside <Accordion>')
    return ctx
}
const ItemCtx = createContext<string>('')

function Accordion({ children }: { children: ReactNode }) {
    const [activeId, setActiveId] = useState<string | null>(null)
    return (
        <AccordionCtx.Provider value={{ activeId, setActiveId }}>
            <div style={{ border: '1px solid var(--pg-card-border)', borderRadius: 6 }}>{children}</div>
        </AccordionCtx.Provider>
    )
}
function Item({ id, children }: { id: string; children: ReactNode }) {
    return <ItemCtx.Provider value={id}><div style={{ borderTop: '1px solid var(--pg-card-border)' }}>{children}</div></ItemCtx.Provider>
}
function Header({ children }: { children: ReactNode }) {
    const { activeId, setActiveId } = useAccordion()
    const id = useContext(ItemCtx)
    return (
        <button
            onClick={() => setActiveId(id === activeId ? null : id)}
            style={{ display: 'block', width: '100%', padding: 12, textAlign: 'left', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--pg-card-text)' }}
        >
            {children}
        </button>
    )
}
function Panel({ children }: { children: ReactNode }) {
    const { activeId } = useAccordion()
    const id = useContext(ItemCtx)
    if (id !== activeId) return null
    return <div style={{ padding: 12, background: 'var(--pg-card)' }}>{children}</div>
}
Accordion.Item = Item
Accordion.Header = Header
Accordion.Panel = Panel

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Compound Accordion</h2>
            <Accordion>
                <Accordion.Item id="a">
                    <Accordion.Header>Section A</Accordion.Header>
                    <Accordion.Panel>Body A</Accordion.Panel>
                </Accordion.Item>
                <Accordion.Item id="b">
                    <Accordion.Header>Section B</Accordion.Header>
                    <Accordion.Panel>Body B</Accordion.Panel>
                </Accordion.Item>
            </Accordion>
        </div>
    )
}
`}],entryFile:"App.tsx",height:360},{id:"original",label:"Original demo",description:"The kata's original Accordion playground.",files:[{name:"App.tsx",language:"tsx",code:`import { Accordion, AccordionItem, AccordionHeader, AccordionPanel } from './Accordion'

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Compound Components: Accordion</h2>
            <p>Click the headers to toggle panels. Only one panel is open at a time.</p>
            <Accordion>
                <AccordionItem index={0}>
                    <AccordionHeader>What is React?</AccordionHeader>
                    <AccordionPanel>
                        React is a JavaScript library for building user interfaces.
                    </AccordionPanel>
                </AccordionItem>
                <AccordionItem index={1}>
                    <AccordionHeader>What are Compound Components?</AccordionHeader>
                    <AccordionPanel>
                        Components that work together to share state and provide a flexible API.
                    </AccordionPanel>
                </AccordionItem>
                <AccordionItem index={2}>
                    <AccordionHeader>Why use this pattern?</AccordionHeader>
                    <AccordionPanel>
                        It provides flexibility and a clean, declarative API for complex components.
                    </AccordionPanel>
                </AccordionItem>
            </Accordion>
        </div>
    )
}
`},{name:"Accordion.tsx",language:"tsx",code:`import { createContext, useContext, useState, ReactNode } from 'react'

const AccordionContext = createContext<{
    openIndex: number | null
    setOpenIndex: (index: number | null) => void
} | null>(null)

const AccordionItemContext = createContext<{ index: number } | null>(null)

export function Accordion({ children }: { children: ReactNode }) {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    return (
        <AccordionContext.Provider value={{ openIndex, setOpenIndex }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {children}
            </div>
        </AccordionContext.Provider>
    )
}

export function AccordionItem({ index, children }: { index: number; children: ReactNode }) {
    return (
        <AccordionItemContext.Provider value={{ index }}>
            <div>{children}</div>
        </AccordionItemContext.Provider>
    )
}

export function AccordionHeader({ children }: { children: ReactNode }) {
    const context = useContext(AccordionContext)
    const itemContext = useContext(AccordionItemContext)

    if (!context) throw new Error('AccordionHeader must be used within Accordion')
    if (!itemContext) throw new Error('AccordionHeader must be used within AccordionItem')

    const { index } = itemContext

    return (
        <button
            onClick={() => context.setOpenIndex(context.openIndex === index ? null : index)}
            style={{
                padding: 12,
                background: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: 6,
                cursor: 'pointer',
                textAlign: 'left',
                width: '100%',
                fontSize: 14,
            }}
        >
            {children}
        </button>
    )
}

export function AccordionPanel({ children }: { children: ReactNode }) {
    const context = useContext(AccordionContext)
    const itemContext = useContext(AccordionItemContext)

    if (!context) throw new Error('AccordionPanel must be used within Accordion')
    if (!itemContext) throw new Error('AccordionPanel must be used within AccordionItem')

    const { index } = itemContext

    if (context.openIndex !== index) return null

    return (
        <div style={{ padding: 16, background: 'var(--pg-card)', color: 'var(--pg-card-text)', borderRadius: 6 }}>
            {children}
        </div>
    )
}
`}],entryFile:"App.tsx",height:400}];function y(){return n.jsx(p,{title:"Compound Components",playgroundVariants:h,sourceCode:m,children:n.jsxs("div",{children:[n.jsx("p",{children:"Compound components work together to form a complete UI. They share implicit state and provide a flexible, declarative API."}),n.jsx(x,{}),n.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[n.jsx("h2",{children:"What are Compound Components?"}),n.jsxs("p",{children:["Components that work together, sharing state implicitly through context. Think of HTML elements like ",n.jsx("code",{children:"<select>"})," and ",n.jsx("code",{children:"<option>"}),"."]}),n.jsx("pre",{children:n.jsx("code",{children:`// Compound component API
      <Accordion>
      <Accordion.Item>
          <Accordion.Header>Section 1</Accordion.Header>
          <Accordion.Panel>Content 1</Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item>
          <Accordion.Header>Section 2</Accordion.Header>
          <Accordion.Panel>Content 2</Accordion.Panel>
      </Accordion.Item>
      </Accordion>`})})]}),n.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[n.jsx("h2",{children:"Benefits"}),n.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[n.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Advantages:"}),n.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[n.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Flexible and expressive API"}),n.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Separation of concerns"}),n.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Implicit state sharing"}),n.jsx("li",{style:{color:"white"},children:"Easy to understand and maintain"})]})]})]}),n.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[n.jsx("h2",{children:"Example: Accordion Component"}),n.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[n.jsx("h3",{children:"Interactive Demo:"}),n.jsxs(A,{children:[n.jsxs(c,{index:0,children:[n.jsx(d,{children:"What is React?"}),n.jsx(a,{children:"React is a JavaScript library for building user interfaces."})]}),n.jsxs(c,{index:1,children:[n.jsx(d,{children:"What are Compound Components?"}),n.jsx(a,{children:"Components that work together to share state and provide a flexible API."})]}),n.jsxs(c,{index:2,children:[n.jsx(d,{children:"Why use this pattern?"}),n.jsx(a,{children:"It provides flexibility and a clean, declarative API for complex components."})]})]}),n.jsx("pre",{style:{marginTop:"var(--space-4)"},children:n.jsx("code",{children:`// Implementation
      const AccordionContext = createContext(null);

      function Accordion({ children }) {
      const [openIndex, setOpenIndex] = useState(null);

      return (
          <AccordionContext.Provider value={{ openIndex, setOpenIndex }}>
          <div>{children}</div>
          </AccordionContext.Provider>
      );
      }

      function AccordionItem({ index, children }) {
      return <div>{children}</div>;
      }

      function AccordionHeader({ children }) {
      const { openIndex, setOpenIndex } = useContext(AccordionContext);
      const index = /* get from parent */;

      return (
          <button onClick={() => setOpenIndex(openIndex === index ? null : index)}>
          {children}
          </button>
      );
      }

      function AccordionPanel({ children }) {
      const { openIndex } = useContext(AccordionContext);
      const index = /* get from parent */;

      if (openIndex !== index) return null;
      return <div>{children}</div>;
      }`})}),n.jsx("h3",{style:{marginTop:"var(--space-6)",marginBottom:"var(--space-3)"},children:"How it Works:"}),n.jsx("p",{children:"The parent `Accordion` holds the state, and children communicate via Context:"}),n.jsx("h4",{style:{marginTop:"var(--space-4)"},children:"1. Implicit State Sharing"}),n.jsx("pre",{children:n.jsx("code",{children:`const AccordionContext = createContext<{
      openIndex: number | null
      setOpenIndex: (index: number | null) => void
      } | null>(null)`})}),n.jsxs("p",{style:{fontSize:"var(--font-size-sm)",color:"var(--text-secondary)"},children:["The ",n.jsx("code",{children:"Accordion"})," component provides this context to all children."]}),n.jsx("h4",{style:{marginTop:"var(--space-4)"},children:"2. Toggling State (Header)"}),n.jsx("pre",{children:n.jsx("code",{children:`// Inside AccordionHeader
      const { openIndex, setOpenIndex } = useContext(AccordionContext);

      // Toggle logic: if already open, close it (null), otherwise open this index
      onClick={() => setOpenIndex(openIndex === index ? null : index)}`})}),n.jsx("h4",{style:{marginTop:"var(--space-4)"},children:"3. Conditional Rendering (Panel)"}),n.jsx("pre",{children:n.jsx("code",{children:`// Inside AccordionPanel
      const { openIndex } = useContext(AccordionContext);

      // Only render children if this panel is the open one
      if (openIndex !== index) return null;
      return <div>{children}</div>;`})})]})]}),n.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[n.jsx("h2",{children:"When NOT to Use Compound Components"}),n.jsx("p",{children:"Compound components are not free. Each part adds API surface, learning curve, and Provider/Consumer machinery. Reach for them only when the structure is actually variable. Specifically, prefer plain props when:"}),n.jsxs("ul",{children:[n.jsxs("li",{children:[n.jsx("strong",{children:"The structure is fixed."})," A ",n.jsx("code",{children:'<PageHeader title="..." actions={...} />'}),"that always renders the same shape doesn't benefit from a compound API. The named slots pattern (or just props) is simpler."]}),n.jsxs("li",{children:[n.jsx("strong",{children:"Consumers never want to reorder, omit, or repeat parts."})," If every consumer of ",n.jsx("code",{children:"<Card>"})," always uses Header / Body / Footer in that order, named slots beat compound hierarchy."]}),n.jsxs("li",{children:[n.jsx("strong",{children:"You need strong type checks on combinations."})," Compound APIs let consumers place ",n.jsx("code",{children:"<Tabs.Panel>"})," outside ",n.jsx("code",{children:"<Tabs>"})," — TypeScript can't prevent that. Runtime hierarchy errors help, but a single component with a discriminated-union prop catches more at compile time."]}),n.jsxs("li",{children:[n.jsx("strong",{children:"The component is single-use and unlikely to be reused."})," The Context + hook + named subcomponents overhead pays back across many call sites; for a one-off UI it's just ceremony."]}),n.jsxs("li",{children:[n.jsx("strong",{children:"Performance is sensitive and the tree is deep."})," Each compound part is its own component subscribing to Context. For shallow trees the cost is invisible; for deeply nested compound subcomponents on a hot path, profile before assuming this is the right shape."]})]}),n.jsx("p",{children:"Rule of thumb: start with props. Reach for the compound pattern when the second consumer asks to lay out the parts differently."})]}),n.jsxs("section",{children:[n.jsx("h2",{children:"Key Takeaways"}),n.jsxs("ul",{children:[n.jsx("li",{children:"Compound components share state through context"}),n.jsx("li",{children:"Provides flexible, declarative API"}),n.jsx("li",{children:"Components work together as a cohesive unit"}),n.jsx("li",{children:"Great for complex UI patterns (tabs, accordions, menus)"}),n.jsx("li",{children:"Use them when consumers actually want to compose structure — not when the layout is fixed"})]})]})]})})}const l=t.createContext(null);function A({children:e}){const[r,o]=t.useState(null);return n.jsx(s.Provider,{value:{openIndex:r,setOpenIndex:o},children:n.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-2)"},children:e})})}function c({index:e,children:r}){return n.jsx(l.Provider,{value:{index:e},children:n.jsx("div",{children:r})})}function d({children:e}){const r=t.useContext(s),o=t.useContext(l);if(!r)throw new Error("AccordionHeader must be used within Accordion");if(!o)throw new Error("AccordionHeader must be used within AccordionItem");const{index:i}=o;return n.jsx("button",{onClick:()=>r.setOpenIndex(r.openIndex===i?null:i),style:{padding:"var(--space-3)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer",textAlign:"left",width:"100%"},children:e})}function a({children:e}){const r=t.useContext(s),o=t.useContext(l);if(!r)throw new Error("AccordionPanel must be used within Accordion");if(!o)throw new Error("AccordionPanel must be used within AccordionItem");const{index:i}=o;return r.openIndex!==i?null:n.jsx("div",{style:{padding:"var(--space-4)",background:"var(--bg-tertiary)",borderRadius:"var(--radius-md)"},children:e})}export{y as default,h as playgroundVariants};
//# sourceMappingURL=CompoundComponents-CTWceT27.js.map
