<template>
    <UContainer class="flex flex-col items-center py-10 md:py-20 min-h-dvh">
        <div class="flex flex-col items-center text-center mt-10 md:mt-16">
            <h1 class="text-4xl font-bold uppercase">News</h1>
            <p class="text-sm mt-4 max-w-md">
                Reports on official school programs, administrative policies, and general announcements.
            </p>
        </div>

        <article
            v-if="featured_news"
            class="flex flex-col md:flex-row md:items-center gap-6 md:gap-8 w-full max-w-5xl mt-10 md:mt-16"
        >
            <NuxtImg
                :src="imageSrc"
                width="600"
                height="600"
                fit="cover"
                class="w-full md:w-2/5 aspect-square object-cover rounded-xl border border-gray-300"
                :alt="featured_news.title"
            />
            <div class="flex flex-col gap-3 md:w-3/5">
                <h2 class="text-xl md:text-2xl font-medium">{{ featured_news.title }}</h2>
                <p class="text-xs font-semibold">{{ formattedDate }}</p>
                <p class="text-base md:mt-4 line-clamp-6 md:line-clamp-4">
                    {{ featured_news.subtitle }}
                </p>

                <UButton
                    to="/news"
                    variant="outline"
                    color="neutral"
                    size="xl"
                    class="mt-4 w-full md:w-72 justify-center border-2 border-black rounded-none"
                >
                    Read More News
                </UButton>
            </div>
        </article>
    </UContainer>
</template>

<script lang="ts" setup>
interface NewsMedia {
    id: number
    url: string
}

interface FeaturedNews {
    id: number
    title: string
    subtitle: string
    category: string
    body: string
    author: string
    published_date: string
    image?: NewsMedia | null
}

const props = defineProps<{
    featured_news: FeaturedNews | null
}>()

const { mediaUrl } = useStrapiMedia()

const FALLBACK_IMG_BASE = 'https://picsum.photos/468/468'

const imageSrc = computed(() => {
    const resolved = mediaUrl(props.featured_news?.image?.url)
    return resolved ?? `${FALLBACK_IMG_BASE}?random=${props.featured_news?.id ?? 0}`
})

const formattedDate = computed(() => {
    const date = props.featured_news?.published_date
    if (!date) return ''
    return new Date(date).toLocaleDateString('en-PH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })
})
</script>