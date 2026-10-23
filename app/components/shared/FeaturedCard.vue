<template>
    <!-- Shared wide card for featured News and Research. Same parts as ContentCard; the whole card is one link. -->
    <NuxtLink
        :to="to"
        class="group flex flex-col md:flex-row rounded-xl border border-gray-300 bg-white overflow-hidden transition hover:shadow-md hover:border-gray-400"
    >
        <!-- Fixed share on desktop so stacked featured cards line up -->
        <div v-if="image" class="relative w-full md:w-2/5 md:shrink-0 aspect-3/2 overflow-hidden">
            <!-- blurred backdrop: same image, tiny and stretched -->
            <NuxtImg
                :src="image"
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
                :src="image"
                width="800"
                height="533"
                fit="inside"
                class="relative w-full h-full object-contain transition-transform group-hover:scale-105"
                :alt="imageAlt ?? title"
            />
        </div>

        <div class="flex flex-col gap-2 p-5 md:p-8 md:justify-center">
            <p v-if="eyebrow" class="text-small font-semibold text-primary">{{ eyebrow }}</p>
            <h3 class="text-h6 md:text-h5 font-semibold group-hover:text-primary">{{ title }}</h3>
            <p v-if="meta" class="text-small text-muted">{{ meta }}</p>
            <p v-if="description" class="mt-1 text-neutral-700 line-clamp-3">{{ description }}</p>

            <!-- A visual cue only; the card itself is the link -->
            <span class="mt-2 inline-flex items-center gap-1 text-link font-medium text-primary">
                {{ cta }}
                <UIcon name="i-lucide-arrow-right" class="size-4" />
            </span>
        </div>
    </NuxtLink>
</template>

<script lang="ts" setup>
import type { RouteLocationRaw } from 'vue-router'

withDefaults(defineProps<{
    to: RouteLocationRaw
    title: string
    image?: string | null
    imageAlt?: string | null
    eyebrow?: string | null
    description?: string | null
    meta?: string | null
    cta?: string
}>(), {
    cta: 'Read more',
})
</script>
