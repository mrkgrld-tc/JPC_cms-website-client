<template>
    <div class="h-screen flex flex-col justify-end">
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
    
        <UFooter class="relative overflow-hidden h-8/10">
            <!-- Background image -->
            <div
                v-if="backgroundUrl"
                class="absolute inset-0 bg-cover bg-center z-9 opacity-25"
                :style="{ backgroundImage: `url('${backgroundUrl}')` }"
            />
            <!-- Dark overlay -->
            <div class="absolute inset-0 bg-primary-900" />
    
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
                            <p class="text-sm text-gray-400">{{ schoolAddress }}</p>
                        </div>
    
                        <!-- Center: quick links + offices -->
                        <div class="flex flex-col md:flex-row gap-10 lg:flex-1 justify-center">
                            <div class="flex flex-col gap-3">
                                <p class="text-lg font-semibold text-primary-200">Quick Links</p>
                                <NuxtLink
                                    v-for="link in quickLinks"
                                    :key="link.id"
                                    :to="link.href"
                                    :target="link.is_external ? '_blank' : undefined"
                                    class="text-sm text-white/70 hover:text-white/80 ml-2"
                                >
                                    {{ link.text }}
                                    <USeparator class="mt-4 opacity-20"/>
                                </NuxtLink>
                            </div>
    
                            <div class="flex flex-col gap-3">
                                <p class="text-lg font-semibold text-primary-200">Offices</p>
                                <NuxtLink
                                    v-for="office in offices"
                                    :key="office.id"
                                    :to="office.href"
                                    :target="office.is_external ? '_blank' : undefined"
                                    class="text-sm text-white/70 hover:text-white/80 ml-2"
                                >
                                    {{ office.text }}
                                    <USeparator class="mt-4 opacity-20"/>
                                </NuxtLink>
                            </div>
                        </div>
    
                        <!-- Right: office hours + newsletter -->
                        <div class="shrink-0">
                            <p class="text-sm font-semibold text-white/80 mb-1">Office Hours</p>
                            <div
                                class="text-xs text-white/70 [&_strong]:text-white [&_strong]:font-semibold whitespace-pre-line"
                                v-html="officeHoursHtml"
                            />
                            <div class="mt-4">
                                <p class="text-sm font-semibold text-white/80 mb-1">Newsletter</p>
                                <div class="flex flex-col w-60">
                                    <p class="text-xs text-white/80">Stay up to date with our latest news, receive exclusive deals, and more.</p>
                                    <UInput class="mb-1 mt-4 shrink" :ui="{ base: 'text-white/70 placeholder:text-white/40' }" variant="none" placeholder="Enter your Email Address">
                                        <template #trailing>
                                            <div class="border-2 border-white/40 rounded-sm flex items-center justify-center p-1 h-7 aspect-square">
                                                <UIcon name="i-lucide-arrow-right" class="size-5 cursor-pointer text-white/70"/>
                                            </div>
                                        </template>
                                    </UInput>
                                    <USeparator class="opacity-20"/>
                                </div>
                            </div>
                        </div>
                    </div>
                </UContainer>
            </template>
    
            <template #left>
                <p class="text-xs text-white/80 relative z-10">{{ copyRightText }}</p>
            </template>
        </UFooter>
    </div>
</template>

<script setup lang="ts">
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
// ── Composables ────────────────────────────
const { findSingle }  = useStrapiApi()
const { mediaUrl }    = useStrapiMedia()

// ── Data Fetching ──────────────────────────
const { data: footerData } = await findSingle<{ data: FooterData }>(
    'footer',
    { populate: '*' }
)

const { data: siteSettingsData } = await findSingle<{ data: SiteSettingsData }>(
    'site-setting',
    { populate: '*' }
)

// ── Computed ───────────────────────────────
const footer       = computed(() => footerData.value?.data)
const siteSettings = computed(() => siteSettingsData.value?.data)

const schoolName    = computed(() => siteSettings.value?.school_name ?? '')
const schoolAddress = computed(() => siteSettings.value?.school_address ?? '')
const logoUrl       = computed(() => mediaUrl(siteSettings.value?.school_logo?.url))
const backgroundUrl = computed(() => mediaUrl(footer.value?.background_image?.url))

const copyRightText = computed(
  () => footer.value?.copy_right_text
    ?? `© ${new Date().getFullYear()} John Paul College. All rights reserved.`
)
const offices    = computed(() => footer.value?.offices ?? [])
const quickLinks = computed(() => footer.value?.quickLinks ?? [])
const socials    = computed(() => [
    { icon: 'i-simple-icons-facebook',  to: footer.value?.facebook_url },
    { icon: 'i-simple-icons-youtube',   to: footer.value?.youtube_link },
    { icon: 'i-simple-icons-instagram', to: footer.value?.instagram_link },
])

const { html: officeHoursHtml } = useMarkdown(
    computed(() => footer.value?.office_hours)
)
</script>