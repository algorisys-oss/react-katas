import{j as e}from"./react-vendor-olMRkPl8.js";import{L as r}from"./lesson-layout-NT7USJ6a.js";import{s as t}from"./architect-lesson.module-B1cXwdBE.js";import"./playground-runtime-BRBIY9uN.js";import"./index-e-jS9FlQ.js";const s=`import { LessonLayout } from '@components/lesson-layout'\r
import sourceCode from './PerformanceBudgets.tsx?raw'\r
import styles from './architect-lesson.module.css'\r
\r
export default function PerformanceBudgets() {\r
    return (\r
        <LessonLayout title="Long-Horizon Performance Budgets" sourceCode={sourceCode}>\r
            <div className={styles.prompt}>\r
                <span className={styles['prompt-label']}>Interview Prompt</span>\r
                <p className={styles['prompt-text']}>\r
                    "Set a performance budget for an SPA used by 5M monthly users. Describe both\r
                    the technical budget and the org process that defends it through team rotation\r
                    and feature pressure over the next three years."\r
                </p>\r
            </div>\r
\r
            <section className={styles.section}>\r
                <h2>Why this question exists</h2>\r
                <p>\r
                    The interviewer is testing whether you can build a process that survives team\r
                    rotation, not just a one-time perf win. Anyone can shave 200ms off LCP this\r
                    quarter. The hard part is keeping it shaved when six new engineers join, the\r
                    feature roadmap doubles, and the original perf champion has moved on.\r
                </p>\r
            </section>\r
\r
            <section className={styles.section}>\r
                <h2>The budget itself — three layers</h2>\r
                <p>A budget is not one number. Layer it.</p>\r
\r
                <h3>1. Bundle budgets (CI gate)</h3>\r
                <p>\r
                    Per-route gzipped JS limit. Fails CI on regression. Easy to enforce, easy to\r
                    game, easy to understand. A canonical starting point: 100KB per route gzipped,\r
                    plus a shared vendor chunk &lt;200KB.\r
                </p>\r
\r
                <h3>2. Field metrics (real users)</h3>\r
                <p>\r
                    p75 LCP, INP, CLS from real users via web-vitals + your analytics pipeline.\r
                    Tracked in dashboards, alerted on regression with hysteresis (don't page on a\r
                    2% blip). This is the number that actually correlates with revenue.\r
                </p>\r
\r
                <h3>3. Synthetic gates (PR-time)</h3>\r
                <p>\r
                    Lighthouse CI on PR for representative pages. Catches issues that wouldn't\r
                    show up in field until shipped. Calibrate against field metrics quarterly so\r
                    synthetic doesn't drift away from reality.\r
                </p>\r
            </section>\r
\r
            <section className={styles.section}>\r
                <h2>Org process — what defends the budget</h2>\r
\r
                <h3>Ownership by route</h3>\r
                <p>\r
                    Every route has a DRI (Directly Responsible Individual). Perf is a property of\r
                    the team that ships features there, not of a central perf team. The central\r
                    team builds tooling and consults; route teams own the numbers.\r
                </p>\r
\r
                <h3>Escalation ladder</h3>\r
                <p>\r
                    Regression &gt; X% pages oncall + DRI in Slack. Sustained breach &gt; Y days\r
                    requires a written postmortem. Public postmortems make repeated regressions\r
                    socially expensive — the most underrated lever in perf governance.\r
                </p>\r
\r
                <h3>Quarterly review</h3>\r
                <p>\r
                    SLO health, budget revisits, planned investments. Budgets that never change\r
                    codify whatever was true a year ago — schedule the review or it won't happen.\r
                </p>\r
\r
                <h3>Defaults that fail safe</h3>\r
                <p>\r
                    New routes start with strict budget. Teams must justify a relaxation, not the\r
                    reverse. Same idea for feature launches: temporary budget exemption with a\r
                    sunset date in the spec doc, not silently lifted forever.\r
                </p>\r
            </section>\r
\r
            <section className={styles.section}>\r
                <h2>Failure modes</h2>\r
                <div className={\`\${styles.callout} \${styles.pitfalls}\`}>\r
                    <ul>\r
                        <li>\r
                            <strong>One central perf team owns budgets.</strong> Everyone else\r
                            tunes out. Budgets become "their thing."\r
                        </li>\r
                        <li>\r
                            <strong>No tolerance bands.</strong> Every micro-regression alerts.\r
                            Alert fatigue, then nobody looks at the alerts.\r
                        </li>\r
                        <li>\r
                            <strong>Goodharting.</strong> Teams game LCP by lazy-loading the LCP\r
                            element itself. Synthetic checks should catch this; field metrics\r
                            won't.\r
                        </li>\r
                        <li>\r
                            <strong>Set once, never revisited.</strong> Networks get faster,\r
                            devices change, user expectations rise. A 2022 budget defended in 2026\r
                            is a ceiling, not a floor.\r
                        </li>\r
                        <li>\r
                            <strong>No budget for third parties.</strong> Marketing tags, analytics,\r
                            chat widgets — these dwarf your own bundle. Budget them explicitly or\r
                            they'll eat your gains.\r
                        </li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            <section className={styles.section}>\r
                <h2>Follow-up questions to expect</h2>\r
                <div className={styles.followups}>\r
                    <ul>\r
                        <li>What about new feature launches that genuinely need more budget?</li>\r
                        <li>How do you handle third-party scripts you don't control?</li>\r
                        <li>When do you say no to a feature on perf grounds?</li>\r
                        <li>How does this differ for an SPA vs MPA vs Next.js app?</li>\r
                        <li>How do you set budgets for slow-network or low-end-device users?</li>\r
                    </ul>\r
                </div>\r
            </section>\r
\r
            <div className={styles.takeaways}>\r
                <h2>Key takeaways</h2>\r
                <ul>\r
                    <li>Layer the budget: bundle (CI) + field (RUM) + synthetic (PR).</li>\r
                    <li>Ownership by route, not by central team. Postmortems do the enforcement.</li>\r
                    <li>Defaults strict; exemptions explicit and time-boxed.</li>\r
                    <li>Schedule the quarterly review, or budgets calcify.</li>\r
                </ul>\r
            </div>\r
        </LessonLayout>\r
    )\r
}\r
`;function h(){return e.jsxs(r,{title:"Long-Horizon Performance Budgets",sourceCode:s,children:[e.jsxs("div",{className:t.prompt,children:[e.jsx("span",{className:t["prompt-label"],children:"Interview Prompt"}),e.jsx("p",{className:t["prompt-text"],children:'"Set a performance budget for an SPA used by 5M monthly users. Describe both the technical budget and the org process that defends it through team rotation and feature pressure over the next three years."'})]}),e.jsxs("section",{className:t.section,children:[e.jsx("h2",{children:"Why this question exists"}),e.jsx("p",{children:"The interviewer is testing whether you can build a process that survives team rotation, not just a one-time perf win. Anyone can shave 200ms off LCP this quarter. The hard part is keeping it shaved when six new engineers join, the feature roadmap doubles, and the original perf champion has moved on."})]}),e.jsxs("section",{className:t.section,children:[e.jsx("h2",{children:"The budget itself — three layers"}),e.jsx("p",{children:"A budget is not one number. Layer it."}),e.jsx("h3",{children:"1. Bundle budgets (CI gate)"}),e.jsx("p",{children:"Per-route gzipped JS limit. Fails CI on regression. Easy to enforce, easy to game, easy to understand. A canonical starting point: 100KB per route gzipped, plus a shared vendor chunk <200KB."}),e.jsx("h3",{children:"2. Field metrics (real users)"}),e.jsx("p",{children:"p75 LCP, INP, CLS from real users via web-vitals + your analytics pipeline. Tracked in dashboards, alerted on regression with hysteresis (don't page on a 2% blip). This is the number that actually correlates with revenue."}),e.jsx("h3",{children:"3. Synthetic gates (PR-time)"}),e.jsx("p",{children:"Lighthouse CI on PR for representative pages. Catches issues that wouldn't show up in field until shipped. Calibrate against field metrics quarterly so synthetic doesn't drift away from reality."})]}),e.jsxs("section",{className:t.section,children:[e.jsx("h2",{children:"Org process — what defends the budget"}),e.jsx("h3",{children:"Ownership by route"}),e.jsx("p",{children:"Every route has a DRI (Directly Responsible Individual). Perf is a property of the team that ships features there, not of a central perf team. The central team builds tooling and consults; route teams own the numbers."}),e.jsx("h3",{children:"Escalation ladder"}),e.jsx("p",{children:"Regression > X% pages oncall + DRI in Slack. Sustained breach > Y days requires a written postmortem. Public postmortems make repeated regressions socially expensive — the most underrated lever in perf governance."}),e.jsx("h3",{children:"Quarterly review"}),e.jsx("p",{children:"SLO health, budget revisits, planned investments. Budgets that never change codify whatever was true a year ago — schedule the review or it won't happen."}),e.jsx("h3",{children:"Defaults that fail safe"}),e.jsx("p",{children:"New routes start with strict budget. Teams must justify a relaxation, not the reverse. Same idea for feature launches: temporary budget exemption with a sunset date in the spec doc, not silently lifted forever."})]}),e.jsxs("section",{className:t.section,children:[e.jsx("h2",{children:"Failure modes"}),e.jsx("div",{className:`${t.callout} ${t.pitfalls}`,children:e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"One central perf team owns budgets."}),' Everyone else tunes out. Budgets become "their thing."']}),e.jsxs("li",{children:[e.jsx("strong",{children:"No tolerance bands."})," Every micro-regression alerts. Alert fatigue, then nobody looks at the alerts."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Goodharting."})," Teams game LCP by lazy-loading the LCP element itself. Synthetic checks should catch this; field metrics won't."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Set once, never revisited."})," Networks get faster, devices change, user expectations rise. A 2022 budget defended in 2026 is a ceiling, not a floor."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"No budget for third parties."})," Marketing tags, analytics, chat widgets — these dwarf your own bundle. Budget them explicitly or they'll eat your gains."]})]})})]}),e.jsxs("section",{className:t.section,children:[e.jsx("h2",{children:"Follow-up questions to expect"}),e.jsx("div",{className:t.followups,children:e.jsxs("ul",{children:[e.jsx("li",{children:"What about new feature launches that genuinely need more budget?"}),e.jsx("li",{children:"How do you handle third-party scripts you don't control?"}),e.jsx("li",{children:"When do you say no to a feature on perf grounds?"}),e.jsx("li",{children:"How does this differ for an SPA vs MPA vs Next.js app?"}),e.jsx("li",{children:"How do you set budgets for slow-network or low-end-device users?"})]})})]}),e.jsxs("div",{className:t.takeaways,children:[e.jsx("h2",{children:"Key takeaways"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Layer the budget: bundle (CI) + field (RUM) + synthetic (PR)."}),e.jsx("li",{children:"Ownership by route, not by central team. Postmortems do the enforcement."}),e.jsx("li",{children:"Defaults strict; exemptions explicit and time-boxed."}),e.jsx("li",{children:"Schedule the quarterly review, or budgets calcify."})]})]})]})}export{h as default};
//# sourceMappingURL=PerformanceBudgets-OLZZuweL.js.map
