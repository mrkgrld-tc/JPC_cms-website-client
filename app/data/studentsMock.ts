import type { StudentFormGroup, StudentFormLink, StudentPortal, StudentSection } from '~/types/student'

// Mock source for the Students page content (banner, sections, forms). Reads
// app/data/students.json and returns the same shapes as the Strapi query in useStudents.
// Section descriptions are plain paragraphs in the JSON and become Blocks here.

interface SeedFile {
    banner: Omit<StudentPortal, 'id' | 'primary_cta'> & { primary_cta: Record<string, any> }
    sections: { title: string, description: string[] }[]
    form_groups: (Omit<StudentFormGroup, 'id' | 'forms'> & { forms: Omit<StudentFormLink, 'id'>[] })[]
}

interface MockStudents {
    banner: StudentPortal
    sections: StudentSection[]
    formGroups: StudentFormGroup[]
}

let db: Promise<MockStudents> | undefined

// The JSON is only loaded when the mock source is in use, so it stays out of the Strapi build
export function loadStudentsMock(): Promise<MockStudents> {
    db ??= import('~/data/students.json').then(m => build(m.default as SeedFile))
    return db
}

function build(seed: SeedFile): MockStudents {
    let nextId = 1

    const banner: StudentPortal = {
        ...seed.banner,
        id: nextId++,
        primary_cta: { id: nextId++, ...seed.banner.primary_cta } as StudentPortal['primary_cta'],
    }

    const sections = seed.sections.map((s): StudentSection => {
        const id = nextId++
        return {
            id,
            title: s.title,
            description: s.description.map(text => ({ type: 'paragraph', children: [{ type: 'text', text }] })),
            // Placeholder photo until real ones are uploaded
            image: { id, url: `https://picsum.photos/1200/800?random=student-${id}` },
            cta: null,
        }
    })

    const formGroups = seed.form_groups.map(g => ({
        ...g,
        id: nextId++,
        forms: g.forms.map(f => ({ ...f, id: nextId++ })),
    }))

    return {
        banner,
        sections,
        formGroups,
    }
}
