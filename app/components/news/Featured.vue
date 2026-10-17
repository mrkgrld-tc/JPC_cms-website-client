<template>
    <article class="flex flex-col md:flex-row rounded-xl border border-gray-300 overflow-hidden">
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
const { newsPath } = useNews()

const url = computed(() => newsPath(props.news))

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
