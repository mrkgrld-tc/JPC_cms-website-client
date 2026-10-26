<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <PageHeader
            :items="paths"
            title="News"
            subtitle="News, achievements, events and announcements from across John Paul College."
        />

        <!-- Latest Featured News: the single newest "is_featured" story, highlighted on its own. Hidden while filtering -->
        <section v-if="!isFiltering && latestFeatured" aria-labelledby="latest-featured-heading" class="mb-12">
            <h2 id="latest-featured-heading" class="text-h5 font-semibold text-neutral-900">Latest Featured News</h2>
            <div class="mt-5">
                <NewsFeatured :news="latestFeatured" />
            </div>

            <template v-if="otherFeatured.length">
                <h3 class="mt-8 text-link font-semibold text-neutral-900">More Featured</h3>
                <div class="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <NewsCard v-for="item in otherFeatured" :key="item.documentId" :news="item" />
                </div>
            </template>
        </section>

        <section aria-labelledby="latest-heading">
            <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <h2 id="latest-heading" class="text-h5 font-semibold text-neutral-900">
                    {{ isFiltering ? 'Results' : 'Latest news' }}
                </h2>

                <UInput
                    v-model="search"
                    icon="i-lucide-search"
                    placeholder="Search news"
                    variant="outline"
                    class="w-full md:w-64"
                />
            </div>

            <div class="mt-4 flex flex-col gap-3 md:flex-row md:items-center">
                <div class="flex flex-wrap items-center gap-2">
                    <UButton
                        v-for="cat in categories"
                        :key="cat"
                        size="sm"
                        class="rounded-full px-4"
                        color="neutral"
                        :variant="cat === category ? 'solid' : 'outline'"
                        @click="category = cat"
                    >
                        {{ cat }}
                    </UButton>
                </div>

                <div class="flex w-full items-center gap-2 md:ml-auto md:w-auto">
                    <USelectMenu
                        v-model="year"
                        :items="years"
                        size="sm"
                        class="flex-1 md:w-36 md:flex-none"
                        aria-label="Browse news archive by year"
                    />

                    <UFieldGroup size="sm" class="shrink-0">
                        <UButton
                            color="neutral"
                            :variant="sortOrder === 'desc' ? 'solid' : 'outline'"
                            @click="sortOrder = 'desc'"
                        >
                            Newest
                        </UButton>
                        <UButton
                            color="neutral"
                            :variant="sortOrder === 'asc' ? 'solid' : 'outline'"
                            @click="sortOrder = 'asc'"
                        >
                            Oldest
                        </UButton>
                    </UFieldGroup>
                </div>
            </div>

            <div
                v-if="items.length"
                class="flex flex-col gap-6 mt-6 transition-opacity"
                :class="{ 'opacity-60': status === 'pending' }"
            >
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <NewsCard v-for="item in items" :key="item.documentId" :news="item" />
                </div>

                <div class="flex flex-col items-center gap-2 mt-4">
                    <UButton
                        v-if="hasMore"
                        variant="outline"
                        color="neutral"
                        size="xl"
                        class="border-2 border-black"
                        :loading="loadingMore"
                        @click="loadMore"
                    >
                        Load more news
                    </UButton>
                    <p class="text-link text-muted">Showing {{ items.length }} of {{ total }} stories</p>
                </div>
            </div>

            <UEmpty
                v-else-if="status !== 'pending'"
                icon="i-lucide-newspaper"
                title="No stories found"
                description="No stories match your filters. Try another category or search term."
                class="mt-10"
            />
        </section>
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { NewsItem } from '~/types/news'
import type { StrapiList } from '~/types/strapi'

const ALL = 'All'
const ALL_YEARS = 'All years'
const BATCH = 9

const route = useRoute()
const { fetchList } = useStrapiApi()
const { fetchFeatured, fetchLatest, fetchYears, NEWEST_FIRST, OLDEST_FIRST } = useNews()

// Pre-select a category when linked from an article breadcrumb (/news?category=...)
const category = ref(typeof route.query.category === 'string' ? route.query.category : ALL)
// Pre-select an archive year when linked directly (/news?year=...)
const year = ref(typeof route.query.year === 'string' ? route.query.year : ALL_YEARS)
const sortOrder = ref<'desc' | 'asc'>('desc')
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

const isFiltering = computed(() => category.value !== ALL || year.value !== ALL_YEARS || !!query.value)

const filters = computed(() => {
    const f: Record<string, unknown> = {}
    if (category.value !== ALL) f.category = { $eq: category.value }
    if (year.value !== ALL_YEARS) {
        f.published_date = { $gte: `${year.value}-01-01`, $lte: `${year.value}-12-31` }
    }
    if (query.value) {
        f.$or = [
            { title: { $containsi: query.value } },
            { subtitle: { $containsi: query.value } },
        ]
    }
    return f
})

const { data: featuredData } = await useAsyncData('news-featured', () => fetchFeatured())
const featured = computed(() => featuredData.value?.data ?? [])
// The single newest featured story stands alone; any others within the featured window follow in a grid
const latestFeatured = computed(() => featured.value[0] ?? null)
const otherFeatured = computed(() => featured.value.slice(1))

// Latest news skips the featured stories; a filter or search lists every match
function fetchPage(start: number) {
    return fetchLatest({
        excludeIds: isFiltering.value ? [] : featured.value.map(n => n.documentId),
        filters: filters.value,
        sort: sortOrder.value === 'asc' ? OLDEST_FIRST : NEWEST_FIRST,
        start,
        limit: BATCH,
    })
}

const { data: firstPage, status } = await useAsyncData(
    'news-list',
    () => fetchPage(0),
    { watch: [category, year, query, sortOrder] }
)

// Items appended by "Load more"; cleared whenever the filters change
const extra = ref<NewsItem[]>([])
const loadingMore = ref(false)
let requestId = 0

watch([category, year, query, sortOrder], () => {
    extra.value = []
    requestId++
})

const items = computed(() => [...(firstPage.value?.data ?? []), ...extra.value])
const total = computed(() => firstPage.value?.meta.pagination.total ?? 0)
const hasMore = computed(() => items.value.length < total.value)

async function loadMore() {
    const id = requestId
    loadingMore.value = true
    try {
        const res = await fetchPage(items.value.length)
        // Ignore results if the filters changed while loading
        if (id === requestId) extra.value.push(...res.data)
    } finally {
        loadingMore.value = false
    }
}

// Category pills are derived from the categories actually used in Strapi
const { data: categoryData } = await useAsyncData('news-categories', () =>
    fetchList<StrapiList<Pick<NewsItem, 'category'>>>('news-and-updates', {
        fields: ['category'],
        pagination: { limit: 100 },
    })
)

const categories = computed(() => {
    const unique = new Set(
        (categoryData.value?.data ?? [])
            .map(n => n.category?.trim())
            .filter((c): c is string => !!c)
    )
    return [ALL, ...[...unique].sort()]
})

// Archive dropdown options are the distinct years actually used in Strapi, newest first
const { data: yearData } = await useAsyncData('news-years', () => fetchYears())

const years = computed(() => {
    const unique = new Set(
        (yearData.value?.data ?? [])
            .map(n => n.published_date?.slice(0, 4))
            .filter((y): y is string => !!y)
    )
    return [ALL_YEARS, ...[...unique].sort().reverse()]
})

const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'News' },
]

useSeoMeta({
    title: 'News',
    description: 'News, achievements, events and announcements from across John Paul College.',
})
</script>
