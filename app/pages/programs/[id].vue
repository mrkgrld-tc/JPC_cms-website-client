<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <UBreadcrumb :items="paths">
            <template #separator>
                <span class="mx-1 text-muted">/</span>
            </template>
        </UBreadcrumb>

        <h1 class="text-2xl font-semibold uppercase mt-4">Programs</h1>

        <ProgramsSearch class="my-5" />

        <NuxtImg
            :src="imageSrc"
            width="1200"
            height="600"
            fit="cover"
            class="w-full h-72 md:h-150 object-cover object-top mt-5 md:mt-10 rounded-xl"
            :alt="program.name"
        />

        <h2 class="text-3xl uppercase mt-4">{{ program.name }}</h2>

        <div v-if="details.length" class="flex flex-wrap gap-2 mt-3">
            <UBadge
                v-for="detail in details"
                :key="detail.label"
                color="neutral"
                variant="subtle"
            >
                {{ detail.label }}: {{ detail.value }}
            </UBadge>
        </div>

        <p class="mt-4 whitespace-pre-line">{{ program.description }}</p>

        <UButton
            to="/#programs"
            variant="outline"
            color="neutral"
            class="mt-8 self-start rounded-none border-2 border-black"
        >
            Back to programs
        </UButton>
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'

interface Program {
    id: number
    documentId: string
    name: string
    code: string | null
    duration: string | null
    degree_type: string | null
    category: string | null
    description: string
    cover_image?: { id: number; url: string } | null
}

const route = useRoute()
const { findOne } = useStrapiApi()
const { mediaUrl } = useStrapiMedia()

const { data: response, error } = await findOne<{ data: Program }>(
    'programs',
    route.params.id as string,
    { populate: '*' }
)

if (error.value || !response.value?.data) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Program not found',
        fatal: true,
    })
}

const program = computed(() => response.value!.data)

const imageSrc = computed(
    () => mediaUrl(program.value.cover_image?.url)
        ?? `https://picsum.photos/1200/600?random=${program.value.id}`
)

// Only show fields that actually have a value
const details = computed(() =>
    [
        { label: 'Degree', value: program.value.degree_type },
        { label: 'Code', value: program.value.code },
        { label: 'Duration', value: program.value.duration },
        { label: 'Category', value: program.value.category },
    ].filter((d): d is { label: string; value: string } => !!d.value)
)

const paths = computed<BreadcrumbItem[]>(() => [
    { label: 'Home', to: '/' },
    { label: 'Programs', to: '/#programs' },
    { label: program.value.name },
])

useSeoMeta({
    title: () => program.value.name,
    description: () => program.value.description.slice(0, 160),
})

definePageMeta({
    key: route => route.fullPath,
})
</script>