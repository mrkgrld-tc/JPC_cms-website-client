import type { BlockNode } from '~/types/blocks'

export interface ResearchCategory {
    id: number
    documentId: string
    name: string
    slug: string | null
}

export interface Research {
    id: number
    documentId: string
    title: string
    slug: string
    abstract: string | null
    author: string | null
    published_date: string | null
    is_featured: boolean | null
    paper_url: string | null
    content: BlockNode[] | null
    cover_image?: { id: number; url: string }[] | null
    research_categories?: ResearchCategory[]
}