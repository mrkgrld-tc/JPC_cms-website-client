<script lang="ts" setup>
import type { AnnouncementItem } from '~/types/announcement'

interface AlumniSection {
    key: string
    label: string
    description: string
    title: string
    paragraphs: string[]
}

const sections: AlumniSection[] = [
    {
        key: 'announcement',
        label: 'Announcement',
        description: 'Latest alumni notices',
        title: 'Announcement',
        paragraphs: [],
    },
    {
        key: 'alumni',
        label: 'Alumni',
        description: 'About this community',
        title: 'Alumni',
        paragraphs: [
            'Vestibulum eget sem arcu. Duis et rhoncus lacus. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam a diam non nulla vestibulum tincidunt eget vitae nisi. Aliquam aliquet velit eget cursus semper.',
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque vulputate finibus elementum. Aliquam fermentum urna sed maximus eleifend.',
        ],
    },
    {
        key: 'job-placement',
        label: 'Job Placement',
        description: 'Career services & openings',
        title: 'Job Placement',
        paragraphs: [
            'Vestibulum eget sem arcu. Duis et rhoncus lacus. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam a diam non nulla vestibulum tincidunt eget vitae nisi. Aliquam aliquet velit eget cursus semper. Donec consequat sem at sem cursus mattis. Sed faucibus lobortis malesuada. Suspendisse velit purus, semper nec dui sit amet, ornare efficitur mauris. Morbi sit amet tempus neque, a porta velit.',
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque vulputate finibus elementum. Aliquam fermentum urna sed maximus eleifend. Suspendisse ante orci, posuere nec fermentum at, convallis ut dolor. Suspendisse dui purus, placerat nec turpis id, vehicula lacinia ante. Cras nulla eget velit pellentesque, eu dictum sapien vestibulum. Nulla quis sapien mi. Nulla volutpat ullamcorper sem rhoncus commodo. Aliquam congue luctus interdum. Phasellus a diam lectus.',
        ],
    },
    {
        key: 'alumni-association',
        label: 'Alumni Association',
        description: 'Membership & events',
        title: 'Alumni Association',
        paragraphs: [
            'Vestibulum eget sem arcu. Duis et rhoncus lacus. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam a diam non nulla vestibulum tincidunt eget vitae nisi.',
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque vulputate finibus elementum. Aliquam fermentum urna sed maximus eleifend.',
        ],
    },
    {
        key: 'privilege-card',
        label: 'Privilege Card',
        description: 'Discounts & benefits',
        title: 'Privilege Card',
        paragraphs: [
            'Vestibulum eget sem arcu. Duis et rhoncus lacus. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam a diam non nulla vestibulum tincidunt eget vitae nisi.',
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque vulputate finibus elementum. Aliquam fermentum urna sed maximus eleifend.',
        ],
    },
    {
        key: 'alumni-info-sheet',
        label: 'Alumni Info Sheet',
        description: 'Update your records',
        title: 'Alumni Info Sheet',
        paragraphs: [
            'Vestibulum eget sem arcu. Duis et rhoncus lacus. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam a diam non nulla vestibulum tincidunt eget vitae nisi.',
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque vulputate finibus elementum. Aliquam fermentum urna sed maximus eleifend.',
        ],
    },
]

const activeKey = ref('job-placement')

const activeSection = computed(
    () => sections.find((section) => section.key === activeKey.value) ?? sections[0]!,
)

const { find } = useStrapiApi()

const { data: announcementResponse } = await find<{ data: AnnouncementItem[] }>('announcements', {
    filters: { category: { $eqi: 'Alumni' } },
    sort: ['published_date:desc'],
})

const alumniAnnouncements = computed(() => announcementResponse.value?.data ?? [])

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
</script>

<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <h1 class="text-3xl font-extrabold uppercase tracking-tight">Alumni</h1>

        <div class="mt-8 grid grid-cols-1 gap-8 md:grid-cols-[240px_1fr] md:gap-12">
            <nav aria-label="Alumni sections" class="flex flex-col border-t border-neutral-200">
                <button
                    v-for="section in sections"
                    :key="section.key"
                    type="button"
                    class="flex items-center justify-between gap-3 border-b border-neutral-200 px-4 py-3.5 text-left transition-colors"
                    :class="section.key === activeKey
                        ? 'bg-custom-primary-500 text-white'
                        : 'text-neutral-900 hover:bg-neutral-100'"
                    @click="activeKey = section.key"
                >
                    <span class="flex flex-col">
                        <span class="text-sm font-medium">{{ section.label }}</span>
                        <span
                            class="mt-0.5 text-xs"
                            :class="section.key === activeKey ? 'text-white/70' : 'text-neutral-500'"
                        >
                            {{ section.description }}
                        </span>
                    </span>
                    <UIcon
                        name="i-lucide-chevron-right"
                        class="size-4 shrink-0"
                        :class="section.key === activeKey ? 'text-white' : 'text-neutral-400'"
                    />
                </button>
            </nav>

            <div v-if="activeKey === 'announcement'" class="flex flex-col">
                <h2 class="text-2xl font-bold uppercase tracking-tight text-neutral-900">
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
                            class="absolute left-[5px] top-3 bottom-0 w-px bg-neutral-200"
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
                            <time class="text-xs font-medium text-neutral-500">
                                {{ formattedDate(announcement.published_date) }}
                            </time>
                            <h3 class="mt-1 text-lg font-semibold text-neutral-900 group-hover:text-custom-primary-500">
                                {{ announcement.title }}
                            </h3>
                            <p v-if="announcement.subtitle" class="mt-2 text-sm leading-relaxed text-neutral-700">
                                {{ announcement.subtitle }}
                            </p>
                        </NuxtLink>
                    </li>
                </ol>

                <p v-if="!alumniAnnouncements.length" class="mt-6 text-sm text-neutral-500">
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

            <div v-else class="flex flex-col">
                <div
                    class="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-sm bg-neutral-100"
                >
                    <svg class="absolute inset-0 h-full w-full text-neutral-300" preserveAspectRatio="none">
                        <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" />
                        <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" />
                    </svg>
                    <span class="relative text-sm text-neutral-400">Image</span>
                </div>

                <h2 class="mt-8 text-2xl font-bold uppercase tracking-tight text-neutral-900">
                    {{ activeSection.title }}
                </h2>

                <p
                    v-for="(paragraph, index) in activeSection.paragraphs"
                    :key="index"
                    class="mt-4 text-sm leading-relaxed text-neutral-700"
                >
                    {{ paragraph }}
                </p>
            </div>
        </div>
    </UContainer>
</template>
