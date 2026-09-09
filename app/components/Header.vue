<template>
  <UHeader>
    <template #title>
      <div class="flex gap-3 items-center">
        <UIcon name="i-lucide-code-xml" class="size-5" /> 
        <p>{{  }}</p>
      </div>
    </template>
  </UHeader>
  <pre>
    {{ headerData }}
  </pre>
</template>

<script setup lang="ts">
  const api = "http://localhost:1337/api";
  const { data : headerData } = await useFetch(`${api}/main-page?populate[Header][fields][0]=Title&populate[Header][populate][Navigation]=true`);
</script>