<template>
    <div>
        <PageHeader
            inverted
            :items="paths"
            title="Students"
            subtitle="The Office of Student Affairs looks after campus life, student welfare and health services, and handles admission and scholarship applications."
        >
            <UButton
                v-if="content.banner"
                :to="content.banner.primary_cta.href"
                :target="content.banner.primary_cta.is_external ? '_blank' : undefined"
                color="neutral"
                variant="solid"
                size="lg"
                class="mt-6 self-start bg-white px-5 text-primary-900 hover:bg-white/90 focus-visible:outline-white"
            >
                {{ content.banner.primary_cta.text }}
            </UButton>
        </PageHeader>

        <UContainer v-if="content.sections.length" class="py-14 md:py-20">
            <StudentSections :sections="content.sections" />
        </UContainer>

        <StudentForms v-if="content.formGroups.length" :groups="content.formGroups" />

        <StudentAnnouncement
            v-if="content.featured.length || content.announcements.length"
            :featured="content.featured"
            :announcements="content.announcements"
        />
    </div>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'

const { getStudentPage } = useStudents()

// Banner, sections and forms: mock data or Strapi, see studentsSource in nuxt.config.ts
const content = await getStudentPage()

const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'Students' },
]

useSeoMeta({
    title: 'Students',
    description: 'Campus life, student welfare, health services and admissions at John Paul College, from the Office of Student Affairs.',
})
</script>
