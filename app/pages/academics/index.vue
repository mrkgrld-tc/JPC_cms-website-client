<template>
    <div>
        <PageHeader
            inverted
            :items="paths"
            title="Academics"
            subtitle="From the first day of elementary school to college graduation and technical certification, we guide every learner toward excellence and service."
        />

        <AcademicsJumpNav :levels="levels" />

        <div
            v-for="(level, index) in levels"
            :key="level.slug"
            class="py-20"
            :class="index % 2 ? 'bg-gray-200' : ''"
        >
            <AcademicsLevelSection :level="level" :reverse="index % 2 === 1" />
        </div>
    </div>
</template>

<script setup lang="ts">
import type { BreadcrumbItem } from '@nuxt/ui'

const { getLevels } = useAcademics()

const levels = await getLevels()

const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'Academics' },
]

useSeoMeta({
    title: 'Academics',
    description: 'Explore Elementary, Junior High, Senior High, College and TESDA programs at John Paul College.',
})
</script>
