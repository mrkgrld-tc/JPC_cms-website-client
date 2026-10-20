<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <!-- One column: breadcrumb, title and body share the same left edge -->
        <div class="w-full max-w-3xl mx-auto">
            <article>
                <!-- The abstract is the subtitle; the breadcrumb links to the first category -->
                <PageHeader :items="paths" :title="research.title" :subtitle="research.abstract ?? undefined">
                    <p v-if="details" class="mt-3 text-small text-muted">{{ details }}</p>

                    <!-- Other categories, when a paper has more than the one in the breadcrumb -->
                    <div v-if="otherCategories.length" class="mt-3 flex flex-wrap gap-2">
                        <NuxtLink
                            v-for="cat in otherCategories"
                            :key="cat.documentId"
                            :to="{ path: '/research', query: { category: cat.slug } }"
                        >
                            <UBadge color="neutral" variant="subtle">{{ cat.name }}</UBadge>
                        </NuxtLink>
                    </div>

                    <!-- The page's one main action -->
                    <UButton
                        v-if="paperUrl"
                        :to="paperUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        size="lg"
                        trailing-icon="i-lucide-external-link"
                        class="mt-6 self-start"
                    >
                        Read the full paper
                    </UButton>
                </PageHeader>

                <BlocksRenderer :blocks="research.content" class="max-w-prose text-p1" />
            </article>

            <NewsShare
                :url="shareUrl"
                :title="research.title"
                label="Share this research"
                class="mt-10 pt-6 border-t border-default"
            />
        </div>

        <section v-if="related?.length" class="mt-16 pt-10 border-t border-default">
            <div class="flex items-center justify-between gap-4">
                <h2 class="text-h5 font-semibold">Related research</h2>
                <UButton to="/research" variant="link" trailing-icon="i-lucide-arrow-right" class="px-0">
                    View all research
                </UButton>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                <ResearchCard v-for="item in related" :key="item.documentId" :research="item" />
            </div>
        </section>
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { Research } from '~/types/research'
import type { StrapiList } from '~/types/strapi'

const RELATED_COUNT = 3

const route = useRoute()
const id = route.params.id as string
const { findOneBySlug, fetchList } = useStrapiApi()
const { mediaUrl } = useStrapiMedia()
const { formatDate } = useResearch()

const { data: response, error } = await findOneBySlug<StrapiList<Research>>(
    'researchs',
    id,
    { populate: ['cover_image', 'research_categories'] }
)

if (error.value || !response.value?.data?.length) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Research not found',
        fatal: true,
    })
}

const research = computed(() => response.value!.data[0])

// cover_image is multiple media; the first one is used for the social preview
const imageUrl = computed(() => mediaUrl(research.value.cover_image?.[0]?.url))

// Only allow real web links
const paperUrl = computed(() => {
    const url = research.value.paper_url?.trim()
    return url && /^https?:\/\//.test(url) ? url : null
})

const readTime = computed(() => {
    const words = blocksToText(research.value.content).split(' ').filter(Boolean).length
    return `${Math.max(1, Math.ceil(words / 200))} min read`
})

// Date · Author · Read time, skipping empty parts
const details = computed(() =>
    [
        formatDate(research.value.published_date, 'long'),
        research.value.author,
        readTime.value,
    ].filter(Boolean).join(' · ')
)

const firstCategory = computed(() =>
    research.value.research_categories?.find(c => c.slug)
)

const otherCategories = computed(() =>
    (research.value.research_categories ?? []).filter(c => c.slug && c !== firstCategory.value)
)

const paths = computed<BreadcrumbItem[]>(() => [
    { label: 'Home', to: '/' },
    { label: 'Research', to: '/research' },
    firstCategory.value
        ? {
            label: firstCategory.value.name,
            to: { path: '/research', query: { category: firstCategory.value.slug } },
        }
        : { label: research.value.title },
])

const shareUrl = useRequestURL().href

// Read more: papers sharing a category first, topped up with the latest research
const { data: related } = await useAsyncData(`research-related-${id}`, async () => {
    const listParams = {
        sort: ['published_date:desc', 'createdAt:desc'],
        fields: ['title', 'slug', 'abstract', 'author', 'published_date'],
        populate: ['cover_image', 'research_categories'],
    }

    const selfId = research.value.documentId
    const categoryIds = research.value.research_categories?.map(c => c.documentId) ?? []
    const picked: Research[] = []

    if (categoryIds.length) {
        const sameCategory = await fetchList<StrapiList<Research>>('researchs', {
            ...listParams,
            filters: {
                documentId: { $ne: selfId },
                research_categories: { documentId: { $in: categoryIds } },
            },
            pagination: { start: 0, limit: RELATED_COUNT },
        })
        picked.push(...sameCategory.data)
    }

    if (picked.length < RELATED_COUNT) {
        const latest = await fetchList<StrapiList<Research>>('researchs', {
            ...listParams,
            filters: {
                documentId: { $notIn: [selfId, ...picked.map(r => r.documentId)] },
            },
            pagination: { start: 0, limit: RELATED_COUNT - picked.length },
        })
        picked.push(...latest.data)
    }

    return picked
})

useSeoMeta({
    title: () => research.value.title,
    description: () =>
        (research.value.abstract || blocksToText(research.value.content)).slice(0, 160),
    ogImage: () => imageUrl.value,
})

definePageMeta({
    key: route => route.fullPath,
})
</script>