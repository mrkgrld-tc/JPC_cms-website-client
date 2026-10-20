import type { AcademicLevel, AcademicProgram, AcademicUnit } from '~/types/academics'
import { academicLevels } from '~/data/academics'

// Mock-backed for now. When the Strapi content types exist, swap these
// lookups for useStrapiApi() calls and keep the same return shapes.
export function useAcademics() {
    const getLevels = (): AcademicLevel[] => academicLevels

    const getLevel = (slug: string): AcademicLevel | undefined =>
        academicLevels.find(level => level.slug === slug)

    const getUnit = (levelSlug: string, unitSlug: string): AcademicUnit | undefined =>
        getLevel(levelSlug)?.units.find(unit => unit.slug === unitSlug)

    const getProgram = (levelSlug: string, unitSlug: string, programSlug: string): AcademicProgram | undefined =>
        getUnit(levelSlug, unitSlug)?.programs.find(program => program.slug === programSlug)

    return { getLevels, getLevel, getUnit, getProgram }
}
