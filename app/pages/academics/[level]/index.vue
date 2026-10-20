<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <PageHeader :items="paths" :title="level.name" :subtitle="level.tagline" />

        <CoverImage :src="level.hero_image" :alt="level.name" />

        <p class="mt-8 max-w-prose text-p1 text-neutral-800">{{ level.intro }}</p>

        <ul class="mt-5 flex flex-wrap gap-2">
            <li v-for="item in level.highlights" :key="item">
                <UBadge color="primary" size="lg" icon="i-lucide-check">{{ item }}</UBadge>
            </li>
        </ul>

        <section aria-labelledby="units-heading" class="mt-14">
            <h2 id="units-heading" class="text-h5 font-semibold text-neutral-900">{{ level.unit_label }}</h2>

            <div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <AcademicsUnitCard
                    v-for="unit in level.units"
                    :key="unit.slug"
                    :img="unit.cover_image"
                    :title="unit.name"
                    :subtitle="unit.code"
                    :detail="unit.tagline"
                    :url="`/academics/${level.slug}/${unit.slug}`"
                />
            </div>
        </section>

        <UButton
            to="/academics"
            variant="outline"
            color="neutral"
            class="mt-12 self-start border-2 border-black"
        >
            Back to academics
        </UButton>
    </UContainer>
</template>

<script setup lang="ts">
import type { BreadcrumbItem } from '@nuxt/ui'

const route = useRoute()
const { getLevel } = useAcademics()

const found = getLevel(route.params.level as string)

if (!found) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Academic level not found',
        fatal: true,
    })
}

const level = found

const paths = computed<BreadcrumbItem[]>(() => [
    { label: 'Home', to: '/' },
    { label: 'Academics', to: '/academics' },
    { label: level.short_name },
])

useSeoMeta({
    title: () => level.name,
    description: () => level.intro,
})

definePageMeta({
    key: route => route.fullPath,
})
</script>
