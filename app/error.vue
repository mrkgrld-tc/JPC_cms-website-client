<!-- ~/error.vue -->
<script setup lang="ts">
// Nuxt automatically passes the error object as a prop
const props = defineProps({
  error: Object
})

// Clear the error and redirect safely
const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="error-page">
    <h2>SSR Error Encountered</h2>
    <p><strong>Code:</strong> {{ error?.statusCode }}</p>
    <p><strong>Message:</strong> {{ error?.message }}</p>
    <!-- View the full server stack trace (only visible in development mode) -->
    <pre v-if="error?.stack" v-html="error.stack"></pre>
    
    <UButton color="primary" variant="solid" @click="handleError">Clear Error & Go Home</UButton>
  </div>
</template>