<template>
    <ContentCard
        :to="`/sdg/community-programs/${program.slug}`"
        :title="program.title"
        :image="imageSrc"
        :image-alt="program.thumbnail?.alternativeText"
        :description="program.description"
        cta="Read more"
    />
</template>

<script setup lang="ts">
import type { CommunityProgram } from '~/types/community'

const props = defineProps<{
    program: CommunityProgram
}>()

const { mediaUrl } = useStrapiMedia()

const imageSrc = computed(
    () => mediaUrl(props.program.thumbnail?.url) ?? `https://picsum.photos/600/400?random=${props.program.id}`
)
</script>
