<template>
    <UContainer class="flex flex-col my-20">
        <div>
            <h1 class="text-3xl font-semibold text-center uppercase">News and Updates</h1>
        </div>
        <SiteCarousel :items="items" v-slot="{ item }">
            <SiteCard
                :img="item.img"
                :title="item.title"
                :subtitle="item.subtitle"
                :detail="item.description"
                :url="item.url"
            />
        </SiteCarousel>
    </UContainer>
</template>

<script lang="ts" setup>
interface NewsMedia {
    id: number
    url: string
}

interface NewsItem {
    id: number
    title: string
    subtitle: string
    category: string
    body: string
    author: string
    image: NewsMedia[] | null
    published_date: string
}

const config = useRuntimeConfig()

const { data } = await useFetch<{ data: NewsItem[] }>(
    `${config.public.apiBase}/api/news-and-updates`,
    { query: { populate: '*' } }
)

const FALLBACK_IMG_BASE = 'https://picsum.photos/468/468'

function getImageUrl(path?: string | null) {
    if (!path) return null
    return `${new URL(config.public.apiBase).origin}${path}`
}

const items = computed(() => {
    const entries = data.value?.data ?? []

    return entries.map((entry, index) => {
        const resolvedUrl = getImageUrl(entry.image?.[0]?.url)
        const img = resolvedUrl ?? `${FALLBACK_IMG_BASE}?random=${entry.id ?? index}`

        return {
            img,
            title: entry.title,
            subtitle: entry.published_date,
            description: entry.subtitle,
            url: '/',
        }
    })
})
</script>