<template>
    <div class="flex flex-col">
        <div class="w-full aspect-square overflow-hidden">
            <NuxtImg
                :src="img"
                width="600"
                height="600"
                fit="cover"
                class="w-full h-full object-cover"
                :alt="title"
                provider="strapi"
                :modifiers="{ breakpoint: 'small' }"
            />
        </div>
        <div class="flex flex-col gap-1 p-2">
            <div>
                <p class="text-xl font-semibold">{{ title }}</p>
                <p class="text-sm text-neutral-500 opacity-70 mt-2">{{ subtitle }}</p>
            </div>

            <div>
                <p
                    ref="detailRef"
                    class="transition-all duration-300"
                    :class="expanded ? '' : 'line-clamp-3'"
                >
                    {{ detail }}
                </p>
                <button
                    v-if="isOverflowing || expanded"
                    type="button"
                    class="text-sm font-medium text-primary hover:underline mt-1"
                    @click="expanded = !expanded"
                >
                    {{ expanded ? 'Show less' : 'Read more' }}
                </button>
            </div>

            <div class="my-4">
                <UButton
                    size="lg"
                    class="shrink"
                    icon="i-lucide-move-right"
                    :to="url"
                >
                    Read more
                </UButton>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
    img: string
    title: string
    subtitle?: string
    detail: string
    url: string
}>()

const detailRef = ref<HTMLElement | null>(null)
const expanded = ref(false)
const isOverflowing = ref(false)

function checkOverflow() {
    const el = detailRef.value
    if (!el) return
    // Only meaningful while clamped (not expanded); compare scrollHeight vs clientHeight
    isOverflowing.value = el.scrollHeight > el.clientHeight + 1
}

onMounted(() => {
    nextTick(checkOverflow)
    window.addEventListener('resize', checkOverflow)
})

onUnmounted(() => {
    window.removeEventListener('resize', checkOverflow)
})

// Re-check whenever detail text changes (e.g. loaded async from an API)
watch(() => props.detail, () => nextTick(checkOverflow))
</script>