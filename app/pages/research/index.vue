<template>
    <div class="min-h-dvh">
        <PageHeader
            inverted
            :items="paths"
            title="Research"
            subtitle="Studies and papers by the students and faculty of John Paul College."
        >
            <!-- Research Portal: its button and one line on what it's for, from the "research_portal" banner -->
            <template v-if="portal">
                <UButton
                    :to="portal.primary_cta.href"
                    :target="portal.primary_cta.is_external ? '_blank' : undefined"
                    :rel="portal.primary_cta.is_external ? 'noopener noreferrer' : undefined"
                    color="neutral"
                    variant="solid"
                    size="lg"
                    :trailing-icon="portal.primary_cta.is_external ? 'i-lucide-arrow-up-right' : undefined"
                    class="mt-6 self-start bg-white px-5 text-primary-900 hover:bg-white/90 focus-visible:outline-white"
                >
                    {{ portal.primary_cta.text }}
                </UButton>
                <p v-if="portal.description" class="mt-3 max-w-prose text-link text-white/70">
                    {{ portal.description }}
                </p>
            </template>
        </PageHeader>

        <UContainer class="flex flex-col py-10 md:py-14">
            <!-- Featured: up to 3 papers ticked "is_featured", all the same size. Unfiltered first page only -->
            <section v-if="showFeatured && featured.length" aria-labelledby="featured-heading" class="mb-12">
                <h2 id="featured-heading" class="text-h5 font-semibold text-neutral-900">Featured</h2>
                <div class="mt-5 flex flex-col gap-5">
                    <ResearchFeatured v-for="item in featured" :key="item.documentId" :research="item" />
                </div>
            </section>

            <section aria-labelledby="latest-heading">
                <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <h2 id="latest-heading" class="text-h5 font-semibold text-neutral-900">
                        {{ hasFilters ? 'Results' : 'Latest research' }}
                    </h2>

                    <UInput
                        v-model="search"
                        icon="i-lucide-search"
                        placeholder="Search research"
                        variant="outline"
                        class="w-full md:w-64"
                    />
                </div>

                <div v-if="categories.length" class="mt-4 flex flex-wrap gap-2">
                    <UButton
                        size="sm"
                        class="rounded-full px-4"
                        color="neutral"
                        :variant="!category ? 'solid' : 'outline'"
                        @click="category = null"
                    >
                        All
                    </UButton>
                    <UButton
                        v-for="cat in categories"
                        :key="cat.documentId"
                        size="sm"
                        class="rounded-full px-4"
                        color="neutral"
                        :variant="cat.slug === category ? 'solid' : 'outline'"
                        @click="category = cat.slug"
                    >
                        {{ cat.name }}
                    </UButton>
                </div>

                <div
                    v-if="items.length"
                    class="mt-6 transition-opacity"
                    :class="{ 'opacity-60': status === 'pending' }"
                >
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <ResearchCard v-for="item in items" :key="item.documentId" :research="item" />
                    </div>

                    <div v-if="total > PAGE_SIZE" class="flex justify-center mt-8">
                        <UPagination
                            v-model:page="page"
                            :total="total"
                            :items-per-page="PAGE_SIZE"
                        />
                    </div>
                </div>

                <UEmpty
                    v-else-if="status !== 'pending' && !(showFeatured && featured.length)"
                    icon="i-lucide-flask-conical"
                    title="No research found"
                    description="No research matches your filters. Try another category or search term."
                    class="mt-10"
                />
            </section>

            <ResearchEditorialBoard v-if="editorial.length" :sections="editorial" />
        </UContainer>
    </div>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { Research, ResearchCategory } from '~/types/research'
import type { StrapiList } from '~/types/strapi'

const PAGE_SIZE = 6
const FEATURED_COUNT = 3
const FEATURED_COUNT = 3

const { fetchList } = useStrapiApi()
const { getPortal, getEditorialBoard } = useResearch()
const { getPortal, getEditorialBoard } = useResearch()
const route = useRoute()

// Portal button and editorial board: mock data or Strapi, see researchSource in nuxt.config.ts
const portal = await getPortal()
const editorial = await getEditorialBoard()
const router = useRouter()

const category = computed<string | null>({
    get: () => {
        const value = route.query.category
        return typeof value === 'string' && value ? value : null
    },
    set: (slug) => {
        router.replace({ query: { ...route.query, category: slug ?? undefined } })
    },
})

const page = ref(1)
const search = ref('')
const query = ref('')

// Debounce search so we don't hit Strapi on every keystroke
let searchTimer: ReturnType<typeof setTimeout> | undefined
watch(search, (value) => {
    clearTimeout(searchTimer)
    searchTimer = setTimeout(() => {
        query.value = value.trim()
    }, 300)
})

const hasFilters = computed(() => !!category.value || !!query.value)

// Featured papers: the newest ones flagged in Strapi, same rule as News. No flag means no featured section.
// Featured papers: the newest ones flagged in Strapi, same rule as News. No flag means no featured section.
const { data: featuredData } = await useAsyncData('research-featured', () =>
    fetchList<StrapiList<Research>>('researchs', {
        filters: { is_featured: { $eq: true } },
        sort: ['published_date:desc', 'createdAt:desc'],
        fields: ['title', 'slug', 'abstract', 'author', 'published_date'],
        populate: ['cover_image', 'research_categories'],
        pagination: { start: 0, limit: FEATURED_COUNT },
        pagination: { start: 0, limit: FEATURED_COUNT },
    })
)

const featured = computed(() => featuredData.value?.data ?? [])
const featured = computed(() => featuredData.value?.data ?? [])

// Featured only shows on the unfiltered first page
const showFeatured = computed(() => !hasFilters.value && page.value === 1)

const filters = computed(() => {
    const and: Record<string, unknown>[] = []

    if (category.value) {
        and.push({ research_categories: { slug: { $eq: category.value } } })
    }
    if (query.value) {
        and.push({
            $or: [
                { title: { $containsi: query.value } },
                { abstract: { $containsi: query.value } },
                { author: { $containsi: query.value } },
            ],
        })
    }
    // Keep the featured papers out of "Latest" on every page, so none appears twice
    if (!hasFilters.value && featured.value.length) {
        and.push({ documentId: { $notIn: featured.value.map(r => r.documentId) } })
    // Keep the featured papers out of "Latest" on every page, so none appears twice
    if (!hasFilters.value && featured.value.length) {
        and.push({ documentId: { $notIn: featured.value.map(r => r.documentId) } })
    }
    
    return and.length ? { $and: and } : {}
})

const { data: listData, status } = await useAsyncData(
    'research-list',
    () => fetchList<StrapiList<Research>>('researchs', {
        filters: filters.value,
        sort: ['published_date:desc', 'createdAt:desc'],
        fields: ['title', 'slug', 'abstract', 'author', 'published_date'],
        populate: ['cover_image', 'research_categories'],
        pagination: { page: page.value, pageSize: PAGE_SIZE },
    }),
    { watch: [page, category, query] }
)

const items = computed(() => listData.value?.data ?? [])
const total = computed(() => listData.value?.meta.pagination.total ?? 0)

// Start from page 1 whenever the filters change
watch([category, query], () => {
    page.value = 1
})

// Jump back to the top when changing page
watch(page, () => {
    if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
})

// Pills: only categories that have at least one paper
const { data: categoryData } = await useAsyncData('research-categories', () =>
    fetchList<StrapiList<ResearchCategory>>('research-categories', {
        fields: ['name', 'slug'],
        filters: { research: { id: { $notNull: true } } },
        sort: ['name:asc'],
        pagination: { pageSize: 100 },
    })
)

const categories = computed(() => categoryData.value?.data ?? [])

const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'Research' },
]

useSeoMeta({
    title: 'Research',
    description: 'Research and studies from across John Paul College.',
})
</script>