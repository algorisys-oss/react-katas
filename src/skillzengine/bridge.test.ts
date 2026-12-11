import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const SE = 'http://skillzengine.test:3000'
const realParent = window.parent

type Bridge = typeof import('./bridge')

/** Loads the bridge fresh, as if the page had just opened with this URL / framing. */
async function loadBridge(search: string, framed = true) {
    vi.resetModules()
    sessionStorage.clear()
    history.replaceState(null, '', `/${search}`)
    const parent = { postMessage: vi.fn() }
    Object.defineProperty(window, 'parent', { configurable: true, value: framed ? parent : window })
    const bridge: Bridge = await import('./bridge')
    return { bridge, parent }
}

function receive(data: unknown, origin = SE, source: unknown = window.parent) {
    const event = new MessageEvent('message', { data, origin })
    Object.defineProperty(event, 'source', { value: source })
    window.dispatchEvent(event)
}

beforeEach(() => {
    history.replaceState(null, '', '/')
})

afterEach(() => {
    Object.defineProperty(window, 'parent', { configurable: true, value: realParent })
})

describe('SkillzEngine bridge', () => {
    it('stays off when opened directly (no se_* parameters)', async () => {
        const { bridge, parent } = await loadBridge('')
        expect(bridge.isEmbedded).toBe(false)
        bridge.startBridge()
        bridge.reportOpened('jsx-basics')
        expect(parent.postMessage).not.toHaveBeenCalled()
    })

    it('stays off outside a frame even with the parameters', async () => {
        const { bridge } = await loadBridge(`?se_api=${encodeURIComponent(SE)}&se_path=p1`, false)
        expect(bridge.isEmbedded).toBe(false)
    })

    it('opens the requested lesson before the first render', async () => {
        const { bridge } = await loadBridge(`?se_api=${encodeURIComponent(SE)}&se_path=p1&se_kata=jsx-basics`)
        bridge.applyInitialKata()
        expect(window.location.hash).toBe('#/lessons/jsx-basics')
    })

    it('ignores an unknown se_kata', async () => {
        const { bridge } = await loadBridge(`?se_api=${encodeURIComponent(SE)}&se_path=p1&se_kata=not-a-lesson`)
        bridge.applyInitialKata()
        expect(window.location.hash).toBe('')
    })

    it('asks for progress and posts only to the SkillzEngine origin', async () => {
        const { bridge, parent } = await loadBridge(`?se_api=${encodeURIComponent(SE + '/some/path')}&se_path=p1`)
        bridge.startBridge()
        expect(parent.postMessage).toHaveBeenCalledWith({ type: 'GET_KATA_PROGRESS', pathId: 'p1' }, SE)
        bridge.reportOpened('jsx-basics')
        expect(parent.postMessage).toHaveBeenLastCalledWith({ type: 'KATA_OPENED', kataId: 'jsx-basics', pathId: 'p1' }, SE)
    })

    it('accepts progress and navigation only from SkillzEngine (origin and window.parent)', async () => {
        const { bridge } = await loadBridge(`?se_api=${encodeURIComponent(SE)}&se_path=p1`)
        bridge.startBridge()

        receive({ type: 'KATA_PROGRESS_DATA', completed_katas: ['a'] }, 'https://evil.test')
        receive({ type: 'KATA_PROGRESS_DATA', completed_katas: ['b'] }, SE, {}) // e.g. the playground iframe
        expect(bridge.getCompleted()).toEqual([])

        receive({ type: 'KATA_PROGRESS_DATA', completed_katas: ['jsx-basics', 42] })
        expect(bridge.getCompleted()).toEqual(['jsx-basics'])

        receive({ type: 'NAVIGATE_TO_KATA', kataId: 'jsx-basics' }, 'https://evil.test')
        expect(window.location.hash).toBe('')
        receive({ type: 'NAVIGATE_TO_KATA', kataId: 'unknown-kata' })
        expect(window.location.hash).toBe('')
        receive({ type: 'NAVIGATE_TO_KATA', kataId: 'jsx-basics' })
        expect(window.location.hash).toBe('#/lessons/jsx-basics')
    })

    it('reports a completion once and shows it straight away', async () => {
        const { bridge, parent } = await loadBridge(`?se_api=${encodeURIComponent(SE)}&se_path=p1`)
        bridge.reportCompleted('jsx-basics')
        bridge.reportCompleted('jsx-basics')
        const completions = parent.postMessage.mock.calls.filter(([m]) => m.type === 'KATA_COMPLETED')
        expect(completions).toEqual([[{ type: 'KATA_COMPLETED', kataId: 'jsx-basics', pathId: 'p1' }, SE]])
        expect(bridge.getCompleted()).toEqual(['jsx-basics'])
    })

    it('stays embedded after a reload without the query (sessionStorage)', async () => {
        vi.resetModules()
        sessionStorage.clear()
        history.replaceState(null, '', `/?se_api=${encodeURIComponent(SE)}&se_path=p9`)
        Object.defineProperty(window, 'parent', { configurable: true, value: { postMessage: vi.fn() } })
        await import('./bridge')
        vi.resetModules()
        history.replaceState(null, '', '/#/lessons/jsx-basics')
        const again: Bridge = await import('./bridge')
        expect(again.embed).toEqual({ origin: SE, pathId: 'p9' })
    })

    it('rejects a non-http se_api', async () => {
        const { bridge } = await loadBridge(`?se_api=${encodeURIComponent('javascript:alert(1)')}&se_path=p1`)
        expect(bridge.isEmbedded).toBe(false)
    })
})
