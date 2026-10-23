import type { EditorialMember, EditorialSection, Research, ResearchPage } from '~/types/research'
import type { StudentPortal } from '~/types/student'
import type { StrapiList } from '~/types/strapi'
import { loadResearchMock } from '~/data/researchMock'

// Where the portal button and editorial board get their data: 'mock' (app/data/research.json)
// or 'strapi'. Set by runtimeConfig.public.researchSource in nuxt.config.ts, or the
// NUXT_PUBLIC_RESEARCH_SOURCE environment variable. Both return the same shapes.

export function useResearch() {
    const { mediaUrl } = useStrapiMedia()
    const { find } = useStrapiApi()
    const useStrapi = useRuntimeConfig().public.researchSource === 'strapi'
    const { find } = useStrapiApi()
    const useStrapi = useRuntimeConfig().public.researchSource === 'strapi'

    function coverUrl(r: Research, size = 600) {
        return mediaUrl(r.cover_image?.[0]?.url)
            ?? `https://picsum.photos/${size}/${size}?random=${r.id}`
    }

    function formatDate(date: string | null, month: 'short' | 'long' = 'short') {
        if (!date) return ''
        return new Date(date).toLocaleDateString('en-PH', {
            year: 'numeric',
            month,
            day: 'numeric',
        })
    }

    function researchPath(r: Research) {
        return `/research/${r.slug}`
    }

    // Null until the "research-page" single type exists and has a portal filled in
    async function getPortal(): Promise<StudentPortal | null> {
        if (!useStrapi) {
            return (await loadResearchMock()).portal
        }
        const { data } = await find<{ data: ResearchPage }>('research-page', {
            populate: { research_portal: { populate: '*' } },
        })
        const portal = data.value?.data?.research_portal
        return portal?.primary_cta?.href ? portal : null
    }

    async function getEditorialBoard(): Promise<EditorialSection[]> {
        if (!useStrapi) {
            return groupEditors((await loadResearchMock()).editorialMembers)
        }
        const { data } = await find<StrapiList<EditorialMember>>('editorial-board-members', {
            sort: ['order:asc'],
            populate: { image: true },
            pagination: { pageSize: 100 },
        })
        return groupEditors(data.value?.data ?? [])
    }

    return { coverUrl, formatDate, researchPath, getPortal, getEditorialBoard }
}

// Groups appear in the order of their first member, so the admin controls it through "order"
function groupEditors(members: EditorialMember[]): EditorialSection[] {
    const sections: EditorialSection[] = []
    for (const member of members) {
        const label = member.group ?? ''
        let section = sections.find(s => s.label === label)
        if (!section) {
            section = { id: sections.length + 1, label, members: [] }
            sections.push(section)
        }
        section.members.push(member)
    }
    return sections
}

    // Null until the "research-page" single type exists and has a portal filled in
    async function getPortal(): Promise<StudentPortal | null> {
        if (!useStrapi) {
            return (await loadResearchMock()).portal
        }
        const { data } = await find<{ data: ResearchPage }>('research-page', {
            populate: { research_portal: { populate: '*' } },
        })
        const portal = data.value?.data?.research_portal
        return portal?.primary_cta?.href ? portal : null
    }

    async function getEditorialBoard(): Promise<EditorialSection[]> {
        if (!useStrapi) {
            return groupEditors((await loadResearchMock()).editorialMembers)
        }
        const { data } = await find<StrapiList<EditorialMember>>('editorial-board-members', {
            sort: ['order:asc'],
            populate: { image: true },
            pagination: { pageSize: 100 },
        })
        return groupEditors(data.value?.data ?? [])
    }

    return { coverUrl, formatDate, researchPath, getPortal, getEditorialBoard }
}

// Groups appear in the order of their first member, so the admin controls it through "order"
function groupEditors(members: EditorialMember[]): EditorialSection[] {
    const sections: EditorialSection[] = []
    for (const member of members) {
        const label = member.group ?? ''
        let section = sections.find(s => s.label === label)
        if (!section) {
            section = { id: sections.length + 1, label, members: [] }
            sections.push(section)
        }
        section.members.push(member)
    }
    return sections
}
