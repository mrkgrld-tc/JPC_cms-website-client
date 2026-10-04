<template>
<section class="campus relative isolate overflow-hidden min-h-[560px] lg:min-h-[620px] bg-cover bg-center bg-no-repeat " :class="heroBgClass">
 
  <div class="absolute inset-0 -z-10 bg-linear-to-r from-blue-700/60 to-transparent"></div>
  <div class="absolute inset-0 -z-10 bg-black/30"></div>

  <div class="mx-auto grid max-w-6xl items-center gap-8 px-6 py-16 lg:grid-cols-2 lg:py-24">

    <!-- Text -->
    <div class="relative z-10">
      <span class="inline-block rounded-full bg-black/25 px-4 py-1.5 text-sm text-white/90 backdrop-blur">
        {{ hero_section.subtitle }}
      </span>

      <h1 class="mt-5 max-w-lg text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-[3.4rem]">
        {{ hero_section.title }}
      </h1>

      <div class="mt-9 flex flex-wrap items-center gap-4">
        <a :href="exploreProgramBtn.href"
           class="rounded-full bg-blue-700 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-900/30 transition hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
           {{ exploreProgramBtn.text }}
        </a>
        <a :href="academicsBtn.href"
           class="inline-flex items-center gap-3 rounded-full border border-white/70 px-6 py-2.5 text-sm text-white transition hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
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
          src="images/jpc-students3.png"
          class="h-full w-auto max-w-none object-contain object-bottom"
          alt="St. John Paul II"
        />
      </div>
       
    </div>
  </div>
</section>
</template>


<script setup lang="ts"> 

interface Hero {
    id: number
    documentId: string
    title: string
    subtitle: string    
    background_media: [{ id: number; url: string, alternativeText: string }]
    cta_buttons: [{ id: number; text: string, href: string, is_external: boolean }, { id: number; text: string, href: string, is_external: boolean }]
}

const props = defineProps<{
    hero_section: Hero
}>()

const heroBgClass = computed(() => `bg-[url('${props.hero_section.background_media[0].url}')]`);
const exploreProgramBtn = props.hero_section.cta_buttons[0]
const academicsBtn = props.hero_section.cta_buttons[1] 
</script>
 
