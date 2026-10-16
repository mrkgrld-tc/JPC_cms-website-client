<template>

        
<section
  :style="{ backgroundImage: !isVideo(hero_section?.background?.url) ? `url('${hero_section?.background?.url}')` : 'undefined' }"
  class="campus relative isolate overflow-hidden min-h-[560px] lg:min-h-[620px] bg-cover bg-center bg-no-repeat"
>
 
  <video
  v-if="isVideo(hero_section?.background?.url)"
  :src="hero_section?.background?.url" 
  autoplay
  muted
  loop
  playsinline
  class="absolute inset-0 -z-30 w-full h-full object-cover"
  />
 
  <div class="absolute inset-0 -z-20 bg-black/30"></div>
 
  <div class="absolute inset-0 -z-10 bg-linear-to-r from-blue-700/60 via-blue-700/20 to-transparent"></div>

  <div class="mx-auto grid max-w-6xl items-center gap-8 px-6 py-16 lg:grid-cols-2 lg:py-24">
 
    <div class="relative z-10">
      <span class="inline-block rounded-full bg-black/25 px-4 py-1.5 text-p1 text-white/90 backdrop-blur">
        {{ hero_section?.badge }}
      </span>

      <h1 class="mt-5 max-w-lg   font-semibold leading-tight text-white  text-h2 ">
        {{ hero_section?.title }}
      </h1>

      <p class="  leading-tight text-white"> {{ hero_section?.subtitle }}</p>

      <div class="mt-9 flex flex-wrap items-center gap-4">
        <UButton
          :to="exploreProgramBtn.href ?? ''"
          color="primary"
          variant="solid"
          size="lg"
          class="shadow-lg shadow-blue-900/30"
        >
          {{ exploreProgramBtn.text }}
        </UButton>
        <UButton
          :to="academicsBtn.href"
          variant="outline"
          color="neutral"
          size="lg"
          trailing-icon="i-lucide-arrow-right"
          class="bg-transparent ring-white/70 text-white hover:bg-white/15"
        >
          {{ academicsBtn.text }}
        </UButton>
      </div>
    </div>

    <div class="relative h-[580px] sm:h-[640px] lg:h-[590px]">
    <div class="absolute -bottom-70 left-1/2 h-72 w-[200%] sm:w-[130%] -translate-x-1/2 rounded-[50%] bg-blue-700"></div>
      <div class="absolute -bottom-50 -left-20 sm:left-50 lg:-left-0 right-0 h-[120%] ">
        <NuxtImg
          :src="hero_section?.cutout?.graphic.url"
          class="h-full w-auto max-w-none object-contain object-bottom"
          :alt="hero_section?.cutout?.graphic.alternativeText ?? 'picture'"
        />
      </div>
    </div>
  </div>
</section>
</template>


<script setup lang="ts"> 
import type { Hero, LinkButton } from '~/types/hero'; 
import type { isVideo } from '~/utils/media'

const props = defineProps<{
    hero_section: Hero
}>()
  
 
const exploreProgramBtn: LinkButton | undefined = props?.hero_section?.primary_cta ?? {  id: 0, text: 'Explore Program', href: '', is_external: false} 
const academicsBtn : LinkButton = props?.hero_section?.secondary_cta ?? {  id: 0, text: 'Academics', href: '', is_external: false}
</script>
  