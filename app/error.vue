<!-- ~/error.vue : Nuxt error page, driven by Strapi "maintenance-page" single type -->
<script setup lang="ts">

import type {MaintenancePageData, ErrorItem} from '~/types/error'
// Nuxt automatically passes the error object as a prop
const props = defineProps({
  error: Object,
})

// Clear the error and redirect safely
const handleError = () => clearError({ redirect: '/' })

const DEFAULT_ILLUSTRATION = '/images/undraw_plug-in_hy0z.svg'
const DEFAULT_BACKGROUND = '/images/jpc-student.jpg'

// Defaults come from the server error
const statusCode = computed(() => props.error?.statusCode ?? 500)
const statusMessage = computed(() => props.error?.message || props.error?.statusMessage || '')

useHead({
  title: computed(() => `${statusCode.value} | ${statusMessage.value || 'Error'}`),
  meta: [{ name: 'robots', content: 'noindex' }],
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&display=swap',
    },
  ],
})

// ---- Strapi data (a CMS failure must never break the error page) ----
const { findSingle } = useStrapiApi()

const pageData = ref<MaintenancePageData | null>(null)
try {
  const { data: raw } = await findSingle<{ data: MaintenancePageData }>('maintenance-page', {
    populate: {
      background: { populate: '*' },
      error: { populate: '*' },
      links: { populate: '*' },
    },
  })
  const value: any = raw?.value ?? raw
  pageData.value = value?.data ?? value ?? null
} catch {
  pageData.value = null
}

// CMS entry matching the server's error code
const matchedError = computed<ErrorItem | undefined>(() =>
  pageData.value?.error?.find((e) => String(e.code) === String(statusCode.value))
)

// Code + description: CMS values if matched, otherwise the server's
const displayCode = computed(() => matchedError.value?.code ?? String(statusCode.value))
const displayTitle = computed(() => matchedError.value?.title ?? statusMessage.value)

const illustrationUrl = computed(() => matchedError.value?.illustration?.url || DEFAULT_ILLUSTRATION)
const illustrationAlt = computed(
  () => matchedError.value?.illustration?.alternativeText || `Illustration for error ${displayCode.value}`
)

const backgroundUrl = computed(() => pageData.value?.background?.url || DEFAULT_BACKGROUND)

// Button: CMS-controlled when matched; default "Go back" (clears error, goes home) otherwise
const button = computed(() => {
  const m = matchedError.value
  if (!m) return { visible: true, text: 'Go back', href: null as string | null, external: false }
  return {
    visible: !!m.button_is_visible,
    text: m.button?.text || 'Go back',
    href: m.button?.href || null,
    external: !!m.button?.is_external,
  }
})

const socials = computed(() => {
  const l = pageData.value?.links
  return [
    { name: 'Facebook', href: l?.facebook || 'https://facebook.com/your-page', bg: 'bg-[#1877f2]', icon: 'facebook' },
    { name: 'Messenger', href: l?.messenger || 'https://m.me/your-page', bg: 'bg-[#1d9bf0]', icon: 'messenger' },
    { name: 'YouTube', href: l?.youtube || 'https://youtube.com/@your-channel', bg: 'bg-[#e8112d]', icon: 'youtube' },
  ]
})

const btnClass =
  'mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#2b2b33] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4a4a52] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b2b33] focus-visible:ring-offset-2'
</script>

<template>
  <main class="flex min-h-screen flex-col bg-white font-['Poppins',system-ui,sans-serif] text-[#2b2b33]">
    <!-- Hero banner -->
    <header class="relative h-40 sm:h-100 overflow-hidden">
      <img
        class="h-full w-full object-cover object-[center_30%]"
        :src="backgroundUrl"
        :alt="pageData?.background?.alternativeText || ''"
      />
      <div class="absolute inset-0 bg-linear-to-t from-black/80 to-transparent"></div>
    </header>

    <UContainer>
      <!-- Message -->
      <section class="bg-[#f0f2f1] py-14">
        <div
          class="mx-auto flex w-full max-w-[1100px] flex-col items-start justify-between gap-8 px-6 sm:flex-row sm:items-center"
        >
          <div>
            <h1 class="m-0 text-[100px] font-bold leading-none tracking-wide sm:text-[128px]">
              {{ displayCode }}
            </h1>
            <p
              v-if="displayTitle"
              class="mt-3 whitespace-pre-line text-h2 font-bold leading-tight text-[#4a4a52]"
            >
              {{ displayTitle }}
            </p>

            <template v-if="button.visible">
              <!-- External link from CMS -->
              <a
                v-if="button.href && button.external"
                :href="button.href"
                target="_blank"
                rel="noopener noreferrer"
                :class="btnClass"
              >
                {{ button.text }}
              </a>

              <!-- Internal link from CMS (clears the error, then navigates) -->
              <button
                v-else-if="button.href"
                type="button"
                :class="btnClass"
                @click="clearError({ redirect: button.href })"
              >
                {{ button.text }}
              </button>

              <!-- Default: clear error and go home -->
              <button v-else type="button" :class="btnClass" @click="handleError">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                {{ button.text }}
              </button>
            </template>
          </div>

          <img
            class="h-auto w-full sm:w-[48%] sm:max-w-[420px]"
            :src="illustrationUrl"
            :alt="illustrationAlt"
          />
        </div>
      </section>

      <!-- Footer / socials -->
      <footer class="flex-1 py-10">
        <div class="mx-auto w-full max-w-[1100px] px-6">
          <p class="mb-3 text-[10px] font-semibold">In the meantime, find us on</p>
          <ul class="m-0 flex list-none gap-2 p-0">
            <li v-for="s in socials" :key="s.name">
              <a
                :href="s.href"
                :aria-label="s.name"
                target="_blank"
                rel="noopener noreferrer"
                :class="[s.bg, 'grid h-[30px] w-[30px] place-items-center rounded-full transition-transform duration-150 hover:-translate-y-0.5']"
              >
                <svg v-if="s.icon === 'facebook'" class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="#fff">
                  <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z" />
                </svg>
                <svg v-else-if="s.icon === 'messenger'" class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="#fff">
                  <path d="M12 3C7 3 3 6.8 3 11.5c0 2.6 1.2 4.9 3.2 6.4V21l3-1.7c.9.2 1.8.4 2.8.4 5 0 9-3.8 9-8.5S17 3 12 3zm1 11.4-2.3-2.4-4.5 2.4 5-5.3 2.3 2.4 4.4-2.4-4.9 5.3z" />
                </svg>
                <svg v-else class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="#fff">
                  <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </UContainer>
  </main>
</template>