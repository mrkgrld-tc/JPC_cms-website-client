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
          <svg class="h-9 w-9 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M9.6 4C5.4 5.6 3 9 3 13.4V20h7.2v-7.2H6.6c0-2.4 1.2-4.2 3.6-5.4L9.6 4Zm10.2 0c-4.2 1.6-6.6 5-6.6 9.4V20h7.2v-7.2h-3.6c0-2.4 1.2-4.2 3.6-5.4L19.8 4Z"
            />
          </svg>

          <blockquote class="mt-4 line-clamp-6 text-right text-link text-blue-50">
            {{ message_section?.message }}
          </blockquote>

          <div class="mt-8 text-right">
            <p class="text-h4 font-bold">{{ message_section?.author }}</p>
            <p class="mt-1 text-p1 font-semibold">{{ message_section?.role }}</p>

            <UButton
              variant="solid"
              size="lg"
              trailing-icon="i-lucide-arrow-right"
              class="mt-8 bg-neutral-100 text-neutral-900 hover:bg-white"
              @click="isOpen = true"
            >
              {{ ctaText }}
            </UButton>
          </div>
        </div>

        <div v-if="photo" class="order-1 md:order-2">
          <NuxtImg
            :src="photo.url"
            :alt="photo.alternativeText ?? ''"
            class="mx-auto w-full max-w-xs rounded-lg bg-black object-cover shadow-2xl
                   md:w-[380px] md:max-w-none"
            loading="lazy"
          />
        </div>
      </div>
    </section>

    <!-- Full message modal -->
    <UModal
      v-model:open="isOpen"
      :title="message_section?.author"
      :description="message_section?.role"
      :ui="{
        content: 'w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-none bg-custom-primary-100 shadow-2xl ring-0'
      }"
    >
      <template #content>
        <!-- Close button -->
       <button
        type="button"
        aria-label="Close"
        class="absolute right-4 top-4 z-10 text-white/80 transition-colors hover:text-white "
        @click="isOpen = false"
      >
        <UIcon name="i-lucide-x" class="size-7" />
      </button>
        <!-- Header: gradient + circular photo + name/role -->
        <header
          class="bg-gradient-to-b from-blue-700 via-blue-900 to-blue-950 px-6 pb-16 pt-14 text-white sm:px-12 md:pb-24 md:pt-16"
        >
          <div class="flex flex-col items-center gap-6 sm:flex-row sm:gap-10">
            <NuxtImg
              v-if="photo"
              :src="photo.url"
              :alt="photo.alternativeText ?? ''"
              class="size-40 shrink-0 rounded-full object-cover shadow-[0_0_40px_rgba(0,0,0,0.35)] md:size-56"
            />

            <div class="text-center sm:text-left">
              <h2 class="font-serif text-h3 font-semibold leading-tight">
                {{ message_section?.author }}
              </h2>
              <p class="mt-2 text-link font-semibold uppercase tracking-[0.2em]">
                {{ message_section?.role }}
              </p>
            </div>
          </div>
        </header>

        <!-- Body: full message as paragraphs -->
        <div class="space-y-6 px-6 py-10 text-p1 text-custom-primary-900 sm:px-12">
          Lorem ipsum dolor sit amet consectetur adipiscing elit. Dolorum do est eos praesentium dolorum ex eligendi harum consequat est. Ducimus placeat provident voluptas eiusmod ad esse nam imperdiet aliquip. Enim reprehenderit reprehenderit occaecat molestias nam laborum proident excepteur minus in fuga.
          <br><br>
          Distinctio similique lorem assumenda cum enim nisi et ad sunt. Minim repellendus deleniti labore in molestias voluptas et minus cum quas aut. Qui animi deleniti do pariatur magna.
          <br><br>
          Blanditiis quidem ea libero sit facilis. Sit quas dolores praesentium facilis sed velit cupiditate blanditiis quo ullamco. Nam ut distinctio dolore animi dolore occaecat odio nam et et. Lorem sint excepteur amet minim quidem eum voluptate consequatur et distinctio.
          <br><br>
          Deleniti minus occaecat sunt cumque quos enim qui. Cupidatat fugiat sint dolorum nostrud autem nobis sunt. Soluta imperdiet fuga dolor exercitation sed odio expedita facere et.
        </div>
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import type { Message } from '~/types/message'

const props = defineProps<{
  message_section: Message
}>()

const isOpen = ref(false)

const photo = computed(() => props.message_section?.image?.graphic)

const ctaText = computed(
  () => props.message_section?.primary_cta?.[0]?.text ?? 'Read full message'
)
 
</script>