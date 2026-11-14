<template>
    <ContentCard
        :to="newsPath(news)"
        :title="news.title"
        :image="imageSrc"
        :eyebrow="showCategory ? news.category : null"
        :description="news.subtitle"
        :meta="formattedDate"
    />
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
