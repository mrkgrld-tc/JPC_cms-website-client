<template>
    <UInputMenu
        v-model:search-term="searchTerm"
        v-model:open="open"
        :model-value="undefined"
        :items="items"
        placeholder="Search"
        color="neutral"
        variant="outline"
        size="xl"
        trailing-icon="i-lucide-search"
        class="w-full md:w-100"
        @update:model-value="onSelect"
    >
        <template #empty>
            No programs match your search
        </template>
    </UInputMenu>
</template>

<script lang="ts" setup>
interface ProgramName {
    documentId: string
    name: string
}

const { find } = useStrapiApi()

const { data: response } = await find<{ data: ProgramName[] }>('programs', {
    fields: ['name'],
    pagination: { pageSize: 100 },
})

const items = computed(() =>
    (response.value?.data ?? []).map(p => ({
        label: p.name,
        value: p.documentId,
    }))
)

const searchTerm = ref('')

// Only allow the dropdown to be open while there is text in the input
const isOpen = ref(false)
const open = computed({
    get: () => isOpen.value && searchTerm.value.trim().length > 0,
    set: (value: boolean) => {
        isOpen.value = value && searchTerm.value.trim().length > 0
    },
})

watch(searchTerm, (term) => {
    isOpen.value = term.trim().length > 0
})

function onSelect(item?: { label: string; value: string }) {
    if (!item) return
    searchTerm.value = ''
    isOpen.value = false
    navigateTo(`/programs/${item.value}`)
}
</script>