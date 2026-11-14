<script setup lang="ts">
defineProps<{
  text: string
}>()
</script>

<template>
  <article class="rounded-lg bg-white p-8 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.15)]">
    <!-- Icon box -->
    <div class="flex h-14 w-14 items-center justify-center rounded-md bg-blue-700 text-white">
      <slot name="icon" />
    </div>

    <!-- Text -->
    <p class="mt-8 text-sm leading-relaxed text-gray-900">
      {{ text }}
    </p>
  </article>
</template>