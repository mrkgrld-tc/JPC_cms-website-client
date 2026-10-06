<template>
      <UContainer class="mt-40" >
            <p class="text-h6 font-bold text-primary-500 tracking-wide  mb-2 ">
                {{ philosophy_section[0].subtitle }}
            </p>
            <h2 class="text-h3 font-bold  text-typography-700 leading-tight mb-6">
               {{ philosophy_section[0].headings }}
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2  items-center">
                
                <div class="relative overflow-hidden   md:aspect-auto   me-0 md:me-5 lg:me-15">
                    <NuxtImg
                        :src="philosophy_section[0].image.url"
                        class="w-full h-full  "
                        alt="St. John Paul II"
                    /> 
                </div>
                <div class="mt-10 md:mt-0"> 
                        <div class="space-y-20 text-gray-600 text-[15px] leading-relaxed" >
                            <template v-for="(data, index) in philosophy_section[0].qoutes" :key="index">
                                <template v-for="(text_quote, quote_index) in data.text_quotes" :key="quote_index">
                                    <div>
                                        <p v-if="text_quote.type == 'paragraph'" class="text-gray-900">
                                            <template v-for="(children, children_index) in text_quote.children" :key="children_index">
                                                <span 
                                                    v-if="children.type == 'text'" 
                                                    :class="children.bold ? 'font-semibold' : ''" >
                                                    {{ children.text }}
                                                </span> 
                                            </template>
                                        </p>
                                    </div>
                                </template>
                            </template>
                        </div>
                </div>
            </div> 
    </UContainer>
</template>

<script setup lang="ts"> 
import type { Philosophy } from '../../types/philosophy'

const props = defineProps<{
    philosophy_section: [Philosophy]
}>()  

</script>