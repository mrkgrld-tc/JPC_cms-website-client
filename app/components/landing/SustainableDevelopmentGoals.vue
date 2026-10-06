<template>
    <div class="flex flex-col items-center text-center mt-10 md:mt-16">
            <h1 class="text-4xl font-bold uppercase">SUSTAINABLE DEVELOPMENT GOALS</h1>
            <p class="text-sm mt-4 max-w-md">
                We integrate the UN Sustainable Development Goals into our campus and curriculum, teaching students to think globally and act locally
            </p>
        </div>
    <UContainer  class="  grid grid-cols-1 sm:grid-cols-3 gap-2 items-center  py-10 md:py-20 sm:space-x-20 sm:space-y-0  space-x-0 " >
        
    <div class="col-span-1 flex items-start justify-center h-full">
        <div class="w-full aspect-square mt-10 overflow-hidden">
            <NuxtImg
            src="images/sustainable-wheel.png"
            class="w-full h-full object-contain animate-[spin_10s_linear_infinite]"
            alt="Sustainable Development Goals Wheel"
            />
        </div>
        </div>
        <div class="col-span-2 ">
            <NuxtImg 
              src="images/sustainable-description.png"
              alt="Sustainable Development Goals Description"
                class=" w-full"
            />
            <p class="my-10">John Paul College is wholeheartedly committed to contributing to the fulfillment of the diverse United Nations Sustainable Development Goals (SDGs). Through a multifaceted approach, the school aligns its educational and research initiatives with the SDGs, aiming to address pressing global challenges. Through various outreach programs, community engagement, and partnerships with local organizations,John Paul College actively seeks solutions to reduce poverty, promote quality education, and enhance environmental conservation. Moreover, the school strives to cultivate innovation and entrepreneurship, spurring economic growth and inclusive development in the region. With a steadfast dedication to these SDGs, John Paul College stands as a beacon of hope, inspiring positive change and creating a brighter, more sustainable future for all.</p>
            <UButton
            to="/sustainable-development-goals"
                variant="outline"
                color="neutral"
                size="xl"
                class="mt-4 w-full md:w-72 justify-center border-2 border-black rounded-none"
        >
            Read More
        </UButton>
        </div>

         
    </UContainer>
</template>

<script lang="ts" setup>


</script>