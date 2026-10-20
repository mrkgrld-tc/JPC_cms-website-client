<template>
    <nav
        aria-label="Academic levels"
        class="sticky top-(--ui-header-height) z-20 border-b border-default bg-white/90 backdrop-blur"
    >
        <UContainer class="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <UButton
                v-for="level in levels"
                :key="level.slug"
                :to="`#${level.slug}`"
                :variant="active === level.slug ? 'solid' : 'ghost'"
                :color="active === level.slug ? 'primary' : 'neutral'"
                :aria-current="active === level.slug ? 'location' : undefined"
                class="shrink-0 rounded-full"
            >
                {{ level.short_name }}
            </UButton>
        </UContainer>
    </nav>
</template>

<script setup lang="ts">
import type { AcademicLevel } from '~/types/academics'

const props = defineProps<{
    levels: AcademicLevel[]
}>()

// Highlight the level whose section is currently in the upper part of the viewport
const active = ref<string | null>(null)
let observer: IntersectionObserver | undefined

onMounted(() => {
    observer = new IntersectionObserver(
        entries => {
            for (const entry of entries) {
                if (entry.isIntersecting) active.value = entry.target.id
            }
        },
        { rootMargin: '-35% 0px -60% 0px' }
    )
    for (const level of props.levels) {
        const el = document.getElementById(level.slug)
        if (el) observer.observe(el)
    }
})

onUnmounted(() => observer?.disconnect())
</script>
