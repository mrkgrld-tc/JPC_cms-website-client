<template>
  <NuxtLayout>  
    <UApp>
      <NuxtPage />
    </UApp>
  </NuxtLayout>
</template>
<script setup lang="ts">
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

const { data: siteSettings } = await findSingle<{ data: SiteSettingsData }>(
  'site-setting',
  { populate: '*' }
)

const logoUrl = computed(() => mediaUrl(siteSettings.value?.data?.school_logo?.url))

useHead({
  link: [
    {
      rel: 'icon',
      href: () => logoUrl.value || '/favicon.ico',
    },
    {
      rel: 'apple-touch-icon',
      href: () => logoUrl.value || '/favicon.ico',
    },
  ],
})
</script>