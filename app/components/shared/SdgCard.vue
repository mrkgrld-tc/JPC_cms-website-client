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
    class="sdg-card relative overflow-hidden flex flex-col justify-between aspect-1/1.5 p-4 text-white"
    :style="{ backgroundColor: color }"
  >
    <!-- Background icon -->
    <UIcon
      :name="iconName"
      class="pointer-events-none absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 size-64 opacity-10"
      aria-hidden="true"
    />

    <!-- Content (relative so it stacks above the background icon) -->
    <span class="relative z-10 text-h6 font-extrabold leading-none">
      {{ number }} {{title  }}
    </span>

    <div class="relative z-10 flex flex-col items-start gap-2">
      <p class="text-p1 sm:text-sm font-bold uppercase leading-tight">
        {{  description }}
      </p>
      <UIcon :name="iconName" class="size-20" />
    </div>
  </div>
</template>