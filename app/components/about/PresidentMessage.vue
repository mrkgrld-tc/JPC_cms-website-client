<template>
  <div class="bg-neutral-100">
  <section
  id="test"
    class="relative overflow-hidden bg-gradient-to-b from-blue-700 via-blue-900 to-blue-950 text-white
           [clip-path:polygon(0_6%,100%_0,100%_100%,0_100%)]
           md:[clip-path:polygon(0_12%,100%_0,100%_100%,0_100%)]"
  >
    <div
      class="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-28 md:grid-cols-[1fr_auto] md:gap-16 md:pt-36 lg:px-12"
    >
      <div class="order-2 md:order-1 md:ml-auto md:max-w-md">
        <svg
          class="h-9 w-9 text-white"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M9.6 4C5.4 5.6 3 9 3 13.4V20h7.2v-7.2H6.6c0-2.4 1.2-4.2 3.6-5.4L9.6 4Zm10.2 0c-4.2 1.6-6.6 5-6.6 9.4V20h7.2v-7.2h-3.6c0-2.4 1.2-4.2 3.6-5.4L19.8 4Z"
          />
        </svg>

        <blockquote class="mt-4 text-right text-link text-blue-50">
          {{ message_section?.message }}
        </blockquote>

        <div class="mt-8 text-right">
          <p class="text-h4 font-bold">{{ message_section?.author }}</p>
          <p class="mt-1 text-p1 font-semibold">{{ message_section?.role }}</p>
          <template v-for="item of message_section?.primary_cta">
            <NuxtLink
              :to="item?.href"
              class="mt-8 inline-flex items-center gap-2 rounded-md bg-neutral-100 px-5 py-2.5 text-link
                      font-medium text-neutral-900 transition hover:bg-white focus-visible:outline
                      focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {{ item?.text }}
              <svg
                class="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </NuxtLink>
          </template>
        </div>
      </div>

      <div class="order-1 md:order-2">
        <NuxtImg
          :src="image.graphic.url"
          :alt="image.graphic?.alternativeText"
          class="mx-auto w-full max-w-xs rounded-lg bg-black object-cover shadow-2xl
                 md:w-[380px] md:max-w-none"
          loading="lazy"
        />
      </div>
    </div>
  </section>
  </div>
</template>

<script setup lang="ts">
import type { Message } from '~/types/message'

const props = defineProps<{
  message_section: Message
}>()

const image = props.message_section?.image
</script>