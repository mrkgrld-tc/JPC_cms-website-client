<template>
    <!-- Read like a handbook: a topic index on the left that follows the reader, the topics on the right -->
    <div class="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16">
        <!-- Below lg: a strip that sticks under the header. lg and up: a side index -->
        <nav
            aria-label="Alumni topics"
            class="sticky top-(--ui-header-height) z-20 -mx-4 border-b border-default bg-white/90 py-3 backdrop-blur sm:-mx-6
                   lg:top-32 lg:mx-0 lg:self-start lg:border-0 lg:bg-transparent lg:py-0 lg:backdrop-blur-none"
        >
            <ul class="flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:px-6 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
                <li v-for="section in sections" :key="section.key" class="shrink-0">
                    <a
                        :href="`#${section.key}`"
                        :aria-current="active === section.key ? 'location' : undefined"
                        class="block rounded-full border border-default px-4 py-2 text-link whitespace-nowrap text-neutral-700
                               transition-colors hover:text-primary-500
                               aria-[current=location]:border-primary-500 aria-[current=location]:text-primary-500
                               lg:rounded-none lg:border-0 lg:border-l-2 lg:py-2.5 lg:pl-4 lg:text-p1
                               lg:aria-[current=location]:font-semibold"
                    >
                        {{ section.label }}
                    </a>
                </li>

                <!-- Extra index entries that jump to something outside the topic list (e.g. the announcements block further down) -->
                <li v-for="link in links" :key="link.href" class="shrink-0">
                    <a
                        :href="link.href"
                        class="block rounded-full border border-default px-4 py-2 text-link whitespace-nowrap text-neutral-700
                               transition-colors hover:text-primary-500
                               lg:rounded-none lg:border-0 lg:border-l-2 lg:py-2.5 lg:pl-4 lg:text-p1"
                    >
                        {{ link.label }}
                    </a>
                </li>
            </ul>
        </nav>

        <div class="flex flex-col divide-y divide-default">
            <section
                v-for="section in sections"
                :id="section.key"
                :key="section.key"
                ref="sectionEls"
                :aria-labelledby="`${section.key}-heading`"
                class="scroll-mt-44 py-10 first:pt-0 last:pb-0 lg:scroll-mt-32 md:py-14"
            >
                <h2 :id="`${section.key}-heading`" class="text-h3 font-bold tracking-tight text-neutral-900">
                    {{ section.title }}
                </h2>

                <BlocksRenderer
                    v-if="section.content?.length"
                    :blocks="section.content"
                    class="mt-4 max-w-prose text-p1 text-neutral-700"
                />
                <p v-else class="mt-4 text-p1 text-neutral-400">No content yet.</p>
            </section>
        </div>
    </div>
</template>

<script lang="ts" setup>
import type { AlumniSection } from '~/types/alumni'

const props = withDefaults(defineProps<{
    sections: AlumniSection[]
    /** Optional extra index entries, e.g. { label: 'Alumni Announcements', href: '#alumni-announcements' } */
    links?: { label: string, href: string }[]
}>(), {
    links: () => [],
})

// The index marks the topic currently in the middle of the screen
const active = ref(props.sections[0]?.key ?? '')
const sectionEls = ref<HTMLElement[]>([])
let observer: IntersectionObserver | undefined

onMounted(() => {
    observer = new IntersectionObserver((entries) => {
        const visible = entries.find(e => e.isIntersecting)
        if (visible) active.value = visible.target.id
    }, { rootMargin: '-40% 0px -55% 0px' })
    sectionEls.value.forEach(el => observer!.observe(el))
})

onUnmounted(() => observer?.disconnect())
</script>