<template>
  <section class="bg-white px-6 py-16 md:py-20">
    <!-- Heading -->
    <header class="mx-auto max-w-2xl text-center">
      <h2 class="text-h3 font-bold text-neutral-900">
        Community Program
      </h2>
      <p class="mt-3 text-p1 text-neutral-800">
        Explore the outreach initiatives we run to serve and uplift the community.
      </p>
    </header>

    <UAlert
      v-if="error"
      color="error"
      variant="subtle"
      title="Couldn't load the community programs."
      class="mx-auto mt-8 max-w-4xl"
    />

    <div v-if="programs.length" class="mx-auto mt-12 grid max-w-4xl gap-12 md:mt-20 md:grid-cols-2 md:gap-10">
      <CommunityProgramsCard
        v-for="program in programs"
        :key="program.id"
        :program="program"
      />
    </div>

    <div v-if="programs.length" class="mt-12 flex justify-center md:mt-16">
      <UButton
        to="/community-programs"
        variant="outline"
        color="neutral"
        size="xl"
        trailing-icon="i-lucide-arrow-right"
        class="border-2 border-black"
      >
        View all community programs
      </UButton>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { CommunityProgram } from '~/types/community'
import type { StrapiList } from '~/types/strapi'

const CARD_COUNT = 4

const { fetchList } = useStrapiApi()

const { data, error } = await useAsyncData('about-community-programs', () =>
    fetchList<StrapiList<CommunityProgram>>('community-programs', {
        sort: ['createdAt:desc'],
        populate: ['thumbnail'],
        pagination: { limit: CARD_COUNT },
    })
)

const programs = computed(() => data.value?.data ?? [])
</script>
