<template>
    <UContainer id="programs" class="flex flex-col items-center ">
        <div class="flex flex-col items-center text-center mt-10 md:mt-16">
            <h1 class="text-h3 font-bold uppercase">Programs</h1>
            <p class="text-link mt-4 max-w-md">
                Formed in Character, Focused on Innovation
            </p>
        </div>
        
        <div class="w-full min-w-0">
            <Carousel v-if="items.length" :items="items" v-slot="{ item }">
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
            to="/programs"
            variant="outline"
            color="neutral"
            size="xl"
            trailing-icon="i-lucide-arrow-right"
            class="mt-8 border-2 border-black rounded-none"
        >
            View all programs
        </UButton>
    </UContainer>
</template>

<script lang="ts" setup>
import type { Program } from '~/types/program'

const props = defineProps<{
    programs: Program[]
}>()

const { toCard } = useProgramCard()
const items = computed(() => (props.programs ?? []).map(toCard))
</script>