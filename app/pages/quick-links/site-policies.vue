<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
            <article>
                <PageHeader
                    :items="paths"
                    :title="policy.title"
                    :subtitle="policy.subtitle ?? undefined"
                />

                <BlocksRenderer :blocks="policy.content" />
            </article>
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { NewsItem } from '~/types/news'

interface SitePolicy {
    title: string
    subtitle?: string | null
    content: NewsItem['content'] // same Blocks shape BlocksRenderer already takes
}

const { findSingle } = useStrapiApi()

const { data: response, error } = await findSingle<{ data: SitePolicy | null }>(
    'site-policy',
    { status: 'published' }
)

// Unpublished/missing content comes back as 404 from Strapi.
// Any other failure (API down, 5xx) shows the error page as a 503, not a misleading 404.
if (error.value) {
    const code = error.value.statusCode
    const missing = code === 404
    throw createError({
        statusCode: missing ? 404 : 503,
        statusMessage: missing ? 'Site Policies not found' : 'Site Policies are temporarily unavailable',
        fatal: true,
    })
}

if (!response.value?.data) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Site Policies not found',
        fatal: true,
    })
}

const policy = computed(() => response.value!.data!)

const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'Site Policies' },
]

useSeoMeta({
    title: () => policy.value.title,
    description: () =>
        (policy.value.subtitle || blocksToText(policy.value.content) || '').slice(0, 160),
})
</script>