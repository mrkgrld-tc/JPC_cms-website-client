<template>
    <div class="relative w-full aspect-1/1 overflow-hidden">
        <!-- blurred backdrop: same image, tiny and stretched -->
        <NuxtImg
            :src="imageSrc"
            width="60"
            height="40"
            fit="cover"
            alt=""
            aria-hidden="true"
            loading="lazy"
            class="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl saturate-150"
        />

        <!-- foreground: fully visible, never cropped -->
        <NuxtImg
            :src="imageSrc"
            width="600"
            height="338"
            fit="inside"
            class="relative w-full h-full object-contain transition-transform group-hover:scale-105"
            :alt="'profile.title'"
        />
    </div>
</template>

<script lang="ts" setup>
import type { BoardMember } from '~/types/boardMember';

const props = defineProps<{
    profile: BoardMember
}>()

const { mediaUrl } = useStrapiMedia()

const imageSrc = computed(
    () => mediaUrl(props.profile.image?.url) ?? `https://picsum.photos/600/338?random=${props.profile.id}`
)
</script>
