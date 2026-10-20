<template>
    <!-- The whole card is one link; the "Learn more" pill is a visual cue, not a second target -->
    <NuxtLink
        :to="url"
        class="group flex flex-col rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
    >
        <div class="w-full aspect-square overflow-hidden rounded-xl">
            <NuxtImg
                :src="img"
                width="600"
                height="600"
                fit="cover"
                loading="lazy"
                class="w-full h-full object-cover"
                alt=""
            />
        </div>
        <div class="flex flex-1 flex-col gap-1 p-2">
            <p class="mt-2 text-xl font-semibold group-hover:underline">{{ title }}</p>
            <p v-if="subtitle" class="text-sm text-neutral-500">{{ subtitle }}</p>
            <p class="mt-1 line-clamp-3 text-neutral-700">{{ detail }}</p>

            <span
                class="mt-auto self-start inline-flex items-center gap-1.5 rounded-md border-2 border-black px-3 py-1.5 text-sm font-medium transition-colors group-hover:bg-neutral-100"
                aria-hidden="true"
            >
                Learn more
                <UIcon name="i-lucide-arrow-right" class="size-4" />
            </span>
        </div>
    </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{
    img: string
    title: string
    subtitle?: string
    detail: string
    url: string
}>()
</script>
