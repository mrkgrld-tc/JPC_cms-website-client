<template>
    <UContainer class="flex flex-col py-5 md:py-10">
        <PageHeader :items="paths" :title="unit.name" :subtitle="unit.tagline" />

        <CoverImage :src="unit.cover_image" :alt="unit.name" />

        <BlocksRenderer :blocks="unit.description" class="mt-8 max-w-prose text-p1 text-neutral-800" />

        <section v-if="unit.programs.length" aria-labelledby="programs-heading" class="mt-14">
            <h2 id="programs-heading" class="text-h5 font-semibold text-neutral-900">{{ level.program_label }}</h2>
            <AcademicsProgramList
                :programs="unit.programs"
                :base-url="level.has_program_pages ? `/academics/${level.slug}/${unit.slug}` : undefined"
                class="mt-6"
            />
        </section>

        <section v-if="statements.length" aria-labelledby="mission-heading" class="mt-14">
            <h2 id="mission-heading" class="text-h5 font-semibold text-neutral-900">Mission and vision</h2>
            <div class="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
                <article v-for="statement in statements" :key="statement.title" class="max-w-prose">
                    <h3 class="text-h6 font-semibold text-blue-700">{{ statement.title }}</h3>
                    <BlocksRenderer :blocks="statement.blocks" class="mt-3 text-p1 text-neutral-800" />
                </article>
            </div>
        </section>

        <AcademicsFacultySection v-if="unit.faculty_sections?.length" :sections="unit.faculty_sections" class="mt-14" />

        <UButton
            :to="`/academics/${level.slug}`"
            variant="outline"
            color="neutral"
            class="mt-6 self-start border-2 border-black"
        >
            Back to {{ level.name }}
        </UButton>
    </UContainer>
</template>

<script setup lang="ts">
import type { BreadcrumbItem } from '@nuxt/ui'

const route = useRoute()
const { getLevel, getUnit } = useAcademics()

const foundLevel = getLevel(route.params.level as string)
const foundUnit = getUnit(route.params.level as string, route.params.unit as string)

if (!foundLevel || !foundUnit) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Page not found',
        fatal: true,
    })
}

const level = foundLevel
const unit = foundUnit

// Only show the statements that exist
const statements = [
    { title: 'Mission', blocks: unit.mission },
    { title: 'Vision', blocks: unit.vision },
].filter((s): s is { title: string; blocks: NonNullable<typeof unit.mission> } => !!s.blocks?.length)

const paths = computed<BreadcrumbItem[]>(() => [
    { label: 'Home', to: '/' },
    { label: 'Academics', to: '/academics' },
    { label: level.short_name, to: `/academics/${level.slug}` },
    { label: unit.code ?? unit.name },
])

useSeoMeta({
    title: () => unit.name,
    description: () => blocksToText(unit.description).slice(0, 160),
})

definePageMeta({
    key: route => route.fullPath,
})
</script>
