<template>
  <section class="bg-white px-6 py-16 md:py-20">
    <!-- Heading -->
    <header class="mx-auto max-w-2xl text-center">
      <h2 class="text-h3 font-bold text-neutral-900">
        {{ community_section.title }}
      </h2>
      <p class="mt-3 text-p1 text-neutral-800">
        {{ community_section.description }}
      </p>
    </header>
 
    <div class="mx-auto mt-12 grid max-w-4xl gap-12 md:mt-20 md:grid-cols-2 md:gap-10">
      <article
        v-for="program in community_section.list"
        :key="program.id"
        class="flex flex-col"
      >
        <div class="relative aspect-[4/3] overflow-hidden rounded-lg bg-neutral-900">
          <NuxtImg
            :src="program.thumbnail.url"
            :alt="program.thumbnail.alternativeText ?? program.title"
            class="h-full w-full object-cover"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-black/40" aria-hidden="true" />

          <h3 class="absolute inset-x-0 bottom-0 p-5 pb-8 text-h6 font-bold text-white">
            {{ program.title }}
          </h3>
        </div>

        <!-- Description -->
        <p class="mt-5 line-clamp-6 text-link text-neutral-900">
          {{ program.description }}
        </p>

        <!-- Button -->
        <div class="mt-auto pt-8">
          <NuxtLink
            :to="program.primary_cta.href"
            :external="program.primary_cta.is_external ?? false"
            :target="program.primary_cta.is_external ? '_blank' : undefined"
            :rel="program.primary_cta.is_external ? 'noopener noreferrer' : undefined"
            class="inline-flex items-center rounded-md border border-neutral-700 bg-white px-5 py-2
                   text-link text-neutral-900 transition hover:bg-neutral-100
                   focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                   focus-visible:outline-blue-700"
          >
            {{ program.primary_cta.text }}
          </NuxtLink>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Community } from '~/types/community'

defineProps<{
  community_section: Community
}>()
</script>