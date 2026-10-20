<template>
    <!-- Same framing as the program detail page: image is never cropped, a blurred copy fills the gaps -->
    <div class="relative w-full aspect-video md:aspect-[21/9] shrink-0 overflow-hidden rounded-xl bg-gray-100">
        <NuxtImg
            :src="src"
            width="60"
            height="60"
            fit="cover"
            alt=""
            aria-hidden="true"
            loading="lazy"
            class="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl saturate-150"
        />
        <NuxtImg
            :src="src"
            width="1600"
            height="686"
            fit="inside"
            class="relative w-full h-full object-contain"
            :alt="alt"
        />
    </div>
</template>

<script lang="ts" setup>
defineProps<{
    src: string
    alt: string
}>()
</script>
