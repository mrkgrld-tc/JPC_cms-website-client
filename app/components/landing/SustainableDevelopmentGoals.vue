<template>

        <UContainer  class="py-10" >
            <h1 class="text-h3 font-bold uppercase text-balance">Our Commitment to the Sustainable Development Goals</h1> 
            <section class=" grid grid-cols-1 sm:grid-cols-3 gap-2 items-center md:py-20 sm:space-x-20 sm:space-y-0  space-x-0 ">
                <div class="col-span-1 flex items-start justify-center h-full">
                    <div class="w-full aspect-square mt-10 overflow-hidden">
                        <NuxtImg
                        src="images/sustainable-wheel.png"
                        class="w-full h-full object-contain "
                        :class="sdg_section.media.is_rotating ? 'animate-[spin_30s_linear_infinite]' : ''"
                        alt="Sustainable Development Goals Wheel"
                        />
                    </div>
                    </div>
                    <div class="col-span-2 "> 
                        <p class="my-10 whitespace-pre-line" v-html="sdg_section.body"> </p>
                    <UButton
                        to="/sustainable-development-goals"
                        variant="outline"
                        color="neutral"
                        size="xl"
                        class="mt-4 w-full md:w-72 justify-center border-2 border-black rounded-none"
                        trailing-icon="i-lucide-arrow-right"
                        disabled
                    >
                        Explore the 17 Goals
                    </UButton>
                    <UButton
                        to="/sustainable-development-goals"
                        variant="outline"
                        color="neutral"
                        size="xl"
                        class="mt-4 w-full md:w-72 justify-center border-2 border-black rounded-none md:ms-5"
                        disabled
                    >
                        Contribution of JPC
                    </UButton>
                    </div>
            </section>
        </UContainer>
 
</template>

<script lang="ts" setup>
import type { SdgCommitment } from '~/types/sdg';
const props = defineProps<{
    sdg_section: SdgCommitment
}>()
 

</script>