<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <!-- One column: breadcrumb, title and body share the same left edge -->
        <div class="w-full max-w-3xl mx-auto">
            <article>
                <!-- The breadcrumb already links to the category, so there is no separate badge -->
                <PageHeader :items="paths" :title="news.title" :subtitle="news.subtitle ?? undefined">
                    <p v-if="details" class="mt-3 text-small text-muted">{{ details }}</p>
                </PageHeader>

                <!-- Articles carry their poster as the first content block -->
                <BlocksRenderer :blocks="news.content" class="max-w-prose text-p1" />
            </article>

            <NewsShare :url="shareUrl" :title="news.title" label="Share this news" class="mt-10 pt-6 border-t border-default" />
        </div>

        <section v-if="related?.length" class="mt-16 pt-10 border-t border-default">
            <div class="flex items-center justify-between gap-4">
                <h2 class="text-h5 font-semibold">Read more</h2>
                <UButton to="/news" variant="link" trailing-icon="i-lucide-arrow-right" class="px-0">
                    View all news
                </UButton>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                <NewsCard v-for="item in related" :key="item.documentId" :news="item" show-category />
            </div>
        </section>
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { NewsItem } from '~/types/news'
import type { StrapiList } from '~/types/strapi'

const RELATED_COUNT = 3

const route = useRoute()
const id = route.params.id as string
const { findOneBySlug, fetchList } = useStrapiApi()
const { mediaUrl } = useStrapiMedia()

const { data: response, error } = await findOneBySlug<StrapiList<NewsItem>>(
    'news-and-updates',
    id,
    { populate: ['image'] }
)

if (error.value || !response.value?.data?.length) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Article not found',
        fatal: true,
    })
}

const news = computed(() => response.value!.data[0])

const imageUrl = computed(() => mediaUrl(news.value.image?.url))

const formattedDate = computed(() => {
    const date = news.value.published_date
    if (!date) return ''
    return new Date(date).toLocaleDateString('en-PH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })
})

const readTime = computed(() => {
    const words = blocksToText(news.value.content).split(' ').filter(Boolean).length
    return `${Math.max(1, Math.ceil(words / 200))} min read`
})

// Date · Author · Read time, skipping empty parts
const details = computed(() =>
    [formattedDate.value, news.value.author, readTime.value].filter(Boolean).join(' · ')
)

const paths = computed<BreadcrumbItem[]>(() => [
    { label: 'Home', to: '/' },
    { label: 'News', to: '/news' },
    news.value.category
        ? { label: news.value.category, to: { path: '/news', query: { category: news.value.category } } }
        : { label: news.value.title },
])

const shareUrl = useRequestURL().href

// Read more: same category first, topped up with the latest news
const { data: related } = await useAsyncData(`news-related-${id}`, async () => {
    const listParams = {
        sort: ['published_date:desc', 'createdAt:desc'],
        fields: ['title', 'slug', 'subtitle', 'category', 'published_date'],
        populate: ['image'],
    }

    const selfId = news.value.documentId
    const picked: NewsItem[] = []

    if (news.value.category) {
        const sameCategory = await fetchList<StrapiList<NewsItem>>('news-and-updates', {
            ...listParams,
            filters: {
                category: { $eq: news.value.category },
                documentId: { $ne: selfId },
            },
            pagination: { start: 0, limit: RELATED_COUNT },
        })
        picked.push(...sameCategory.data)
    }

    if (picked.length < RELATED_COUNT) {
        const latest = await fetchList<StrapiList<NewsItem>>('news-and-updates', {
            ...listParams,
            filters: {
                documentId: { $notIn: [selfId, ...picked.map(n => n.documentId)] },
            },
            pagination: { start: 0, limit: RELATED_COUNT - picked.length },
        })
        picked.push(...latest.data)
    }

    return picked
})

useSeoMeta({
    title: () => news.value.title,
    description: () =>
        (blocksToText(news.value.content) || news.value.subtitle || '').slice(0, 160),
    ogImage: () => imageUrl.value,
})

definePageMeta({
    key: route => route.fullPath,
})
</script>
