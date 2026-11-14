<template>
  <UHeader
    v-model:open="menuOpen"
    :ui="{
      root: 'bg-primary-900 border-white/10',
      toggle: 'text-white hover:bg-white/10 hover:text-white',
      content: 'bg-primary-900 divide-white/10',
      right: 'lg:pr-12',
    }"
  >
    <template #left>
      <NuxtLink to="/" class="flex items-center gap-3">
        <img
          v-if="logoUrl"
          :src="logoUrl"
          :alt="schoolName"
          class="h-15 w-auto"
        />
        <span v-if="logoUrl" class="h-8 w-px bg-white/25" />
        <p class="text-h6 uppercase font-semibold text-white">
          {{ schoolName }}
        </p>
      </NuxtLink>
    </template>

    <template #right>
      <UNavigationMenu
        variant="link"
        :items="items"
        class="hidden lg:flex"
        :ui="{
          list: 'gap-6',
          link: [
            'relative text-white/65 hover:text-white data-[active]:text-white transition-colors',
            'after:absolute after:-bottom-2 after:inset-x-2.5 after:h-px after:rounded-full',
            'after:bg-white after:opacity-0 after:transition-opacity data-[active]:after:opacity-100'
          ],
          linkLabel: 'font-semibold text-sm'
        }"
      />
    </template>

    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        class="-mx-2.5"
        :ui="{
          link: 'px-2.5 py-3 text-base text-white/70 hover:text-white data-[active]:text-white data-[active]:before:bg-white/10',
          linkLabel: 'font-medium'
        }"
      />

      <div v-if="schoolAddress" class="mt-6 border-t border-white/10 px-2.5 pt-4">
        <p class="text-link text-white/50">{{ schoolAddress }}</p>
      </div>
    </template>
  </UHeader>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const menuOpen = ref(false)

interface NavItem {
  id: number
  text: string
  href: string
  is_external: string
}

interface HeaderData {
  id: number
  navigations: NavItem[]
}

interface SchoolLogo {
  id: string
  name: string
  url: string
}

interface SiteSettingsData {
  id: number
  school_name: string
  school_address: string
  school_logo: SchoolLogo
}

const { findSingle } = useStrapiApi()
const { mediaUrl } = useStrapiMedia()

const { data } = await findSingle<{ data: HeaderData }>(
  'header',
  { populate: '*' }
)

const { data: siteSettings } = await findSingle<{ data: SiteSettingsData }>(
  'site-setting',
  { populate: '*' }
)

const navItems = computed(() => data.value?.data?.navigations ?? [])
const route = useRoute()

const items = computed<NavigationMenuItem[]>(() =>
  navItems.value.map(navitem => ({
    label: navitem.text,
    to: navitem.href,
    target: (navitem.is_external) ? '_blank' : undefined,
    active: route.path.startsWith(navitem.href)
  }))
)

const schoolName = computed(() => siteSettings.value?.data?.school_name ?? '')
const schoolAddress = computed(() => siteSettings.value?.data?.school_address ?? '')
const logoUrl = computed(() => mediaUrl(siteSettings.value?.data?.school_logo?.url))

watch(() => route.fullPath, () => {
  menuOpen.value = false
})
</script>
