import type { BlockNode } from '~/types/blocks'
import type { BoardMember } from '~/types/boardMember'
import type { LinkButton } from '~/types/hero'

// Shapes returned by the Strapi Academics collection types

export interface StrapiMedia {
    id: number
    url: string
    alternativeText?: string | null
}

export interface TextItem {
    id: number
    text: string
}

export interface CurriculumTerm {
    id: number
    title: string
    subjects: TextItem[]
}

// A subject or learning area listed on a unit page, with no page of its own
export interface Offering {
    id: number
    name: string
    code?: string | null
    duration?: string | null
    description?: string | null
}

export type FacultyGroup =
    'Leadership' | 'Advisers' | 'Subject Teachers' | 'Faculty' | 'Trainers and Assessors' | 'Staff'

export interface FacultyMember extends BoardMember {
    group: FacultyGroup | null
    order: number | null
}

// Built in the client by grouping faculty members; same shape as the Timeline board sections
export interface FacultySection {
    id: number
    label: string
    members: FacultyMember[]
}

export interface AcademicProgram {
    id: number
    documentId: string
    slug: string
    name: string
    code?: string | null
    degree_type?: string | null
    duration?: string | null
    summary?: string | null
    overview?: BlockNode[] | null
    cover_image?: StrapiMedia | null
    learning_outcomes?: TextItem[]
    curriculum?: CurriculumTerm[]
    careers?: TextItem[]
    requirements?: TextItem[]
    gallery?: StrapiMedia[] | null
    ctas?: LinkButton[]
    unit?: AcademicUnit | null
}

export interface AcademicUnit {
    id: number
    documentId: string
    slug: string
    name: string
    code?: string | null
    tagline?: string | null
    description?: BlockNode[] | null
    cover_image?: StrapiMedia | null
    mission?: BlockNode[] | null
    vision?: BlockNode[] | null
    offerings?: Offering[]
    programs?: AcademicProgram[]
    faculty_members?: FacultyMember[]
    faculty_sections?: FacultySection[]
    level?: AcademicLevel | null
}

export interface AcademicLevel {
    id: number
    documentId: string
    slug: string
    name: string
    short_name: string
    tagline?: string | null
    intro?: string | null
    hero_image?: StrapiMedia | null
    unit_label?: string | null
    program_label?: string | null
    highlights?: TextItem[]
    program_ctas?: LinkButton[]
    units?: AcademicUnit[]
}
