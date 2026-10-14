<template>
    <article class="flex flex-col md:flex-row rounded-xl border border-gray-300 overflow-hidden">
        <NuxtLink :to="researchPath(research)" class="md:w-1/3 shrink-0">
            <div class="relative w-full h-full aspect-square overflow-hidden">
                <!-- blurred backdrop: same image, tiny and stretched -->
                <NuxtImg
                    :src="coverUrl(research, 800)"
                    width="60"
                    height="60"
                    fit="cover"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    class="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl saturate-150"
                />

                <!-- foreground: fully visible, never cropped -->
                <NuxtImg
                    :src="coverUrl(research, 800)"
                    width="800"
                    height="800"
                    fit="inside"
                    class="relative w-full h-full object-contain"
                    :alt="research.title"
                />
            </div>
        </NuxtLink>

        <div class="flex flex-col gap-2 p-5 md:p-8 md:justify-center">
            <p v-if="research.research_categories?.length" class="text-small font-semibold text-primary">
                {{ research.research_categories.map(c => c.name).join(' · ') }}
            </p>
            <h2 class="text-h6 md:text-h5 font-semibold">
                <NuxtLink :to="researchPath(research)" class="hover:text-primary">
                    {{ research.title }}
                </NuxtLink>
            </h2>
            <p class="text-small text-muted">
                <span v-if="research.author">{{ research.author }}</span>
                <span v-if="research.author && research.published_date"> · </span>
                <time v-if="research.published_date">{{ formatDate(research.published_date, 'long') }}</time>
            </p>
            <p v-if="research.abstract" class="text-p1 line-clamp-4">{{ research.abstract }}</p>

            <UButton
                :to="researchPath(research)"
                variant="link"
                trailing-icon="i-lucide-arrow-right"
                class="self-start px-0"
            >
                Read more
            </UButton>
        </div>
    </article>
</template>

<script lang="ts" setup>
import type { Research } from '~/types/research'

defineProps<{ research: Research }>()

const { coverUrl, formatDate, researchPath } = useResearch()
</script>