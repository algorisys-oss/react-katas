import { describe, it, expect } from 'vitest'
import { lessons, SECTIONS } from '@router/routes'
import { buildKataCatalog, buildLearningPathMetadata, HOSTED_URL } from './catalog'

describe('SkillzEngine kata catalog', () => {
    const catalog = buildKataCatalog()

    it('lists every lesson exactly once, with unique ids', () => {
        const ids = catalog.katas.map((k) => k.id)
        expect(ids).toHaveLength(lessons.length)
        expect(new Set(ids).size).toBe(ids.length)
        expect(new Set(ids)).toEqual(new Set(lessons.map((l) => l.id)))
    })

    it('is in teaching order and numbers the sections', () => {
        const orders = catalog.katas.map((k) => lessons.find((l) => l.id === k.id)!.order)
        expect(orders).toEqual([...orders].sort((a, b) => a - b))
        expect(catalog.katas[0].section).toBe(`1. ${SECTIONS.FUNDAMENTALS}`)
        expect(catalog.katas.every((k) => /^\d\. /.test(k.section))).toBe(true)
    })

    it('declares the contract fields SkillzEngine reads', () => {
        expect(catalog.version).toBe(1)
        expect(catalog.capabilities.needs_token).toBe(false)
        for (const kata of catalog.katas) {
            expect(kata).toMatchObject({ track: 'react', track_name: 'React 19' })
            expect(kata.title).toBeTruthy()
            expect(kata.path).toBe(`#/lessons/${kata.id}`)
        }
    })
})

describe('SkillzEngine learning path template', () => {
    it('covers every lesson once, one phase per section, in order', () => {
        const meta = buildLearningPathMetadata()
        const all = meta.phases.flatMap((p) => p.kata_ids)
        expect(all).toHaveLength(lessons.length)
        expect(new Set(all).size).toBe(all.length)
        expect(meta.phases.map((p) => p.order)).toEqual(meta.phases.map((_, i) => i + 1))
        expect(meta.phases).toHaveLength(Object.values(SECTIONS).length)
        expect(meta.kata_app_url).toBe(HOSTED_URL)
    })

    it('accepts another app URL (e.g. a local preview)', () => {
        expect(buildLearningPathMetadata('http://localhost:4174/react-katas/').kata_app_url).toBe(
            'http://localhost:4174/react-katas/'
        )
    })
})
