<template>
    <!-- Shared list card for News, Research and Community Programs. The whole card is one link. -->
    <NuxtLink
        :to="to"
        class="group flex flex-col h-full rounded-xl border border-gray-300 bg-white overflow-hidden transition hover:shadow-md hover:border-gray-400"
    >
        <div v-if="image" class="relative w-full aspect-3/2 overflow-hidden">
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
                width="600"
                height="400"
                fit="inside"
                loading="lazy"
                class="relative w-full h-full object-contain transition-transform group-hover:scale-105"
                :alt="imageAlt ?? title"
            />
        </div>

        <div class="flex flex-col gap-1 p-4 flex-1">
            <p v-if="eyebrow" class="text-small font-semibold text-primary">{{ eyebrow }}</p>
            <h3 class="font-semibold line-clamp-2 group-hover:text-primary">{{ title }}</h3>
            <p v-if="description" class="text-link text-neutral-700 line-clamp-2">{{ description }}</p>
            <p v-if="meta" class="text-small text-muted mt-auto pt-2">{{ meta }}</p>

            <!-- A visual cue only; the card itself is the link -->
            <span
                v-if="cta"
                class="pt-2 inline-flex items-center gap-1 text-link font-medium text-primary"
                :class="{ 'mt-auto': !meta }"
            >
                {{ cta }}
                <UIcon name="i-lucide-arrow-right" class="size-4" />
            </span>
        </div>
    </NuxtLink>
</template>

<script lang="ts" setup>
import type { RouteLocationRaw } from 'vue-router'

defineProps<{
    to: RouteLocationRaw
    title: string
    image?: string | null
    imageAlt?: string | null
    eyebrow?: string | null
    description?: string | null
    meta?: string | null
    cta?: string
}>()
</script>
