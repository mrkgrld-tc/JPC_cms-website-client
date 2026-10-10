<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <BreadcrumbHeader
            :items="paths"
            title="News"
        />
        <p class="text-link text-muted mt-1">All stories from across the college</p>

        <div class="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-3 mt-6">
            <div class="flex flex-wrap gap-2">
                <UButton
                    v-for="cat in categories"
                    :key="cat"
                    size="sm"
                    class="rounded-full px-4"
                    :color="cat === category ? 'primary' : 'neutral'"
                    :variant="cat === category ? 'solid' : 'outline'"
                    @click="category = cat"
                >
                    {{ cat }}
                </UButton>
            </div>

            <UInput
                v-model="search"
                icon="i-lucide-search"
                placeholder="Search news"
                variant="outline"
                class="w-full md:w-64"
            />
        </div>

        <div
            v-if="items.length"
            class="flex flex-col gap-6 mt-6 transition-opacity"
            :class="{ 'opacity-60': status === 'pending' }"
        >
            <NewsFeatured v-if="featured" :news="featured" />

            <div v-if="gridItems.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <NewsCard v-for="item in gridItems" :key="item.documentId" :news="item" />
            </div>

            <div class="flex flex-col items-center gap-2 mt-4">
                <UButton
                    v-if="hasMore"
                    variant="outline"
                    color="neutral"
                    size="xl"
                    class="border-2 border-black rounded-none"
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
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { NewsItem } from '~/types/news'
import type { StrapiList } from '~/types/strapi'

const ALL = 'All'
const FIRST_BATCH = 10 // 1 featured + 9 cards
const BATCH = 9

const route = useRoute()
const { fetchList } = useStrapiApi()

// Pre-select a category when linked from an article breadcrumb (/news?category=...)
const category = ref(typeof route.query.category === 'string' ? route.query.category : ALL)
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

const filters = computed(() => {
    const f: Record<string, unknown> = {}
    if (category.value !== ALL) f.category = { $eq: category.value }
    if (query.value) {
        f.$or = [
            { title: { $containsi: query.value } },
            { subtitle: { $containsi: query.value } },
        ]
    }
    return f
})

function fetchNews(start: number, limit: number) {
    return fetchList<StrapiList<NewsItem>>('news-and-updates', {
        filters: filters.value,
        sort: ['is_featured:desc', 'published_date:desc', 'createdAt:desc'],
        fields: ['title', 'subtitle', 'category', 'published_date'],
        populate: ['image'],
        pagination: { start, limit },
    })
}

const { data: firstPage, status } = await useAsyncData(
    'news-list',
    () => fetchNews(0, FIRST_BATCH),
    { watch: [category, query] }
)

// Items appended by "Load more"; cleared whenever the filters change
const extra = ref<NewsItem[]>([])
const loadingMore = ref(false)
let requestId = 0

watch([category, query], () => {
    extra.value = []
    requestId++
})

const items = computed(() => [...(firstPage.value?.data ?? []), ...extra.value])
const total = computed(() => firstPage.value?.meta.pagination.total ?? 0)
const hasMore = computed(() => items.value.length < total.value)
const featured = computed(() => items.value[0])
const gridItems = computed(() => items.value.slice(1))

async function loadMore() {
    const id = requestId
    loadingMore.value = true
    try {
        const res = await fetchNews(items.value.length, BATCH)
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

const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'News' },
]

useSeoMeta({
    title: 'News',
    description: 'News, achievements, events and announcements from across John Paul College.',
})
</script>
