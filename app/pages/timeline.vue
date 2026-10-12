<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <BreadcrumbHeader
            :items="paths"
            title="Timeline"
        />

        <h2 class="text-h6">Our Organization</h2>

        <div class="flex flex-row gap-4" v-for="profile in boardMember">
            <TimelineProfileCard
                :profile="profile"
            />
        </div>
    </UContainer>
</template>

<script lang="ts" setup>
import type { BreadcrumbItem } from '@nuxt/ui'
import type { BoardMember } from '~/types/boardMember';

const { fetchList } = useStrapiApi()

const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'Timeline' },
]

const boardMember : BoardMember[] = [
    {
        id: '1',
        name: 'Mark Gerald Teoc',
        position: 'President',
        image: null,
    },
    {
        id: '1',
        name: 'Mark Gerald Teoc',
        position: 'President',
        image: null,
    },
    {
        id: '1',
        name: 'Mark Gerald Teoc',
        position: 'President',
        image: null,
    },
    {
        id: '1',
        name: 'Mark Gerald Teoc',
        position: 'President',
        image: null,
    },
    {
        id: '1',
        name: 'Mark Gerald Teoc',
        position: 'President',
        image: null,
    },
]
</script>
