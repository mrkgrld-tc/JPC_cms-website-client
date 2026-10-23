<template>
    <!-- Read like a handbook: a topic index on the left that follows the reader, the topics on the right -->
    <div class="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16">
        <!-- Below lg: a strip that sticks under the header, like the Academics level bar. lg and up: a side index -->
        <nav
            aria-label="Topics"
            class="sticky top-(--ui-header-height) z-20 -mx-4 border-b border-default bg-white/90 py-3 backdrop-blur sm:-mx-6
                   lg:top-32 lg:mx-0 lg:self-start lg:border-0 lg:bg-transparent lg:py-0 lg:backdrop-blur-none"
        >
            <ul class="flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:px-6 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
                <li v-for="section in sections" :key="section.id" class="shrink-0">
                    <a
                        :href="`#${anchor(section.title)}`"
                        :aria-current="active === anchor(section.title) ? 'location' : undefined"
                        class="block rounded-full border border-default px-4 py-2 text-link whitespace-nowrap text-neutral-700
                               transition-colors hover:text-primary-500
                               aria-[current=location]:border-primary-500 aria-[current=location]:text-primary-500
                               lg:rounded-none lg:border-0 lg:border-l-2 lg:py-2.5 lg:pl-4 lg:text-p1
                               lg:aria-[current=location]:font-semibold"
                    >
                        {{ section.title }}
                    </a>
                </li>
            </ul>
        </nav>

        <div class="flex flex-col divide-y divide-default">
            <section
                v-for="section in sections"
                :id="anchor(section.title)"
                :key="section.id"
                ref="sectionEls"
                :aria-labelledby="`${anchor(section.title)}-heading`"
                class="grid scroll-mt-44 grid-cols-[minmax(0,1fr)] lg:scroll-mt-32 gap-6 py-10 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,1fr)_17rem] md:gap-10 md:py-14"
            >
                <div :class="{ 'md:col-span-2': !imageSrc(section) }">
                    <h2 :id="`${anchor(section.title)}-heading`" class="text-h3 font-bold tracking-tight text-neutral-900">
                        {{ section.title }}
                    </h2>

                    <BlocksRenderer :blocks="section.description" class="mt-4 max-w-prose text-p1 text-neutral-700" />

                    <UButton
                        v-if="section.cta?.href"
                        :to="section.cta.href"
                        :target="section.cta.is_external ? '_blank' : undefined"
                        :rel="section.cta.is_external ? 'noopener noreferrer' : undefined"
                        variant="link"
                        size="lg"
                        :trailing-icon="section.cta.is_external ? 'i-lucide-external-link' : undefined"
                        class="mt-4 px-0 text-primary-500"
                    >
                        {{ section.cta.text }}
                    </UButton>
                </div>

                <div v-if="imageSrc(section)" class="aspect-[4/3] overflow-hidden rounded-xl bg-elevated md:mt-2">
                    <NuxtImg
                        :src="imageSrc(section)!"
                        width="680"
                        height="510"
                        fit="cover"
                        loading="lazy"
                        class="size-full object-cover"
                        alt=""
                    />
                </div>
            </section>
        </div>
    </div>
</template>

<script lang="ts" setup>
import type { StudentSection } from '~/types/student'

const props = defineProps<{
    sections: StudentSection[]
}>()

const { mediaUrl } = useStrapiMedia()

function imageSrc(section: StudentSection) {
    return mediaUrl(section.image?.url)
}

// "Health & Services" → "health-services", so /students#health-services links straight to it
function anchor(title: string) {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

// The index marks the topic currently in the middle of the screen
const active = ref(props.sections[0] ? anchor(props.sections[0].title) : '')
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
