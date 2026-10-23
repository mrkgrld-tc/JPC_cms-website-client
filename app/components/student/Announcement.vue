<template>
    <UContainer as="section" id="announcements" aria-labelledby="announcements-heading" class="flex flex-col py-16 md:py-24">
        <div class="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
                <h2 id="announcements-heading" class="text-h3 font-bold tracking-tight text-neutral-900">Announcements</h2>
                <p class="mt-2 text-p1 text-neutral-600">The latest updates for our students.</p>
            </div>

            <UButton
                to="/news"
                variant="link"
                size="lg"
                trailing-icon="i-lucide-arrow-right"
                class="self-start px-0 text-primary-500 md:self-auto"
            >
                View all announcements
            </UButton>
        </div>

        <!-- Featured: the stories OSA picks in "featured_announcements", shown large above the carousel -->
        <div v-if="featured?.length" class="mt-8 flex flex-col gap-5">
            <NewsFeatured v-for="item in featured" :key="item.documentId" :news="item" />
        </div>

        <div class="w-full min-w-0">
            <Carousel v-if="announcements.length" :items="announcements" v-slot="{ item }">
                <NewsCard v-if="item"  :news="item as NewsItem" />
            </Carousel>
        </div>
    </UContainer>
</template>

<script lang="ts" setup>
import type { NewsItem } from '~/types/news'

defineProps<{
    announcements: NewsItem[]
    featured?: NewsItem[]
}>()
</script>
