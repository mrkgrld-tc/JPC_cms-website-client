<template>
  <section class="bg-white px-6 py-16 md:py-20">
    <!-- Heading -->
    <h2 class="text-center text-h3 font-bold text-neutral-900">
      {{ statement_section.title }}
    </h2>

    <!-- Columns -->
    <div class="mx-auto mt-12 grid max-w-5xl gap-12 md:mt-16 md:grid-cols-2 md:gap-16">
      <article v-for="block in statement_section.of_statement" :key="block.title">
        <h3 class="text-h5 font-bold text-neutral-900">
          {{ block.title }}
        </h3>

        <div class="mt-8 max-w-md space-y-6 text-p1">
          <BlocksRenderer :blocks="block.description"/>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Statement } from '~/types/statement'

const props = defineProps<{
  statement_section: Statement
}>()
</script>