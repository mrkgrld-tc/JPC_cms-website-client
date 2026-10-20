<template>
    <header class="flex flex-col mb-8">
        <nav aria-label="Breadcrumb">
            <UBreadcrumb :items="items">
                <template #separator>
                    <span class="mx-1 text-muted">/</span>
                </template>
            </UBreadcrumb>
        </nav>

        <!-- The page's real name is its only h1; the breadcrumb already shows the section -->
        <h1 class="mt-4 max-w-4xl text-h3 font-bold text-neutral-900">{{ title }}</h1>

        <p v-if="subtitle" class="mt-2 max-w-prose text-p1 text-neutral-600">{{ subtitle }}</p>

        <slot />
    </header>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'

defineProps<{
    items: BreadcrumbItem[]
    title: string
    subtitle?: string
}>()
</script>
