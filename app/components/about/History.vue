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

        <UButton
          :to="history_section?.primary_cta?.href"
          variant="outline"
          color="neutral"
          size="lg"
          trailing-icon="i-lucide-arrow-right"
          class="mt-12 border-2 border-black"
        >
          {{ history_section?.primary_cta?.text }}
        </UButton>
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