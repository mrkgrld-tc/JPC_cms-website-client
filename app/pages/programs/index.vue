<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <BreadcrumbHeader :items="paths" title="Programs" />
        <p class="text-link text-muted mt-1">Formed in Character, Focused on Innovation</p>

        <div class="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-3 mt-6">
            <div v-if="categories.length > 2" class="flex flex-wrap gap-2">
                <UButton
                    v-for="cat in categories"
                    :key="cat"
                    size="sm"
                    class="rounded-full px-4"
                    :color="cat === category ? 'primary' : 'neutral'"
                    :variant="cat === category ? 'solid' : 'outline'"
                    @click="category = cat"
                >
                    {{ cat }}
                </UButton>
            </div>
            <div v-else />

            <UInput
                v-model="search"
                icon="i-lucide-search"
                placeholder="Search programs"
                variant="outline"
                class="w-full md:w-64"
            />
        </div>

        <div v-if="filtered.length" class="flex flex-col gap-4 mt-6">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <ProgramsCard
                    v-for="item in filtered"
                    :key="item.url"
                    :img="item.img"
                    :title="item.title"
                    :subtitle="item.subtitle"
                    :detail="item.description"
                    :url="item.url"
                />
            </div>
            <p class="text-link text-muted text-center mt-4">
                Showing {{ filtered.length }} of {{ programs.length }} programs
            </p>
        </div>

        <UEmpty
            v-else
            icon="i-lucide-graduation-cap"
            title="No programs found"
            description="No programs match your filters. Try another category or search term."
            class="mt-10"
        />
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { Program } from '~/types/program'
import type { StrapiList } from '~/types/strapi'

const ALL = 'All'

const { fetchList } = useStrapiApi()
const { toCard } = useProgramCard()

const { data } = await useAsyncData('programs-list', () =>
    fetchList<StrapiList<Program>>('programs', {
        fields: ['name', 'degree_type', 'category', 'description'],
        populate: ['cover_image'],
        sort: ['name:asc'],
        pagination: { pageSize: 100 },
    })
)

const programs = computed(() => data.value?.data ?? [])

const category = ref(ALL)
const search = ref('')

// Pills come from the categories actually filled in Strapi
const categories = computed(() => {
    const unique = new Set(
        programs.value
            .map(p => p.category?.trim())
            .filter((c): c is string => !!c)
    )
    return [ALL, ...[...unique].sort()]
})

const filtered = computed(() => {
    const term = search.value.trim().toLowerCase()
    return programs.value
        .filter(p => category.value === ALL || p.category?.trim() === category.value)
        .filter(p => !term || p.name.toLowerCase().includes(term))
        .map(toCard)
})

const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'Programs' },
]

useSeoMeta({
    title: 'Programs',
    description: 'Explore the academic programs offered at John Paul College.',
})
</script>