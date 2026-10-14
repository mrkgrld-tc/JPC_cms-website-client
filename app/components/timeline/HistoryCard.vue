<template>
    <article class="bg-white shadow-md p-5 text-sm leading-relaxed text-gray-700">
        <p v-if="text" :class="{ 'line-clamp-3': !expanded }">
            {{ text }}
        </p>

        <UButton
            v-if="isLong"
            :label="expanded ? 'Show Less' : 'Read More'"
            class="mt-4 rounded-none bg-blue-950 text-white hover:bg-blue-900 px-4 py-2"
            @click="expanded = !expanded"
        />
    </article>
</template>

<script lang="ts" setup>
import type { TimelineEntry } from '~/types/timeline'

const props = defineProps<{
    entry: TimelineEntry
}>()

const expanded = ref(false)

const text = computed(() => blocksToText(props.entry.discription))

// only show "Read More" when the text is long enough to actually be clamped
const isLong = computed(() => text.value.length > 160)
</script>