<template>
      <UContainer class="mt-10" >
            <div class="grid grid-cols-1 md:grid-cols-2  items-center">
                <div class="relative overflow-hidden aspect-3/4 md:aspect-auto md:h-155 md:w-100 ">
                    <NuxtImg
                        src="images/johnpaul.jpg"
                        class="w-full h-full object-cover"
                        alt="St. John Paul II"
                    />
                    <div class="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent"></div>

                    <div class="absolute bottom-0 left-0 right-0 p-6">
                        <span class="text-3xl text-sky-400 leading-none">&ldquo;</span>
                        <p class="text-white text-xl md:text-2xl font-semibold leading-snug -mt-2">
                        The Future Starts Today,<br class="hidden md:block" /> Not Tomorrow
                        </p>
                    </div>
                </div>
            
                <div class="mt-10 md:mt-0">
                    <p class="text-sm font-semibold text-gray-500 tracking-wide uppercase mb-2">
                        Our Inspiration
                    </p>
                    <h2 class="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-6">
                        By the Teachings and Philosophy of St. John Paul II
                    </h2>
                        <div class="space-y-10 text-gray-600 text-[15px] leading-relaxed">
                            <p>
                            <span class="font-semibold text-gray-900">&ldquo;The future starts today, not tomorrow.&rdquo;</span>
                                Thus, exhorting students to put their goals into action today without any excuses.
                                They must learn not to wait until tomorrow to start what they can do now.
                            </p>

                            <p>
                                Education is explored by giving importance to the person, the action, community,
                                solidarity and participation. Thus, anchoring in an educational philosophy which
                                is more <span class="font-semibold text-gray-900">person-centered</span> by
                                recognizing the need to be conscious of the personal experience of each student.
                            </p>

                            <p>
                                An education that recognizes that faith and reason are both essential for students
                                to grow in knowledge and wisdom. Thus, believing that to grow in relationship with
                                God is achieved
                            <span class="font-semibold text-gray-900">by loving knowledge, striving for virtue, and caring for others.</span>
                            </p>
                        </div>
                    </div>
            </div> 
    </UContainer>
</template>