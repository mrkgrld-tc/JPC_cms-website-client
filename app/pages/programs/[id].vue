<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <BreadcrumbHeader
            :items="paths"
            title="Programs"
        />

        <!-- <ProgramsSearch class="my-5" /> -->
        <div class="relative w-full h-150 shrink-0 overflow-hidden bg-gray-100 rounded-xl">
            <!-- blurred backdrop: same image, tiny and stretched -->
            <NuxtImg
                :src="imageSrc"
                width="60"
                height="60"
                fit="cover"
                alt=""
                aria-hidden="true"
                loading="lazy"
                class="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl saturate-150"
            />

            <!-- foreground: fully visible, never cropped -->
            <NuxtImg
                :src="imageSrc"
                width="1200"
                height="600"
                fit="inside"
                loading="lazy"
                class="relative w-full h-full object-contain transition-transform group-hover:scale-105"
                :alt="program.name"
            />
        </div>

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

        <BlocksRenderer :blocks="program.description" class="mt-4" />

        <UButton
            to="/programs"
            variant="outline"
            color="neutral"
            class="mt-8 self-start border-2 border-black"
        >
            Back to programs
        </UButton>
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { Program } from '~/types/program'
import type { StrapiList } from '~/types/strapi'

const route = useRoute()
const { findOneBySlug } = useStrapiApi()
const { mediaUrl } = useStrapiMedia()

const { data: response, error } = await findOneBySlug<StrapiList<Program>>(
    'programs',
    route.params.id as string,
    { populate: '*' }
)

if (error.value || !response.value?.data?.length) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Program not found',
        fatal: true,
    })
}

const program = computed(() => response.value!.data[0])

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
    { label: 'Programs', to: '/programs' },
    { label: program.value.name },
])

useSeoMeta({
    title: () => program.value.name,
    description: () => blocksToText(program.value.description).slice(0, 160),
})

definePageMeta({
    key: route => route.fullPath,
})
</script>