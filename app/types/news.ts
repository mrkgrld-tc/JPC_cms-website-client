import type { BlockNode } from '~/types/blocks'

export interface NewsItem {
    id: number
    documentId: string
    title: string
    subtitle: string | null
    category: string | null
    author: string | null
    published_date: string | null
    content: BlockNode[] | null
    image?: { id: number; url: string } | null
}

export interface StrapiList<T> {
    data: T[]
    meta: {
        pagination: {
            start?: number
            limit?: number
            page?: number
            pageSize?: number
            total: number
        }
    }
}