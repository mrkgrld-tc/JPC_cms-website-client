<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <PageHeader
            :items="paths"
            title="Community Programs"
            subtitle="The outreach initiatives John Paul College runs to serve and uplift the community."
        />

        <section aria-labelledby="programs-heading">
            <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <h2 id="programs-heading" class="text-h5 font-semibold text-neutral-900">
                    {{ search.trim() ? 'Results' : 'All programs' }}
                </h2>

                <UInput
                    v-model="search"
                    icon="i-lucide-search"
                    placeholder="Search community programs"
                    variant="outline"
                    class="w-full md:w-64"
                />
            </div>

            <div v-if="filtered.length" class="flex flex-col gap-4 mt-6">
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <CommunityProgramsCard
                        v-for="program in filtered"
                        :key="program.id"
                        :program="program"
                    />
                </div>
                <p class="text-link text-muted text-center mt-4">
                    Showing {{ filtered.length }} of {{ programs.length }} community programs
                </p>
            </div>

            <UEmpty
                v-else
                icon="i-lucide-heart-handshake"
                title="No community programs found"
                description="No community programs match your search. Try another term."
                class="mt-10"
            />
        </section>
        <UButton
            to="/sdg/goals"
            variant="outline"
            color="neutral"
            size="xl"
            trailing-icon="i-lucide-arrow-left"
            class="mt-10 w-full md:w-72 justify-center border-2 border-black rounded-none self-start"
        >
            17 Goals
        </UButton>
    </UContainer>

</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { CommunityProgram } from '~/types/community'
import type { StrapiList } from '~/types/strapi'

const { fetchList } = useStrapiApi()

const { data } = await useAsyncData('community-programs-list', () =>
    fetchList<StrapiList<CommunityProgram>>('community-programs', {
        populate: ['thumbnail'],
        sort: ['createdAt:desc'],
        pagination: { pageSize: 100 },
    })
)

const programs = computed(() => data.value?.data ?? [])

const search = ref('')
const filtered = computed(() => {
    const term = search.value.trim().toLowerCase()
    return programs.value.filter(p =>
        !term || p.title.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)
    )
})

const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'Sustainable Development Goals', to: '/#sdg' },
    { label: 'Community Programs' },
]

useSeoMeta({
    title: 'Community Programs',
    description: 'Explore the outreach initiatives John Paul College runs to serve and uplift the community.',
})
</script>
