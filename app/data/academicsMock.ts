import type {
    AcademicLevel, AcademicProgram, AcademicUnit, FacultyMember, TextItem,
} from '~/types/academics'

// Mock source for the Academics pages. Reads app/data/academics.json (the same file the
// Strapi seed script uploads) and returns the same shapes as the Strapi queries in
// useAcademics, so the pages cannot tell the two sources apart.

interface SeedFile {
    levels: { key: string, data: Record<string, any> }[]
    units: { key: string, level: string, data: Record<string, any> }[]
    programs: { key: string, unit: string, data: Record<string, any> }[]
    faculty: { key: string, units: string[], data: Record<string, any> }[]
}

interface MockDb {
    levels: AcademicLevel[]
    unitsByLevel: Map<string, AcademicUnit[]>
    levelOfUnit: Map<string, AcademicLevel>
    programsByUnit: Map<string, AcademicProgram[]>
    facultyByUnit: Map<string, FacultyMember[]>
}

let db: Promise<MockDb> | undefined

// The JSON is only loaded when the mock source is in use, so it stays out of the Strapi build
export function loadMockDb(): Promise<MockDb> {
    db ??= import('~/data/academics.json').then(m => buildDb(m.default as SeedFile))
    return db
}

// Neutral initials placeholder until real photos are uploaded
const avatar = (name: string) =>
    `https://ui-avatars.com/api/?name=${encodeURIComponent(name.replace(/\b\w+\.\s*/g, ''))}&size=600&background=e5e7eb&color=6b7280`

function buildDb(seed: SeedFile): MockDb {
    let nextId = 1
    const textItems = (items?: { text: string }[]): TextItem[] =>
        (items ?? []).map(item => ({ id: nextId++, text: item.text }))

    const levelByKey = new Map<string, AcademicLevel>()
    const unitByKey = new Map<string, AcademicUnit>()
    const unitsByLevel = new Map<string, AcademicUnit[]>()
    const levelOfUnit = new Map<string, AcademicLevel>()
    const programsByUnit = new Map<string, AcademicProgram[]>()
    const facultyByUnit = new Map<string, FacultyMember[]>()

    const levels = seed.levels.map(({ key, data }) => {
        const level: AcademicLevel = {
            ...(data as AcademicLevel),
            id: nextId++,
            documentId: `mock-level-${key}`,
            hero_image: null,
            highlights: textItems(data.highlights),
            program_ctas: [],
        }
        levelByKey.set(key, level)
        unitsByLevel.set(level.slug, [])
        return level
    })

    for (const { key, level: levelKey, data } of seed.units) {
        const level = levelByKey.get(levelKey)!
        const unit: AcademicUnit = {
            ...(data as AcademicUnit),
            id: nextId++,
            documentId: `mock-unit-${key}`,
            cover_image: null,
            offerings: (data.offerings ?? []).map((o: any) => ({ id: nextId++, ...o })),
        }
        unitByKey.set(key, unit)
        unitsByLevel.get(level.slug)!.push(unit)
        levelOfUnit.set(unit.documentId, level)
        programsByUnit.set(unit.documentId, [])
        facultyByUnit.set(unit.documentId, [])
    }

    for (const { key, unit: unitKey, data } of seed.programs) {
        const unit = unitByKey.get(unitKey)!
        programsByUnit.get(unit.documentId)!.push({
            ...(data as AcademicProgram),
            id: nextId++,
            documentId: `mock-program-${key}`,
            cover_image: null,
            learning_outcomes: textItems(data.learning_outcomes),
            curriculum: (data.curriculum ?? []).map((term: any) => ({
                id: nextId++,
                title: term.title,
                subjects: textItems(term.subjects),
            })),
            careers: textItems(data.careers),
            requirements: textItems(data.requirements),
            gallery: [],
            ctas: [],
        })
    }

    for (const { units: unitKeys, data } of seed.faculty) {
        const id = nextId++
        const member: FacultyMember = {
            ...(data as FacultyMember),
            id,
            documentId: `mock-faculty-${id}`,
            image: { id, url: avatar(String(data.name)) },
        }
        for (const unitKey of unitKeys) {
            facultyByUnit.get(unitByKey.get(unitKey)!.documentId)!.push(member)
        }
    }

    // Same sort as the Strapi queries
    const byOrder = (a: { order?: number | null }, b: { order?: number | null }) => (a.order ?? 0) - (b.order ?? 0)
    levels.sort(byOrder)
    for (const list of [...unitsByLevel.values(), ...programsByUnit.values(), ...facultyByUnit.values()]) {
        list.sort(byOrder)
    }

    return { levels, unitsByLevel, levelOfUnit, programsByUnit, facultyByUnit }
}
