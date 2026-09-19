<template>
    <UContainer class="flex flex-col mt-20">
        <div>
            <h1 class="text-2xl text-bold text-center uppercase">News and Updates</h1>
        </div>
        <SiteCarousel :items="items" v-slot="{ item }">
            <SiteCard
                :img="item.img"
                :title="item.title"
                :subtitle="item.subtitle"
                :detail="item.description"
                :url="item.url"
            />
        </SiteCarousel>
    </UContainer>
</template>

<script lang="ts" setup>
    const items = [
        {
            img: 'https://picsum.photos/468/468?random=1',
            title: 'Serene Mountains',
            subtitle: 'Nature Collection',
            description: 'A breathtaking view of untouched wilderness, capturing the calm before dawn. The interplay of light and glass in the heart of the metropolis. A breathtaking view of untouched wilderness, capturing the calm before dawn. The interplay of light and glass in the heart of the metropolis.',
            url: '/'
        },
        {
            img: 'https://picsum.photos/468/468?random=2',
            title: 'Urban Reflections',
            subtitle: 'City Life',
            description: 'The interplay of light and glass in the heart of the metropolis. Waves meet shore in a quiet dance that repeats with every tide.',
            url: '/'
        },
        {
            img: 'https://picsum.photos/468/468?random=3',
            title: 'Coastal Whisper',
            subtitle: 'Seaside Series',
            description: 'Waves meet shore in a quiet dance that repeats with every tide.',
            url: '/'
        },
        {
            img: 'https://picsum.photos/468/468?random=4',
            title: 'Autumn Pathways',
            subtitle: 'Seasonal Moods',
            description: 'A trail lined with amber leaves, leading somewhere unknown. Waves meet shore in a quiet dance that repeats with every tide.',
            url: '/'
        },
        {
            img: 'https://picsum.photos/468/468?random=5',
            title: 'Desert Solitude',
            subtitle: 'Minimal Landscapes',
            description: 'Endless dunes shaped by wind, silence stretching to the horizon.',
            url: '/'
        },
        {
            img: 'https://picsum.photos/468/468?random=6',
            title: 'Forest Depths',
            subtitle: 'Wild Collection',
            description: 'Sunlight filtering through ancient canopy, alive with quiet movement. Crystal clear waters mirroring peaks that touch the clouds.',
            url: '/'
        },
        {
            img: 'https://picsum.photos/468/468?random=7',
            title: 'Midnight Skyline',
            subtitle: 'City Life',
            description: 'A city that never truly sleeps, lit by a thousand tiny windows.Crystal clear waters mirroring peaks that touch the clouds.',
            url: '/'
        },
        {
            img: 'https://picsum.photos/468/468?random=8',
            title: 'Alpine Lake',
            subtitle: 'Nature Collection',
            description: 'Crystal clear waters mirroring peaks that touch the clouds. Endless dunes shaped by wind, silence stretching to the horizon.',
            url: '/'
        },
        {
            img: 'https://picsum.photos/468/468?random=9',
            title: 'Golden Hour Fields',
            subtitle: 'Seasonal Moods',
            description: 'Wheat fields catching the last warm light before dusk settles in.',
            url: '/'
        },
        {
            img: 'https://picsum.photos/468/468?random=10',
            title: 'Rocky Shoreline',
            subtitle: 'Seaside Series',
            description: 'Weathered stones holding centuries of stories against the tide.',
            url: '/'
        },
        {
            img: 'https://picsum.photos/468/468?random=11',
            title: 'Canyon Layers',
            subtitle: 'Minimal Landscapes',
            description: 'Millions of years etched into striking bands of red and ochre.',
            url: '/'
        },
        {
            img: 'https://picsum.photos/468/468?random=12',
            title: 'Misty Highlands',
            subtitle: 'Wild Collection',
            description: 'Rolling hills wrapped in fog, quiet and impossibly green.',
            url: '/'
        },
    ]
</script>

