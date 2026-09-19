<template>
    <SiteHero/>
    <SitePhilosophy/>
    <SiteCarousel :items="items" v-slot="{ item }">
        <img :src="item.url" width="400" height="400" class="rounded-lg" loading="lazy" />
        <p>{{ item.description }}</p>
    </SiteCarousel>
</template> 

<script setup lang="ts">
   const items = [
    {url: 'https://picsum.photos/468/468?random=1', description: 'This is lporem ipsum1'}, 
    {url: 'https://picsum.photos/468/468?random=2', description: 'This is lporem ipsum2'}, 
    {url: 'https://picsum.photos/468/468?random=3', description: 'This is lporem ipsum3'}, 
    {url: 'https://picsum.photos/468/468?random=4', description: 'This is lporem ipsum4'}, 
    {url: 'https://picsum.photos/468/468?random=5', description: 'This is lporem ipsum5'}, 
    {url: 'https://picsum.photos/468/468?random=1', description: 'This is lporem ipsum6'}, 
    ]
</script>