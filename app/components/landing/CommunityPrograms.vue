<script setup lang="ts">
const programs = [
  {
    slug: 'project-hope',
    image: '/images/project-hope.jpg',
    alt: 'A child from Sitio Dangkalan, Bulalacao',
    title: 'Project Hope',
    subtitle: '(Holistic Opportunities for Progress and Empowerment)',
    grayscale: true,
    body: 'Is an initiative designed to address the multifaceted challenges faced by the marginalized community of Sitio Dangkalan, Brgy. San Roque, Bulalacao, Oriental Mindoro. This started out as an initiative of JPC\'s President to distribute Christmas gifts every December to Dangkalan community.'
  },
  {
    slug: 'freed',
    image: '/images/freed.jpg',
    alt: 'Children and volunteers at a FreED community session',
    title: 'FreED',
    subtitle: '(Free Education)',
    grayscale: false,
    body: 'The community extension service fosters relationships and develops communities through various programs designed to empower individuals via sustained initiatives. The community extension of a higher education institution facilitate the dissemination of educational initiatives that positively'
  }
]
</script>

<template>
  <section class="cp">
    <div class="container">
      <header class="cp__head">
        <h2>Community Programs</h2>
        <p>Education that reaches families and communities across Oriental Mindoro.</p>
      </header>

      <div class="cp__grid">
        <article v-for="p in programs" :key="p.slug" class="program">
          <div class="program__media">
            <img :class="{ 'is-gray': p.grayscale }" :src="p.image" :alt="p.alt" width="162" height="119" />
            <p class="program__label">
              <strong>{{ p.title }}</strong> {{ p.subtitle }}
            </p>
          </div>
          <p class="program__body">{{ p.body }}</p>
          <NuxtLink :to="`/programs/${p.slug}`" class="btn btn--outline">Learn more</NuxtLink>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cp {
  padding-block: 3rem 5rem;
}

.cp__head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  text-align: center;
  margin-bottom: 3rem;
}

.cp__head h2 {
  font-size: clamp(1.6rem, 4vw, 2.1rem);
  font-weight: 600;
}

.cp__head p {
  font-size: 0.72rem;
}

.cp__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.25rem, 3vw, 1.5rem);
  max-width: 760px;
  margin-inline: auto;
}

.program {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.25rem;
}

.program__media {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 8px;
  background: #222;
}

.program__media img {
  width: 100%;
  height: auto;
  aspect-ratio: 162 / 119;
  object-fit: cover;
}

.program__media img.is-gray {
  filter: grayscale(1);
}

.program__media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgb(0 0 0 / 0) 35%, rgb(0 0 0 / 0.65) 100%);
  pointer-events: none;
}

.program__label {
  position: absolute;
  z-index: 1;
  left: 0.9rem;
  right: 0.9rem;
  bottom: 0.8rem;
  color: var(--white);
  font-size: 0.78rem;
  line-height: 1.35;
}

.program__label strong {
  font-weight: 600;
}

.program__body {
  font-size: 0.72rem;
  line-height: 1.7;
}

@media (max-width: 640px) {
  .cp__grid {
    grid-template-columns: 1fr;
  }
}
</style>
