import{j as r}from"./react-vendor-olMRkPl8.js";import{L as o}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const s=`import { ReactNode } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import sourceCode from './ComponentsProps.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
    {\r
        id: 'lowercase-bug',\r
        label: 'Before — lowercase component name',\r
        description:\r
            "JSX uses lowercase for HTML tags and capitalized names for components. Naming the function 'greeting' makes <greeting> render as an unknown HTML element — React never calls the function, the props become DOM attributes, and a console warning appears.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`// Lowercase: React treats this as an unknown HTML element.\r
function greeting({ name }: { name: string }) {\r
    return <h3>Hello, {name}!</h3>\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Lowercase mistake</h2>\r
            {/* Renders as <greeting name="Ada" /> in the DOM — the function never runs. */}\r
            <greeting name="Ada" />\r
            <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>\r
                Open the console — React warns about an unknown element.\r
                The "Hello" text is missing because React never invokes the function.\r
            </p>\r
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
        id: 'capitalized',\r
        label: 'After — capitalize',\r
        description:\r
            'Capitalize the function name and React recognizes it as a component, calls it, and passes props as the first argument.',\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`function Greeting({ name }: { name: string }) {\r
    return <h3>Hello, {name}!</h3>\r
}\r
\r
export default function App() {\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Capitalized — works</h2>\r
            <Greeting name="Ada" />\r
            <Greeting name="Grace" />\r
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
        id: 'props-tour',\r
        label: 'Props patterns',\r
        description:\r
            'A wider tour of prop patterns: required props, defaults, children, and composition.',\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState, ReactNode } from 'react'\r
\r
function Greeting({ name, age }: { name: string; age: number }) {\r
    return (\r
        <div style={{ marginBottom: 12 }}>\r
            <h3 style={{ margin: 0 }}>Hello, {name}!</h3>\r
            <p style={{ margin: 0, color: 'var(--pg-muted)' }}>Age: {age}</p>\r
        </div>\r
    )\r
}\r
\r
function Card({ title, children }: { title: string; children: ReactNode }) {\r
    return (\r
        <div style={{\r
            border: '1px solid var(--pg-card-border)',\r
            borderRadius: 8,\r
            padding: 16,\r
            marginBottom: 12,\r
        }}>\r
            <h3 style={{ marginTop: 0 }}>{title}</h3>\r
            <div>{children}</div>\r
        </div>\r
    )\r
}\r
\r
function Badge({ label }: { label: string }) {\r
    return (\r
        <span style={{\r
            padding: '4px 10px',\r
            background: '#e0e7ff',\r
            color: '#3730a3',\r
            borderRadius: 6,\r
            fontSize: 13,\r
            marginRight: 6,\r
        }}>\r
            {label}\r
        </span>\r
    )\r
}\r
\r
export default function App() {\r
    const [name, setName] = useState('React')\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Components and Props</h2>\r
\r
            {/* Props demo */}\r
            <section style={{ marginBottom: 16 }}>\r
                <h3>Props</h3>\r
                <Greeting name="Alice" age={25} />\r
                <Greeting name="Bob" age={30} />\r
            </section>\r
\r
            {/* Children demo */}\r
            <section style={{ marginBottom: 16 }}>\r
                <h3>Children Prop</h3>\r
                <Card title="Welcome">\r
                    <p>This content is passed as children.</p>\r
                    <div style={{ display: 'flex', gap: 4 }}>\r
                        <Badge label="React" />\r
                        <Badge label="TypeScript" />\r
                        <Badge label="Props" />\r
                    </div>\r
                </Card>\r
            </section>\r
\r
            {/* Composition demo */}\r
            <section>\r
                <h3>Composition</h3>\r
                <input\r
                    value={name}\r
                    onChange={e => setName(e.target.value)}\r
                    placeholder="Enter a name..."\r
                    style={{ padding: 8, fontSize: 14, marginBottom: 8, width: '100%' }}\r
                />\r
                <Card title="Dynamic Card">\r
                    <Greeting name={name || 'World'} age={0} />\r
                </Card>\r
            </section>\r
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
export default function ComponentsProps() {\r
    return (\r
        <LessonLayout title="Components & Props" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
            <div>\r
            <p>\r
                Components are the building blocks of React applications. They let you split the UI into\r
                independent, reusable pieces.\r
            </p>\r
\r
            {/* Section 1: What are Components? */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>What are Components?</h2>\r
                <p>\r
                    In React 19, we primarily use <strong>function components</strong>. A component is just a\r
                    JavaScript function that returns JSX.\r
                </p>\r
\r
                <pre>\r
                    <code>{\`// A simple component\r
function Welcome() {\r
  return <h1>Hello, World!</h1>;\r
}\r
\r
// Using the component\r
<Welcome />\`}</code>\r
                </pre>\r
\r
                <div\r
                    style={{\r
                        background: 'var(--bg-secondary)',\r
                        padding: 'var(--space-6)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                    }}\r
                >\r
                    <h3>Live Example:</h3>\r
                    <Welcome />\r
                </div>\r
            </section>\r
\r
            {/* Section 2: Props */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Props: Passing Data to Components</h2>\r
                <p>\r
                    Props (short for "properties") let you pass data from parent to child components. Think\r
                    of them as function arguments.\r
                </p>\r
\r
                <pre>\r
                    <code>{\`// Component that accepts props\r
function Greeting({ name, age }: { name: string; age: number }) {\r
  return (\r
    <div>\r
      <h2>Hello, {name}!</h2>\r
      <p>You are {age} years old.</p>\r
    </div>\r
  );\r
}\r
\r
// Using the component with props\r
<Greeting name="Alice" age={25} />\r
<Greeting name="Bob" age={30} />\`}</code>\r
                </pre>\r
\r
                <div\r
                    style={{\r
                        background: 'var(--bg-secondary)',\r
                        padding: 'var(--space-6)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                    }}\r
                >\r
                    <h3>Live Examples:</h3>\r
                    <Greeting name="Alice" age={25} />\r
                    <Greeting name="Bob" age={30} />\r
                    <Greeting name="Charlie" age={35} />\r
                </div>\r
            </section>\r
\r
            {/* Section 3: Props Destructuring */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Props Destructuring</h2>\r
                <p>\r
                    You can destructure props directly in the function parameters for cleaner code. This is a\r
                    common pattern in modern React.\r
                </p>\r
\r
                <div\r
                    style={{\r
                        display: 'grid',\r
                        gridTemplateColumns: '1fr 1fr',\r
                        gap: 'var(--space-4)',\r
                        marginTop: 'var(--space-4)',\r
                    }}\r
                >\r
                    <div>\r
                        <h4>Without Destructuring:</h4>\r
                        <pre>\r
                            <code>{\`function Card(props) {\r
  return (\r
    <div>\r
      <h3>{props.title}</h3>\r
      <p>{props.description}</p>\r
    </div>\r
  );\r
}\`}</code>\r
                        </pre>\r
                    </div>\r
\r
                    <div>\r
                        <h4>With Destructuring (Better!):</h4>\r
                        <pre>\r
                            <code>{\`function Card({ title, description }) {\r
  return (\r
    <div>\r
      <h3>{title}</h3>\r
      <p>{description}</p>\r
    </div>\r
  );\r
}\`}</code>\r
                        </pre>\r
                    </div>\r
                </div>\r
            </section>\r
\r
            {/* Section 4: Children Prop */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>The Special "children" Prop</h2>\r
                <p>\r
                    The <code>children</code> prop is a special prop that contains whatever you put between\r
                    the opening and closing tags of a component. It's fundamental to component composition.\r
                </p>\r
\r
                <pre>\r
                    <code>{\`function Card({ title, children }: { title: string; children: ReactNode }) {\r
  return (\r
    <div className="card">\r
      <h3>{title}</h3>\r
      <div className="card-content">\r
        {children}\r
      </div>\r
    </div>\r
  );\r
}\r
\r
// Usage - anything between tags becomes "children"\r
<Card title="My Card">\r
  <p>This is the card content!</p>\r
  <button>Click me</button>\r
</Card>\`}</code>\r
                </pre>\r
\r
                <div\r
                    style={{\r
                        background: 'var(--bg-secondary)',\r
                        padding: 'var(--space-6)',\r
                        borderRadius: 'var(--radius-lg)',\r
                        marginTop: 'var(--space-4)',\r
                    }}\r
                >\r
                    <h3>Live Example:</h3>\r
                    <Card title="Welcome Card">\r
                        <p>This content is passed as the children prop!</p>\r
                        <p>You can pass multiple elements, and they all become children.</p>\r
                        <button\r
                            style={{\r
                                padding: 'var(--space-2) var(--space-4)',\r
                                background: 'var(--color-primary-500)',\r
                                color: 'white',\r
                                border: 'none',\r
                                borderRadius: 'var(--radius-md)',\r
                                cursor: 'pointer',\r
                            }}\r
                        >\r
                            Action Button\r
                        </button>\r
                    </Card>\r
                </div>\r
            </section>\r
\r
            {/* Section 5: Component Composition */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Component Composition</h2>\r
                <p>\r
                    One of React's superpowers is composing small components into larger ones. This makes\r
                    your code reusable and easier to maintain.\r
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
                    <h3>Live Example: User Profile</h3>\r
                    <UserProfile\r
                        name="Sarah Johnson"\r
                        role="Senior React Developer"\r
                        bio="Passionate about building accessible and performant web applications."\r
                        skills={['React', 'TypeScript', 'Performance Optimization']}\r
                    />\r
                </div>\r
\r
                <pre style={{ marginTop: 'var(--space-4)' }}>\r
                    <code>{\`// Composed from smaller components\r
function UserProfile({ name, role, bio, skills }) {\r
  return (\r
    <div>\r
      <Avatar name={name} />\r
      <UserInfo name={name} role={role} bio={bio} />\r
      <SkillsList skills={skills} />\r
    </div>\r
  );\r
}\`}</code>\r
                </pre>\r
            </section>\r
\r
            {/* Key Takeaways */}\r
            <section>\r
                <h2>Key Takeaways</h2>\r
                <ul>\r
                    <li>Components are reusable pieces of UI defined as functions that return JSX</li>\r
                    <li>Props let you pass data from parent to child components</li>\r
                    <li>Destructure props in function parameters for cleaner code</li>\r
                    <li>The children prop enables powerful composition patterns</li>\r
                    <li>Build complex UIs by composing small, focused components</li>\r
                    <li>Props are read-only - never modify them inside a component</li>\r
                </ul>\r
            </section>\r
            </div>\r
        </LessonLayout>\r
    )\r
}\r
\r
// Example components used in the lesson\r
\r
function Welcome() {\r
    return <h1 style={{ color: 'var(--color-primary-600)' }}>Hello, World!</h1>\r
}\r
\r
function Greeting({ name, age }: { name: string; age: number }) {\r
    return (\r
        <div style={{ marginBottom: 'var(--space-4)' }}>\r
            <h2 style={{ color: 'var(--color-accent-600)', marginBottom: 'var(--space-2)' }}>\r
                Hello, {name}!\r
            </h2>\r
            <p style={{ color: 'var(--text-secondary)' }}>You are {age} years old.</p>\r
        </div>\r
    )\r
}\r
\r
function Card({ title, children }: { title: string; children: ReactNode }) {\r
    return (\r
        <div\r
            style={{\r
                border: '1px solid var(--border-color)',\r
                borderRadius: 'var(--radius-lg)',\r
                padding: 'var(--space-6)',\r
                background: 'var(--bg-primary)',\r
            }}\r
        >\r
            <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--color-primary-600)' }}>\r
                {title}\r
            </h3>\r
            <div>{children}</div>\r
        </div>\r
    )\r
}\r
\r
// Composition example components\r
function Avatar({ name }: { name: string }) {\r
    const initials = name\r
        .split(' ')\r
        .map((n) => n[0])\r
        .join('')\r
\r
    return (\r
        <div\r
            style={{\r
                width: '80px',\r
                height: '80px',\r
                borderRadius: '50%',\r
                background: 'linear-gradient(135deg, var(--color-primary-500), var(--color-accent-500))',\r
                display: 'flex',\r
                alignItems: 'center',\r
                justifyContent: 'center',\r
                color: 'white',\r
                fontSize: 'var(--font-size-2xl)',\r
                fontWeight: 'var(--font-weight-bold)',\r
                marginBottom: 'var(--space-4)',\r
            }}\r
        >\r
            {initials}\r
        </div>\r
    )\r
}\r
\r
function UserInfo({ name, role, bio }: { name: string; role: string; bio: string }) {\r
    return (\r
        <div style={{ marginBottom: 'var(--space-4)' }}>\r
            <h3 style={{ marginBottom: 'var(--space-2)' }}>{name}</h3>\r
            <p style={{ color: 'var(--color-primary-600)', marginBottom: 'var(--space-3)' }}>{role}</p>\r
            <p style={{ color: 'var(--text-secondary)' }}>{bio}</p>\r
        </div>\r
    )\r
}\r
\r
function SkillsList({ skills }: { skills: string[] }) {\r
    return (\r
        <div>\r
            <h4 style={{ marginBottom: 'var(--space-2)' }}>Skills:</h4>\r
            <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>\r
                {skills.map((skill) => (\r
                    <span\r
                        key={skill}\r
                        style={{\r
                            padding: 'var(--space-2) var(--space-3)',\r
                            background: 'var(--surface-primary)',\r
                            color: 'var(--on-surface-primary)',\r
                            borderRadius: 'var(--radius-md)',\r
                            fontSize: 'var(--font-size-sm)',\r
                        }}\r
                    >\r
                        {skill}\r
                    </span>\r
                ))}\r
            </div>\r
        </div>\r
    )\r
}\r
\r
function UserProfile({\r
    name,\r
    role,\r
    bio,\r
    skills,\r
}: {\r
    name: string\r
    role: string\r
    bio: string\r
    skills: string[]\r
}) {\r
    return (\r
        <div\r
            style={{\r
                border: '1px solid var(--border-color)',\r
                borderRadius: 'var(--radius-lg)',\r
                padding: 'var(--space-6)',\r
                background: 'var(--bg-primary)',\r
            }}\r
        >\r
            <Avatar name={name} />\r
            <UserInfo name={name} role={role} bio={bio} />\r
            <SkillsList skills={skills} />\r
        </div>\r
    )\r
}\r
`,l=[{id:"lowercase-bug",label:"Before — lowercase component name",description:"JSX uses lowercase for HTML tags and capitalized names for components. Naming the function 'greeting' makes <greeting> render as an unknown HTML element — React never calls the function, the props become DOM attributes, and a console warning appears.",files:[{name:"App.tsx",language:"tsx",code:`// Lowercase: React treats this as an unknown HTML element.
function greeting({ name }: { name: string }) {
    return <h3>Hello, {name}!</h3>
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Lowercase mistake</h2>
            {/* Renders as <greeting name="Ada" /> in the DOM — the function never runs. */}
            <greeting name="Ada" />
            <p style={{ fontSize: 12, color: 'var(--pg-muted)' }}>
                Open the console — React warns about an unknown element.
                The "Hello" text is missing because React never invokes the function.
            </p>
        </div>
    )
}
`}],entryFile:"App.tsx",height:240},{id:"capitalized",label:"After — capitalize",description:"Capitalize the function name and React recognizes it as a component, calls it, and passes props as the first argument.",files:[{name:"App.tsx",language:"tsx",code:`function Greeting({ name }: { name: string }) {
    return <h3>Hello, {name}!</h3>
}

export default function App() {
    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Capitalized — works</h2>
            <Greeting name="Ada" />
            <Greeting name="Grace" />
        </div>
    )
}
`}],entryFile:"App.tsx",height:240},{id:"props-tour",label:"Props patterns",description:"A wider tour of prop patterns: required props, defaults, children, and composition.",files:[{name:"App.tsx",language:"tsx",code:`import { useState, ReactNode } from 'react'

function Greeting({ name, age }: { name: string; age: number }) {
    return (
        <div style={{ marginBottom: 12 }}>
            <h3 style={{ margin: 0 }}>Hello, {name}!</h3>
            <p style={{ margin: 0, color: 'var(--pg-muted)' }}>Age: {age}</p>
        </div>
    )
}

function Card({ title, children }: { title: string; children: ReactNode }) {
    return (
        <div style={{
            border: '1px solid var(--pg-card-border)',
            borderRadius: 8,
            padding: 16,
            marginBottom: 12,
        }}>
            <h3 style={{ marginTop: 0 }}>{title}</h3>
            <div>{children}</div>
        </div>
    )
}

function Badge({ label }: { label: string }) {
    return (
        <span style={{
            padding: '4px 10px',
            background: '#e0e7ff',
            color: '#3730a3',
            borderRadius: 6,
            fontSize: 13,
            marginRight: 6,
        }}>
            {label}
        </span>
    )
}

export default function App() {
    const [name, setName] = useState('React')

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Components and Props</h2>

            {/* Props demo */}
            <section style={{ marginBottom: 16 }}>
                <h3>Props</h3>
                <Greeting name="Alice" age={25} />
                <Greeting name="Bob" age={30} />
            </section>

            {/* Children demo */}
            <section style={{ marginBottom: 16 }}>
                <h3>Children Prop</h3>
                <Card title="Welcome">
                    <p>This content is passed as children.</p>
                    <div style={{ display: 'flex', gap: 4 }}>
                        <Badge label="React" />
                        <Badge label="TypeScript" />
                        <Badge label="Props" />
                    </div>
                </Card>
            </section>

            {/* Composition demo */}
            <section>
                <h3>Composition</h3>
                <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Enter a name..."
                    style={{ padding: 8, fontSize: 14, marginBottom: 8, width: '100%' }}
                />
                <Card title="Dynamic Card">
                    <Greeting name={name || 'World'} age={0} />
                </Card>
            </section>
        </div>
    )
}
`}],entryFile:"App.tsx",height:450}];function b(){return r.jsx(o,{title:"Components & Props",playgroundVariants:l,sourceCode:s,children:r.jsxs("div",{children:[r.jsx("p",{children:"Components are the building blocks of React applications. They let you split the UI into independent, reusable pieces."}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"What are Components?"}),r.jsxs("p",{children:["In React 19, we primarily use ",r.jsx("strong",{children:"function components"}),". A component is just a JavaScript function that returns JSX."]}),r.jsx("pre",{children:r.jsx("code",{children:`// A simple component
function Welcome() {
  return <h1>Hello, World!</h1>;
}

// Using the component
<Welcome />`})}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Live Example:"}),r.jsx(c,{})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Props: Passing Data to Components"}),r.jsx("p",{children:'Props (short for "properties") let you pass data from parent to child components. Think of them as function arguments.'}),r.jsx("pre",{children:r.jsx("code",{children:`// Component that accepts props
function Greeting({ name, age }: { name: string; age: number }) {
  return (
    <div>
      <h2>Hello, {name}!</h2>
      <p>You are {age} years old.</p>
    </div>
  );
}

// Using the component with props
<Greeting name="Alice" age={25} />
<Greeting name="Bob" age={30} />`})}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Live Examples:"}),r.jsx(t,{name:"Alice",age:25}),r.jsx(t,{name:"Bob",age:30}),r.jsx(t,{name:"Charlie",age:35})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Props Destructuring"}),r.jsx("p",{children:"You can destructure props directly in the function parameters for cleaner code. This is a common pattern in modern React."}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--space-4)",marginTop:"var(--space-4)"},children:[r.jsxs("div",{children:[r.jsx("h4",{children:"Without Destructuring:"}),r.jsx("pre",{children:r.jsx("code",{children:`function Card(props) {
  return (
    <div>
      <h3>{props.title}</h3>
      <p>{props.description}</p>
    </div>
  );
}`})})]}),r.jsxs("div",{children:[r.jsx("h4",{children:"With Destructuring (Better!):"}),r.jsx("pre",{children:r.jsx("code",{children:`function Card({ title, description }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}`})})]})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:'The Special "children" Prop'}),r.jsxs("p",{children:["The ",r.jsx("code",{children:"children"})," prop is a special prop that contains whatever you put between the opening and closing tags of a component. It's fundamental to component composition."]}),r.jsx("pre",{children:r.jsx("code",{children:`function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <div className="card-content">
        {children}
      </div>
    </div>
  );
}

// Usage - anything between tags becomes "children"
<Card title="My Card">
  <p>This is the card content!</p>
  <button>Click me</button>
</Card>`})}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Live Example:"}),r.jsxs(d,{title:"Welcome Card",children:[r.jsx("p",{children:"This content is passed as the children prop!"}),r.jsx("p",{children:"You can pass multiple elements, and they all become children."}),r.jsx("button",{style:{padding:"var(--space-2) var(--space-4)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Action Button"})]})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Component Composition"}),r.jsx("p",{children:"One of React's superpowers is composing small components into larger ones. This makes your code reusable and easier to maintain."}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Live Example: User Profile"}),r.jsx(g,{name:"Sarah Johnson",role:"Senior React Developer",bio:"Passionate about building accessible and performant web applications.",skills:["React","TypeScript","Performance Optimization"]})]}),r.jsx("pre",{style:{marginTop:"var(--space-4)"},children:r.jsx("code",{children:`// Composed from smaller components
function UserProfile({ name, role, bio, skills }) {
  return (
    <div>
      <Avatar name={name} />
      <UserInfo name={name} role={role} bio={bio} />
      <SkillsList skills={skills} />
    </div>
  );
}`})})]}),r.jsxs("section",{children:[r.jsx("h2",{children:"Key Takeaways"}),r.jsxs("ul",{children:[r.jsx("li",{children:"Components are reusable pieces of UI defined as functions that return JSX"}),r.jsx("li",{children:"Props let you pass data from parent to child components"}),r.jsx("li",{children:"Destructure props in function parameters for cleaner code"}),r.jsx("li",{children:"The children prop enables powerful composition patterns"}),r.jsx("li",{children:"Build complex UIs by composing small, focused components"}),r.jsx("li",{children:"Props are read-only - never modify them inside a component"})]})]})]})})}function c(){return r.jsx("h1",{style:{color:"var(--color-primary-600)"},children:"Hello, World!"})}function t({name:e,age:n}){return r.jsxs("div",{style:{marginBottom:"var(--space-4)"},children:[r.jsxs("h2",{style:{color:"var(--color-accent-600)",marginBottom:"var(--space-2)"},children:["Hello, ",e,"!"]}),r.jsxs("p",{style:{color:"var(--text-secondary)"},children:["You are ",n," years old."]})]})}function d({title:e,children:n}){return r.jsxs("div",{style:{border:"1px solid var(--border-color)",borderRadius:"var(--radius-lg)",padding:"var(--space-6)",background:"var(--bg-primary)"},children:[r.jsx("h3",{style:{marginBottom:"var(--space-4)",color:"var(--color-primary-600)"},children:e}),r.jsx("div",{children:n})]})}function p({name:e}){const n=e.split(" ").map(a=>a[0]).join("");return r.jsx("div",{style:{width:"80px",height:"80px",borderRadius:"50%",background:"linear-gradient(135deg, var(--color-primary-500), var(--color-accent-500))",display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontSize:"var(--font-size-2xl)",fontWeight:"var(--font-weight-bold)",marginBottom:"var(--space-4)"},children:n})}function m({name:e,role:n,bio:a}){return r.jsxs("div",{style:{marginBottom:"var(--space-4)"},children:[r.jsx("h3",{style:{marginBottom:"var(--space-2)"},children:e}),r.jsx("p",{style:{color:"var(--color-primary-600)",marginBottom:"var(--space-3)"},children:n}),r.jsx("p",{style:{color:"var(--text-secondary)"},children:a})]})}function h({skills:e}){return r.jsxs("div",{children:[r.jsx("h4",{style:{marginBottom:"var(--space-2)"},children:"Skills:"}),r.jsx("div",{style:{display:"flex",gap:"var(--space-2)",flexWrap:"wrap"},children:e.map(n=>r.jsx("span",{style:{padding:"var(--space-2) var(--space-3)",background:"var(--surface-primary)",color:"var(--on-surface-primary)",borderRadius:"var(--radius-md)",fontSize:"var(--font-size-sm)"},children:n},n))})]})}function g({name:e,role:n,bio:a,skills:i}){return r.jsxs("div",{style:{border:"1px solid var(--border-color)",borderRadius:"var(--radius-lg)",padding:"var(--space-6)",background:"var(--bg-primary)"},children:[r.jsx(p,{name:e}),r.jsx(m,{name:e,role:n,bio:a}),r.jsx(h,{skills:i})]})}export{b as default,l as playgroundVariants};
//# sourceMappingURL=ComponentsProps-xBk2KG5i.js.map
