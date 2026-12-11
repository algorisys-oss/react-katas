/**
 * SkillzEngine integration: the kata catalog and the learning-path template,
 * built from the lesson routes so they can never drift from the app.
 *
 * Emitted at build time as `kata-catalog.json` and
 * `learning-path-metadata.json` next to index.html (see vite.config.ts), i.e.
 * https://algorisys-oss.github.io/react-katas/kata-catalog.json.
 * Contract: SkillzEngine docs/katas-integration.md, section 4.
 */
import { lessons, SECTIONS, type LessonMetadata } from '@router/routes'

/** Where the site is hosted (GitHub Pages). Override at build time with KATA_APP_URL. */
export const HOSTED_URL = 'https://algorisys-oss.github.io/react-katas/'

const TRACK = { key: 'react', name: 'React 19' }

/** Sections in teaching order (the SECTIONS object is declared in that order). */
const SECTION_ORDER: string[] = Object.values(SECTIONS)

/** Phase id slugs, one per section. */
const SECTION_SLUGS: Record<string, string> = {
    [SECTIONS.FUNDAMENTALS]: 'fundamentals',
    [SECTIONS.HOOKS]: 'hooks',
    [SECTIONS.PERFORMANCE]: 'performance',
    [SECTIONS.PATTERNS]: 'patterns',
    [SECTIONS.STATE]: 'state',
    [SECTIONS.ACCESSIBILITY]: 'accessibility',
    [SECTIONS.MACHINE_CODING]: 'machine-coding',
    [SECTIONS.ARCHITECTURE]: 'architecture',
}

const SECTION_DESCRIPTIONS: Record<string, string> = {
    [SECTIONS.FUNDAMENTALS]: 'JSX, components, props, state, events and rendering lists.',
    [SECTIONS.HOOKS]: 'useState, useEffect, refs, custom hooks and side effects done right.',
    [SECTIONS.PERFORMANCE]: 'Memoisation, rendering behaviour, code splitting and measuring performance.',
    [SECTIONS.PATTERNS]: 'Composition, compound components, render props and headless primitives.',
    [SECTIONS.STATE]: 'Reducers, context and choosing where state should live.',
    [SECTIONS.ACCESSIBILITY]: 'Accessible components, focus management and production readiness.',
    [SECTIONS.MACHINE_CODING]: 'Interview-style builds: file explorer, typeahead, toasts, drag & drop, infinite scroll.',
    [SECTIONS.ARCHITECTURE]: 'Architect-level framing: governance, performance budgets and leading large codebases.',
}

export function sectionLabel(section: string): string {
    const index = SECTION_ORDER.indexOf(section)
    return index >= 0 ? `${index + 1}. ${section}` : section
}

/** Lessons in teaching order (the routes array is not ordered). */
export function orderedLessons(): LessonMetadata[] {
    return [...lessons].sort((a, b) => a.order - b.order)
}

export interface CatalogKata {
    id: string
    title: string
    track: string
    track_name: string
    section: string
    path: string
    description: string
}

export function buildKataCatalog() {
    return {
        version: 1,
        app: 'react-katas',
        // A static site: progress goes through postMessage only, so SkillzEngine
        // should not put the learner's token in the iframe URL.
        capabilities: { needs_token: false },
        tracks: [{ key: TRACK.key, name: TRACK.name, prefix: '/lessons' }],
        katas: orderedLessons().map(
            (lesson): CatalogKata => ({
                id: lesson.id,
                title: lesson.title,
                track: TRACK.key,
                track_name: TRACK.name,
                section: sectionLabel(lesson.section),
                path: `#${lesson.path}`,
                description: lesson.description,
            })
        ),
    }
}

/** Ready-made path for SkillzEngine Admin → Manage Paths → Autofill: one phase per section. */
export function buildLearningPathMetadata(kataAppUrl: string = HOSTED_URL) {
    const ordered = orderedLessons()
    return {
        name: 'React 19 Developer Path',
        description:
            'Master React 19 from fundamentals to architecture: hooks, performance, advanced patterns, state, accessibility and machine-coding interview builds — all from first principles, no UI libraries.',
        role: 'react-developer',
        tech_stack: ['React', 'TypeScript', 'Frontend'],
        kata_app_url: kataAppUrl,
        is_active: true,
        phases: SECTION_ORDER.map((section, i) => ({
            id: `react-phase-${i + 1}-${SECTION_SLUGS[section] ?? i + 1}`,
            name: `Phase ${i + 1}: ${section}`,
            description: SECTION_DESCRIPTIONS[section] ?? '',
            kata_ids: ordered.filter((l) => l.section === section).map((l) => l.id),
            passing_score: 60,
            order: i + 1,
        })).filter((phase) => phase.kata_ids.length > 0),
    }
}
