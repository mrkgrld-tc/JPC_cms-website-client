<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <BreadcrumbHeader
            :items="paths"
            title="News"
            :current="news.title"
        />

        <article class="mt-6 max-w-3xl">
            <NuxtImg
                v-if="imageUrl"
                :src="imageUrl"
                width="1200"
                height="600"
                fit="cover"
                class="w-full h-60 md:h-96 object-cover rounded-xl"
                :alt="news.title"
            />

            <h1 class="text-2xl md:text-3xl font-semibold mt-6">{{ news.title }}</h1>

            <div class="flex flex-wrap items-center gap-2 mt-3 text-sm text-muted">
                <time v-if="formattedDate">{{ formattedDate }}</time>
                <UBadge v-if="news.category" color="neutral" variant="subtle">
                    {{ news.category }}
                </UBadge>
                <span v-if="news.author">By {{ news.author }}</span>
            </div>

            <p v-if="news.subtitle" class="mt-4 text-lg text-muted">
                {{ news.subtitle }}
            </p>

            <BlocksRenderer :blocks="news.content" class="mt-6" />
        </article>
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { NewsItem } from '~/types/news'

const route = useRoute()
const { findOne } = useStrapiApi()
const { mediaUrl } = useStrapiMedia()

const { data: response, error } = await findOne<{ data: NewsItem }>(
    'news-and-updates',
    route.params.id as string,
    { populate: ['image'] }
)

if (error.value || !response.value?.data) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Article not found',
        fatal: true,
    })
}

const news = computed(() => response.value!.data)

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

const paths = computed<BreadcrumbItem[]>(() => [
    { label: 'Home', to: '/' },
    { label: 'News', to: '/#news' },
])

useSeoMeta({
    title: () => news.value.title,
    description: () =>
        (blocksToText(news.value.content) || news.value.subtitle || '').slice(0, 160),
    ogImage: () => imageUrl.value,
})
</script>