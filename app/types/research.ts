import type { BlockNode } from '~/types/blocks'
import type { BoardMember } from '~/types/boardMember'
import type { StudentPortal } from '~/types/student'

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

export interface EditorialMember extends BoardMember {
    group: string | null
    order: number | null
}

// Built in the client by grouping editorial members; same shape as the Timeline board sections
export interface EditorialSection {
    id: number
    label: string
    members: EditorialMember[]
}

// Strapi single type "research-page"
export interface ResearchPage {
    research_portal: StudentPortal | null
}
