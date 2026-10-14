<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <BreadcrumbHeader
            :items="paths"
            title="Timeline"
        />

        <div class="w-full max-w-3xl mx-auto">
            <article class="mt-6">
                <!-- <p class="text-3xl md:text-5xl font-bold text-gray-700">{{ year }}</p> -->

                <h1 class="text-2xl md:text-3xl font-semibold mt-3">{{ year }}</h1>

                <BlocksRenderer
                    v-if="entry.discription"
                    :blocks="entry.discription"
                    class="mt-6"
                />
            </article>
            
            <NewsShare :url="shareUrl" :title="formattedDate" label="Share this timeline" class="mt-10 pt-6 border-t border-default" />
        </div>

        <nav class="w-full max-w-3xl mx-auto mt-16 pt-10 border-t border-default">
            <div class="grid grid-cols-2 gap-4">
                <UButton
                    v-if="prev"
                    :to="`/timeline/${prev.id}`"
                    variant="outline"
                    color="neutral"
                    size="lg"
                    leading-icon="i-lucide-arrow-left"
                    class="justify-start"
                >
                    <span class="flex flex-col items-start text-left">
                        <span class="text-xs text-muted">Previous</span>
                        <span class="font-semibold">{{ getYear(prev.date) }}</span>
                    </span>
                </UButton>
                <span v-else />

                <UButton
                    v-if="next"
                    :to="`/timeline/${next.id}`"
                    variant="outline"
                    color="neutral"
                    size="lg"
                    trailing-icon="i-lucide-arrow-right"
                    class="justify-end col-start-2"
                >
                    <span class="flex flex-col items-end text-right">
                        <span class="text-xs text-muted">Next</span>
                        <span class="font-semibold">{{ getYear(next.date) }}</span>
                    </span>
                </UButton>
            </div>

            <div class="mt-6 text-center">
                <UButton to="/timeline" variant="link" class="px-0">
                    Back to timeline
                </UButton>
            </div>
        </nav>
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { TimelinePage } from '~/types/timeline'

const route = useRoute()
const id = Number(route.params.id)
const { findSingle } = useStrapiApi()

const { data: response, error } = await findSingle<{ data: TimelinePage }>('timeline-page', {
    populate: ['timeline'],
})

// same order as the timeline list: oldest first
const entries = computed(() =>
    [...(response.value?.data?.timeline ?? [])]
        .filter(e => e.date)
        .sort((a, b) => a.date.localeCompare(b.date))
)

const index = computed(() => entries.value.findIndex(e => e.id === id))

if (error.value || index.value === -1) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Timeline entry not found',
        fatal: true,
    })
}

const entry = computed(() => entries.value[index.value]!)
const prev = computed(() => entries.value[index.value - 1])
const next = computed(() => entries.value[index.value + 1])

// date is 'YYYY-MM-DD'
const getYear = (date: string) => date.slice(0, 4)
const year = computed(() => getYear(entry.value.date))

const formattedDate = computed(() =>
    new Date(`${entry.value.date}T00:00:00`).toLocaleDateString('en-PH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })
)

const paths = computed<BreadcrumbItem[]>(() => [
    { label: 'Home', to: '/' },
    { label: 'Timeline', to: '/timeline' },
    { label: year.value },
])

const shareUrl = useRequestURL().href

useSeoMeta({
    title: () => `Our History · ${formattedDate.value}`,
    description: () => blocksToText(entry.value.discription).slice(0, 160),
})

definePageMeta({
    key: route => route.fullPath,
})
</script>