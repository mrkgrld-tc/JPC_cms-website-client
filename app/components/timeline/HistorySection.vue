<template>
    <section>
        <ol class="relative">
            <!-- vertical line: left on mobile, centered on desktop -->
            <span
                aria-hidden="true"
                class="absolute top-0 bottom-0 left-3 w-px bg-gray-400 md:left-1/2 md:-translate-x-1/2"
            />

            <li
                v-for="(event, index) in events"
                :key="event.id"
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
                    {{ event.year }}
                </h3>

                <!-- card: opposite side of the year on desktop, below the year on mobile -->
                <div
                    class="col-start-2 row-start-2 mt-3 md:row-start-1 md:mt-0"
                    :class="index % 2 === 0 ? 'md:col-start-3' : 'md:col-start-1'"
                >
                    <TimelineHistoryCard :event="event" />
                </div>
            </li>
        </ol>
    </section>
</template>

<script lang="ts" setup>
import type { HistoryEvent } from '~/types/historyEvent'

// mock data, replace with Strapi later
const events: HistoryEvent[] = [
    {
        id: 1,
        year: 1996,
        description:
            'In January, John Paul Montessori School, Inc. was conceived when two dreamed of putting up a children\'s school that would cater to the education of the youth of Roxas. These two educators desired to revolutionize teaching methodology in rural areas to be at par with city education.',
    },
    {
        id: 2,
        year: 1997,
        description:
            'JPMS opened its Elementary Department and offered Grades I-IV. It was in the same year that the Elementary Department was granted government recognition for being able to comply with the requirements of the then Department of Education, Culture and Sports (DECS).',
    },
    {
        id: 3,
        year: 1998,
        description:
            'This year marked a significant stage in the school\'s growth, as it was brought by the inauguration of the College Department and the High School Department, which operated under the John Paul College Corporation. Its expanding facilities, beginning a decade of milestone and modest-sized success, created an aura of elegance and instilled a growing sense of pride in the school community.',
    },
    {
        id: 4,
        year: 1999,
        description:
            'JPC was granted permit to operate degree programs under the Commission on Higher Education, including Bachelor of Secondary Education, Bachelor of Science in Computer Science, and Bachelor of Science in Business Administration.',
    },
    {
        id: 5,
        year: 2000,
        description:
            'Another milestone for the school came when it was granted additional recognition for its academic programs, strengthening its standing as a trusted institution of learning in the community.',
    },
    {
        id: 6,
        year: 2001,
        description:
            'JPC was able to accomplish the task of registering its TESDA-Programs, ensuring that its graduates can acquire nationally recognized certifications alongside their academic degrees.',
    },
]
</script>