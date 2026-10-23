<template>
    <nav
        aria-label="Academic levels"
        class="sticky top-(--ui-header-height) z-20 border-b border-default bg-white/90 backdrop-blur"
    >
        <UContainer class="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <!-- Same pills as the Students topic strip: the current level outlined in blue, the rest plain grey text -->
            <a
                v-for="level in levels"
                :key="level.slug"
                :href="`#${level.slug}`"
                :aria-current="active === level.slug ? 'location' : undefined"
                class="shrink-0 rounded-full border border-transparent px-4 py-2 text-link whitespace-nowrap text-neutral-600
                       transition-colors hover:text-primary-500
                       aria-[current=location]:border-primary-500 aria-[current=location]:text-primary-500"
            >
                {{ level.short_name }}
            </a>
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
