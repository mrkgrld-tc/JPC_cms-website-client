

<template>
    <StudentBanner
    v-if="StudentpageData?.data.student_portal"
    :title="StudentpageData.data.student_portal.title"
    :description="StudentpageData.data.student_portal.description"
    :cta="StudentpageData.data.student_portal.primary_cta"
    />  
    <StudentAnnouncement
    v-if="StudentpageData?.data.announcements?.length"
    :announcements="StudentpageData.data.announcements"
  />
</template>

<script  lang="ts" setup>

import type { NewsItem } from "~/types/news";
import type { StudentPortal } from '~/types/student';

interface StudentpageData {
  student_portal: StudentPortal
  announcement: NewsItem[]
}
const { findSingle } = useStrapiApi()

const { data: StudentpageData } = await findSingle<{ data: StudentpageData }>(
    'Student-page',
    {
        populate: {
            student_portal: {  populate: '*' },  
            announcements: {
                fields: ['title', 'subtitle', 'category', 'author', 'published_date', 'slug'],
                populate: ['image'],
                sort: ['published_date:desc'],
            },
        },
    }
)
</script>
