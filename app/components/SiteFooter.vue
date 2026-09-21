<template>
    <UContainer class="ma-10 pa-5">
        <div class="flex gap-5 justify-center">
            <UButton
                v-for="social in socials"
                :key="social.icon"
                :icon="social.icon"
                :to="social.to"
                target="_blank"
                color="neutral"
                variant="ghost"
            />
        </div>
    </UContainer>

    <UFooter class="relative overflow-hidden">
        <!-- Background image -->
        <div
            v-if="backgroundUrl"
            class="absolute inset-0 bg-cover bg-center"
            :style="{ backgroundImage: `url('${backgroundUrl}')` }"
        />
        <!-- Dark overlay -->
        <div class="absolute inset-0 bg-neutral-800/95" />

        <template #top>
            <UContainer>
                <div class="relative z-10 flex flex-col md:flex-row md:items-start md:justify-between gap-10">
                    <!-- Left: logo + tagline -->
                    <div class="flex flex-col gap-4 md:max-w-xs">
                        <NuxtLink to="/" class="flex items-end gap-2 font-bold text-xl text-white content-center">
                            <div class="flex items-center gap-2">
                                <img
                                    v-if="logoUrl"
                                    :src="logoUrl"
                                    :alt="schoolName"
                                    class="h-10 w-auto"
                                />
                                <p class="text-sm uppercase font-semibold">{{ schoolName }}</p>
                            </div>
                        </NuxtLink>
                        <p class="text-sm text-gray-400">
                            {{schoolAdress}}
                        </p>
                    </div>

                    <!-- Center: quick links + offices, both from Strapi -->
                    <div class="flex flex-col md:flex-row gap-10 lg:flex-1 justify-center">
                        <div class="flex flex-col gap-3">
                            <p class="text-sm font-semibold text-primary-200">Quick Links</p>
                            <NuxtLink
                                v-for="link in quickLinks"
                                :key="link.id"
                                :to="link.href"
                                :target="link.is_external ? '_blank' : undefined"
                                class="text-sm text-gray-400 hover:text-white/80 ml-2"
                            >
                                {{ link.text }}
                                <USeparator class="mt-2 opacity-20"/>
                            </NuxtLink>
                        </div>

                        <div class="flex flex-col gap-3">
                            <p class="text-sm font-semibold text-primary-200">Offices</p>
                            <NuxtLink
                                v-for="office in offices"
                                :key="office.id"
                                :to="office.href"
                                :target="office.is_external ? '_blank' : undefined"
                                class="text-sm text-gray-400 hover:text-white/80 ml-2"
                            >
                                {{ office.text }}
                                <USeparator class="mt-2 opacity-20"/>
                            </NuxtLink>
                        </div>
                    </div>

                    <!-- Right: office hours -->
                    <div class="shrink-0">
                        <p class="text-sm font-semibold text-primary-200 mb-2">Office Hours</p>
                        <div
                            class="text-xs text-gray-400 [&_strong]:text-white [&_strong]:font-semibold whitespace-pre-line"
                            v-html="officeHoursHtml"
                        />
                        <div class="mt-4">
                            <p class="text-sm font-semibold text-primary-200 mb-2">Newsletter</p>
                            <div class="flex flex-col w-60">
                                <p class="text-xs text-white/80">Stay up to date with our latest news, receive exclusive deals, and more.</p>
                                <UInput class="my-2 shrink" color="neutral" variant="outline" placeholder="Enter your Email Address">
                                    <template #trailing>
                                        <UIcon name="i-lucide-arrow-right" class="size-5 cursor-pointer mr-1" />
                                    </template>
                                </UInput>
                            </div>
                        </div>
                    </div>
                </div>
            </UContainer>
        </template>

        <template #left>
            <p class="text-xs text-gray-400 relative z-10">
                {{ copyRightText }}
            </p>
        </template>
    </UFooter>
</template>

<script setup lang="ts">
import { marked } from 'marked'

interface FooterLink {
    id: number
    text: string
    href: string
    is_external: boolean
}

interface FooterMedia {
    id: string
    name: string
    url: string
}

interface FooterData {
    id: number
    office_hours: string
    copy_right_text: string
    facebook_url: string
    instagram_link: string
    youtube_link: string
    background_image: FooterMedia
    offices: FooterLink[]
    quickLinks: FooterLink[]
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

const config = useRuntimeConfig()

const { data } = await useFetch<{ data: FooterData }>(
    `${config.public.apiBase}/api/footer`,
    { query: { populate: '*' } }
)

const footer = computed(() => data.value?.data)

const backgroundUrl = computed(() => {
    const path = footer.value?.background_image?.url
    if (!path) return null
    return `${new URL(config.public.apiBase).origin}${path}`
})

const officeHours = computed(() => footer.value?.office_hours ?? '')
const officeHoursHtml = computed(() => marked.parse(officeHours.value, { async: false }) as string)

const copyRightText = computed(
    () => footer.value?.copy_right_text ?? `© ${new Date().getFullYear()} John Paul College. All rights reserved.`
)
const offices = computed(() => footer.value?.offices ?? [])
const quickLinks = computed(() => footer.value?.quickLinks ?? [])

const { data: siteSettings } = await useFetch<{ data: SiteSettingsData }>(
  `${config.public.apiBase}/api/site-setting`,
  { query: { populate: '*' } }
)

const schoolName = computed(() => siteSettings.value?.data?.school_name ?? '')
const schoolAdress = computed(() => siteSettings.value?.data?.school_address ?? '')
const logoUrl = computed(() => {
  const path = siteSettings.value?.data?.school_logo?.url
  if (!path) return null
  return `${new URL(config.public.apiBase).origin}${path}`
})

const socials = computed(() => [
    { icon: 'i-simple-icons-facebook', to: footer.value?.facebook_url },
    { icon: 'i-simple-icons-youtube', to: footer.value?.youtube_link },
    { icon: 'i-simple-icons-instagram', to: footer.value?.instagram_link },
])
</script>