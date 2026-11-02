<template>
    <div>
        <PageHeader
            inverted
            :items="paths"
            :title="infoSheet?.title ?? 'Alumni'"
            :subtitle="infoSheet?.description"
        >
            <UButton
                v-if="infoSheet?.is_visible && infoSheet.link_address"
                :to="infoSheet.link_address"
                target="_blank"
                color="neutral"
                variant="solid"
                :trailing-icon="'i-lucide-arrow-up-right'"
                size="lg"
                class="mt-6 self-start bg-white px-5 text-custom-primary-900 hover:bg-white/90 focus-visible:outline-white"
            >
                Go to Info Sheet Form
            </UButton>
        </PageHeader>

        <!-- Same handbook-style menu as the Students page -->
        <UContainer v-if="sections.length" class="py-14 md:py-20">
            <AlumniSections :sections="sections" />
        </UContainer>

        <AlumniAnnouncements :announcement="announcement" />
    </div>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { AlumniPageData, AlumniSection } from '~/types/alumni'
 

const { findSingle } = useStrapiApi()

const { data: alumniPageResponse } = await findSingle<{ data: AlumniPageData }>('alumni-page', {
    populate: {
        menu: true,
        announcement: {
            fields: ['title', 'description', 'is_visible'],
            populate: {
                news_and_updates: {
                    fields: ['title', 'subtitle', 'category', 'author', 'published_date', 'slug'],
                    populate: ['image'],
                    sort: ['published_date:desc'],
                },
            },
        },
        info_sheet: {
            fields: ['title', 'description', 'is_visible', 'link_address'],
        },
    },
})

const pageData = computed(() => alumniPageResponse.value?.data)
const infoSheet = computed(() => pageData.value?.info_sheet ?? null)
const announcement = computed(() => pageData.value?.announcement ?? null)

const sections = computed<AlumniSection[]>(() =>
    (pageData.value?.menu ?? []).map(item => ({
        key: slugify(item.title),
        kind: 'menu',
        label: item.title,
        description: item.description ?? '',
        title: item.title,
        content: item.content ?? null,
    })),
)

function slugify(text: string) {
    return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'Alumni' },
]

useSeoMeta({
    title: 'Alumni',
    description: infoSheet.value?.description ?? 'News, updates and resources for John Paul College alumni.',
})
</script>