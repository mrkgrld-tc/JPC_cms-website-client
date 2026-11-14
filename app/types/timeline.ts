import type { BlockNode } from '~/types/blocks'

export interface TimelineEntry {
    id: number
    date: string // 'YYYY-MM-DD'
    discription: BlockNode[] | null
}

export interface TimelinePage {
    id: number
    documentId: string
    timeline: TimelineEntry[]
}