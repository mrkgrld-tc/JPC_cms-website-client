<template>
    <div>
        <AcademicsPageHero
            image="https://picsum.photos/seed/jpc-academics/1600/900"
            title="Learning at every stage"
            tagline="From the first day of elementary school to college graduation and technical certification, we guide every learner toward excellence and service."
        />

        <AcademicsJumpNav :levels="levels" />

        <div
            v-for="(level, index) in levels"
            :key="level.slug"
            class="py-20"
            :class="index % 2 ? 'bg-gray-200' : ''"
        >
            <AcademicsLevelSection :level="level" :reverse="index % 2 === 1" />
        </div>
    </div>
</template>

<script setup lang="ts">
const { getLevels } = useAcademics()

const levels = await getLevels()

useSeoMeta({
    title: 'Academics',
    description: 'Explore Elementary, Junior High, Senior High, College and TESDA programs at John Paul College.',
})
</script>
