<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <PageHeader
            :items="paths"
            title="Timeline"
            subtitle="Growth will always involve pain and sacrifice. Good things in life do not come by easily. The joy that results, for those who invest and wait is indescribable."
        />
    
        <section aria-labelledby="organization-heading">
            <h2 id="organization-heading" class="text-h5 font-semibold text-neutral-900 mb-5">Our organization</h2>
            <TimelineBoardMembersSection />
        </section>

        <section aria-labelledby="history-heading" class="mt-14">
            <h2 id="history-heading" class="text-h5 font-semibold text-neutral-900 mb-5">Our history</h2>
            <TimelineHistorySection />
        </section>
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'

const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'Timeline' },
]
</script>
