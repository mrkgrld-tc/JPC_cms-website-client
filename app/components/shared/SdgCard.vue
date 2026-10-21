<script setup lang="ts">
const props = defineProps<{
  number: number
  title: string
  icon: string
  color: string
  description: string
}>()

const iconName = computed(() =>
  props.icon.includes(':') || props.icon.startsWith('i-') ? props.icon : `lucide:${props.icon}`
)
</script>

<template>
  <div
    class="sdg-card relative overflow-hidden flex flex-col gap-2 aspect-1/1.5 p-4 text-white"
    :style="{ backgroundColor: color }"
  >
    <UIcon
      :name="iconName"
      class="pointer-events-none absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 size-64 opacity-10"
      aria-hidden="true"
    />

    <span class="relative z-10 shrink-0 text-h6 font-extrabold leading-none">
      {{ number }} {{ title }}
    </span>

    <!-- Takes all remaining space, scrolls only if text is taller than it -->
    <p class="relative z-10 flex-1 min-h-0 overflow-y-auto break-words text-p1 sm:text-sm font-bold uppercase leading-tight">
      {{ description }}
    </p>

    <UIcon :name="iconName" class="relative z-10 size-20 shrink-0" />
  </div>
</template>