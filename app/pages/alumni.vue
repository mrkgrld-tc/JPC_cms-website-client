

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
            size="lg"
            class="mt-6 self-start bg-white px-5 text-custom-primary-900 hover:bg-white/90 focus-visible:outline-white"
        >
            Go to Info Sheet Form
        </UButton>
    </PageHeader>

    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <h1 class="text-h3 font-extrabold uppercase tracking-tight text-custom-typography-900">
            Alumni
        </h1>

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

            <!-- Announcements -->
            <div v-if="activeSection?.kind === 'announcement'" class="flex flex-col">
                <h2 class="text-h4 font-bold uppercase tracking-tight text-custom-typography-900">
                    {{ activeSection.title }}
                </h2>

                <ol class="mt-6 flex flex-col">
                    <li
                        v-for="(announcement, index) in pagedAnnouncements"
                        :key="announcement.id"
                        class="relative flex gap-5 pb-8 last:pb-0"
                    >
                        <span
                            v-if="index < pagedAnnouncements.length - 1"
                            class="absolute left-[5px] top-3 bottom-0 w-px bg-custom-typography-200"
                            aria-hidden="true"
                        />
                        <span
                            class="relative z-10 mt-1.5 size-2.5 shrink-0 rounded-full bg-custom-primary-500"
                            aria-hidden="true"
                        />
                        <NuxtLink
                            :to="`/announcements/${announcement.documentId}`"
                            class="group -mt-1 flex flex-1 flex-col"
                        >
                            <time class="text-link font-medium text-custom-typography-400">
                                {{ formattedDate(announcement.published_date) }}
                            </time>
                            <h3 class="mt-1 text-h6 font-semibold text-custom-typography-900 group-hover:text-custom-primary-500">
                                {{ announcement.title }}
                            </h3>
                            <p v-if="announcement.description" class="mt-2 text-p1 text-custom-typography-700">
                                {{ announcement.description }}
                            </p>
                        </NuxtLink>
                    </li>
                </ol>

                <p v-if="!alumniAnnouncements.length" class="mt-6 text-p1 text-custom-typography-400">
                    No announcements yet.
                </p>

                <UPagination
                    v-if="alumniAnnouncements.length > announcementPageSize"
                    v-model:page="announcementPage"
                    :total="alumniAnnouncements.length"
                    :items-per-page="announcementPageSize"
                    class="mt-4 self-center"
                />
            </div>

            <!-- Menu entries: display the content of the selected menu -->
            <div v-else-if="activeSection" class="flex flex-col">
                <h2 class="text-h4 font-bold uppercase tracking-tight text-custom-typography-900">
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
</template>


<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'

interface MenuItem {
    id: number
    title: string
    description?: string | null
    content?: any[] | null // Strapi Blocks content
}

interface AlumniAnnouncement {
    id: number
    documentId: string
    title: string
    description: string
    slug: string
    published_date: string | null
    author: string
}

interface Announcement {
    id: number
    title: string
    description: string
    is_visible: boolean
    alumni_announcements: AlumniAnnouncement[]
}

interface InfoSheet {
    id: number
    title: string
    description: string
    is_visible: boolean
    link_address: string
}

interface AlumniPageData {
    menu: MenuItem[]
    announcement: Announcement | null
    info_sheet: InfoSheet | null
}

type SectionKind = 'announcement' | 'menu'

interface AlumniSection {
    key: string
    kind: SectionKind
    label: string
    description: string
    title: string
    content: any[] | null
}

const { findSingle } = useStrapiApi()

const { data: alumniPageResponse } = await findSingle<{ data: AlumniPageData }>('alumni-page', {
    populate: {
        menu: true,
        announcement: {
            fields: ['title', 'description', 'is_visible'],
            populate: {
                alumni_announcements: {
                    fields: ['title', 'description', 'slug', 'published_date', 'author'],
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

function slugify(text: string) {
    return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

// Sidebar sections built from Strapi: announcement -> menu entries
const sections = computed<AlumniSection[]>(() => {
    const result: AlumniSection[] = []
    const data = pageData.value
    if (!data) return result

    if (data.announcement?.is_visible) {
        result.push({
            key: 'announcement',
            kind: 'announcement',
            label: data.announcement.title,
            description: data.announcement.description,
            title: data.announcement.title,
            content: null,
        })
    }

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

// Announcements, newest first
const alumniAnnouncements = computed(() => {
    const list = pageData.value?.announcement?.alumni_announcements ?? []
    return [...list].sort(
        (a, b) =>
            new Date(b.published_date ?? 0).getTime() - new Date(a.published_date ?? 0).getTime(),
    )
})

const announcementPageSize = 3
const announcementPage = ref(1)

const pagedAnnouncements = computed(() => {
    const start = (announcementPage.value - 1) * announcementPageSize
    return alumniAnnouncements.value.slice(start, start + announcementPageSize)
})

function formattedDate(date: string | null) {
    if (!date) return ''
    return new Date(date).toLocaleDateString('en-PH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })
}

const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'Alumni' },
]
</script>