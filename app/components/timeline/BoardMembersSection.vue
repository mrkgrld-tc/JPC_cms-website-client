<template>
    <div>
        <UAlert
            v-if="error"
            color="error"
            variant="subtle"
            title="Couldn't load the organization chart."
        />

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
                    v-for="profile in section.board_members"
                    :key="profile.id"
                    :profile="profile"
                />
            </div>
        </section>
    </div>
</template>

<script lang="ts" setup>
import type { BoardSection } from '~/types/boardSection'
import type { StrapiList } from '~/types/strapi' // adjust to wherever yours lives

const { find } = useStrapiApi()

const { data, error } = await find<StrapiList<BoardSection>>('board-sections', {
    sort: ['order:asc'],
    pagination: { pageSize: 100 },
    populate: {
        board_members: {
            populate: ['image'],
            // no sort: keeps the relation order from the Strapi admin
        },
    },
})

// hide sections that have no members yet
const sections = computed(() =>
    (data.value?.data ?? []).filter(s => s.board_members?.length)
)
</script>