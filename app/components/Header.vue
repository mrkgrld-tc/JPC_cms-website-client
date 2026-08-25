<template>
  <UHeader>
    <template #title>
      <div class="flex gap-3 items-center">
        <UIcon name="i-lucide-code-xml" class="size-5" /> 
        <p>{{ title }}</p>
      </div>
    </template>
  </UHeader>
</template>

<script setup lang="ts">
  const api = "http://localhost:1337/api";
  const { data : headerData } = await useFetch(`${api}/header`);
  const title = computed(() => headerData.value?.data?.title);
  const subtitle = computed(() => headerData.value?.data?.subtitle);
</script>