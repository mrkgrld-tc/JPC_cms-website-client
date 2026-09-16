<template>
    <UFooter>
        <template #top>
            <UContainer class="h-20">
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
            <UContainer>
                <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
                    <!-- Left: logo + tagline -->
                    <div class="flex flex-col gap-4 md:max-w-xs">
                        <NuxtLink to="/" class="flex items-end gap-2 font-bold text-xl">
                            <UIcon name="i-heroicons-cube" class="w-6 h-6" />
                            YourLogo
                        </NuxtLink>
                        <p class="text-sm text-gray-500 dark:text-gray-400">
                            Short tagline or description of what your product does.
                        </p>
                    </div>

                    <!-- Center: link columns -->
                    <div class="flex flex-col md:flex-row gap-8 md:flex-1 md:justify-center">
                        <div v-for="col in columns" :key="col.label" class="flex flex-col gap-3">
                            <p class="text-sm font-semibold">{{ col.label }}</p>
                            <NuxtLink
                                v-for="link in col.children"
                                :key="link.label"
                                :to="link.to"
                                class="text-sm text-gray-500 dark:text-gray-400 hover:text-primary"
                            >
                                {{ link.label }}
                            </NuxtLink>
                        </div>
                    </div>

                    <!-- Right: office hours -->
                    <div class="shrink-0">
                        <p class="text-sm font-semibold">Office Hours</p>
                    </div>
                </div>
            </UContainer>
        </template>

        <template #left>
            <p class="text-sm text-gray-500 dark:text-gray-400">
                © {{ new Date().getFullYear() }} YourCompany. All rights reserved.
            </p>
        </template>

        <!-- <template #right>
            <UButton
                v-for="social in socials"
                :key="social.icon"
                :icon="social.icon"
                :to="social.to"
                target="_blank"
                color="neutral"
                variant="ghost"
            />
        </template> -->
    </UFooter>
</template>

<script setup lang="ts">
    const columns = [
        {
            label: 'Quick Links',
            children: [
                { label: 'Features', to: '/features' },
                { label: 'Pricing', to: '/pricing' },
                { label: 'Changelog', to: '/changelog' },
            ],
        },
        {
            label: 'Offices',
            children: [
                { label: 'About', to: '/about' },
                { label: 'Careers', to: '/careers' },
                { label: 'Contact', to: '/contact' },
            ],
        }
    ]

    const socials = [
        { icon: 'i-simple-icons-twitter', to: 'https://twitter.com' },
        { icon: 'i-simple-icons-github', to: 'https://github.com' },
        { icon: 'i-simple-icons-discord', to: 'https://discord.com' },
    ]
</script>