<template>
    <div class="group flex items-start gap-3 m-2">
        <!-- Photo -->
        <div class="relative w-20 sm:w-24 shrink-0 aspect-square overflow-hidden bg-gray-100 rounded-lg">
            <!-- blurred backdrop: same image, tiny and stretched -->
            <NuxtImg
                :src="imageSrc"
                width="60"
                height="60"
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
                height="600"
                fit="inside"
                loading="lazy"
                class="relative w-full h-full object-contain transition-transform group-hover:scale-105"
                :alt="profile.name"
            />
        </div>

        <!-- Details -->
        <div class="min-w-0 text-link leading-snug">
            <p class="font-semibold text-gray-900">
                {{ profile.name }}
            </p>
            <p v-if="profile.position" class="italic text-gray-600">
                {{ profile.position }}
            </p>
            <p v-if="profile.department" class="italic text-gray-600">
                {{ profile.department }}
            </p>
        </div>
    </div>
</template>

<script lang="ts" setup>
import type { BoardMember } from '~/types/boardMember';

const props = defineProps<{
    profile: BoardMember
}>()

const { mediaUrl } = useStrapiMedia()

const imageSrc = computed(
    () => mediaUrl(props.profile.image?.url) ?? `https://picsum.photos/600/600?random=${props.profile.id}`
)
</script>