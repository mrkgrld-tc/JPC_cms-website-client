import type { NewsItem } from '~/types/news'
import type { StudentFormGroup, StudentPage, StudentPortal, StudentSection } from '~/types/student'
import { loadStudentsMock } from '~/data/studentsMock'

// Where the Students page content (banner, sections, forms, featured announcements) comes from:
// 'mock' (app/data/students.json) or 'strapi'. Set by runtimeConfig.public.studentsSource in
// nuxt.config.ts, or the NUXT_PUBLIC_STUDENTS_SOURCE environment variable.
// The announcements carousel always comes from Strapi.

export interface StudentPageContent {
    banner: StudentPortal | null
    sections: StudentSection[]
    formGroups: StudentFormGroup[]
    featured: NewsItem[]
    announcements: NewsItem[]
}

const ANNOUNCEMENT_QUERY = {
    fields: ['title', 'subtitle', 'category', 'author', 'published_date', 'slug'],
    populate: ['image'],
    sort: ['published_date:desc'],
}

export function useStudents() {
    const { find } = useStrapiApi()
    const useStrapi = useRuntimeConfig().public.studentsSource === 'strapi'

    async function getStudentPage(): Promise<StudentPageContent> {
        if (!useStrapi) {
            // Only "announcements" exists in Strapi until the new fields are deployed;
            // populating a field that doesn't exist makes Strapi answer 400.
            // Fetch before loading the mock: useFetch needs the Nuxt context, which is lost after another await
            const { data } = await find<{ data: Pick<StudentPage, 'announcements'> }>('student-page', {
                populate: { announcements: ANNOUNCEMENT_QUERY },
            })
            const mock = await loadStudentsMock()
            return {
                ...mock,
                featured: [],
                announcements: data.value?.data?.announcements ?? [],
            }
        }

        const { data } = await find<{ data: StudentPage }>('student-page', {
            populate: {
                student_portal: { populate: '*' },
                sections: { populate: ['image', 'cta'] },
                form_groups: { populate: { forms: true } },
                featured_announcements: ANNOUNCEMENT_QUERY,
                announcements: ANNOUNCEMENT_QUERY,
            },
        })
        const page = data.value?.data
        const banner = page?.student_portal
        const featured = page?.featured_announcements ?? []
        const featuredIds = new Set(featured.map(n => n.documentId))

        return {
            banner: banner?.primary_cta?.href ? banner : null,
            sections: page?.sections ?? [],
            // Skip forms without a link, then groups left with no forms
            formGroups: (page?.form_groups ?? [])
                .map(g => ({ ...g, forms: (g.forms ?? []).filter(f => f.href) }))
                .filter(g => g.forms.length),
            featured,
            // Featured stories show as large cards, so keep them out of the carousel
            announcements: (page?.announcements ?? []).filter(n => !featuredIds.has(n.documentId)),
        }
    }

    return { getStudentPage }
}
