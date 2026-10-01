<template>
    <LandingHero/>
    <LandingPhilosophy/>
    <LandingProgramSection
        v-if="mainpageData"
        :programs="mainpageData.data.programs"
    />
    <LandingNewsSection
        v-if="mainpageData"
        :featured_news="mainpageData.data.featured_news"
    />
    <pre>{{ mainpageData }}</pre>
</template>

<script setup lang="ts">
interface FeaturedNews {
    id: number
    title: string
    subtitle: string
    category: string
    body: string
    author: string
    published_date: string
    image?: { id: number; url: string } | null
}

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
    featured_news: FeaturedNews | null
    programs: Program[]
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