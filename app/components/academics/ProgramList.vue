<template>
    <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="item in programs" :key="item.id" class="flex">
            <!-- A program with a baseUrl links to its page; an offering is a plain card -->
            <component
                :is="linkFor(item) ? NuxtLink : 'div'"
                :to="linkFor(item)"
                class="group flex w-full flex-col rounded-xl bg-white p-5 ring-1 ring-neutral-200"
                :class="linkFor(item) ? 'transition-shadow hover:ring-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700' : ''"
            >
                <div class="flex items-start gap-3">
                    <div class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-white">
                        <UIcon name="i-lucide-book-open" class="size-5" aria-hidden="true" />
                    </div>
                    <h3 class="text-h6 font-semibold text-neutral-900" :class="linkFor(item) ? 'group-hover:underline' : ''">
                        {{ item.name }}
                    </h3>
                </div>

                <p v-if="blurb(item)" class="mt-3 text-p1 text-neutral-600">{{ blurb(item) }}</p>

                <div v-if="badges(item).length" class="flex flex-wrap gap-2 pt-4">
                    <UBadge
                        v-for="badge in badges(item)"
                        :key="badge"
                        color="neutral"
                        variant="subtle"
                    >
                        {{ badge }}
                    </UBadge>
                </div>

                <span
                    v-if="linkFor(item)"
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
import type { AcademicProgram, Offering } from '~/types/academics'

const props = defineProps<{
    // Programs (with slugs) or offerings (subjects without a page)
    programs: (AcademicProgram | Offering)[]
    // Path of the unit page, e.g. /academics/college/college-of-computer-science.
    // Leave out to list items without links.
    baseUrl?: string
}>()

const NuxtLink = resolveComponent('NuxtLink')

const isProgram = (item: AcademicProgram | Offering): item is AcademicProgram => 'slug' in item

const linkFor = (item: AcademicProgram | Offering) =>
    props.baseUrl && isProgram(item) ? `${props.baseUrl}/${item.slug}` : undefined

const blurb = (item: AcademicProgram | Offering) =>
    isProgram(item) ? item.summary : item.description

// Only show fields that actually have a value
const badges = (item: AcademicProgram | Offering) =>
    [item.code, isProgram(item) ? item.degree_type : null, item.duration].filter((v): v is string => !!v)
</script>
