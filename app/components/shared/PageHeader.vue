<template>
    <!-- "inverted": the same header as a full-width navy band that continues the site header (Students, Academics) -->
    <component
        :is="inverted ? 'section' : 'div'"
        :aria-labelledby="inverted ? headingId : undefined"
        :class="inverted ? 'bg-primary-900 text-white' : 'contents'"
    >
        <component :is="inverted ? UContainer : 'div'" :class="inverted ? 'py-5 md:py-10' : 'contents'">
            <header class="flex flex-col" :class="{ 'mb-8': !inverted }">
                <nav aria-label="Breadcrumb">
                    <UBreadcrumb
                        :items="crumbs"
                        :ui="inverted ? { link: 'text-white/60 hover:text-white' } : undefined"
                    >
                        <template #separator>
                            <span class="mx-1" :class="inverted ? 'text-white/40' : 'text-muted'">/</span>
                        </template>
                    </UBreadcrumb>
                </nav>

                <!-- The page's real name is its only h1; the breadcrumb already shows the section -->
                <h1 :id="headingId" class="mt-4 max-w-4xl text-h3 font-bold" :class="inverted ? 'text-white' : 'text-neutral-900'">{{ title }}</h1>

                <p
                    v-if="subtitle"
                    class="mt-2 max-w-prose text-p1"
                    :class="inverted ? 'text-white/80' : 'text-neutral-600'"
                >
                    {{ subtitle }}
                </p>

                <slot />
            </header>
        </component>
    </component>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import { UContainer } from '#components'

const props = defineProps<{
    items: BreadcrumbItem[]
    title: string
    subtitle?: string
    inverted?: boolean
}>()

const headingId = useId()

// On navy, the current page shows in full white instead of the primary colour
const crumbs = computed(() => props.inverted
    ? props.items.map((item, i) => i === props.items.length - 1 ? { ...item, class: 'text-white' } : item)
    : props.items)
</script>
