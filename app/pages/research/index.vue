<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <BreadcrumbHeader :items="paths" title="Research" />

        <div class="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-3 mt-6">
            <div v-if="categories.length" class="flex flex-wrap gap-2">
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
            <div v-else />

            <UInput
                v-model="search"
                icon="i-lucide-search"
                placeholder="Search research"
                variant="outline"
                class="w-full md:w-64"
            />
        </div>

        <section v-if="showFeatured && featured" class="mt-8">
            <h2 class="text-h5 font-semibold mb-4">Featured</h2>
            <ResearchFeatured :research="featured" />
        </section>

        <section
            v-if="items.length"
            class="mt-8 transition-opacity"
            :class="{ 'opacity-60': status === 'pending' }"
        >
            <h2 class="text-h5 font-semibold mb-4">
                {{ hasFilters ? 'Results' : 'Latest' }}
            </h2>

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
        </section>

        <UEmpty
            v-else-if="status !== 'pending' && !(showFeatured && featured)"
            icon="i-lucide-flask-conical"
            title="No research found"
            description="No research matches your filters. Try another category or search term."
            class="mt-10"
        />
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { Research, ResearchCategory } from '~/types/research'
import type { StrapiList } from '~/types/strapi'

const PAGE_SIZE = 6

const { fetchList } = useStrapiApi()
const route = useRoute()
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

// Featured paper: newest one flagged in Strapi. No flag means no featured section.
const { data: featuredData } = await useAsyncData('research-featured', () =>
    fetchList<StrapiList<Research>>('researchs', {
        filters: { is_featured: { $eq: true } },
        sort: ['published_date:desc', 'createdAt:desc'],
        fields: ['title', 'slug', 'abstract', 'author', 'published_date'],
        populate: ['cover_image', 'research_categories'],
        pagination: { limit: 1 },
    })
)

const featured = computed(() => featuredData.value?.data[0] ?? null)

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
    // Keep the featured paper out of "Latest" on every page, so it never appears twice
    if (!hasFilters.value && featured.value) {
        and.push({ documentId: { $ne: featured.value.documentId } })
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