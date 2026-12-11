import { useState, useEffect, useSyncExternalStore } from 'react'
import { getCompleted, isEmbedded, reportCompleted, subscribeCompleted } from '../skillzengine/bridge'

/**
 * Lesson completion.
 * - Standalone: kept in localStorage, and the button toggles.
 * - Embedded in SkillzEngine: SkillzEngine owns progress (postMessage bridge);
 *   completing is one-way and localStorage is left untouched.
 */
export function useProgress() {
    // Initialize from localStorage or empty array
    const [localCompleted, setLocalCompleted] = useState<string[]>(() => {
        if (isEmbedded) return []
        try {
            const saved = localStorage.getItem('react-katas-progress')
            return saved ? JSON.parse(saved) : []
        } catch (e) {
            console.warn('Failed to parse progress from localStorage', e)
            return []
        }
    })
    const embeddedCompleted = useSyncExternalStore(subscribeCompleted, getCompleted, getCompleted)

    // Persist to localStorage whenever state changes (standalone only)
    useEffect(() => {
        if (isEmbedded) return
        localStorage.setItem('react-katas-progress', JSON.stringify(localCompleted))
    }, [localCompleted])

    const completedLessons = isEmbedded ? embeddedCompleted : localCompleted

    const toggleLessonCompletion = (lessonId: string) => {
        if (isEmbedded) {
            reportCompleted(lessonId)
            return
        }
        setLocalCompleted((prev) => {
            if (prev.includes(lessonId)) {
                return prev.filter((id) => id !== lessonId)
            } else {
                return [...prev, lessonId]
            }
        })
    }

    const isLessonCompleted = (lessonId: string) => {
        return completedLessons.includes(lessonId)
    }

    return {
        completedLessons,
        toggleLessonCompletion,
        isLessonCompleted
    }
}
