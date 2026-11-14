<template>
    <!-- One Google Form link; opens in a new tab -->
    <a
        :href="form.href"
        target="_blank"
        rel="noopener noreferrer"
        class="group flex items-start justify-between gap-4 py-4 focus-visible:outline-2
               focus-visible:outline-offset-4 focus-visible:outline-primary-500"
    >
        <span>
            <span class="block text-p1 font-semibold text-neutral-900 underline-offset-4 group-hover:underline">
                {{ form.title }}
            </span>
            <span v-if="form.description" class="mt-1 block text-link text-neutral-600">
                {{ form.description }}
            </span>
        </span>
        <UIcon name="i-lucide-arrow-up-right" class="mt-0.5 size-4 shrink-0 text-primary-500" aria-hidden="true" />
        <span class="sr-only">(opens in a new tab)</span>
    </a>
</template>

<script lang="ts" setup>
import type { StudentFormLink } from '~/types/student'

defineProps<{
    form: StudentFormLink
}>()
</script>
