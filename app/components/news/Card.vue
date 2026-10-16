<template>
    <NuxtLink
        :to="newsPath(news)"
        class="group flex flex-col h-full rounded-xl border border-gray-300 overflow-hidden transition hover:shadow-md hover:border-gray-400"
    >
        <div class="relative w-full aspect-3/2 overflow-hidden">
            <!-- blurred backdrop: same image, tiny and stretched -->
            <NuxtImg
                :src="imageSrc"
                width="60"
                height="40"
                fit="cover"
                alt=""
                aria-hidden="true"
                loading="lazy"
                class="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl saturate-150"
            />

            <!-- foreground: fully visible, never cropped -->
            <NuxtImg
                :src="imageSrc"
                width="600"
                height="338"
                fit="inside"
                class="relative w-full h-full object-contain transition-transform group-hover:scale-105"
                :alt="news.title"
            />
        </div>

        <div class="flex flex-col gap-1 p-3 flex-1">
            <p v-if="showCategory && news.category" class="text-small font-semibold text-primary">
                {{ news.category }}
            </p>
            <p class="font-semibold line-clamp-2 group-hover:text-primary">{{ news.title }}</p>
            <time v-if="formattedDate" class="text-small text-muted mt-auto">{{ formattedDate }}</time>
        </div>
    </NuxtLink>
</template>

<script lang="ts" setup>
import type { NewsItem } from '~/types/news'

const props = defineProps<{
    news: NewsItem
    showCategory?: boolean
}>()

const { mediaUrl } = useStrapiMedia()
const { newsPath } = useNews()

const imageSrc = computed(
    () => mediaUrl(props.news.image?.url) ?? `https://picsum.photos/600/338?random=${props.news.id}`
)

const formattedDate = computed(() => {
    const date = props.news.published_date
    if (!date) return ''
    return new Date(date).toLocaleDateString('en-PH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    })
})
</script>
