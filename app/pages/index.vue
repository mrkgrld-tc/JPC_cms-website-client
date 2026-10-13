<template>

    <div class="space-y-40">
        
        <LandingHero
            v-if="mainpageData"
            :hero_section="mainpageData.data.hero_section"
        />
        <LandingPhilosophy
            v-if="mainpageData"
            :philosophy_section="mainpageData.data.philosophy_section"
        />
        <div class="bg-gray-200 py-20">
            <LandingProgramSection
                v-if="mainpageData"
                :programs="mainpageData.data.programs"
            />
        </div>
        <LandingNewsSection
            v-if="mainpageData"
            :featured_news="mainpageData.data.featured_news"
        />  
        <div class="bg-gray-200 py-20">
            <LandingSustainableDevelopmentGoals
                v-if="mainpageData"
                :sdg_section="mainpageData.data.sdg_section"
            />
        </div>    
            <LandingWhereToFindUs /> 
    </div>
</template>

<script setup lang="ts">
import type { NewsItem } from '~/types/news'
import type { Program } from '~/types/program'
import type { Hero } from '../types/hero'
import type { Philosophy } from '../types/philosophy'
import type { SdgCommitment } from '~/types/sdg'

interface MainpageData {
    id: number
    featured_news: NewsItem | null
    programs: Program[] 
    hero_section: Hero,
    philosophy_section: Philosophy,
    sdg_section: SdgCommitment
}

const { findSingle } = useStrapiApi()

const { data: mainpageData } = await findSingle<{ data: MainpageData }>(
    'main-page',
    {
        populate: {
            hero_section: {
            populate: {
                cutout: { populate: '*' },
                background: { populate: '*' },
                primary_cta: { populate: '*' },
                secondary_cta: { populate: '*' },
            },
            },
            philosophy_section: { populate: '*' },
            featured_news: { populate: ['image'] },
            programs: { populate: '*' },
            sdg_section: {
                populate: {
                    media: {
                    populate: {
                        image: true,
                    },
                    },
                    primary_cta: true,
                    secondary_cta: true,
                },
            },
        },
    }
) 

console.log(mainpageData, 'testing')
</script>