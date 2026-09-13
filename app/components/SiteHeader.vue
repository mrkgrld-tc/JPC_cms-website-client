<template>
    <header class="sticky top-0 z-50 bg-primary-800">
        <div class="mx-auto max-w-7xl px-4 flex items-center justify-between h-16">
            <!-- Logo + school name -->
            <NuxtLink to="/" class="flex items-center gap-2 shrink-0">
                <img
                v-if="logoUrl"
                :src="logoUrl"
                :alt="schoolName"
                class="h-10 w-auto"
                />
                <p class="text-white text-sm uppercase">{{ schoolName }}</p>
            </NuxtLink>

            <!-- Desktop nav -->
            <nav class="hidden md:flex items-center gap-8">
                <NuxtLink
                    v-for="item in items"
                    :key="item.href"
                    :to="item.href"
                    :target="item.isExternal ? '_blank' : undefined"
                    class="text-sm font-medium transition-colors"
                    :class="item.active ? 'text-white' : 'text-white/70 hover:text-white'"
                    >
                    {{ item.label }}
                </NuxtLink>
            </nav>

            <!-- Mobile toggle -->
            <button
                class="md:hidden text-white p-2"
                aria-label="Toggle menu"
                @click="mobileOpen = !mobileOpen"
            >
                <UIcon :name="mobileOpen ? 'i-lucide-x' : 'i-lucide-menu'" class="size-6" />
            </button>
        </div>

        <!-- Mobile menu -->
        <nav
            v-if="mobileOpen"
            class="md:hidden flex flex-col gap-1 px-4 pb-4 bg-primary-800"
        >
            <NuxtLink
                v-for="item in items"
                :key="item.href"
                :to="item.href"
                :target="item.isExternal ? '_blank' : undefined"
                class="py-2 text-sm font-medium"
                :class="item.active ? 'text-white' : 'text-white/70'"
                @click="mobileOpen = false"
            >
                {{ item.label }}
            </NuxtLink>
        </nav>
    </header>
</template>

<script setup lang="ts">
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

const items = computed(() =>
  navItems.value.map(navitem => ({
    label: navitem.text,
    href: navitem.href,
    isExternal: navitem.is_external === 'True',
    active: route.path.startsWith(navitem.href)
  }))
)

const schoolName = computed(() => siteSettings.value?.data?.school_name ?? '')
const logoUrl = computed(() => {
  const path = siteSettings.value?.data?.school_logo?.url
  if (!path) return null
  return `${new URL(config.public.apiBase).origin}${path}`
})

const mobileOpen = ref(false)
</script>