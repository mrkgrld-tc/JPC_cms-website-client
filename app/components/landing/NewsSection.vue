<template>
    <UContainer v-if="featured" id="news" class="flex flex-col items-center mt-40">
        <div class="flex flex-col items-center text-center mt-10 md:mt-16">
            <h1 class="text-h3 font-bold uppercase">News and features</h1>
            <p class="text-link mt-4 max-w-md">
                Reports on school programs, policies, and announcements
            </p>
        </div>

        <div class="flex flex-col gap-6 w-full max-w-5xl mt-10 md:mt-16">
            <NewsFeatured :news="featured" badge="Featured" />

            <div v-if="cards.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <NewsCard v-for="item in cards" :key="item.documentId" :news="item" variant="detailed" />
            </div>
        </div>

        <UButton
            to="/news"
            variant="outline"
            color="neutral"
            size="xl"
            trailing-icon="i-lucide-arrow-right"
            class="mt-8 border-2 border-black rounded-none"
        >
            View all news
        </UButton>
    </UContainer>
</template>

<script lang="ts" setup>
import type { NewsItem } from '~/types/news'
import type { StrapiList } from '~/types/strapi'

const CARD_COUNT = 3

const props = defineProps<{
    featured_news: NewsItem | null
}>()

const { fetchList } = useStrapiApi()

// Latest stories, excluding the CMS-picked featured one. Without a pick, the newest becomes featured.
const { data: latest } = await useAsyncData('home-latest-news', () =>
    fetchList<StrapiList<NewsItem>>('news-and-updates', {
        sort: ['published_date:desc', 'createdAt:desc'],
        fields: ['title', 'subtitle', 'category', 'published_date'],
        populate: ['image'],
        ...(props.featured_news
            ? { filters: { documentId: { $ne: props.featured_news.documentId } } }
            : {}),
        pagination: { start: 0, limit: props.featured_news ? CARD_COUNT : CARD_COUNT + 1 },
    })
)

const featured = computed(() => props.featured_news ?? latest.value?.data[0] ?? null)

const cards = computed(() =>
    (latest.value?.data ?? [])
        .filter(n => n.documentId !== featured.value?.documentId)
        .slice(0, CARD_COUNT)
)
</script>
