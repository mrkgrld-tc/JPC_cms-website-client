<template>

        <UContainer  class="py-10" >
            <h1 class="text-h3 font-bold uppercase text-balance">Our Commitment to the Sustainable Development Goals</h1> 
            <section class=" grid grid-cols-1 sm:grid-cols-3 gap-2 items-center md:py-20 sm:space-x-20 sm:space-y-0  space-x-0 ">
                <div class="col-span-1 flex items-start justify-center h-full">
                    <div class="w-full aspect-square mt-10 overflow-hidden">
                        <NuxtImg
                        src="images/sustainable-wheel.png"
                        class="w-full h-full object-contain animate-[spin_30s_linear_infinite]"
                        alt="Sustainable Development Goals Wheel"
                        />
                    </div>
                    </div>
                    <div class="col-span-2 "> 
                        <p class="my-10">John Paul College is wholeheartedly committed to contributing to the fulfillment of the diverse United Nations Sustainable Development Goals (SDGs). Through a multifaceted approach, the school aligns its educational and research initiatives with the SDGs, aiming to address pressing global challenges.<br><br>Through various outreach programs, community engagement, and partnerships with local organizations, John Paul College actively seeks solutions to reduce poverty, promote quality education, and enhance environmental conservation. Moreover, the school strives to cultivate innovation and entrepreneurship, spurring economic growth and inclusive development in the region. With a steadfast dedication to these SDGs, John Paul College stands as a beacon of hope, inspiring …</p>
                    <UButton
                        to="/sustainable-development-goals"
                        variant="outline"
                        color="neutral"
                        size="xl"
                        class="mt-4 w-full md:w-72 justify-center border-2 border-black rounded-none"
                        trailing-icon="i-lucide-arrow-right"
                    >
                        Explore the 17 Goals
                    </UButton>
                    <UButton
                        to="/sustainable-development-goals"
                        variant="outline"
                        color="neutral"
                        size="xl"
                        class="mt-4 w-full md:w-72 justify-center border-2 border-black rounded-none md:ms-5"
                    >
                        Contribution of JPC
                    </UButton>
                    </div>
            </section>
        </UContainer>
 
</template>

<script lang="ts" setup>


</script>