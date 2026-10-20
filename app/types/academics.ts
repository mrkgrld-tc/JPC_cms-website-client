import type { BlockNode } from '~/types/blocks'
import type { BoardMember } from '~/types/boardMember'
import type { LinkButton } from '~/types/hero'

export interface CurriculumYear {
    title: string
    subjects: string[]
}

export interface AcademicProgram {
    id: number
    slug: string
    name: string
    code?: string
    degree_type?: string
    duration?: string
    description: string
    cover_image?: string
    overview?: BlockNode[]
    learning_outcomes?: string[]
    curriculum?: CurriculumYear[]
    careers?: string[]
    requirements?: string[]
    gallery?: string[]
    // Overrides the level's default program_ctas
    ctas?: LinkButton[]
}

// Same shape as the Timeline page's board sections
export interface FacultySection {
    id: number
    label: string
    members: BoardMember[]
}

export interface AcademicUnit {
    id: number
    slug: string
    name: string
    code?: string
    tagline: string
    description: BlockNode[]
    cover_image: string
    mission?: BlockNode[]
    vision?: BlockNode[]
    programs: AcademicProgram[]
    faculty_sections?: FacultySection[]
}

export interface AcademicLevel {
    id: number
    slug: string
    name: string
    short_name: string
    tagline: string
    intro: string
    hero_image: string
    unit_label: string
    // Heading for the list of programs/subjects on a unit page
    program_label: string
    // Only levels with real degree/course programs get program detail pages
    has_program_pages: boolean
    program_ctas?: LinkButton[]
    highlights: string[]
    units: AcademicUnit[]
}
