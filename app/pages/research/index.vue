<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <BreadcrumbHeader
            :items="paths"
            title="Research"
        />

        <!-- <div class="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-3">
            <div v-if="categories.length > 2" class="flex flex-wrap gap-2">
                <UButton
                    v-for="cat in categories"
                    :key="cat"
                    size="sm"
                    class="rounded-full px-4"
                    color="neutral"
                    :variant="cat === category ? 'solid' : 'outline'"
                    @click="category = cat"
                >
                    {{ cat }}
                </UButton>
            </div>
            <div v-else />

            <UInput
                v-model="search"
                icon="i-lucide-search"
                placeholder="Search programs"
                variant="outline"
                class="w-full md:w-64"
            />
        </div> -->
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'

const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'Research' },
]
</script>
