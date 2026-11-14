<template>
    <UContainer v-if="featured.length || latest.length" id="news" class="flex flex-col items-center mt-40">
        <div class="flex flex-col items-center text-center mt-10 md:mt-16">
            <h1 class="text-h3 font-bold uppercase">News and features</h1>
            <p class="text-link mt-4 max-w-md">
                Reports on school programs, policies, and announcements
            </p>
        </div>

        <div class="flex flex-col gap-12 w-full max-w-5xl mt-10 md:mt-16">
            <!-- Up to 3 stories ticked "is_featured", all the same size -->
            <section v-if="featured.length" aria-labelledby="home-featured-heading">
                <h2 id="home-featured-heading" class="text-h5 font-semibold text-neutral-900">Featured</h2>
                <div class="mt-5 flex flex-col gap-5">
                    <NewsFeatured v-for="item in featured" :key="item.documentId" :news="item" />
                </div>
            </section>

            <section v-if="latest.length" aria-labelledby="home-latest-heading">
                <h2 id="home-latest-heading" class="text-h5 font-semibold text-neutral-900">Latest news</h2>
                <div class="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <NewsCard v-for="item in latest" :key="item.documentId" :news="item" />
                </div>
            </section>
        </div>

        <UButton
            to="/news"
            variant="outline"
            color="neutral"
            size="xl"
            trailing-icon="i-lucide-arrow-right"
            class="mt-8 border-2 border-black"
        >
            View all news
        </UButton>
    </UContainer>
</template>

<script lang="ts" setup>
const FEATURED_COUNT = 3
const LATEST_COUNT = 3

const { fetchFeatured, fetchLatest } = useNews()

// Featured first, then the newest stories that aren't already featured
const { data } = await useAsyncData('home-news', async () => {
    const featured = (await fetchFeatured(FEATURED_COUNT)).data
    const latest = (await fetchLatest({
        excludeIds: featured.map(n => n.documentId),
        limit: LATEST_COUNT,
    })).data
    return { featured, latest }
})

const featured = computed(() => data.value?.featured ?? [])
const latest = computed(() => data.value?.latest ?? [])
</script>
