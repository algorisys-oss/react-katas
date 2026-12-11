import{j as e}from"./react-vendor-olMRkPl8.js";import{L as t}from"./lesson-layout-NT7USJ6a.js";import{s}from"./architect-lesson.module-B1cXwdBE.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const r=`import { LessonLayout } from '@components/lesson-layout'\r
import sourceCode from './DesignSystemGovernance.tsx?raw'\r
import styles from './architect-lesson.module.css'\r
\r
export default function DesignSystemGovernance() {\r
    return (\r
        <LessonLayout title="Design-System Governance at Scale" sourceCode={sourceCode}>\r
            <div className={styles.prompt}>\r
                <span className={styles['prompt-label']}>Interview Prompt</span>\r
                <p className={styles['prompt-text']}>\r
                    "You're hired to lead design-system engineering across 50 product teams. The\r
                    current system is fragmented — three flavors of Button exist. How do you\r
                    govern this so it doesn't fragment again next year?"\r
                </p>\r
            </div>\r
\r
            <section className={styles.section}>\r
                <h2>Why this question exists</h2>\r
                <p>\r
                    This is a stakeholder-reasoning question disguised as a tech question. Anyone\r
                    can build a Button component. Almost nobody can keep 50 teams converging on the\r
                    same Button two years later. The interviewer wants to hear about adoption,\r
                    deprecation, RFC processes, and failure modes — not props APIs.\r
                </p>\r
            </section>\r
\r
            <section className={styles.section}>\r
                <h2>Pillars</h2>\r
\r
                <h3>1. Stakeholder map</h3>\r
                <p>\r
                    DS team, product engineers, designers, accessibility, brand, PM, executives.\r
                    Each wants different things. Engineers want fast unblocking; designers want\r
                    pixel control; accessibility wants WCAG; brand wants visual coherence; execs\r
                    want velocity. The governance model has to make each of those groups feel heard\r
                    or they will route around you.\r
                </p>\r
\r
                <h3>2. Versioning and breaking changes</h3>\r
                <p>\r
                    Strict semver. Deprecation windows of one major (or 6 months, whichever is\r
                    longer). Automated migration codemods for any breaking change — if you can't\r
                    write a codemod, you can't break the API.\r
                </p>\r
\r
                <h3>3. RFC process</h3>\r
                <p>\r
                    Public proposal template. Review committee that includes <em>rotating</em>{' '}\r
                    product engineers, not just the DS team — otherwise the DS team becomes a\r
                    black box. Public archive of decisions so new hires see the reasoning.\r
                </p>\r
\r
                <h3>4. Adoption levers</h3>\r
                <p>\r
                    Strong defaults. ESLint rules ("don't import raw colors, use tokens"). Figma\r
                    tokens synced to code. Office hours. Embedded DS engineers in product teams\r
                    quarterly — the highest-bandwidth feedback channel you have.\r
                </p>\r
\r
                <h3>5. Telemetry</h3>\r
                <p>\r
                    Usage analytics on every component: which props are used, who's still on v1,\r
                    how many teams override the styles. Without this you can't deprecate\r
                    confidently and v1 lives forever.\r
                </p>\r
\r
                <h3>6. Escape hatches</h3>\r
                <p>\r
                    <code>unstable_*</code> props. Local-override patterns. Allow controlled\r
                    deviation, because if you don't, teams fork. A controlled deviation is\r
                    visible and reversible; a fork is invisible until you discover it eighteen\r
                    months later in a brand audit.\r
                </p>\r
            </section>\r
\r
            <section className={styles.section}>\r
                <h2>Failure modes</h2>\r
                <div className={\`\${styles.callout} \${styles.pitfalls}\`}>\r
                    <ul>\r
                        <li>\r
                            <strong>DS team is a black box.</strong> RFCs take six weeks; engineers\r
                            stop contributing and build local components. You discover three\r
                            flavors of Button next year.\r
                        </li>\r
                        <li>\r
                            <strong>No deprecation discipline.</strong> v1 components live forever,\r
                            multiplying maintenance burden and confusing new hires.\r
                        </li>\r
                        <li>\r
                            <strong>No telemetry.</strong> You don't know what's used; you can't\r
                            deprecate; the system grows monotonically.\r
                        </li>\r
                        <li>\r
                            <strong>Brand and DS don't talk.</strong> Visual drift across products.\r
                            Customers notice before you do.\r
                        </li>\r
                        <li>\r
                            <strong>Treating governance as paperwork.</strong> Process without\r
                            adoption levers is theater. Lints and codemods do more than RFC\r
                            templates.\r
                        </li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            <section className={styles.section}>\r
                <h2>Follow-up questions to expect</h2>\r
                <div className={styles.followups}>\r
                    <ul>\r
                        <li>How do you handle a team that wants a one-off component for an experiment?</li>\r
                        <li>How does the DS team get headcount when it doesn't ship product features?</li>\r
                        <li>What's the on-call story for a DS bug that breaks 50 teams?</li>\r
                        <li>When do you fork the DS for a different platform (mobile, marketing site)?</li>\r
                        <li>How do you migrate the existing three flavors of Button without freezing feature work?</li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            <div className={styles.takeaways}>\r
                <h2>Key takeaways</h2>\r
                <ul>\r
                    <li>Governance is stakeholder management, not API design.</li>\r
                    <li>Adoption levers (lints, codemods, defaults) beat RFC templates.</li>\r
                    <li>Telemetry is non-optional — without it you can't deprecate.</li>\r
                    <li>Escape hatches make deviation visible. Their absence creates forks.</li>\r
                </ul>\r
            </div>\r
        </LessonLayout>\r
    )\r
}\r
`;function c(){return e.jsxs(t,{title:"Design-System Governance at Scale",sourceCode:r,children:[e.jsxs("div",{className:s.prompt,children:[e.jsx("span",{className:s["prompt-label"],children:"Interview Prompt"}),e.jsx("p",{className:s["prompt-text"],children:`"You're hired to lead design-system engineering across 50 product teams. The current system is fragmented — three flavors of Button exist. How do you govern this so it doesn't fragment again next year?"`})]}),e.jsxs("section",{className:s.section,children:[e.jsx("h2",{children:"Why this question exists"}),e.jsx("p",{children:"This is a stakeholder-reasoning question disguised as a tech question. Anyone can build a Button component. Almost nobody can keep 50 teams converging on the same Button two years later. The interviewer wants to hear about adoption, deprecation, RFC processes, and failure modes — not props APIs."})]}),e.jsxs("section",{className:s.section,children:[e.jsx("h2",{children:"Pillars"}),e.jsx("h3",{children:"1. Stakeholder map"}),e.jsx("p",{children:"DS team, product engineers, designers, accessibility, brand, PM, executives. Each wants different things. Engineers want fast unblocking; designers want pixel control; accessibility wants WCAG; brand wants visual coherence; execs want velocity. The governance model has to make each of those groups feel heard or they will route around you."}),e.jsx("h3",{children:"2. Versioning and breaking changes"}),e.jsx("p",{children:"Strict semver. Deprecation windows of one major (or 6 months, whichever is longer). Automated migration codemods for any breaking change — if you can't write a codemod, you can't break the API."}),e.jsx("h3",{children:"3. RFC process"}),e.jsxs("p",{children:["Public proposal template. Review committee that includes ",e.jsx("em",{children:"rotating"})," ","product engineers, not just the DS team — otherwise the DS team becomes a black box. Public archive of decisions so new hires see the reasoning."]}),e.jsx("h3",{children:"4. Adoption levers"}),e.jsx("p",{children:`Strong defaults. ESLint rules ("don't import raw colors, use tokens"). Figma tokens synced to code. Office hours. Embedded DS engineers in product teams quarterly — the highest-bandwidth feedback channel you have.`}),e.jsx("h3",{children:"5. Telemetry"}),e.jsx("p",{children:"Usage analytics on every component: which props are used, who's still on v1, how many teams override the styles. Without this you can't deprecate confidently and v1 lives forever."}),e.jsx("h3",{children:"6. Escape hatches"}),e.jsxs("p",{children:[e.jsx("code",{children:"unstable_*"})," props. Local-override patterns. Allow controlled deviation, because if you don't, teams fork. A controlled deviation is visible and reversible; a fork is invisible until you discover it eighteen months later in a brand audit."]})]}),e.jsxs("section",{className:s.section,children:[e.jsx("h2",{children:"Failure modes"}),e.jsx("div",{className:`${s.callout} ${s.pitfalls}`,children:e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"DS team is a black box."})," RFCs take six weeks; engineers stop contributing and build local components. You discover three flavors of Button next year."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"No deprecation discipline."})," v1 components live forever, multiplying maintenance burden and confusing new hires."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"No telemetry."})," You don't know what's used; you can't deprecate; the system grows monotonically."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Brand and DS don't talk."})," Visual drift across products. Customers notice before you do."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Treating governance as paperwork."})," Process without adoption levers is theater. Lints and codemods do more than RFC templates."]})]})})]}),e.jsxs("section",{className:s.section,children:[e.jsx("h2",{children:"Follow-up questions to expect"}),e.jsx("div",{className:s.followups,children:e.jsxs("ul",{children:[e.jsx("li",{children:"How do you handle a team that wants a one-off component for an experiment?"}),e.jsx("li",{children:"How does the DS team get headcount when it doesn't ship product features?"}),e.jsx("li",{children:"What's the on-call story for a DS bug that breaks 50 teams?"}),e.jsx("li",{children:"When do you fork the DS for a different platform (mobile, marketing site)?"}),e.jsx("li",{children:"How do you migrate the existing three flavors of Button without freezing feature work?"})]})})]}),e.jsxs("div",{className:s.takeaways,children:[e.jsx("h2",{children:"Key takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Governance is stakeholder management, not API design."}),e.jsx("li",{children:"Adoption levers (lints, codemods, defaults) beat RFC templates."}),e.jsx("li",{children:"Telemetry is non-optional — without it you can't deprecate."}),e.jsx("li",{children:"Escape hatches make deviation visible. Their absence creates forks."})]})]})]})}export{c as default};
//# sourceMappingURL=DesignSystemGovernance-B6ijh8OE.js.map
