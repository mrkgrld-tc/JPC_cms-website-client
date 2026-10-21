<template>
    <div class="flex flex-col h-full rounded-xl border border-gray-300">
        <div class="w-full aspect-square overflow-hidden rounded-t-xl">
            <NuxtImg
                :src="img"
                width="600"
                height="600"
                fit="cover"
                class="w-full h-full object-cover object-top"
                :alt="title"
            />
        </div>

        <div class="flex flex-col gap-1 p-2 flex-1">
            <p class="text-2xl font-semibold">{{ title }}</p>
            <p class="line-clamp-3">{{ detail }}</p>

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