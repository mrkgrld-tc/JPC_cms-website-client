<template>
    <UContainer id="announcements" class="flex flex-col items-center mb-20">
        <div class="flex flex-col items-center text-center mt-10 md:mt-16">
            <h1 class="text-h3 font-bold uppercase">Announcements</h1>
            <p class="text-link mt-4 max-w-md">
                The latest updates for our students
            </p>
        </div>

        <div class="w-full min-w-0">
            <Carousel v-if="announcements.length" :items="announcements" v-slot="{ item }">
                <NewsCard v-if="item"  :news="item as NewsItem" />
            </Carousel>
        </div>

        <UButton
            to="/news"
            variant="outline"
            color="neutral"
            size="xl"
            trailing-icon="i-lucide-arrow-right"
            class="mt-8 border-2 border-black"
        >
            View all announcements
        </UButton>
    </UContainer>
</template>

<script lang="ts" setup>
import type { NewsItem } from '~/types/news'

defineProps<{
    announcements: NewsItem[]
}>()
</script>