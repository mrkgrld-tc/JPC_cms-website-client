import type { NewsItem } from '~/types/news'

interface MenuItem {
    id: number
    title: string
    description?: string | null
    content?: any[] | null // Strapi Blocks content
}

interface AlumniAnnouncement {
    id: number
    documentId: string
    title: string
    description: string
    slug: string
    published_date: string | null
    author: string
}

interface Announcement {
    id: number
    title: string
    description: string
    is_visible: boolean
    alumni_announcements: AlumniAnnouncement[]
}

interface InfoSheet {
    id: number
    title: string
    description: string
    is_visible: boolean
    link_address: string
}

export interface AlumniPageData {
    menu: MenuItem[]
    info_sheet: InfoSheet | null
    announcement?: {
        id: number
        title: string | null
        description: string | null
        is_visible: boolean | null
        news_and_updates: NewsItem[] | null
    } | null
}
 
type SectionKind = 'announcement' | 'menu'

export interface AlumniSection {
    key: string
    kind: SectionKind
    label: string
    description: string
    title: string
    content: any[] | null
}

