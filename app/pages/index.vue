<template>
    <LandingHero
        v-if="mainpageData"
        :hero_section="mainpageData.data.hero_section"
    />
    <LandingPhilosophy
        v-if="mainpageData"
        :philosophy_section="mainpageData.data.philosophy_section"
    />
    <LandingProgramSection
        v-if="mainpageData"
        :programs="mainpageData.data.programs"
    />
    <LandingNewsSection
        v-if="mainpageData"
        :featured_news="mainpageData.data.featured_news"
    />
    <LandingSustainableDevelopmentGoals/>
</template>

<script setup lang="ts">
import type { NewsItem } from '~/types/news'
import type { Hero } from '../types/hero';
import type { Philosophy } from '../types/philosophy'

interface Program {
    id: number
    documentId: string
    name: string
    code: string | null
    duration: string | null
    degree_type: string | null
    category: string | null
    description: string
    cover_image?: { id: number; url: string } | null
}
 
interface MainpageData {
    id: number
    featured_news: NewsItem | null
    programs: Program[] 
    hero_section: Hero,
    philosophy_section: Philosophy,
}

const { findSingle } = useStrapiApi()

const { data: mainpageData } = await findSingle<{ data: MainpageData }>(
    'main-page',
    {
        populate: {
            hero_section: { populate: '*' },
            philosophy_section: { populate: '*' },
            sdg_section: { populate: '*' },
            featured_news: { populate: ['image'] },
            programs: { populate: '*' },
        },
    }
)
</script>