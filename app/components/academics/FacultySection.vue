<template>
    <section aria-labelledby="faculty-heading">
        <h2 id="faculty-heading" class="text-h5 font-semibold text-neutral-900 mb-5">Faculty and staff</h2>

        <!-- Same layout as the Timeline page's board members section -->
        <section
            v-for="section in visibleSections"
            :key="section.id"
            class="mb-8"
        >
            <h3 v-if="section.label" class="italic text-sm mb-3">
                {{ section.label }}
            </h3>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
                <TimelineProfileCard
                    v-for="profile in section.members"
                    :key="profile.id"
                    :profile="profile"
                />
            </div>
        </section>
    </section>
</template>

<script setup lang="ts">
import type { FacultySection } from '~/types/academics'

const props = defineProps<{
    sections: FacultySection[]
}>()

// hide sections that have no members yet
const visibleSections = computed(() => props.sections.filter(s => s.members.length))
</script>
