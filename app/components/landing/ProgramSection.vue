<template>
    <UContainer id="programs" class="flex flex-col items-center py-10 md:py-20 min-h-dvh">
        <div class="flex flex-col items-center text-center mt-10 md:mt-16">
            <h1 class="text-4xl font-bold uppercase">Programs</h1>
            <p class="text-sm mt-4 max-w-md">
                Formed in Character, Focused on Innovation
            </p>
        </div>
        
        <div class="w-full min-w-0">
            <Carousel v-if="items.length" :items="items" v-slot="{ item }">
                <ProgramCard
                    :img="item?.img"
                    :title="item?.title"
                    :subtitle="item?.subtitle"
                    :detail="item?.description"
                    :url="item?.url"
                />
            </Carousel>
        </div>
    </UContainer>
</template>

<script lang="ts" setup>
interface Program {
    id: number
    documentId: string
    name: string
    degree_type: string | null
    description: string
    cover_image?: { id: number; url: string } | null
}

const props = defineProps<{
    programs: Program[]
}>()

const { mediaUrl } = useStrapiMedia()

const FALLBACK_IMG_BASE = 'https://picsum.photos/468/468'

const items = computed(() =>
    (props.programs ?? []).map((program, index) => ({
        img: mediaUrl(program.cover_image?.url) ?? `${FALLBACK_IMG_BASE}?random=${program.id ?? index}`,
        title: program.name,
        subtitle: program.degree_type ?? '',
        description: program.description,
        url: `/programs/${program.documentId}`,
    }))
)
</script>