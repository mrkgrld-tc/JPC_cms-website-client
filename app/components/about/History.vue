<template>
  <section class="bg-white px-6 py-12 md:py-16">
    <div class="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1fr_auto] md:gap-12 lg:px-6">
      <div class="order-2 md:order-1 md:max-w-xl">
        <h2 class="text-h3 font-bold text-neutral-900">
          {{ history_section?.Title }}
        </h2>

        <div class="mt-10 text-p1 text-neutral-800">
          <BlocksRenderer :blocks="history_section?.Description" />
        </div>

        <NuxtLink
          :to="history_section?.primary_cta?.href"
          class="mt-12 inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-neutral-100
                 px-5 py-3 text-link text-neutral-900 transition hover:bg-neutral-200
                 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                 focus-visible:outline-blue-700"
        >
          {{ history_section?.primary_cta?.text }}
          <svg
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </NuxtLink>
      </div>

      <div class="order-1 md:order-2">
        <NuxtImg
          :src="image?.url"
          :alt="image?.alternativeText"
          class="aspect-[482/377] w-full rounded-lg object-cover md:w-[420px] lg:w-[482px]"
          loading="lazy"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { History } from '~/types/history'

const props = defineProps<{
  history_section: History
}>()

const image = props.history_section?.image?.graphic
</script>