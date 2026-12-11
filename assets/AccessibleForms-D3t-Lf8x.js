import{j as r,r as t}from"./react-vendor-olMRkPl8.js";import{L as c}from"./lesson-layout-NT7USJ6a.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const m=`import { useState } from 'react'\r
import { LessonLayout } from '@components/lesson-layout'\r
import type { PlaygroundVariant } from '@components/playground'\r
import sourceCode from './AccessibleForms.tsx?raw'\r
\r
export const playgroundVariants: PlaygroundVariant[] = [\r
    {\r
        id: 'placeholder-only',\r
        label: 'Before — placeholders as labels',\r
        description:\r
            "The form uses placeholders instead of <label>s, has no programmatic error association, and shows errors as a coloured paragraph. Screen-reader users won't hear field names; sighted-but-zoomed users lose context once they start typing.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [email, setEmail] = useState('')\r
    const [submitted, setSubmitted] = useState(false)\r
    const invalid = submitted && !email.includes('@')\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Inaccessible signup</h2>\r
            <form onSubmit={e => { e.preventDefault(); setSubmitted(true) }}>\r
                <input\r
                    type="text"\r
                    value={email}\r
                    onChange={e => setEmail(e.target.value)}\r
                    placeholder="Email"\r
                    style={{ display: 'block', padding: 6, width: '100%', marginBottom: 8 }}\r
                />\r
                {invalid && <p style={{ color: 'red' }}>That doesn't look like an email</p>}\r
                <button type="submit">Sign up</button>\r
            </form>\r
            <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 12 }}>\r
                No label, no aria-describedby on the error, no role="alert". Screen-reader silent on submit.\r
            </p>\r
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
        id: 'accessible',\r
        label: 'After — labels + error association',\r
        description:\r
            "Visible <label> tied to the input via htmlFor/id. Errors get an id and are associated to the input via aria-describedby and aria-invalid. The error message has role='alert' so AT announces it on submit.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState } from 'react'\r
\r
export default function App() {\r
    const [email, setEmail] = useState('')\r
    const [submitted, setSubmitted] = useState(false)\r
    const invalid = submitted && !email.includes('@')\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>\r
            <h2>Accessible signup</h2>\r
            <form onSubmit={e => { e.preventDefault(); setSubmitted(true) }}>\r
                <label htmlFor="email" style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>\r
                    Email address\r
                </label>\r
                <input\r
                    id="email"\r
                    type="email"\r
                    value={email}\r
                    onChange={e => setEmail(e.target.value)}\r
                    aria-invalid={invalid}\r
                    aria-describedby={invalid ? 'email-error' : undefined}\r
                    style={{ display: 'block', padding: 6, width: '100%', marginBottom: 8, borderColor: invalid ? '#ef4444' : 'var(--pg-input-border)' }}\r
                />\r
                {invalid && (\r
                    <p id="email-error" role="alert" style={{ color: '#ef4444', marginBottom: 8 }}>\r
                        Please include an "@" in your email address.\r
                    </p>\r
                )}\r
                <button type="submit">Sign up</button>\r
            </form>\r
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
        description: "The kata's original signup form playground.",\r
        files: [\r
            {\r
                name: 'App.tsx',\r
                language: 'tsx',\r
                code: \`import { useState } from 'react'\r
\r
interface FieldError {\r
    name?: string\r
    email?: string\r
    password?: string\r
}\r
\r
export default function App() {\r
    const [values, setValues] = useState({ name: '', email: '', password: '' })\r
    const [errors, setErrors] = useState<FieldError>({})\r
    const [submitted, setSubmitted] = useState(false)\r
\r
    const validate = (): FieldError => {\r
        const errs: FieldError = {}\r
        if (!values.name.trim()) errs.name = 'Name is required'\r
        if (!values.email.trim()) {\r
            errs.email = 'Email is required'\r
        } else if (!values.email.includes('@')) {\r
            errs.email = 'Please enter a valid email address'\r
        }\r
        if (!values.password) {\r
            errs.password = 'Password is required'\r
        } else if (values.password.length < 8) {\r
            errs.password = 'Password must be at least 8 characters'\r
        }\r
        return errs\r
    }\r
\r
    const handleSubmit = (e: React.FormEvent) => {\r
        e.preventDefault()\r
        const errs = validate()\r
        setErrors(errs)\r
        if (Object.keys(errs).length === 0) {\r
            setSubmitted(true)\r
            setTimeout(() => setSubmitted(false), 3000)\r
        }\r
    }\r
\r
    const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {\r
        setValues(prev => ({ ...prev, [field]: e.target.value }))\r
        setErrors(prev => ({ ...prev, [field]: undefined }))\r
    }\r
\r
    const fieldStyle = (hasError: boolean) => ({\r
        width: '100%',\r
        padding: '8px 12px',\r
        border: \\\`2px solid \\\${hasError ? '#d32f2f' : '#ccc'}\\\`,\r
        borderRadius: 6,\r
        fontSize: 14,\r
        boxSizing: 'border-box' as const,\r
    })\r
\r
    return (\r
        <div style={{ padding: 16, fontFamily: 'sans-serif', maxWidth: 400 }}>\r
            <h2>Accessible Form</h2>\r
            <form onSubmit={handleSubmit} noValidate>\r
                <div style={{ marginBottom: 16 }}>\r
                    <label htmlFor="name" style={{ display: 'block', marginBottom: 4, fontWeight: 'bold' }}>\r
                        Name <span aria-label="required" style={{ color: '#d32f2f' }}>*</span>\r
                    </label>\r
                    <input\r
                        id="name"\r
                        type="text"\r
                        value={values.name}\r
                        onChange={handleChange('name')}\r
                        aria-required="true"\r
                        aria-invalid={!!errors.name}\r
                        aria-describedby={errors.name ? 'name-error' : undefined}\r
                        style={fieldStyle(!!errors.name)}\r
                    />\r
                    {errors.name && (\r
                        <div id="name-error" role="alert" style={{ color: '#d32f2f', fontSize: 13, marginTop: 4 }}>\r
                            {errors.name}\r
                        </div>\r
                    )}\r
                </div>\r
\r
                <div style={{ marginBottom: 16 }}>\r
                    <label htmlFor="email" style={{ display: 'block', marginBottom: 4, fontWeight: 'bold' }}>\r
                        Email <span aria-label="required" style={{ color: '#d32f2f' }}>*</span>\r
                    </label>\r
                    <input\r
                        id="email"\r
                        type="email"\r
                        value={values.email}\r
                        onChange={handleChange('email')}\r
                        aria-required="true"\r
                        aria-invalid={!!errors.email}\r
                        aria-describedby={errors.email ? 'email-error' : undefined}\r
                        style={fieldStyle(!!errors.email)}\r
                    />\r
                    {errors.email && (\r
                        <div id="email-error" role="alert" style={{ color: '#d32f2f', fontSize: 13, marginTop: 4 }}>\r
                            {errors.email}\r
                        </div>\r
                    )}\r
                </div>\r
\r
                <div style={{ marginBottom: 16 }}>\r
                    <label htmlFor="password" style={{ display: 'block', marginBottom: 4, fontWeight: 'bold' }}>\r
                        Password <span aria-label="required" style={{ color: '#d32f2f' }}>*</span>\r
                    </label>\r
                    <input\r
                        id="password"\r
                        type="password"\r
                        value={values.password}\r
                        onChange={handleChange('password')}\r
                        aria-required="true"\r
                        aria-invalid={!!errors.password}\r
                        aria-describedby={errors.password ? 'password-error' : 'password-hint'}\r
                        style={fieldStyle(!!errors.password)}\r
                    />\r
                    <div id="password-hint" style={{ color: 'var(--pg-muted)', fontSize: 12, marginTop: 4 }}>\r
                        Must be at least 8 characters\r
                    </div>\r
                    {errors.password && (\r
                        <div id="password-error" role="alert" style={{ color: '#d32f2f', fontSize: 13, marginTop: 4 }}>\r
                            {errors.password}\r
                        </div>\r
                    )}\r
                </div>\r
\r
                <button\r
                    type="submit"\r
                    style={{\r
                        padding: '10px 24px',\r
                        background: '#1976d2',\r
                        color: '#fff',\r
                        border: 'none',\r
                        borderRadius: 6,\r
                        fontSize: 15,\r
                        cursor: 'pointer',\r
                    }}\r
                >\r
                    Submit\r
                </button>\r
\r
                {submitted && (\r
                    <div\r
                        role="status"\r
                        aria-live="polite"\r
                        style={{\r
                            marginTop: 16,\r
                            padding: 12,\r
                            background: '#e8f5e9',\r
                            borderRadius: 8,\r
                            color: '#2e7d32',\r
                            border: '1px solid #c8e6c9',\r
                        }}\r
                    >\r
                        Form submitted successfully!\r
                    </div>\r
                )}\r
            </form>\r
        </div>\r
    )\r
}\r
\`,\r
            },\r
        ],\r
        entryFile: 'App.tsx',\r
        height: 500,\r
    },\r
]\r
\r
export default function AccessibleForms() {\r
    return (\r
        <LessonLayout title="Accessible Forms" playgroundVariants={playgroundVariants} sourceCode={sourceCode}>\r
            <p>\r
                Create forms that everyone can use. Learn proper labeling, error handling, and validation\r
                for accessible form experiences.\r
            </p>\r
\r
            {/* Section 1: Labels */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Proper Labeling</h2>\r
                <p>Every form input must have an associated label.</p>\r
\r
                <pre>\r
                    <code>{\`// Explicit label with htmlFor\r
<label htmlFor="email">Email:</label>\r
<input id="email" type="email" />\r
\r
// Implicit label (wrapping)\r
<label>\r
  Email:\r
  <input type="email" />\r
</label>\r
\r
// Missing label (BAD)\r
<input type="email" placeholder="Email" />\r
// Placeholder is NOT a label!\`}</code>\r
                </pre>\r
            </section>\r
\r
            {/* Section 2: Required Fields */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Required Fields</h2>\r
                <p>Indicate required fields clearly.</p>\r
\r
                <pre>\r
                    <code>{\`<label htmlFor="name">\r
  Name <span aria-label="required">*</span>\r
</label>\r
<input\r
  id="name"\r
  type="text"\r
  required\r
  aria-required="true"\r
/>\`}</code>\r
                </pre>\r
            </section>\r
\r
            {/* Section 3: Error Messages */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Error Messages</h2>\r
                <p>Associate error messages with inputs using aria-describedby.</p>\r
\r
                <pre>\r
                    <code>{\`function EmailInput() {\r
  const [error, setError] = useState('');\r
\r
  return (\r
    <>\r
      <label htmlFor="email">Email:</label>\r
      <input\r
        id="email"\r
        type="email"\r
        aria-invalid={!!error}\r
        aria-describedby={error ? 'email-error' : undefined}\r
      />\r
      {error && (\r
        <div id="email-error" role="alert">\r
          {error}\r
        </div>\r
      )}\r
    </>\r
  );\r
}\`}</code>\r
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
                    <h3>Try it:</h3>\r
                    <AccessibleFormDemo />\r
                </div>\r
            </section>\r
\r
            {/* Section 4: Field Groups */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Grouping Related Fields</h2>\r
                <p>\r
                    Use <code>fieldset</code> and <code>legend</code> for related fields.\r
                </p>\r
\r
                <pre>\r
                    <code>{\`<fieldset>\r
  <legend>Shipping Address</legend>\r
  <label htmlFor="street">Street:</label>\r
  <input id="street" type="text" />\r
\r
  <label htmlFor="city">City:</label>\r
  <input id="city" type="text" />\r
</fieldset>\`}</code>\r
                </pre>\r
            </section>\r
\r
            {/* Section 5: Best Practices */}\r
            <section style={{ marginBottom: 'var(--space-8)' }}>\r
                <h2>Form Accessibility Best Practices</h2>\r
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
                    <h3 style={{ color: 'white', marginBottom: 'var(--space-3)' }}>Do's:</h3>\r
                    <ul style={{ paddingLeft: 'var(--space-6)' }}>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Always use labels with inputs\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Mark required fields clearly\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Associate errors with inputs\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Use appropriate input types\r
                        </li>\r
                        <li style={{ color: 'white', marginBottom: 'var(--space-2)' }}>\r
                            Provide helpful error messages\r
                        </li>\r
                        <li style={{ color: 'white' }}>Test with keyboard and screen reader</li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            {/* Key Takeaways */}\r
            <section>\r
                <h2>Key Takeaways</h2>\r
                <ul>\r
                    <li>Every input needs a proper label</li>\r
                    <li>\r
                        Use <code>required</code> and <code>aria-required</code>\r
                    </li>\r
                    <li>\r
                        Associate errors with <code>aria-describedby</code>\r
                    </li>\r
                    <li>\r
                        Mark invalid inputs with <code>aria-invalid</code>\r
                    </li>\r
                    <li>\r
                        Group related fields with <code>fieldset</code>\r
                    </li>\r
                    <li>Provide clear, helpful error messages</li>\r
                </ul>\r
            </section>\r
        </LessonLayout>\r
    )\r
}\r
\r
// Demo component\r
\r
function AccessibleFormDemo() {\r
    const [email, setEmail] = useState('')\r
    const [error, setError] = useState('')\r
    const [success, setSuccess] = useState(false)\r
\r
    const handleSubmit = (e: React.FormEvent) => {\r
        e.preventDefault()\r
\r
        if (!email) {\r
            setError('Email is required')\r
            return\r
        }\r
\r
        if (!email.includes('@')) {\r
            setError('Please enter a valid email address')\r
            return\r
        }\r
\r
        setError('')\r
        setSuccess(true)\r
        setTimeout(() => setSuccess(false), 3000)\r
    }\r
\r
    return (\r
        <form onSubmit={handleSubmit}>\r
            <div style={{ marginBottom: 'var(--space-4)' }}>\r
                <label htmlFor="demo-email" style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 'bold' }}>\r
                    Email: <span aria-label="required" style={{ color: 'var(--color-error)' }}>*</span>\r
                </label>\r
                <input\r
                    id="demo-email"\r
                    type="email"\r
                    value={email}\r
                    onChange={(e) => {\r
                        setEmail(e.target.value)\r
                        setError('')\r
                    }}\r
                    aria-invalid={!!error}\r
                    aria-describedby={error ? 'demo-email-error' : undefined}\r
                    aria-required="true"\r
                    style={{\r
                        width: '100%',\r
                        padding: 'var(--space-3)',\r
                        border: \`1px solid \${error ? 'var(--color-error)' : 'var(--border-color)'}\`,\r
                        borderRadius: 'var(--radius-md)',\r
                        fontSize: 'var(--font-size-base)',\r
                    }}\r
                />\r
                {error && (\r
                    <div\r
                        id="demo-email-error"\r
                        role="alert"\r
                        style={{\r
                            marginTop: 'var(--space-2)',\r
                            color: 'var(--color-error)',\r
                            fontSize: 'var(--font-size-sm)',\r
                        }}\r
                    >\r
                        {error}\r
                    </div>\r
                )}\r
            </div>\r
\r
            <button\r
                type="submit"\r
                style={{\r
                    padding: 'var(--space-3) var(--space-6)',\r
                    background: 'var(--color-primary-500)',\r
                    color: 'white',\r
                    border: 'none',\r
                    borderRadius: 'var(--radius-md)',\r
                    cursor: 'pointer',\r
                }}\r
            >\r
                Submit\r
            </button>\r
\r
            {success && (\r
                <div\r
                    role="status"\r
                    aria-live="polite"\r
                    style={{\r
                        marginTop: 'var(--space-4)',\r
                        padding: 'var(--space-3)',\r
                        background: 'var(--color-success)',\r
                        color: 'white',\r
                        borderRadius: 'var(--radius-md)',\r
                    }}\r
                >\r
                    Form submitted successfully!\r
                </div>\r
            )}\r
        </form>\r
    )\r
}\r
`,p=[{id:"placeholder-only",label:"Before — placeholders as labels",description:"The form uses placeholders instead of <label>s, has no programmatic error association, and shows errors as a coloured paragraph. Screen-reader users won't hear field names; sighted-but-zoomed users lose context once they start typing.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [email, setEmail] = useState('')
    const [submitted, setSubmitted] = useState(false)
    const invalid = submitted && !email.includes('@')

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Inaccessible signup</h2>
            <form onSubmit={e => { e.preventDefault(); setSubmitted(true) }}>
                <input
                    type="text"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Email"
                    style={{ display: 'block', padding: 6, width: '100%', marginBottom: 8 }}
                />
                {invalid && <p style={{ color: 'red' }}>That doesn't look like an email</p>}
                <button type="submit">Sign up</button>
            </form>
            <p style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 12 }}>
                No label, no aria-describedby on the error, no role="alert". Screen-reader silent on submit.
            </p>
        </div>
    )
}
`}],entryFile:"App.tsx",height:320},{id:"accessible",label:"After — labels + error association",description:"Visible <label> tied to the input via htmlFor/id. Errors get an id and are associated to the input via aria-describedby and aria-invalid. The error message has role='alert' so AT announces it on submit.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

export default function App() {
    const [email, setEmail] = useState('')
    const [submitted, setSubmitted] = useState(false)
    const invalid = submitted && !email.includes('@')

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif' }}>
            <h2>Accessible signup</h2>
            <form onSubmit={e => { e.preventDefault(); setSubmitted(true) }}>
                <label htmlFor="email" style={{ display: 'block', marginBottom: 4, fontWeight: 600 }}>
                    Email address
                </label>
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    aria-invalid={invalid}
                    aria-describedby={invalid ? 'email-error' : undefined}
                    style={{ display: 'block', padding: 6, width: '100%', marginBottom: 8, borderColor: invalid ? '#ef4444' : 'var(--pg-input-border)' }}
                />
                {invalid && (
                    <p id="email-error" role="alert" style={{ color: '#ef4444', marginBottom: 8 }}>
                        Please include an "@" in your email address.
                    </p>
                )}
                <button type="submit">Sign up</button>
            </form>
        </div>
    )
}
`}],entryFile:"App.tsx",height:320},{id:"rich",label:"Original demo",description:"The kata's original signup form playground.",files:[{name:"App.tsx",language:"tsx",code:`import { useState } from 'react'

interface FieldError {
    name?: string
    email?: string
    password?: string
}

export default function App() {
    const [values, setValues] = useState({ name: '', email: '', password: '' })
    const [errors, setErrors] = useState<FieldError>({})
    const [submitted, setSubmitted] = useState(false)

    const validate = (): FieldError => {
        const errs: FieldError = {}
        if (!values.name.trim()) errs.name = 'Name is required'
        if (!values.email.trim()) {
            errs.email = 'Email is required'
        } else if (!values.email.includes('@')) {
            errs.email = 'Please enter a valid email address'
        }
        if (!values.password) {
            errs.password = 'Password is required'
        } else if (values.password.length < 8) {
            errs.password = 'Password must be at least 8 characters'
        }
        return errs
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const errs = validate()
        setErrors(errs)
        if (Object.keys(errs).length === 0) {
            setSubmitted(true)
            setTimeout(() => setSubmitted(false), 3000)
        }
    }

    const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setValues(prev => ({ ...prev, [field]: e.target.value }))
        setErrors(prev => ({ ...prev, [field]: undefined }))
    }

    const fieldStyle = (hasError: boolean) => ({
        width: '100%',
        padding: '8px 12px',
        border: \`2px solid \${hasError ? '#d32f2f' : '#ccc'}\`,
        borderRadius: 6,
        fontSize: 14,
        boxSizing: 'border-box' as const,
    })

    return (
        <div style={{ padding: 16, fontFamily: 'sans-serif', maxWidth: 400 }}>
            <h2>Accessible Form</h2>
            <form onSubmit={handleSubmit} noValidate>
                <div style={{ marginBottom: 16 }}>
                    <label htmlFor="name" style={{ display: 'block', marginBottom: 4, fontWeight: 'bold' }}>
                        Name <span aria-label="required" style={{ color: '#d32f2f' }}>*</span>
                    </label>
                    <input
                        id="name"
                        type="text"
                        value={values.name}
                        onChange={handleChange('name')}
                        aria-required="true"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        style={fieldStyle(!!errors.name)}
                    />
                    {errors.name && (
                        <div id="name-error" role="alert" style={{ color: '#d32f2f', fontSize: 13, marginTop: 4 }}>
                            {errors.name}
                        </div>
                    )}
                </div>

                <div style={{ marginBottom: 16 }}>
                    <label htmlFor="email" style={{ display: 'block', marginBottom: 4, fontWeight: 'bold' }}>
                        Email <span aria-label="required" style={{ color: '#d32f2f' }}>*</span>
                    </label>
                    <input
                        id="email"
                        type="email"
                        value={values.email}
                        onChange={handleChange('email')}
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        style={fieldStyle(!!errors.email)}
                    />
                    {errors.email && (
                        <div id="email-error" role="alert" style={{ color: '#d32f2f', fontSize: 13, marginTop: 4 }}>
                            {errors.email}
                        </div>
                    )}
                </div>

                <div style={{ marginBottom: 16 }}>
                    <label htmlFor="password" style={{ display: 'block', marginBottom: 4, fontWeight: 'bold' }}>
                        Password <span aria-label="required" style={{ color: '#d32f2f' }}>*</span>
                    </label>
                    <input
                        id="password"
                        type="password"
                        value={values.password}
                        onChange={handleChange('password')}
                        aria-required="true"
                        aria-invalid={!!errors.password}
                        aria-describedby={errors.password ? 'password-error' : 'password-hint'}
                        style={fieldStyle(!!errors.password)}
                    />
                    <div id="password-hint" style={{ color: 'var(--pg-muted)', fontSize: 12, marginTop: 4 }}>
                        Must be at least 8 characters
                    </div>
                    {errors.password && (
                        <div id="password-error" role="alert" style={{ color: '#d32f2f', fontSize: 13, marginTop: 4 }}>
                            {errors.password}
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    style={{
                        padding: '10px 24px',
                        background: '#1976d2',
                        color: '#fff',
                        border: 'none',
                        borderRadius: 6,
                        fontSize: 15,
                        cursor: 'pointer',
                    }}
                >
                    Submit
                </button>

                {submitted && (
                    <div
                        role="status"
                        aria-live="polite"
                        style={{
                            marginTop: 16,
                            padding: 12,
                            background: '#e8f5e9',
                            borderRadius: 8,
                            color: '#2e7d32',
                            border: '1px solid #c8e6c9',
                        }}
                    >
                        Form submitted successfully!
                    </div>
                )}
            </form>
        </div>
    )
}
`}],entryFile:"App.tsx",height:500}];function y(){return r.jsxs(c,{title:"Accessible Forms",playgroundVariants:p,sourceCode:m,children:[r.jsx("p",{children:"Create forms that everyone can use. Learn proper labeling, error handling, and validation for accessible form experiences."}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Proper Labeling"}),r.jsx("p",{children:"Every form input must have an associated label."}),r.jsx("pre",{children:r.jsx("code",{children:`// Explicit label with htmlFor
<label htmlFor="email">Email:</label>
<input id="email" type="email" />

// Implicit label (wrapping)
<label>
  Email:
  <input type="email" />
</label>

// Missing label (BAD)
<input type="email" placeholder="Email" />
// Placeholder is NOT a label!`})})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Required Fields"}),r.jsx("p",{children:"Indicate required fields clearly."}),r.jsx("pre",{children:r.jsx("code",{children:`<label htmlFor="name">
  Name <span aria-label="required">*</span>
</label>
<input
  id="name"
  type="text"
  required
  aria-required="true"
/>`})})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Error Messages"}),r.jsx("p",{children:"Associate error messages with inputs using aria-describedby."}),r.jsx("pre",{children:r.jsx("code",{children:`function EmailInput() {
  const [error, setError] = useState('');

  return (
    <>
      <label htmlFor="email">Email:</label>
      <input
        id="email"
        type="email"
        aria-invalid={!!error}
        aria-describedby={error ? 'email-error' : undefined}
      />
      {error && (
        <div id="email-error" role="alert">
          {error}
        </div>
      )}
    </>
  );
}`})}),r.jsxs("div",{style:{background:"var(--bg-secondary)",padding:"var(--space-6)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{children:"Try it:"}),r.jsx(u,{})]})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Grouping Related Fields"}),r.jsxs("p",{children:["Use ",r.jsx("code",{children:"fieldset"})," and ",r.jsx("code",{children:"legend"})," for related fields."]}),r.jsx("pre",{children:r.jsx("code",{children:`<fieldset>
  <legend>Shipping Address</legend>
  <label htmlFor="street">Street:</label>
  <input id="street" type="text" />

  <label htmlFor="city">City:</label>
  <input id="city" type="text" />
</fieldset>`})})]}),r.jsxs("section",{style:{marginBottom:"var(--space-8)"},children:[r.jsx("h2",{children:"Form Accessibility Best Practices"}),r.jsxs("div",{style:{background:"var(--color-success)",color:"white",padding:"var(--space-4)",borderRadius:"var(--radius-lg)",marginTop:"var(--space-4)"},children:[r.jsx("h3",{style:{color:"white",marginBottom:"var(--space-3)"},children:"Do's:"}),r.jsxs("ul",{style:{paddingLeft:"var(--space-6)"},children:[r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Always use labels with inputs"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Mark required fields clearly"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Associate errors with inputs"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Use appropriate input types"}),r.jsx("li",{style:{color:"white",marginBottom:"var(--space-2)"},children:"Provide helpful error messages"}),r.jsx("li",{style:{color:"white"},children:"Test with keyboard and screen reader"})]})]})]}),r.jsxs("section",{children:[r.jsx("h2",{children:"Key Takeaways"}),r.jsxs("ul",{children:[r.jsx("li",{children:"Every input needs a proper label"}),r.jsxs("li",{children:["Use ",r.jsx("code",{children:"required"})," and ",r.jsx("code",{children:"aria-required"})]}),r.jsxs("li",{children:["Associate errors with ",r.jsx("code",{children:"aria-describedby"})]}),r.jsxs("li",{children:["Mark invalid inputs with ",r.jsx("code",{children:"aria-invalid"})]}),r.jsxs("li",{children:["Group related fields with ",r.jsx("code",{children:"fieldset"})]}),r.jsx("li",{children:"Provide clear, helpful error messages"})]})]})]})}function u(){const[i,o]=t.useState(""),[e,a]=t.useState(""),[d,l]=t.useState(!1),n=s=>{if(s.preventDefault(),!i){a("Email is required");return}if(!i.includes("@")){a("Please enter a valid email address");return}a(""),l(!0),setTimeout(()=>l(!1),3e3)};return r.jsxs("form",{onSubmit:n,children:[r.jsxs("div",{style:{marginBottom:"var(--space-4)"},children:[r.jsxs("label",{htmlFor:"demo-email",style:{display:"block",marginBottom:"var(--space-2)",fontWeight:"bold"},children:["Email: ",r.jsx("span",{"aria-label":"required",style:{color:"var(--color-error)"},children:"*"})]}),r.jsx("input",{id:"demo-email",type:"email",value:i,onChange:s=>{o(s.target.value),a("")},"aria-invalid":!!e,"aria-describedby":e?"demo-email-error":void 0,"aria-required":"true",style:{width:"100%",padding:"var(--space-3)",border:`1px solid ${e?"var(--color-error)":"var(--border-color)"}`,borderRadius:"var(--radius-md)",fontSize:"var(--font-size-base)"}}),e&&r.jsx("div",{id:"demo-email-error",role:"alert",style:{marginTop:"var(--space-2)",color:"var(--color-error)",fontSize:"var(--font-size-sm)"},children:e})]}),r.jsx("button",{type:"submit",style:{padding:"var(--space-3) var(--space-6)",background:"var(--color-primary-500)",color:"white",border:"none",borderRadius:"var(--radius-md)",cursor:"pointer"},children:"Submit"}),d&&r.jsx("div",{role:"status","aria-live":"polite",style:{marginTop:"var(--space-4)",padding:"var(--space-3)",background:"var(--color-success)",color:"white",borderRadius:"var(--radius-md)"},children:"Form submitted successfully!"})]})}export{y as default,p as playgroundVariants};
//# sourceMappingURL=AccessibleForms-D3t-Lf8x.js.map
