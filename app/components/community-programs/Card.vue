<template>
    <article class="flex flex-col">
        <div class="relative aspect-[4/3] overflow-hidden rounded-lg bg-neutral-900">
            <NuxtImg
                :src="imageSrc"
                :alt="program.thumbnail?.alternativeText ?? program.title"
                class="h-full w-full object-cover"
                loading="lazy"
            />
            <div class="absolute inset-0 bg-black/40" aria-hidden="true" />

            <h3 class="absolute inset-x-0 bottom-0 p-5 pb-8 text-h6 font-bold text-white">
                {{ program.title }}
            </h3>
        </div>

        <!-- Description -->
        <p class="mt-5 line-clamp-6 text-link text-neutral-900">
            {{ program.description }}
        </p>

        <!-- Button -->
        <div class="mt-auto pt-8">
            <UButton
                :to="`/community-programs/${program.slug}`"
                variant="outline"
                color="neutral"
                class="border-2 border-black"
            >
                Read more
            </UButton>
        </div>
    </article>
</template>

<script setup lang="ts">
import type { CommunityProgram } from '~/types/community'

const props = defineProps<{
    program: CommunityProgram
}>()

const { mediaUrl } = useStrapiMedia()

const imageSrc = computed(
    () => mediaUrl(props.program.thumbnail?.url) ?? `https://picsum.photos/800/600?random=${props.program.id}`
)
</script>
