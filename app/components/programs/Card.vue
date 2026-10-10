<template>
    <div class="group flex flex-col h-full rounded-xl border border-gray-300 overflow-hidden transition hover:shadow-md hover:border-gray-400">
        <div class="w-full aspect-square overflow-hidden">
            <NuxtImg
                :src="img"
                width="600"
                height="600"
                fit="cover"
                class="w-full h-full object-cover object-top transition-transform group-hover:scale-105"
                :alt="title"
            />
        </div>

        <div class="flex flex-col gap-1 p-3 flex-1">
            <p class="text-p1 font-semibold line-clamp-1 group-hover:text-primary">{{ title }}</p>
            <p class="text-link text-muted line-clamp-3">{{ detail }}</p>

            <div class="my-4 mt-auto">
                <UButton size="xl" :to="url" variant="ghost">
                    Read more
                </UButton>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
defineProps<{
    img: string
    title: string
    subtitle?: string
    detail: string
    url: string
}>()
</script>