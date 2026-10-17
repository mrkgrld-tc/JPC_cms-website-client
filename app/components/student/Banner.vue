<template>
  <UContainer class="px-6 py-6">
    <div
      class="mx-auto max-w-6xl rounded-2xl bg-gradient-to-r from-[#0a1a8c] to-[#0a2ac4]
             px-8 py-10 text-white md:px-[34px] md:py-12"
    >
      <!-- Title -->
      <div class="flex items-center gap-3">
        <UIcon name="i-lucide-graduation-cap" class="size-5 shrink-0" aria-hidden="true" />
        <h2 class="text-h6 font-semibold">{{ title }}</h2>
      </div>

      <!-- Description -->
      <p class="mt-5 text-p1 text-white/90">
        {{ description }}
      </p>

      <!-- CTA -->
      <UButton
        :to="cta.href"
        :target="cta.is_external ? '_blank' : undefined"
        variant="outline" 
        trailing-icon="i-lucide-arrow-right"
        class="mt-8 rounded-md px-5 py-2.5 text-link text-white ring-white/80
               hover:bg-white/10 focus-visible:outline-white"
      >
        {{ cta.text }}
      </UButton>
    </div>
  </UContainer>
</template>

<script setup lang="ts">
import type { Cta } from '~/types/student';

defineProps<{
  title: string
  description: string
  cta: Cta
}>()

</script>