<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <BreadcrumbHeader :items="paths" title="Timeline" />

        <h2 class="text-h5 mb-5">Our Organization</h2>

        <TimelineBoardMembersSection />

        <h2 class="text-h5 my-5">Our History</h2>

        <TimelineHistorySection />
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'

const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'Timeline' },
]
</script>