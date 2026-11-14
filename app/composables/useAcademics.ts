import type {
    AcademicLevel, AcademicProgram, AcademicUnit, FacultyMember, FacultySection, StrapiMedia,
} from '~/types/academics'
import type { StrapiList } from '~/types/strapi'
import { loadMockDb } from '~/data/academicsMock'

// Where the Academics pages get their data: 'mock' (app/data/academics.json) or 'strapi'.
// Set by runtimeConfig.public.academicsSource in nuxt.config.ts, or the
// NUXT_PUBLIC_ACADEMICS_SOURCE environment variable. Both return the same shapes.

// Order of the faculty groups on a unit page
const GROUP_ORDER = ['Leadership', 'Advisers', 'Subject Teachers', 'Faculty', 'Trainers and Assessors', 'Staff'] as const

// Fields a program card needs
const PROGRAM_CARD_FIELDS = ['name', 'slug', 'code', 'degree_type', 'duration', 'summary']

export function useAcademics() {
    const { find } = useStrapiApi()
    const { mediaUrl } = useStrapiMedia()
    const useStrapi = useRuntimeConfig().public.academicsSource === 'strapi'

    // Uploaded image, or a stable placeholder until one is added
    const imageUrl = (media: StrapiMedia | null | undefined, seed: string) =>
        mediaUrl(media?.url) ?? `https://picsum.photos/seed/jpc-${seed}/1600/900`

    async function getLevels(): Promise<AcademicLevel[]> {
        if (!useStrapi) {
            return (await loadMockDb()).levels
        }
        const { data } = await find<StrapiList<AcademicLevel>>('academic-levels', {
            sort: ['order:asc'],
            populate: { hero_image: true, highlights: true },
        })
        return data.value?.data ?? []
    }

    async function getLevel(slug: string): Promise<AcademicLevel | null> {
        if (!useStrapi) {
            const db = await loadMockDb()
            const level = db.levels.find(l => l.slug === slug)
            return level ? { ...level, units: db.unitsByLevel.get(slug) ?? [] } : null
        }
        const { data } = await find<StrapiList<AcademicLevel>>('academic-levels', {
            filters: { slug: { $eq: slug } },
            populate: {
                hero_image: true,
                highlights: true,
                units: { sort: ['order:asc'], populate: { cover_image: true } },
            },
            pagination: { limit: 1 },
        })
        return data.value?.data[0] ?? null
    }

    async function getUnit(levelSlug: string, unitSlug: string): Promise<AcademicUnit | null> {
        if (!useStrapi) {
            const db = await loadMockDb()
            const unit = db.unitsByLevel.get(levelSlug)?.find(u => u.slug === unitSlug)
            if (!unit) return null
            const faculty = db.facultyByUnit.get(unit.documentId) ?? []
            return {
                ...unit,
                level: db.levelOfUnit.get(unit.documentId),
                programs: db.programsByUnit.get(unit.documentId) ?? [],
                faculty_members: faculty,
                faculty_sections: groupFaculty(faculty),
            }
        }
        const { data } = await find<StrapiList<AcademicUnit>>('academic-units', {
            filters: { slug: { $eq: unitSlug }, level: { slug: { $eq: levelSlug } } },
            populate: {
                cover_image: true,
                offerings: true,
                level: true,
                programs: { sort: ['order:asc'], fields: PROGRAM_CARD_FIELDS },
                faculty_members: { sort: ['order:asc'], populate: { image: true } },
            },
            pagination: { limit: 1 },
        })
        const unit = data.value?.data[0]
        return unit ? { ...unit, faculty_sections: groupFaculty(unit.faculty_members ?? []) } : null
    }

    // Matched through the unit and level slugs too, so a program opened under the wrong unit is a 404
    async function getProgram(levelSlug: string, unitSlug: string, programSlug: string): Promise<AcademicProgram | null> {
        if (!useStrapi) {
            const db = await loadMockDb()
            const unit = db.unitsByLevel.get(levelSlug)?.find(u => u.slug === unitSlug)
            if (!unit) return null
            const programs = db.programsByUnit.get(unit.documentId) ?? []
            const program = programs.find(p => p.slug === programSlug)
            if (!program) return null
            return { ...program, unit: { ...unit, level: db.levelOfUnit.get(unit.documentId), programs } }
        }
        const { data } = await find<StrapiList<AcademicProgram>>('academic-programs', {
            filters: {
                slug: { $eq: programSlug },
                unit: { slug: { $eq: unitSlug }, level: { slug: { $eq: levelSlug } } },
            },
            populate: {
                cover_image: true,
                learning_outcomes: true,
                curriculum: { populate: { subjects: true } },
                careers: true,
                requirements: true,
                gallery: true,
                ctas: true,
                unit: {
                    populate: {
                        level: { populate: { program_ctas: true } },
                        programs: { sort: ['order:asc'], fields: PROGRAM_CARD_FIELDS },
                    },
                },
            },
            pagination: { limit: 1 },
        })
        return data.value?.data[0] ?? null
    }

    return { getLevels, getLevel, getUnit, getProgram, imageUrl, mediaUrl }
}

function groupFaculty(members: FacultyMember[]): FacultySection[] {
    return GROUP_ORDER
        .map((label, i) => ({ id: i + 1, label, members: members.filter(m => m.group === label) }))
        .filter(section => section.members.length)
}
