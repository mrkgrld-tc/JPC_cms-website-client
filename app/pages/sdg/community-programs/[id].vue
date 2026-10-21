<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <BreadcrumbHeader
            :items="paths"
            title="Community Program"
        />

        <div class="w-full max-w-3xl mx-auto" v-if="program">
            <article class="mt-6">
                <h1 class="text-h4 font-semibold">{{ program.title }}</h1>
                <p class="mt-3 text-link text-muted">{{ program.description }}</p>

                <NuxtImg
                    v-if="imageSrc"
                    :src="imageSrc"
                    class="w-full rounded-xl mt-6 object-cover"
                    :alt="program.thumbnail?.alternativeText ?? program.title"
                />

                <BlocksRenderer :blocks="program.content" class="mt-6" />
            </article>
        </div>

        <UButton
            to="/community-programs"
            variant="outline"
            color="neutral"
            class="mt-8 self-start border-2 border-black"
        >
            Back to Community Programs
        </UButton>
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { CommunityProgram } from '~/types/community'
import type { StrapiList } from '~/types/strapi'

const route = useRoute()
const { findOneBySlug } = useStrapiApi()
const { mediaUrl } = useStrapiMedia()

const { data: response, error } = await findOneBySlug<StrapiList<CommunityProgram>>(
    'community-programs',
    route.params.id as string,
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
    { label: 'Community Programs', to: '/community-programs' },
    { label: program.value.title },
])

useSeoMeta({
    title: () => program.value.title,
    description: () => program.value.description,
    ogImage: () => imageSrc.value,
})

definePageMeta({
    key: route => route.fullPath,
})
</script>
