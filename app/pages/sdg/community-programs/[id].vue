<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <!-- One column: breadcrumb, title and body share the same left edge, as on News -->
        <div class="w-full max-w-3xl mx-auto">
            <article>
                <PageHeader :items="paths" :title="program.title" :subtitle="program.description || undefined" />

                <!-- The thumbnail isn't part of the content, so it is shown here as the cover -->
                <CoverImage
                    v-if="imageSrc"
                    :src="imageSrc"
                    :alt="program.thumbnail?.alternativeText ?? program.title"
                    class="mb-8"
                />

                <BlocksRenderer :blocks="program.content" class="max-w-prose text-p1" />
            </article>

            <NewsShare
                :url="shareUrl"
                :title="program.title"
                label="Share this program"
                class="mt-10 pt-6 border-t border-default"
            />
        </div>

        <section v-if="others?.length" class="mt-16 pt-10 border-t border-default">
            <div class="flex items-center justify-between gap-4">
                <h2 class="text-h5 font-semibold">More community programs</h2>
                <UButton to="/sdg/community-programs" variant="link" trailing-icon="i-lucide-arrow-right" class="px-0">
                    View all programs
                </UButton>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                <CommunityProgramsCard v-for="item in others" :key="item.documentId" :program="item" />
            </div>
        </section>
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { CommunityProgram } from '~/types/community'
import type { StrapiList } from '~/types/strapi'

const OTHERS_COUNT = 3

const route = useRoute()
const id = route.params.id as string
const { findOneBySlug, fetchList } = useStrapiApi()
const { mediaUrl } = useStrapiMedia()

const { data: response, error } = await findOneBySlug<StrapiList<CommunityProgram>>(
    'community-programs',
    id,
    { populate: ['thumbnail'] }
)

if (error.value || !response.value?.data?.length) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Community program not found',
        fatal: true,
    })
}

const program = computed(() => response.value!.data[0])

const imageSrc = computed(() => mediaUrl(program.value.thumbnail?.url))

const paths = computed<BreadcrumbItem[]>(() => [
    { label: 'Home', to: '/' },
    { label: 'Sustainable Development Goals', to: '/#sdg' },
    { label: 'Community Programs', to: '/sdg/community-programs' },
    { label: program.value.title },
])

const shareUrl = useRequestURL().href

// The newest other programs, so a reader can keep browsing
const { data: others } = await useAsyncData(`community-others-${id}`, async () =>
    (await fetchList<StrapiList<CommunityProgram>>('community-programs', {
        filters: { documentId: { $ne: program.value.documentId } },
        fields: ['title', 'slug', 'description'],
        populate: ['thumbnail'],
        sort: ['createdAt:desc'],
        pagination: { start: 0, limit: OTHERS_COUNT },
    })).data
)

useSeoMeta({
    title: () => program.value.title,
    description: () => program.value.description,
    ogImage: () => imageSrc.value,
})

definePageMeta({
    key: route => route.fullPath,
})
</script>
