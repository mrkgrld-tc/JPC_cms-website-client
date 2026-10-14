<template>
    <NuxtLink
        :to="researchPath(research)"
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
                :alt="research.title"
            />
        </div>

        <div class="flex flex-col gap-1 p-3 flex-1">
            <p v-if="research.research_categories?.length" class="text-small font-semibold text-primary">
                {{ research.research_categories.map(c => c.name).join(' · ') }}
            </p>
            <p class="font-semibold line-clamp-2 group-hover:text-primary">{{ research.title }}</p>
            <p class="text-small text-muted mt-auto">
                <span v-if="research.author">{{ research.author }}</span>
                <span v-if="research.author && research.published_date"> · </span>
                <time v-if="research.published_date">{{ formatDate(research.published_date) }}</time>
            </p>
        </div>
    </NuxtLink>
</template>

<script lang="ts" setup>
import type { Research } from '~/types/research'

const props = defineProps<{ research: Research }>()

const { coverUrl, formatDate, researchPath } = useResearch()

const imageSrc = computed(() => coverUrl(props.research))
</script>