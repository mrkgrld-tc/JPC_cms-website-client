<template>
    <header class="flex flex-col mb-6">
        <nav aria-label="Breadcrumb" class="flex flex-col gap-1">
            <UBreadcrumb :items="items">
                <template #separator>
                    <span class="mx-1 text-muted">/</span>
                </template>
            </UBreadcrumb>
        </nav>

        <h1 class="text-h5 font-semibold uppercase mt-2">{{ title }}</h1>
    </header>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'

defineProps<{
    items: BreadcrumbItem[]
    title: string
}>()
</script>