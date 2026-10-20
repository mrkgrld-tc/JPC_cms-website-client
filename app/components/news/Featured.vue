<template>
    <FeaturedCard
        :to="newsPath(news)"
        :title="news.title"
        :image="imageSrc"
        :eyebrow="news.category"
        :description="news.subtitle"
        :meta="formattedDate"
        cta="Read full article"
    />
</template>

<script lang="ts" setup>
import type { NewsItem } from '~/types/news'

const props = defineProps<{
    news: NewsItem
}>()

const { mediaUrl } = useStrapiMedia()
const { newsPath } = useNews()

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
