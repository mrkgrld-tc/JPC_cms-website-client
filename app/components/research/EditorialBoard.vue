<template>
    <section aria-labelledby="editorial-heading" class="mt-16 pt-10 border-t border-default">
        <h2 id="editorial-heading" class="text-h5 font-semibold text-neutral-900 mb-5">Editorial Board</h2>

        <!-- Same layout as the Timeline page's board members section -->
        <section
            v-for="section in sections"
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
import type { EditorialSection } from '~/types/research'

defineProps<{
    sections: EditorialSection[]
}>()
</script>
