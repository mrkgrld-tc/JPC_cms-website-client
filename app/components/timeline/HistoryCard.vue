<template>
    <article class="bg-white shadow-md p-5 text-sm leading-relaxed text-gray-700">
        <p :class="{ 'line-clamp-6': !expanded }">
            {{ event.description }}
        </p>

        <UButton
            :label="expanded ? 'Show Less' : 'Read More'"
            class="mt-4 rounded-none bg-blue-950 text-white hover:bg-blue-900 px-4 py-2"
            @click="expanded = !expanded"
        />
    </article>
</template>

<script lang="ts" setup>
import type { HistoryEvent } from '~/types/historyEvent'

defineProps<{
    event: HistoryEvent
}>()

const expanded = ref(false)
</script>