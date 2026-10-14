<template>
    <section>
        <UAlert
            v-if="error"
            color="error"
            variant="subtle"
            title="Couldn't load the timeline."
        />

        <ol v-else class="relative">
            <!-- vertical line: left on mobile, centered on desktop -->
            <span
                aria-hidden="true"
                class="absolute top-0 bottom-0 left-3 w-px bg-gray-400 md:left-1/2 md:-translate-x-1/2"
            />

            <li
                v-for="(entry, index) in entries"
                :key="entry.id"
                class="relative grid grid-cols-[1.5rem_1fr] gap-x-4 py-5 md:grid-cols-[1fr_1.5rem_1fr] md:items-center md:gap-x-8"
            >
                <!-- dot -->
                <span
                    aria-hidden="true"
                    class="relative z-10 col-start-1 row-start-1 size-3.5 self-center justify-self-center rounded-full border-2 border-gray-500 bg-gray-300 md:col-start-2"
                />

                <!-- year -->
                <h3
                    class="col-start-2 row-start-1 text-xl font-bold text-gray-700 md:text-3xl"
                    :class="index % 2 === 0 ? 'md:col-start-1 md:text-right' : 'md:col-start-3'"
                >
                    {{ getYear(entry.date) }}
                </h3>

                <!-- card: opposite side of the year on desktop, below the year on mobile -->
                <div
                    class="col-start-2 row-start-2 mt-3 md:row-start-1 md:mt-0"
                    :class="index % 2 === 0 ? 'md:col-start-3' : 'md:col-start-1'"
                >
                    <TimelineHistoryCard :entry="entry" />
                </div>
            </li>
        </ol>
    </section>
</template>

<script lang="ts" setup>
import type { TimelinePage } from '~/types/timeline'

const { findSingle } = useStrapiApi()

const { data, error } = await findSingle<{ data: TimelinePage }>('timeline-page', {
    populate: ['timeline'],
})

// oldest first; entries without a date are skipped
const entries = computed(() =>
    [...(data.value?.data?.timeline ?? [])]
        .filter(e => e.date)
        .sort((a, b) => a.date.localeCompare(b.date))
)

// date is 'YYYY-MM-DD', so slice avoids timezone shifts
const getYear = (date: string) => date.slice(0, 4)
</script>