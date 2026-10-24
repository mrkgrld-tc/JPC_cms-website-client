

<template>
    <PageHeader
        inverted
        :items="paths"
        :title="infoSheet?.title ?? 'Alumni'"
        :subtitle="infoSheet?.description"
    >
        <UButton
            v-if="infoSheet?.is_visible && infoSheet.link_address"
            :to="infoSheet.link_address"
            target="_blank"
            color="neutral"
            variant="solid"
            :trailing-icon="'i-lucide-arrow-up-right'"
            size="lg"
            class="mt-6 self-start bg-white px-5 text-custom-primary-900 hover:bg-white/90 focus-visible:outline-white"
        >
            Go to Info Sheet Form
        </UButton>
    </PageHeader>

    <UContainer class="flex flex-col py-5 md:py-10 "> 
        <div class="mt-8 grid grid-cols-1 gap-8 md:grid-cols-[240px_1fr] md:gap-12">
            <nav
                aria-label="Alumni sections"
                class="flex flex-col border-t border-custom-typography-200"
            >
                <button
                    v-for="section in sections"
                    :key="section.key"
                    type="button"
                    class="flex items-center justify-between gap-3 border-b border-custom-typography-200 px-4 py-3.5 text-left transition-colors"
                    :class="section.key === activeKey
                        ? 'bg-custom-primary-500 text-white'
                        : 'text-custom-typography-900 hover:bg-custom-typography-50'"
                    @click="activeKey = section.key"
                >
                    <span class="flex flex-col">
                        <span class="text-p1 font-medium">{{ section.label }}</span>
                        <span
                            v-if="section.description"
                            class="mt-0.5 line-clamp-1 text-link"
                            :class="section.key === activeKey ? 'text-white/70' : 'text-custom-typography-400'"
                        >
                            {{ section.description }}
                        </span>
                    </span>
                    <UIcon
                        name="i-lucide-chevron-right"
                        class="size-4 shrink-0"
                        :class="section.key === activeKey ? 'text-white' : 'text-custom-typography-400'"
                    />
                </button>
            </nav>

           

            <!-- Menu entries: display the content of the selected menu -->
            <div v-if="activeSection" class="flex flex-col">
                <h2 class="text-h3   font-bold uppercase tracking-tight text-custom-typography-900">
                    {{ activeSection.title }}
                </h2>

                <BlocksRenderer
                    v-if="activeSection.content?.length"
                    :blocks="activeSection.content"
                    class="mt-4 max-w-prose text-p1 text-custom-typography-700"
                />
                <p v-else class="mt-4 text-p1 text-custom-typography-400">No content yet.</p>
            </div>
        </div>
        
    </UContainer>
    <AlumniAnnouncements  :announcement="announcement" />
   
</template>


<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { AlumniPageData, AlumniSection } from '~/types/alumni'


const { findSingle } = useStrapiApi()

const { data: alumniPageResponse } = await findSingle<{ data: AlumniPageData }>('alumni-page', {
    populate: {
        menu: true,
        announcement: {
            fields: ['title', 'description', 'is_visible'],
            populate: {
                news_and_updates: {
                    fields: ['title', 'subtitle', 'category', 'author', 'published_date', 'slug'],
                    populate: ['image'],
                    sort: ['published_date:desc'],  
                },
            },
        },
        info_sheet: {
            fields: ['title', 'description', 'is_visible', 'link_address'],
        },
    },
})



const pageData = computed(() => alumniPageResponse.value?.data)
const infoSheet = computed(() => pageData.value?.info_sheet ?? null)
const announcement = computed(() => pageData.value?.announcement ?? null)

function slugify(text: string) {
    return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

// Sidebar sections built from Strapi: announcement -> menu entries
const sections = computed<AlumniSection[]>(() => {
    const result: AlumniSection[] = []
    const data = pageData.value
    if (!data) return result

    for (const item of data.menu ?? []) {
        result.push({
            key: slugify(item.title),
            kind: 'menu',
            label: item.title,
            description: item.description ?? '',
            title: item.title,
            content: item.content ?? null,
        })
    }

    return result
})

const activeKey = ref(sections.value[0]?.key ?? '')

const activeSection = computed(
    () => sections.value.find((section) => section.key === activeKey.value) ?? sections.value[0],
)


const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'Alumni' },
]
</script>