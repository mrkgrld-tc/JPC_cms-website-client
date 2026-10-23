<template>
    <!-- #apply: the header's "Start your application" button scrolls here, to the first group -->
    <UContainer as="section" id="apply" aria-label="Forms" class="scroll-mt-24">
        <div class="flex flex-col gap-12 border-t border-default pt-14 md:pt-20">
            <div v-for="group in groups" :key="group.id" role="group" :aria-labelledby="`form-group-${group.id}`">
                <h2 :id="`form-group-${group.id}`" class="text-h4 font-bold tracking-tight text-neutral-900">
                    {{ group.heading }}
                </h2>
                <p v-if="group.description" class="mt-2 max-w-prose text-p1 text-neutral-600">
                    {{ group.description }}
                </p>

                <ul class="mt-5 grid gap-x-8 md:grid-cols-3">
                    <li v-for="form in group.forms" :key="form.id" class="border-t border-default">
                        <StudentFormRow :form="form" />
                    </li>
                </ul>
            </div>
        </div>
    </UContainer>
</template>

<script lang="ts" setup>
import type { StudentFormGroup } from '~/types/student'

defineProps<{
    groups: StudentFormGroup[]
}>()
</script>
