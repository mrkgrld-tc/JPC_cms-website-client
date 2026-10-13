<script setup lang="ts">
const address =
  'M G Andaya Compound, Odiong, Roxas, Oriental Mindoro, Roxas, Philippines'

// Opens Google Maps directions to the address
const directionsUrl = `https://www.google.com/maps/place/John+Paul+College/@12.5961005,121.4965206,17z/data=!3m1!4b1!4m6!3m5!1s0x33bb49b783371d1d:0xe57ac5e5b0449b94!8m2!3d12.5961005!4d121.4990955!16s%2Fg%2F12ml2vn4n?entry=ttu&g_ep=EgoyMDI2MTAwNy4wIKXMDSoASAFQAw%3D%3D`
</script>

<template>
  <section class="relative overflow-hidden   bg-white">
    <div
      class="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 md:grid-cols-2"
    >
      <!-- Left: map + overlapping photo -->
      <div class="relative mx-auto h-[340px] w-full max-w-[420px] sm:h-[400px]">
        <img
          src="http://www.listercarterhomes.com/wp-content/uploads/2013/11/dummy-image-square.jpg"
          alt="Map showing John Paul College in Roxas"
          class="h-[320px] w-full bg-sky-200 object-cover shadow-[0_20px_50px_rgba(0,0,0,0.18)] sm:h-[360px] rounded-2xl"
        />
        <img
          src="http://www.listercarterhomes.com/wp-content/uploads/2013/11/dummy-image-square.jpg"
          alt="John Paul College entrance"
          class="absolute -bottom-2 left-1/3 md:left-2/3 h-36 w-44 bg-gray-200 object-cover shadow-[0_15px_35px_rgba(0,0,0,0.25)] sm:h-44 sm:w-48 rounded-2xl"
        />
      </div>
 
      <div class="relative">
        <div class="relative z-10 max-w-md">
          <h2 class="text-3xl font-bold uppercase tracking-tight text-gray-700 sm:text-4xl">
            Where to find us?
          </h2>

          <p class="mt-8 text-sm leading-relaxed text-gray-800">
            {{ address }}
          </p>
         <UButton
            :to="directionsUrl"
            target="_blank"
            rel="noopener"
            variant="outline"
            color="neutral"
            class="mt-6 border-2 border-gray-900 rounded-none px-6 py-2 text-sm font-medium"
          >
            Get Directions
        </UButton>
        </div>

        <!-- Decorative map pin -->
        <svg
          class="pointer-events-none absolute -bottom-24 right-0 hidden h-72 w-72 md:block"
          viewBox="0 0 300 300"
          fill="none"
          aria-hidden="true"
        >
          <ellipse cx="190" cy="235" rx="105" ry="45" fill="#dbe7f3" transform="rotate(-12 190 235)" />
          <path d="M120 250 L260 215" stroke="#f1efe6" stroke-width="14" />
          <path d="M175 195 L215 270" stroke="#f1efe6" stroke-width="14" />
          <path
            d="M110 20c-33 0-60 26-60 59 0 42 60 125 60 125s60-83 60-125c0-33-27-59-60-59z"
            fill="#f3c9c9"
          />
          <circle cx="110" cy="80" r="26" fill="#ffffff" />
        </svg>
      </div>
    </div>
  </section>
</template>