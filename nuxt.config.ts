export default defineNuxtConfig({
    modules: ['@nuxt/ui', '@nuxt/image'],
    css: ['~/assets/css/main.css'],
    compatibilityDate: '2025-07-15',
    devtools: { enabled: false },
    ssr: true,

    app: {
    head: {
        script: [
            { src: 'https://jpc-chatbot.onrender.com/JPC-CHATBOT/assets/js/pablo-embed.js', defer: true }
        ]
    }
},
    
    runtimeConfig: {
        public: {
            // apiBase: 'https://api.jonhpaul.cloud',
            apiBase: 'https://api.johnpaulcollege.edu.ph',
            
            // Academics data source: 'strapi' or 'mock' (app/data/academics.json).
            // Override with NUXT_PUBLIC_ACADEMICS_SOURCE=mock. Setup: docs/strapi-setup.md
            academicsSource: 'strapi',
            // Research page portal banner and editorial board: 'strapi' or 'mock' (app/data/research.json).
            // Override with NUXT_PUBLIC_RESEARCH_SOURCE=mock. Setup: docs/strapi-setup.md
            researchSource: 'strapi',
            // Students page banner, sections, forms and featured announcements: 'strapi' or 'mock' (app/data/students.json).
            // Override with NUXT_PUBLIC_STUDENTS_SOURCE=strapi once the Student Page fields exist. Setup: docs/strapi-setup.md
            studentsSource: 'strapi',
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
