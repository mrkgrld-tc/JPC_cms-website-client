<template>
    <FeaturedCard
        :to="researchPath(research)"
        :title="research.title"
        :image="coverUrl(research, 800)"
        :eyebrow="categories"
        :description="research.abstract"
        :meta="meta"
    />
</template>

<script lang="ts" setup>
import type { Research } from '~/types/research'

const props = defineProps<{ research: Research }>()

const { coverUrl, formatDate, researchPath } = useResearch()

const categories = computed(() => props.research.research_categories?.map(c => c.name).join(' · '))

// Author · date, skipping empty parts
const meta = computed(() =>
    [props.research.author, formatDate(props.research.published_date, 'long')].filter(Boolean).join(' · ')
)
</script>
