<template>
  <section class="bg-neutral-100 px-6 py-10">

    <header class="mx-auto max-w-xl text-center">
      <h2 class="text-h4 font-semibold text-neutral-900">{{ inspiration_section?.title }}</h2>
      <p class="mt-1 text-link text-neutral-800">{{ inspiration_section?.description }}</p>
    </header>

    <div class="mx-auto mt-8 grid max-w-6xl gap-6 md:grid-cols-3">
      <template v-for="item of inspiration_section?.Principles">
        <PrincipleCard :text="item.description">
          <template v-if="item.icon" #icon>
            <Icon :name="`i-lucide-${item.icon}`" class="w-6 h-6" />
          </template>
        </PrincipleCard>
      </template>
    </div>

  </section>
</template>

<script setup lang="ts">
import type { Inspiration } from '~/types/inspiration'

const props = defineProps<{
  inspiration_section: Inspiration
}>()
</script>