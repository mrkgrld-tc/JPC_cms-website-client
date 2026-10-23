<template>
    <!-- Same look as the Student Portal banner, minus the container: the Research page has one -->
    <section
        aria-labelledby="portal-heading"
        class="mb-12 rounded-2xl bg-gradient-to-r from-[#0a1a8c] to-[#0a2ac4]
               px-6 py-8 text-white sm:px-8 md:px-[34px] md:py-10"
    >
        <div class="flex items-center gap-3">
            <UIcon name="i-lucide-lock-keyhole" class="size-5 shrink-0" aria-hidden="true" />
            <h2 id="portal-heading" class="text-h6 font-semibold">{{ title }}</h2>
        </div>

        <p class="mt-4 max-w-3xl text-p1 text-white/90">
            {{ description }}
        </p>

        <UButton
            :to="cta.href"
            :target="cta.is_external ? '_blank' : undefined"
            :rel="cta.is_external ? 'noopener noreferrer' : undefined"
            variant="outline"
            trailing-icon="i-lucide-arrow-right"
            class="mt-6 rounded-md px-5 py-2.5 text-link text-white ring-white/80
                   hover:bg-white/10 focus-visible:outline-white"
        >
            {{ cta.text }}
        </UButton>
    </section>
</template>

<script setup lang="ts">
import type { Cta } from '~/types/student'

defineProps<{
    title: string
    description: string
    cta: Cta
}>()
</script>
