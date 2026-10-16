import type { BlockNode } from '~/types/blocks'

export interface NewsItem {
    id: number
    documentId: string
    title: string
    slug: string
    subtitle: string | null
    category: string | null
    author: string | null
    published_date: string | null
    content: BlockNode[] | null
    image?: { id: number; url: string } | null
}