<template>
    <UContainer class="flex flex-col py-5 md:py-10 min-h-dvh">
        <BreadcrumbHeader
            :items="paths"
            title="17 GOALS"
        /> 

        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mt-6">
            <SdgCard
            v-if="displayGoals"
            v-for="(goal, index) in displayGoals"
            :key="goal.id"
            :number="index + 1"
            v-bind="goal"
            />
        </div>

        <UButton
            to="/sdg/community-programs"
            variant="outline"
            color="neutral"
            size="xl"
            trailing-icon="i-lucide-arrow-right"
            class="mt-10 w-full md:w-72 justify-center border-2 border-black rounded-none self-end"
        >
            Community Programs
        </UButton>
    </UContainer>
</template>

<script setup lang="ts">
import type { BreadcrumbItem } from '@nuxt/ui'

const paths = computed<BreadcrumbItem[]>(() => [
    { label: 'Home', to: '#sustainable_development_goals' },
    { label: 'Sustainable Development Goals', to: '#sustainable_development_goals' },
    { label: '17 Goals', to: '/sdg/goals' }
])

interface Goals{ 
    id: number
    title: string
    color: string
    icon: string
    description: string
    }

interface SDGpageData {
   goals_selection: Goals[]
}

const { findSingle } = useStrapiApi()

const { data: sdgpageData } = await findSingle<{ data: SDGpageData }>(
    'sdg-page',
    {
        populate: {
            goals_selection: { fields: ['title', 'icon', 'color', 'description'], } 
        }
    }
) 

const displayGoals = computed(() =>
    sdgpageData.value?.data?.goals_selection?.length
        ? sdgpageData.value.data.goals_selection
        : goals.map(g => ({ id: g.number, ...g }))
)
console.log(sdgpageData.value, 'TESTING')
const goals = [
    { number: 1, title: 'No Poverty', icon: 'i-lucide-hand-coins', color: '#E5243B' },
    { number: 2, title: 'Zero Hunger', icon: 'i-lucide-wheat', color: '#DDA63A' },
    { number: 3, title: 'Good Health and Well-Being', icon: 'i-lucide-heart-pulse', color: '#4C9F38' },
    { number: 4, title: 'Quality Education', icon: 'i-lucide-graduation-cap', color: '#C5192D' },
    { number: 5, title: 'Gender Equality', icon: 'i-lucide-venus-and-mars', color: '#FF3A21' },
    { number: 6, title: 'Clean Water and Sanitation', icon: 'i-lucide-droplets', color: '#26BDE2' },
    { number: 7, title: 'Affordable and Clean Energy', icon: 'i-lucide-zap', color: '#FCC30B' },
    { number: 8, title: 'Decent Work and Economic Growth', icon: 'i-lucide-trending-up', color: '#A21942' },
    { number: 9, title: 'Industry, Innovation and Infrastructure', icon: 'i-lucide-factory', color: '#FD6925' },
    { number: 10, title: 'Reduced Inequalities', icon: 'i-lucide-scale', color: '#DD1367' },
    { number: 11, title: 'Sustainable Cities and Communities', icon: 'i-lucide-building-2', color: '#FD9D24' },
    { number: 12, title: 'Responsible Consumption and Production', icon: 'i-lucide-recycle', color: '#BF8B2E' },
    { number: 13, title: 'Climate Action', icon: 'i-lucide-cloud-sun', color: '#3F7E44' },
    { number: 14, title: 'Life Below Water', icon: 'i-lucide-fish', color: '#0A97D9' },
    { number: 15, title: 'Life on Land', icon: 'i-lucide-trees', color: '#56C02B' },
    { number: 16, title: 'Peace, Justice and Strong Institutions', icon: 'i-lucide-gavel', color: '#00689D' },
    { number: 17, title: 'Partnerships for the Goals', icon: 'i-lucide-handshake', color: '#19486A' },
]
</script>
