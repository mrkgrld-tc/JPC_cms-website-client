<template>
    <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="program in programs" :key="program.id" class="flex">
            <!-- With a baseUrl the whole card links to the program page; otherwise it is a plain offering card -->
            <component
                :is="baseUrl ? NuxtLink : 'div'"
                :to="baseUrl ? `${baseUrl}/${program.slug}` : undefined"
                class="group flex w-full flex-col rounded-xl bg-white p-5 ring-1 ring-neutral-200"
                :class="baseUrl ? 'transition-shadow hover:ring-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700' : ''"
            >
                <div class="flex items-start gap-3">
                    <div class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-white">
                        <UIcon name="i-lucide-book-open" class="size-5" aria-hidden="true" />
                    </div>
                    <h3 class="text-h6 font-semibold text-neutral-900" :class="baseUrl ? 'group-hover:underline' : ''">
                        {{ program.name }}
                    </h3>
                </div>

                <p class="mt-3 text-p1 text-neutral-600">{{ program.description }}</p>

                <div v-if="badges(program).length" class="flex flex-wrap gap-2 pt-4">
                    <UBadge
                        v-for="badge in badges(program)"
                        :key="badge"
                        color="neutral"
                        variant="subtle"
                    >
                        {{ badge }}
                    </UBadge>
                </div>

                <span
                    v-if="baseUrl"
                    class="mt-auto pt-5 inline-flex items-center gap-1.5 self-start text-link font-medium text-blue-700"
                    aria-hidden="true"
                >
                    View program
                    <UIcon name="i-lucide-arrow-right" class="size-4" />
                </span>
            </component>
        </li>
    </ul>
</template>

<script setup lang="ts">
import type { AcademicProgram } from '~/types/academics'

defineProps<{
    programs: AcademicProgram[]
    // Path of the unit page, e.g. /academics/college/college-of-computer-science.
    // Leave out to list programs without links to detail pages.
    baseUrl?: string
}>()

const NuxtLink = resolveComponent('NuxtLink')

// Only show fields that actually have a value
const badges = (program: AcademicProgram) =>
    [program.code, program.degree_type, program.duration].filter((v): v is string => !!v)
</script>
