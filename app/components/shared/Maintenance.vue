<template>
    <UError
        :error="{
            statusCode: 404,
            statusMessage: 'Page not found',
            message: 'We`re still working on it boss.'
        }"
    >   
        <template #leading>
            <NuxtImg
                :src="img"
                width="900"
                height="900"
                fit="cover"
                class="w-full h-full object-cover"
            />
        </template>
    </UError>
</template>

<script lang="ts" setup>
    const img = 'https://media1.tenor.com/m/2M1Spfnzk3sAAAAd/waving-joy.gif'
</script>
