<template>
<section class="campus relative isolate overflow-hidden min-h-[560px] lg:min-h-[620px] bg-cover bg-center bg-no-repeat "   :style="{ backgroundImage: `url('${hero_section?.background?.url}')` }">
 
  <div class="absolute inset-0 -z-10 bg-linear-to-r from-blue-700/60 to-transparent"></div>
  <div class="absolute inset-0 -z-10 bg-black/30"></div>

  <div class="mx-auto grid max-w-6xl items-center gap-8 px-6 py-16 lg:grid-cols-2 lg:py-24">

    <!-- Text -->
    <div class="relative z-10">
      <span class="inline-block rounded-full bg-black/25 px-4 py-1.5 text-p1 text-white/90 backdrop-blur">
        {{ hero_section.subtitle }}
      </span>

      <h1 class="mt-5 max-w-lg   font-semibold leading-tight text-white  text-h2 ">
        {{ hero_section.title }}
      </h1>

      <p class="  leading-tight text-white">Quality programs, caring teachers, and a community that helps every student grow in knowledge, character, and purpose.</p>

      <div class="mt-9 flex flex-wrap items-center gap-4">
        <a :href="exploreProgramBtn.href ?? ''"
           class="rounded-full bg-blue-700 px-6 py-2.5 text-p1 font-medium text-white shadow-lg shadow-blue-900/30 transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
           {{ exploreProgramBtn.text }}
        </a>
        <a :href="academicsBtn.href"
           class="inline-flex items-center gap-3 rounded-full border border-white/70 px-6 py-2.5 text-p1 text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          {{ academicsBtn.text }}
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </a>
      </div>
    </div>

    <!-- Students -->
    <div class="relative h-[580px] sm:h-[640px] lg:h-[590px]">
    <div class="absolute -bottom-70 left-1/2 h-72 w-[200%] sm:w-[130%] -translate-x-1/2 rounded-[50%] bg-blue-700"></div>
 
      <div class="absolute -bottom-50 -left-20 sm:left-50 lg:-left-0 right-0 h-[120%] ">
        <NuxtImg
          :src="hero_section.cutout.url"
          class="h-full w-auto max-w-none object-contain object-bottom"
          :alt="hero_section.cutout.alternativeText ?? 'picture'"
        />
      </div>
       
    </div>
  </div>
</section>
</template>


<script setup lang="ts"> 
import type { Hero, LinkButton } from '../../types/hero';

const props = defineProps<{
    hero_section: Hero
}>()
  
const exploreProgramBtn: LinkButton | undefined = props.hero_section.cta_buttons[0] ?? {  id: 0, text: 'Explore Program', href: '', is_external: false} 
const academicsBtn : LinkButton = props.hero_section.cta_buttons[1] ?? {  id: 0, text: 'Academics', href: '', is_external: false}
</script>
  