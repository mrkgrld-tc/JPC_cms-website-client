<template>
    <main>
        <PageHeader
            inverted
            :items="paths"
            title="Contacts"
            subtitle="Reach the offices of John Paul College for admissions, records, accounting and guidance."
        />

        <UContainer class="py-14 md:py-20">
            <div class="overflow-x-auto border border-custom-typography-200">
                <table class="w-full min-w-[36rem] table-fixed border-collapse text-left">
                    <thead class="bg-custom-primary-700 text-custom-typography-50">
                        <tr>
                            <th
                                v-for="col in columns"
                                :key="col"
                                scope="col"
                                class="px-4 py-3 text-center text-link font-semibold uppercase tracking-wide"
                            >
                                {{ col }}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="(c, i) in displayContacts"
                            :key="c.id ?? i"
                            class="border-t border-custom-typography-200 bg-custom-primary-100 align-top"
                        >
                            <td class="px-4 py-4 text-link font-medium uppercase text-custom-typography-900">
                                {{ c.Name }}
                            </td>
                            <td class="px-4 py-4 text-link uppercase text-custom-typography-700">
                                {{ c.Position }}
                            </td>
                            <td class="px-4 py-4 text-link text-custom-typography-700">
                                <div v-for="(item, j) in getContactItems(c.Detail)" :key="j">
                                    <a
                                        v-if="item.href"
                                        :href="item.href"
                                        class="text-custom-primary-500 hover:text-custom-primary-700 hover:underline"
                                    >
                                        {{ item.text }}
                                    </a>
                                    <span v-else>{{ item.text }}</span>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <section
                aria-labelledby="stay-in-the-loop"
                class="mt-12 rounded-2xl bg-gradient-to-r from-custom-primary-900 via-custom-primary-700 to-custom-primary-500 px-6 py-8 text-custom-typography-50 md:mt-20 md:px-10 md:py-10"
            >
                <div class="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
                    <div class="md:max-w-sm">
                        <h2 id="stay-in-the-loop" class="text-h6 font-semibold">
                            Stay in the loop
                        </h2>
                        <p class="mt-4 text-p1 text-custom-typography-50/90">
                            Get campus news, admissions updates, and event announcements straight to your inbox.
                        </p>
                    </div>

                    <form class="w-full md:max-w-md" novalidate @submit.prevent="onSubscribe">
                        <label for="newsletter-email" class="sr-only">Email address</label>
                        <div class="flex overflow-hidden rounded-md">
                            <input
                                id="newsletter-email"
                                v-model="email"
                                type="email"
                                autocomplete="email"
                                placeholder="Enter your email address"
                                :disabled="subscribing"
                                :aria-invalid="subscribeStatus === 'error'"
                                class="min-w-0 flex-1 bg-custom-typography-50 px-4 py-2.5 text-link text-custom-typography-900 placeholder:text-custom-typography-400 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-custom-accent-300"
                            />
                            <button
                                type="submit"
                                :disabled="subscribing"
                                class="px-6 py-2.5 self-start bg-white   text-primary-900 hover:bg-white/90 focus-visible:outline-white cursor-pointer"
                            >
                                {{ subscribing ? 'Sending…' : 'Submit' }}
                            </button>
                        </div>

                        <p
                            v-if="subscribeMessage"
                            role="status"
                            class="mt-2 text-small"
                            :class="subscribeStatus === 'error' ? 'text-custom-danger-400' : 'text-custom-success-300'"
                        >
                            {{ subscribeMessage }}
                        </p>
                    </form>
                </div>
            </section>
        </UContainer>
    </main>
</template>

<script setup lang="ts">
import type { BreadcrumbItem } from '@nuxt/ui'
import type { ContactPageData, Contact } from '~/types/contacts'

const paths: BreadcrumbItem[] = [
    { label: 'Home', to: '/' },
    { label: 'Contacts' }
]

useSeoMeta({
    title: 'Contacts | John Paul College',
    description: 'Contact directory of John Paul College offices.'
})



const { findSingle } = useStrapiApi()

const { data: contactPageData } = await findSingle<{ data: ContactPageData }>(
    'contact-page', // replace with the singular API ID of your content type
    {
        populate: {
            contacts: { fields: ['Name', 'Position', 'Detail'] }
        }
    }
)

// Fallback used when Strapi has no contacts yet
const fallbackContacts: Contact[] = [
    { Name: 'Contact Person Name', Position: 'Vice President for Academic Affairs', Detail: '(046) 483 9250 local 1008' },
    { Name: 'Contact Person Name', Position: 'Registrar', Detail: '(046) 483 9250 local 0000' },
    { Name: 'Contact Person Name', Position: 'Accountant', Detail: '(046) 483 9250 local 0000' },
    { Name: 'Contact Person Name', Position: 'Guidance Counselor', Detail: '(046) 483 9250 local 0000' }
]

const displayContacts = computed<Contact[]>(() =>
    contactPageData.value?.data?.contacts?.length
        ? contactPageData.value.data.contacts
        : fallbackContacts
)

const columns = ['Name', 'Position', 'Contact']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getContactHref(value: string): string | null {
    const v = value?.trim()
    if (!v) return null

    // Email
    if (EMAIL_RE.test(v)) {
        return `mailto:${v}`
    }

    // Phone: at least 7 digits, only digits and common phone punctuation/words
    const digits = v.replace(/\D/g, '')
    if (digits.length >= 7 && /^[\d\s()+\-.]+(local\s*\d+)?$/i.test(v)) {
        const [main, ext] = v.split(/local/i)
        const mainNumber = main.replace(/[^\d+]/g, '')
        const extension = ext?.replace(/\D/g, '')
        return extension ? `tel:${mainNumber};ext=${extension}` : `tel:${mainNumber}`
    }

    return null
}

// Split a multi-line value into individual lines
function getContactLines(value: string): string[] {
    return (value ?? '')
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
}

function getContactItems(value: string) {
    return getContactLines(value).map((text) => ({ text, href: getContactHref(text) }))
}

// --- Stay in the loop (newsletter signup) ---
const email = ref('')
const subscribing = ref(false)
const subscribeStatus = ref<'idle' | 'success' | 'error'>('idle')
const subscribeMessage = ref('')

async function onSubscribe() {
    // const value = email.value.trim()

    // if (!EMAIL_RE.test(value)) {
    //     subscribeStatus.value = 'error'
    //     subscribeMessage.value = 'Please enter a valid email address.'
    //     return
    // }

    // subscribing.value = true
    // subscribeStatus.value = 'idle'
    // subscribeMessage.value = ''

    // try {
    //     // TODO: replace with your real endpoint (e.g. a Strapi "subscribers" collection
    //     // or a Nitro server route that talks to your mailing list provider).
    //     await $fetch('/api/subscribe', { method: 'POST', body: { email: value } })

    //     subscribeStatus.value = 'success'
    //     subscribeMessage.value = 'Thanks! You are now subscribed.'
    //     email.value = ''
    // } catch {
    //     subscribeStatus.value = 'error'
    //     subscribeMessage.value = 'Something went wrong. Please try again.'
    // } finally {
    //     subscribing.value = false
    // }
}
</script>