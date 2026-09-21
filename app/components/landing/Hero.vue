<template>
  <section class="relative isolate overflow-hidden bg-[url('https://johnpaulcollege.edu.ph/wp-content/uploads/2023/01/banner-jpc-bldg.jpg')] bg-cover bg-center bg-no-repeat" > 
    <div class="absolute inset-0 -z-10 bg-white/40"></div>
    <div class="absolute inset-0 -z-10 bg-black/30"></div>
    <div class="mx-auto max-w-7xl px-3 py-24 lg:px-8 lg:py-40 text-start">
    <span class="bg-info-900 text-white text-sm font-medium px-5 py-0.5 rounded-md">Roxas, Oriental Mindoro</span>
      <h1 class="mt-4 text-2xl tracking-tight text-white sm:text-3xl">
        A JPCian’s that lives with
      </h1>
      <h1 class="mt-3 text-3xl font-bold leading-8 text-white/80  mx-auto">
        <Transition name="word" mode="out-in">
          <span :key="currentWord" class="inline-block text-primary-500 ">
              {{ currentWord }}
          </span>
        </Transition>
      </h1>
      <div class="mt-10 flex items-start justify-start gap-x-6 sm:max-w-90">
        <a href="#" class="rounded-sm bg-primary-500 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-secondary-500 w-100 text-center">
          Explore Program
        </a>
        <a href="#" class="rounded-sm text-sm font-semibold px-4 py-2.5 border text-white hover:bg-white hover:text-black/80 w-100 text-center">
          Academics
        </a>
      </div>
    </div>
  </section>
</template>


<script setup lang="ts"> 
import { ref, onMounted, onUnmounted } from 'vue'

const words = ['Academic Excellence', 'Perseverance', 'Compassion', 'Integrity', 'Nurturing Faith']
const index = ref(0)
const currentWord = ref(words[0])
let timer = 0

onMounted(() => {
  timer = setInterval(() => {
    index.value = (index.value + 1) % words.length
    currentWord.value = words[index.value]
  }, 2000)
})

onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.word-enter-active,
.word-leave-active {
  transition: all 0.4s ease;
}
.word-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.word-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>    
