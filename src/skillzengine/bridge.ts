/**
 * SkillzEngine embedded mode: the postMessage bridge.
 *
 * SkillzEngine loads this app in an iframe as
 *   <kata_app_url>?se_api=<SkillzEngine origin>&se_path=<path id>&se_kata=<lesson id>
 * The app then hides its own navigation, opens the lesson, and talks to the
 * parent page with postMessage (contract: SkillzEngine docs/katas-integration.md):
 *
 *   app → SkillzEngine  GET_KATA_PROGRESS { pathId }
 *                       KATA_OPENED       { kataId | null, pathId }
 *                       KATA_COMPLETED    { kataId, pathId }
 *   SkillzEngine → app  KATA_PROGRESS_DATA { completed_katas }
 *                       NAVIGATE_TO_KATA   { kataId }
 *
 * Messages go only to the se_api origin, and are accepted only from that origin
 * and from window.parent (the lesson playground's own iframe also posts here).
 * Opened directly (no se_* parameters), none of this runs.
 */
import { lessons } from '@router/routes'

const STORAGE_KEY = 'react-katas-skillzengine'

export interface EmbedContext {
    /** SkillzEngine origin: the only target and accepted source of messages. */
    origin: string
    pathId: string
}

function readEmbedContext(): EmbedContext | null {
    if (typeof window === 'undefined') return null
    // Only inside a frame: a copied link opened in a tab is the normal site.
    if (window.parent === window) return null

    let api: string | null = null
    let pathId: string | null = null
    const params = new URLSearchParams(window.location.search)
    if (params.get('se_api') && params.get('se_path')) {
        api = params.get('se_api')
        pathId = params.get('se_path')
        try {
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ api, pathId }))
        } catch {
            /* sessionStorage unavailable */
        }
    } else {
        // Hash navigation keeps the query, but a reload without it should stay embedded.
        try {
            const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || 'null')
            api = saved?.api ?? null
            pathId = saved?.pathId ?? null
        } catch {
            /* ignore */
        }
    }
    if (!api || !pathId) return null
    try {
        const url = new URL(api)
        if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
        return { origin: url.origin, pathId }
    } catch {
        return null
    }
}

/** Decided once, before the first render, so embedded mode never flashes the full site. */
export const embed: EmbedContext | null = readEmbedContext()
export const isEmbedded = embed !== null

const knownIds = new Set(lessons.map((l) => l.id))
export const lessonPathFor = (kataId: string) => `/lessons/${kataId}`
export const isKnownKata = (kataId: unknown): kataId is string => typeof kataId === 'string' && knownIds.has(kataId)

/**
 * Called from main.tsx before React renders: opens the lesson SkillzEngine asked
 * for (se_kata) when the app starts without a lesson in the hash.
 */
export function applyInitialKata(): void {
    if (!embed) return
    const kata = new URLSearchParams(window.location.search).get('se_kata')
    const hash = window.location.hash.replace(/^#/, '')
    if (isKnownKata(kata) && (hash === '' || hash === '/')) {
        history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${lessonPathFor(kata)}`)
    }
}

// ---------------------------------------------------------------------------
//  Completed katas, as SkillzEngine reports them (a tiny external store)
// ---------------------------------------------------------------------------

let completed: string[] = []
const listeners = new Set<() => void>()

function setCompleted(next: string[]) {
    completed = next
    listeners.forEach((l) => l())
}

export function subscribeCompleted(listener: () => void): () => void {
    listeners.add(listener)
    return () => listeners.delete(listener)
}

export const getCompleted = (): string[] => completed

function send(message: Record<string, unknown>) {
    if (!embed) return
    window.parent.postMessage({ ...message, pathId: embed.pathId }, embed.origin)
}

/** Lesson opened (or a non-lesson page: null). SkillzEngine may send the iframe back. */
export function reportOpened(kataId: string | null): void {
    send({ type: 'KATA_OPENED', kataId })
}

/** One-way: SkillzEngine has no "un-complete". Optimistic until it answers. */
export function reportCompleted(kataId: string): void {
    if (!embed || completed.includes(kataId)) return
    setCompleted([...completed, kataId])
    send({ type: 'KATA_COMPLETED', kataId })
}

let started = false

/** Starts listening and asks SkillzEngine for progress. Safe to call more than once. */
export function startBridge(): void {
    if (!embed || started) return
    started = true
    window.addEventListener('message', (event: MessageEvent) => {
        if (event.origin !== embed.origin || event.source !== window.parent) return
        const data = event.data as { type?: string; completed_katas?: unknown; kataId?: unknown } | null
        if (!data || typeof data !== 'object') return
        if (data.type === 'KATA_PROGRESS_DATA' && Array.isArray(data.completed_katas)) {
            setCompleted(data.completed_katas.filter((id): id is string => typeof id === 'string'))
        } else if (data.type === 'NAVIGATE_TO_KATA' && isKnownKata(data.kataId)) {
            const target = lessonPathFor(data.kataId)
            if (window.location.hash.replace(/^#/, '').split('?')[0] !== target) {
                window.location.hash = target // the router follows hashchange
            }
        }
    })
    send({ type: 'GET_KATA_PROGRESS' })
}
