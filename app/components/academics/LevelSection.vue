<template>
    <section :id="level.slug" class="scroll-mt-40">
        <UContainer class="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div
                class="aspect-4/3 overflow-hidden rounded-2xl shadow-lg"
                :class="reverse ? 'lg:order-2' : ''"
            >
                <NuxtImg
                    :src="imageUrl(level.hero_image, level.slug)"
                    width="900"
                    height="675"
                    fit="cover"
                    loading="lazy"
                    :alt="level.name"
                    class="h-full w-full object-cover"
                />
            </div>

            <div>
                <h2 class="text-h3 font-bold text-neutral-900">
                    {{ level.name }}
                </h2>

                <p class="mt-2 text-h6 text-blue-700">{{ level.tagline }}</p>

                <p class="mt-5 max-w-prose text-p1 text-neutral-700">{{ level.intro }}</p>

                <!-- Three highlights here; the level page lists them all -->
                <ul v-if="level.highlights?.length" class="mt-6 flex flex-wrap gap-2">
                    <li
                        v-for="item in level.highlights.slice(0, 3)"
                        :key="item.id"
                        class="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-small text-neutral-700 ring-1 ring-neutral-200"
                    >
                        <UIcon name="i-lucide-check" class="size-4 text-blue-700" aria-hidden="true" />
                        {{ item.text }}
                    </li>
                </ul>

                <UButton
                    :to="`/academics/${level.slug}`"
                    color="primary"
                    variant="solid"
                    size="lg"
                    trailing-icon="i-lucide-arrow-right"
                    class="mt-8"
                >
                    Explore {{ level.unit_label }}
                </UButton>
            </div>
        </UContainer>
    </section>
</template>

<script setup lang="ts">
import type { AcademicLevel } from '~/types/academics'

defineProps<{
    level: AcademicLevel
    reverse?: boolean
}>()

const { imageUrl } = useAcademics()
</script>
