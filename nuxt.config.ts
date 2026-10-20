export default defineNuxtConfig({
    modules: ['@nuxt/ui', '@nuxt/image'],
    css: ['~/assets/css/main.css'],
    compatibilityDate: '2025-07-15',
    devtools: { enabled: false },
    ssr: true,

    runtimeConfig: {
        public: {
            apiBase: 'https://api.jonhpaul.cloud',
            academicsSource: 'strapi',
            researchSource: 'strapi',
        }
    },

    colorMode: {
        preference: 'light',
        fallback: 'light',
        classSuffix: ''
    },

    ui: {
        theme: {
            colors: ['primary', 'secondary', 'success', 'info', 'warning', 'error']
        }
    },

    components: [
        { path: '~/components/layout', pathPrefix: false },
        { path: '~/components/shared', pathPrefix: false },
        {
            path: '~/components',
            pathPrefix: true,
            ignore: ['**/layout/**', '**/shared/**']
        }
    ],

    image: {
        domains: ['res.cloudinary.com'],
        strapi: {},
        cloudinary: {
            baseURL: 'https://res.cloudinary.com/dyogrrj0/image/upload/',
        },
    }
})