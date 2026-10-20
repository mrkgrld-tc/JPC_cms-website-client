<template>
    <UContainer v-if="items.length" id="programs" class="flex flex-col items-center ">
        <div class="flex flex-col items-center text-center mt-10 md:mt-16">
            <h1 class="text-h3 font-bold uppercase">Colleges</h1>
            <p class="text-link mt-4 max-w-md">
                Formed in Character, Focused on Innovation
            </p>
        </div>

        <div class="w-full min-w-0">
            <Carousel :items="items" v-slot="{ item }">
                <ProgramsCard
                    :img="item.img"
                    :title="item.title"
                    :subtitle="item.subtitle"
                    :detail="item.description"
                    :url="item.url"
                />
            </Carousel>
        </div>
        <UButton
            to="/academics/college"
            variant="outline"
            color="neutral"
            size="xl"
            trailing-icon="i-lucide-arrow-right"
            class="mt-8 border-2 border-black"
        >
            View all colleges
        </UButton>
    </UContainer>
</template>

<script lang="ts" setup>
// Shows every college automatically, in the order set for the College level
const { getLevel } = useAcademics()

const college = getLevel('college')

const items = computed(() =>
    (college?.units ?? []).map(unit => ({
        img: unit.cover_image,
        title: unit.name,
        subtitle: unit.code ?? '',
        description: unit.tagline,
        url: `/academics/college/${unit.slug}`,
    }))
)
</script>
