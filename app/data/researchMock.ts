import type { EditorialMember } from '~/types/research'
import type { StudentPortal } from '~/types/student'

// Mock source for the Research page extras (portal banner, editorial board). Reads
// app/data/research.json (the same file the Strapi seed script uploads) and returns the
// same shapes as the Strapi queries in useResearch.

interface SeedFile {
    portal: Omit<StudentPortal, 'id' | 'primary_cta'> & { primary_cta: Record<string, any> }
    editorial_board: { key: string, data: Record<string, any> }[]
}

interface MockResearch {
    portal: StudentPortal
    editorialMembers: EditorialMember[]
}

let db: Promise<MockResearch> | undefined

// The JSON is only loaded when the mock source is in use, so it stays out of the Strapi build
export function loadResearchMock(): Promise<MockResearch> {
    db ??= import('~/data/research.json').then(m => build(m.default as SeedFile))
    return db
}

// Neutral initials placeholder until real photos are uploaded
const avatar = (name: string) =>
    `https://ui-avatars.com/api/?name=${encodeURIComponent(name.replace(/\b\w+\.\s*/g, ''))}&size=600&background=e5e7eb&color=6b7280`

function build(seed: SeedFile): MockResearch {
    let nextId = 1

    const portal: StudentPortal = {
        ...seed.portal,
        id: nextId++,
        primary_cta: { id: nextId++, ...seed.portal.primary_cta } as StudentPortal['primary_cta'],
    }

    // Same sort as the Strapi query
    const editorialMembers = seed.editorial_board
        .map(({ key, data }) => {
            const id = nextId++
            return {
                ...(data as EditorialMember),
                id,
                documentId: `mock-editor-${key}`,
                image: { id, url: avatar(String(data.name)) },
            }
        })
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))

    return { portal, editorialMembers }
}
