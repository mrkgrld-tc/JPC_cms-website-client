<template>
    <div class="flex items-center gap-3">
        <span class="text-link font-semibold">{{ label }}</span>

        <UButton
            :to="facebookUrl"
            target="_blank"
            icon="i-simple-icons-facebook"
            color="neutral"
            variant="outline"
            class="rounded-full"
            aria-label="Share on Facebook"
        />
        <UButton
            v-if="canShare"
            icon="i-lucide-message-circle"
            color="neutral"
            variant="outline"
            class="rounded-full"
            aria-label="Share via apps"
            @click="nativeShare"
        />
        <UButton
            icon="i-lucide-link"
            color="neutral"
            variant="outline"
            class="rounded-full"
            aria-label="Copy link"
            @click="copyLink"
        />
    </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
    url: string
    title: string
    label: string
}>()

const toast = useToast()

const facebookUrl = computed(
    () => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(props.url)}`
)

// navigator.share only exists in the browser, so check after mount to avoid hydration mismatch
const canShare = ref(false)
onMounted(() => {
    canShare.value = 'share' in navigator
})

async function nativeShare() {
    try {
        await navigator.share({ title: props.title, url: props.url })
    } catch (e) {
        // User closed the share sheet
        if ((e as Error).name !== 'AbortError') throw e
    }
}

async function copyLink() {
    try {
        await navigator.clipboard.writeText(props.url)
        toast.add({ title: 'Link copied', icon: 'i-lucide-check' })
    } catch {
        toast.add({ title: 'Could not copy link', color: 'error' })
    }
}
</script>
