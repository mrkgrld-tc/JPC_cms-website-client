<template>
    <UContainer
        v-if="isVisible && items.length"
        as="section"
        id="alumni-announcements"
        aria-labelledby="alumni-announcements-heading"
        class="flex flex-col py-16 md:py-24"
    >
        <div class="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
                <h2 id="alumni-announcements-heading" class="text-h3 font-bold tracking-tight text-neutral-900">
                    {{ heading }}
                </h2>
                <p class="mt-2 text-p1 text-neutral-600">{{ subheading }}</p>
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

        <div class="w-full min-w-0">
            <Carousel :items="items" v-slot="{ item }">
                <NewsCard v-if="item" :news="item as NewsItem" show-category />
            </Carousel>
        </div>
    </UContainer>
</template>

<script lang="ts" setup>
import type { NewsItem } from '~/types/news'

interface AlumniAnnouncement {
    id: number
    title: string | null
    description: string | null
    is_visible: boolean | null
    news_and_updates: NewsItem[] | null
}

const props = defineProps<{
    announcement?: AlumniAnnouncement | null
}>()

// Strapi returns null for empty fields, so fall back to sensible defaults.
const heading = computed(() => props.announcement?.title || 'Alumni Announcements')
const subheading = computed(() => props.announcement?.description || 'The latest news and updates for our alumni.')

// null (never toggled in the CMS) is treated as visible; only an explicit false hides the section.
const isVisible = computed(() => props.announcement?.is_visible !== false)

const items = computed<NewsItem[]>(() => props.announcement?.news_and_updates ?? [])
</script>