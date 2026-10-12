<template>
      <UContainer  >
            <p class="text-h6 font-bold text-primary-500 tracking-wide  mb-2 ">
                {{ philosophy_section.subtitle }}
            </p>
            <h2 class="text-h3 font-bold  text-typography-700 leading-tight mb-6">
               {{ philosophy_section.headings }}
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2  items-center">
                
                <div class="relative overflow-hidden   md:aspect-auto   me-0 md:me-5 lg:me-15">
                    <NuxtImg
                        :src="philosophy_section.image.url"
                        class="w-full h-full  "
                        alt="St. John Paul II"
                    /> 
                </div>
                <div class="mt-10 md:mt-0"> 
                        <div class="space-y-20 text-gray-600 text-[15px] leading-relaxed" >
    console
                            <BlocksRenderer :blocks="philosophy_section?.quote" class="mt-6" />
                          
                        </div>
                </div>
            </div> 
    </UContainer>
</template>

<script setup lang="ts"> 
import type { Philosophy } from '../../types/philosophy'

const props = defineProps<{
    philosophy_section: Philosophy
}>()  
console.log(props.philosophy_section?.quote, 'TESTING')
</script>