<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <article>
            <PageHeader
                :items="paths"
                :title="policy.title"
                :subtitle="policy.subtitle ?? undefined"
            />

            <BlocksRenderer :blocks="policy.content"/>
        </article>
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { NewsItem } from '~/types/news'

interface PrivacyPolicy {
    title: string
    subtitle?: string | null
    content: NewsItem['content']
}

const { findSingle } = useStrapiApi()

const { data: response, error } = await findSingle<{ data: PrivacyPolicy | null }>(
    'privacy-policy',
    { status: 'published' }
)

if (error.value) {
    const missing = error.value.statusCode === 404
    throw createError({
        statusCode: missing ? 404 : 503,
        statusMessage: missing ? 'Privacy Policy not found' : 'Privacy Policy is temporarily unavailable',
        fatal: true,
    })
}

if (!response.value?.data) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Privacy Policy not found',
        fatal: true,
    })
}

const policy = computed(() => response.value!.data!)

const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'Privacy Policy' },
]

useSeoMeta({
    title: () => policy.value.title,
    description: () =>
        (policy.value.subtitle || blocksToText(policy.value.content) || '').slice(0, 160),
})
</script>