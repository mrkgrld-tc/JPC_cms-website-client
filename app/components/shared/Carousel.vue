<template>
    <UCarousel
        ref="carousel"
        v-slot="{ item }"
        loop  
        dots
        arrows 
        :prev="{ size: 'md', class: 'hidden md:inline-flex' }"
        :next="{ size: 'md', class: 'hidden md:inline-flex' }"
        :items="detailedProps.items"
        :ui="{ 
            item: 'basis-1/1 md:basis-1/3',
            dots: 'md:hidden' }"
        class="mt-5  w-full"
        @select="onSelect"
    >      
        <slot :item="item" />
    </UCarousel>

    <!-- <div class="hidden md:flex items-center justify-center gap-1 mt-15">
        <button
            type="button"
            class="size-7 w-15 bg-transparent text-xs font-medium flex items-center justify-center transition hover:bg-info-300 cursor-pointer"
            @click="select(activeIndex === 0 ? items.length - 1 : activeIndex - 1)"
        >
            <UIcon name="i-lucide-chevron-left" class="size-5" />
        </button>

        <button
            v-for="index in visibleIndexes"
            :key="index"
            type="button"
            class="size-7 w-15 text-xs font-medium flex items-center justify-center transition"
            :class="activeIndex === index
                ? 'bg-info-300 text-white'
                : 'bg-accented text-muted hover:bg-info-300'"
            @click="select(index)"
        >
            {{ index + 1 }}
        </button>

        <button
            type="button"
            class="size-7 w-15 bg-transparent text-xs font-medium flex items-center justify-center transition hover:bg-info-300 cursor-pointer"
            @click="select(activeIndex === items.length - 1 ? 0 : activeIndex + 1)" 
        >
            <UIcon name="i-lucide-chevron-right" class="size-5" />
        </button>
    </div> -->
</template>

<script setup lang="ts">
const detailedProps = defineProps(['items'])

const carousel = useTemplateRef('carousel')
const activeIndex = ref(0)

const visibleCount = 4

const visibleIndexes = computed(() => {
    const total = detailedProps.items.length
    if (total <= visibleCount) {
        return detailedProps.items.map((_, i) => i)
    }

    const half = Math.floor(visibleCount / 2)
    let start = activeIndex.value - half
    let end = activeIndex.value + half

    if (start < 0) {
        end += -start
        start = 0
    }
    if (end > total - 1) {
        start -= (end - (total - 1))
        end = total - 1
    }
    start = Math.max(start, 0)

    return Array.from({ length: end - start + 1 }, (_, i) => start + i)
})

function onSelect(index: number) {
    activeIndex.value = index
}

function select(index: number) {
    activeIndex.value = index
    carousel.value?.emblaApi?.scrollTo(index)
}
</script>