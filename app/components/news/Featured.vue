<template>
    <article class="flex flex-col md:flex-row rounded-xl border border-gray-300 overflow-hidden">
        <NuxtLink :to="url" class="md:w-1/2 shrink-0">
            <NuxtImg
                :src="imageSrc"
                width="1200"
                height="675"
                fit="cover"
                class="w-full h-full aspect-video object-cover"
                :alt="news.title"
            />
        </NuxtLink>

        <div class="flex flex-col gap-3 p-5 md:p-8 md:justify-center">
            <UBadge v-if="news.category" color="neutral" variant="subtle" class="self-start">
                {{ news.category }}
            </UBadge>
            <h2 class="text-h6 md:text-h5 font-semibold">
                <NuxtLink :to="url" class="hover:text-primary">{{ news.title }}</NuxtLink>
            </h2>
            <time v-if="formattedDate" class="text-small font-semibold text-muted">{{ formattedDate }}</time>
            <p v-if="news.subtitle" class="line-clamp-3">{{ news.subtitle }}</p>

            <UButton
                :to="url"
                variant="link"
                trailing-icon="i-lucide-arrow-right"
                class="self-start px-0"
            >
                Read full article
            </UButton>
        </div>
    </article>
</template>

<script lang="ts" setup>
import type { NewsItem } from '~/types/news'

const props = defineProps<{
    news: NewsItem
}>()

const { mediaUrl } = useStrapiMedia()

const url = computed(() => `/news/${props.news.documentId}`)

const imageSrc = computed(
    () => mediaUrl(props.news.image?.url) ?? `https://picsum.photos/1200/675?random=${props.news.id}`
)

const formattedDate = computed(() => {
    const date = props.news.published_date
    if (!date) return ''
    return new Date(date).toLocaleDateString('en-PH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })
})
</script>
