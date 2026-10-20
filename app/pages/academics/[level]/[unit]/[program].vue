<template>
    <UContainer class="flex flex-col py-5 md:py-10">
        <PageHeader :items="paths" :title="program.name" :subtitle="unit.name" />

        <CoverImage v-if="program.cover_image" :src="program.cover_image" :alt="program.name" class="mb-10" />

        <div class="grid gap-10 lg:grid-cols-3">
            <!-- Main content -->
            <div class="flex min-w-0 flex-col gap-14 lg:col-span-2">
                <section class="max-w-prose">
                    <BlocksRenderer v-if="program.overview?.length" :blocks="program.overview" class="text-p1 text-neutral-800" />
                    <p v-else class="text-p1 text-neutral-800">{{ program.description }}</p>
                </section>

                <section v-if="program.learning_outcomes?.length" aria-labelledby="outcomes-heading">
                    <h2 id="outcomes-heading" class="text-h5 font-semibold text-neutral-900">What you'll learn</h2>
                    <ul class="mt-5 grid gap-3 sm:grid-cols-2">
                        <li
                            v-for="outcome in program.learning_outcomes"
                            :key="outcome"
                            class="flex items-start gap-3 text-p1 text-neutral-800"
                        >
                            <UIcon name="i-lucide-circle-check" class="mt-1 size-5 shrink-0 text-blue-700" aria-hidden="true" />
                            {{ outcome }}
                        </li>
                    </ul>
                </section>

                <section v-if="curriculumItems.length" aria-labelledby="curriculum-heading">
                    <h2 id="curriculum-heading" class="text-h5 font-semibold text-neutral-900">Curriculum</h2>
                    <UAccordion
                        :items="curriculumItems"
                        type="multiple"
                        :default-value="['0']"
                        class="mt-3"
                    >
                        <template #body="{ item }">
                            <ul class="list-disc space-y-1 pl-5 text-p1 text-neutral-700">
                                <li v-for="subject in item.subjects" :key="subject">{{ subject }}</li>
                            </ul>
                        </template>
                    </UAccordion>
                </section>

                <section v-if="program.careers?.length" aria-labelledby="careers-heading">
                    <h2 id="careers-heading" class="text-h5 font-semibold text-neutral-900">Career opportunities</h2>
                    <ul class="mt-5 flex flex-wrap gap-2">
                        <li v-for="career in program.careers" :key="career">
                            <UBadge color="primary" size="lg" icon="i-lucide-briefcase">{{ career }}</UBadge>
                        </li>
                    </ul>
                </section>

                <section v-if="program.gallery?.length" aria-labelledby="gallery-heading">
                    <h2 id="gallery-heading" class="text-h5 font-semibold text-neutral-900">Gallery</h2>
                    <!-- side padding keeps the carousel arrows inside the column -->
                    <div class="md:px-12">
                        <Carousel :items="program.gallery" v-slot="{ item }">
                            <div class="aspect-4/3 overflow-hidden rounded-xl bg-gray-100">
                                <NuxtImg
                                    :src="item"
                                    width="600"
                                    height="450"
                                    fit="cover"
                                    loading="lazy"
                                    :alt="`${program.name} photo`"
                                    class="h-full w-full object-cover"
                                />
                            </div>
                        </Carousel>
                    </div>
                </section>

                <section v-if="program.requirements?.length" aria-labelledby="requirements-heading">
                    <h2 id="requirements-heading" class="text-h5 font-semibold text-neutral-900">Admission requirements</h2>
                    <ol class="mt-5 max-w-prose list-decimal space-y-2 pl-5 text-p1 text-neutral-800">
                        <li v-for="requirement in program.requirements" :key="requirement">{{ requirement }}</li>
                    </ol>
                </section>
            </div>

            <!-- Quick facts -->
            <aside class="lg:sticky lg:top-[calc(var(--ui-header-height)+1rem)] lg:self-start">
                <div class="rounded-xl bg-white p-6 ring-1 ring-neutral-200">
                    <h2 class="text-h6 font-semibold text-neutral-900">Program at a glance</h2>
                    <dl class="mt-4 divide-y divide-neutral-200">
                        <div v-for="fact in facts" :key="fact.label" class="flex justify-between gap-4 py-3">
                            <dt class="text-small text-neutral-500">{{ fact.label }}</dt>
                            <dd class="text-right text-small font-medium text-neutral-900">{{ fact.value }}</dd>
                        </div>
                    </dl>
                    <div v-if="ctas.length" class="mt-4 flex flex-col gap-2">
                        <UButton
                            v-for="(cta, index) in ctas"
                            :key="cta.id"
                            :to="cta.href"
                            :target="cta.is_external ? '_blank' : undefined"
                            size="lg"
                            block
                            v-bind="index === 0
                                ? { color: 'primary', variant: 'solid', trailingIcon: 'i-lucide-arrow-right' }
                                : { color: 'neutral', variant: 'outline', class: 'border-2 border-black' }"
                        >
                            {{ cta.text }}
                        </UButton>
                    </div>
                </div>
            </aside>
        </div>

        <section v-if="otherPrograms.length" aria-labelledby="other-heading" class="mt-16">
            <h2 id="other-heading" class="text-h5 font-semibold text-neutral-900">
                More programs from {{ unit.name }}
            </h2>
            <AcademicsProgramList :programs="otherPrograms" :base-url="unitUrl" class="mt-6" />
        </section>

        <UButton
            :to="unitUrl"
            variant="outline"
            color="neutral"
            class="mt-12 self-start border-2 border-black"
        >
            Back to {{ unit.name }}
        </UButton>
    </UContainer>
</template>

<script setup lang="ts">
import type { AccordionItem, BreadcrumbItem } from '@nuxt/ui'

const route = useRoute()
const { getLevel, getUnit, getProgram } = useAcademics()

const levelSlug = route.params.level as string
const unitSlug = route.params.unit as string

const foundLevel = getLevel(levelSlug)
const foundUnit = getUnit(levelSlug, unitSlug)
const foundProgram = getProgram(levelSlug, unitSlug, route.params.program as string)

// Subjects under Elementary/JHS/SHS are listed on the unit page only
if (!foundLevel?.has_program_pages || !foundUnit || !foundProgram) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Program not found',
        fatal: true,
    })
}

const level = foundLevel
const unit = foundUnit
const program = foundProgram
const unitUrl = `/academics/${level.slug}/${unit.slug}`

const ctas = program.ctas ?? level.program_ctas ?? []

const otherPrograms = unit.programs.filter(p => p.slug !== program.slug)

const curriculumItems = (program.curriculum ?? []).map(year => ({
    label: year.title,
    subjects: year.subjects,
})) satisfies AccordionItem[]

// Only show fields that actually have a value
const facts = [
    { label: 'Code', value: program.code },
    { label: 'Credential', value: program.degree_type },
    { label: 'Duration', value: program.duration },
    { label: 'Offered by', value: unit.name },
].filter((f): f is { label: string; value: string } => !!f.value)

const paths = computed<BreadcrumbItem[]>(() => [
    { label: 'Home', to: '/' },
    { label: 'Academics', to: '/academics' },
    { label: level.short_name, to: `/academics/${level.slug}` },
    { label: unit.code ?? unit.name, to: unitUrl },
    { label: program.code ?? program.name },
])

useSeoMeta({
    title: () => program.name,
    description: () => program.description,
})

definePageMeta({
    key: route => route.fullPath,
})
</script>
