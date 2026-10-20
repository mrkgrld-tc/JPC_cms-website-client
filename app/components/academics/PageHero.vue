<template>
    <section class="relative isolate overflow-hidden min-h-[360px] lg:min-h-[440px] flex items-center">
        <NuxtImg
            :src="image"
            width="1600"
            height="900"
            fit="cover"
            :alt="title"
            class="absolute inset-0 -z-20 w-full h-full object-cover"
        />
        <!-- Same overlay as the landing hero; the dark base keeps white text readable on mobile -->
        <div class="absolute inset-0 -z-10 bg-black/30"></div>
        <div class="absolute inset-0 -z-10 bg-linear-to-r from-blue-700/60 via-blue-700/20 to-transparent"></div>

        <UContainer class="w-full py-16 lg:py-24">
            <span
                v-if="badge"
                class="inline-block rounded-full bg-black/25 px-4 py-1.5 text-p1 text-white/90 backdrop-blur"
            >
                {{ badge }}
            </span>

            <h1 class="mt-5 max-w-2xl text-h2 font-semibold leading-tight text-white">
                {{ title }}
            </h1>

            <p v-if="tagline" class="mt-4 max-w-xl text-p1 text-white/90">
                {{ tagline }}
            </p>

            <slot />
        </UContainer>
    </section>
</template>

<script setup lang="ts">
defineProps<{
    image: string
    title: string
    badge?: string
    tagline?: string
}>()
</script>
