import type { BlockNode } from '~/types/blocks'

export interface Program {
    id: number
    documentId: string
    name: string
    slug: string
    code: string | null
    duration: string | null
    degree_type: string | null
    category: string | null
    description: BlockNode[] | null
    cover_image?: { id: number; url: string } | null
}