<template>
    <article class="bg-white shadow-md p-5 text-sm leading-relaxed text-gray-700">
        <p v-if="text" class="line-clamp-3">
            {{ text }}
        </p>

        <UButton
            :to="`/timeline/${entry.id}`"
            label="Read More"
            class="mt-4 rounded-none bg-blue-950 text-white hover:bg-blue-900 px-4 py-2"
        />
    </article>
</template>

<script lang="ts" setup>
import type { TimelineEntry } from '~/types/timeline'

const props = defineProps<{
    entry: TimelineEntry
}>()

const text = computed(() => blocksToText(props.entry.discription))
</script>