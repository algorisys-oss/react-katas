import{j as e}from"./react-vendor-olMRkPl8.js";import{L as t}from"./lesson-layout-NT7USJ6a.js";import{s as r}from"./architect-lesson.module-B1cXwdBE.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const s=`import { LessonLayout } from '@components/lesson-layout'\r
import sourceCode from './MigratingLegacyReact.tsx?raw'\r
import styles from './architect-lesson.module.css'\r
\r
export default function MigratingLegacyReact() {\r
    return (\r
        <LessonLayout title="Migrating Legacy React to Modern" sourceCode={sourceCode}>\r
            <div className={styles.prompt}>\r
                <span className={styles['prompt-label']}>Interview Prompt</span>\r
                <p className={styles['prompt-text']}>\r
                    "We have a 10-year-old React app — class components, Redux everywhere, a 5MB\r
                    bundle, custom build tooling. Walk me through how you'd modernize it to React 19.\r
                    What does the rollout look like across, say, eight months?"\r
                </p>\r
            </div>\r
\r
            <section className={styles.section}>\r
                <h2>Why this question exists</h2>\r
                <p>\r
                    The interviewer is testing whether you can plan multi-quarter, org-level change\r
                    while the team continues to ship features. The wrong answer is "rewrite from\r
                    scratch." The right answer is a sequenced plan that ships value at every stage,\r
                    keeps tests green, and gives the org clear off-ramps if priorities shift.\r
                </p>\r
            </section>\r
\r
            <section className={styles.section}>\r
                <h2>Stages</h2>\r
\r
                <h3>1. Audit and risk surface</h3>\r
                <p>\r
                    Before touching code, inventory what you're up against. Count class components,\r
                    deprecated APIs, render-blocking patterns, tightly-coupled state. Map test\r
                    coverage. The output is a heatmap of risk vs effort — high-risk &amp; high-effort\r
                    areas (auth, billing, anything customer-facing) get strangled, not converted.\r
                </p>\r
\r
                <h3>2. Strangler-fig wrappers</h3>\r
                <p>\r
                    Keep legacy at the leaves. Add thin adapters at boundaries so new features can\r
                    use modern patterns immediately, even though the surrounding screens are old.\r
                    This unblocks the team while you work on the trunk.\r
                </p>\r
\r
                <h3>3. Mechanical conversions</h3>\r
                <p>\r
                    Class &rarr; function. Lifecycle &rarr; effect. Use codemods. <strong>Do not\r
                    change behavior in this stage.</strong> Snapshot tests and visual regression are\r
                    your guard rails. If a converted component behaves differently, the codemod or\r
                    the tests are wrong — investigate, don't paper over.\r
                </p>\r
\r
                <h3>4. Behavioral conversions</h3>\r
                <p>\r
                    Now the hard part. Refactor state from <code>setState</code> spread-merges to\r
                    reducers or stores. Where Context is overused as a global, introduce selectors.\r
                    This is where regressions live — go slow, ship behind flags.\r
                </p>\r
\r
                <h3>5. Modernize tooling</h3>\r
                <p>\r
                    TypeScript strict, react-compiler on, jest &rarr; vitest, route-level code-split,\r
                    bundler upgrade. Often runs in parallel with stages 3-4. The compiler especially\r
                    rewards #4 — the cleaner your effects and state, the more it can optimize.\r
                </p>\r
\r
                <h3>6. Cleanup and delete</h3>\r
                <p>\r
                    Kill dead branches. Remove polyfills. Retire HOCs. The biggest win of the whole\r
                    project is often the last 5%: deleting code nobody dares delete because the\r
                    types finally tell you it's unused.\r
                </p>\r
            </section>\r
\r
            <section className={styles.section}>\r
                <h2>Pitfalls</h2>\r
                <div className={\`\${styles.callout} \${styles.pitfalls}\`}>\r
                    <ul>\r
                        <li>\r
                            <strong>Doing #4 before #3.</strong> Refactoring behavior in untested\r
                            code is how you ship bugs.\r
                        </li>\r
                        <li>\r
                            <strong>Big-bang rewrites.</strong> Six months in with nothing shipped =\r
                            project canceled.\r
                        </li>\r
                        <li>\r
                            <strong>Skipping the audit.</strong> You'll burn a quarter on the wrong\r
                            battle and discover the real risk surface in production.\r
                        </li>\r
                        <li>\r
                            <strong>Forgetting bundle split.</strong> Modern React doesn't fix a\r
                            5MB monolith automatically. Route-level splits often deliver more\r
                            user-visible improvement than the framework upgrade itself.\r
                        </li>\r
                        <li>\r
                            <strong>Treating it as "the React 19 project."</strong> Frame it as\r
                            "modernization that happens to land on React 19" — survives leadership\r
                            churn.\r
                        </li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            <section className={styles.section}>\r
                <h2>Follow-up questions to expect</h2>\r
                <div className={styles.followups}>\r
                    <ul>\r
                        <li>What stays a class component forever?</li>\r
                        <li>How do you measure progress to the exec team?</li>\r
                        <li>What does the rollback plan look like for stage 4?</li>\r
                        <li>How do you handle the team that built and still owns the legacy version?</li>\r
                        <li>Which features get blocked during the migration, and which keep shipping?</li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            <div className={styles.takeaways}>\r
                <h2>Key takeaways</h2>\r
                <ul>\r
                    <li>Sequence: audit &rarr; strangle &rarr; mechanical &rarr; behavioral &rarr; tooling &rarr; cleanup.</li>\r
                    <li>Mechanical conversions are codemod-driven; behavioral conversions need flags.</li>\r
                    <li>Ship value every stage. Big-bang rewrites get cancelled.</li>\r
                    <li>Bundle reduction often beats the framework upgrade for end-user impact.</li>\r
                </ul>\r
            </div>\r
        </LessonLayout>\r
    )\r
}\r
`;function c(){return e.jsxs(t,{title:"Migrating Legacy React to Modern",sourceCode:s,children:[e.jsxs("div",{className:r.prompt,children:[e.jsx("span",{className:r["prompt-label"],children:"Interview Prompt"}),e.jsx("p",{className:r["prompt-text"],children:`"We have a 10-year-old React app — class components, Redux everywhere, a 5MB bundle, custom build tooling. Walk me through how you'd modernize it to React 19. What does the rollout look like across, say, eight months?"`})]}),e.jsxs("section",{className:r.section,children:[e.jsx("h2",{children:"Why this question exists"}),e.jsx("p",{children:'The interviewer is testing whether you can plan multi-quarter, org-level change while the team continues to ship features. The wrong answer is "rewrite from scratch." The right answer is a sequenced plan that ships value at every stage, keeps tests green, and gives the org clear off-ramps if priorities shift.'})]}),e.jsxs("section",{className:r.section,children:[e.jsx("h2",{children:"Stages"}),e.jsx("h3",{children:"1. Audit and risk surface"}),e.jsx("p",{children:"Before touching code, inventory what you're up against. Count class components, deprecated APIs, render-blocking patterns, tightly-coupled state. Map test coverage. The output is a heatmap of risk vs effort — high-risk & high-effort areas (auth, billing, anything customer-facing) get strangled, not converted."}),e.jsx("h3",{children:"2. Strangler-fig wrappers"}),e.jsx("p",{children:"Keep legacy at the leaves. Add thin adapters at boundaries so new features can use modern patterns immediately, even though the surrounding screens are old. This unblocks the team while you work on the trunk."}),e.jsx("h3",{children:"3. Mechanical conversions"}),e.jsxs("p",{children:["Class → function. Lifecycle → effect. Use codemods. ",e.jsx("strong",{children:"Do not change behavior in this stage."})," Snapshot tests and visual regression are your guard rails. If a converted component behaves differently, the codemod or the tests are wrong — investigate, don't paper over."]}),e.jsx("h3",{children:"4. Behavioral conversions"}),e.jsxs("p",{children:["Now the hard part. Refactor state from ",e.jsx("code",{children:"setState"})," spread-merges to reducers or stores. Where Context is overused as a global, introduce selectors. This is where regressions live — go slow, ship behind flags."]}),e.jsx("h3",{children:"5. Modernize tooling"}),e.jsx("p",{children:"TypeScript strict, react-compiler on, jest → vitest, route-level code-split, bundler upgrade. Often runs in parallel with stages 3-4. The compiler especially rewards #4 — the cleaner your effects and state, the more it can optimize."}),e.jsx("h3",{children:"6. Cleanup and delete"}),e.jsx("p",{children:"Kill dead branches. Remove polyfills. Retire HOCs. The biggest win of the whole project is often the last 5%: deleting code nobody dares delete because the types finally tell you it's unused."})]}),e.jsxs("section",{className:r.section,children:[e.jsx("h2",{children:"Pitfalls"}),e.jsx("div",{className:`${r.callout} ${r.pitfalls}`,children:e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Doing #4 before #3."})," Refactoring behavior in untested code is how you ship bugs."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Big-bang rewrites."})," Six months in with nothing shipped = project canceled."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Skipping the audit."})," You'll burn a quarter on the wrong battle and discover the real risk surface in production."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting bundle split."})," Modern React doesn't fix a 5MB monolith automatically. Route-level splits often deliver more user-visible improvement than the framework upgrade itself."]}),e.jsxs("li",{children:[e.jsx("strong",{children:'Treating it as "the React 19 project."'}),' Frame it as "modernization that happens to land on React 19" — survives leadership churn.']})]})})]}),e.jsxs("section",{className:r.section,children:[e.jsx("h2",{children:"Follow-up questions to expect"}),e.jsx("div",{className:r.followups,children:e.jsxs("ul",{children:[e.jsx("li",{children:"What stays a class component forever?"}),e.jsx("li",{children:"How do you measure progress to the exec team?"}),e.jsx("li",{children:"What does the rollback plan look like for stage 4?"}),e.jsx("li",{children:"How do you handle the team that built and still owns the legacy version?"}),e.jsx("li",{children:"Which features get blocked during the migration, and which keep shipping?"})]})})]}),e.jsxs("div",{className:r.takeaways,children:[e.jsx("h2",{children:"Key takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Sequence: audit → strangle → mechanical → behavioral → tooling → cleanup."}),e.jsx("li",{children:"Mechanical conversions are codemod-driven; behavioral conversions need flags."}),e.jsx("li",{children:"Ship value every stage. Big-bang rewrites get cancelled."}),e.jsx("li",{children:"Bundle reduction often beats the framework upgrade for end-user impact."})]})]})]})}export{c as default};
//# sourceMappingURL=MigratingLegacyReact-Ey5zfqLI.js.map
