<template>
  <UHeader 
    :ui="{ 
      root: 'bg-blue-700' 
    }"
    v-model:open="menuOpen"
  >
    <template #left>
      <NuxtLink to="/" class="flex items-center gap-2">
        <img
          v-if="logoUrl"
          :src="logoUrl"
          :alt="schoolName"
          class="h-15 w-auto"
        />
        <p
          class="text-h6 uppercase font-semibold"
          :class="menuOpen ? 'text-gray-900 dark:text-white' : 'text-white'"
        >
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
          link: 'text-white/70 hover:text-white data-[active]:text-white',
          linkLabel: 'font-normal text-sm'
        }"
      />
    </template>

    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        class="-mx-2.5"
      />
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
  school_logo: SchoolLogo
}

const config = useRuntimeConfig()

const { data } = await useFetch<{ data: HeaderData }>(
  `${config.public.apiBase}/api/header`,
  { query: { populate: '*' } }
)

const { data: siteSettings } = await useFetch<{ data: SiteSettingsData }>(
  `${config.public.apiBase}/api/site-setting`,
  { query: { populate: '*' } }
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
const logoUrl = computed(() => {
  const path = siteSettings.value?.data?.school_logo?.url
  if (!path) return null
  return `${new URL(config.public.apiBase).origin}${path}`
})

watch(() => route.fullPath, () => {
  menuOpen.value = false
})
</script>