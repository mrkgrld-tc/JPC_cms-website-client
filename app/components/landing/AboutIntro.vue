<template>
  <section class="intro">
    <div class="container">
      <h1 class="intro__title">ABOUT US</h1>

      <div class="intro__grid">
        <div class="intro__copy">
          <h2>The Beginnings of JPC</h2>
          <p>
            In January 1996, John Paul Montessori School, Inc. was conceived when two dreamed of
            putting up a children's school that would cater to the education of the youth of Roxas.
            These two educators desired to revolutionize teaching methodology in rural areas to be at
            par with city education. In February, they presented the idea to Engr. Manuel G. Andaya
            and Mrs. Rosalina S. Andaya and the latter who shared the same vision gave their full
            financial and moral support for this endeavor.
          </p>
          <NuxtLink to="/timeline" class="btn">
            View Timeline and Organization
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </NuxtLink>
        </div>

        <figure class="intro__photo">
          <img src="/images/campus.jpg" alt="John Paul College campus entrance sign" width="177" height="139" />
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
.intro {
  padding-block: 2rem 4rem;
}

.intro__title {
  font-size: clamp(1.6rem, 4vw, 2.1rem);
  font-weight: 600;
  letter-spacing: 0.01em;
  color: #333;
  margin-bottom: 2.5rem;
}

.intro__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(1.5rem, 5vw, 4rem);
  align-items: center;
}

.intro__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.25rem;
  min-width: 0;
}

.intro__copy h2 {
  font-size: clamp(1.2rem, 2.5vw, 1.55rem);
  font-weight: 600;
}

.intro__copy p {
  font-size: 0.8rem;
  line-height: 1.75;
  color: var(--ink);
}

.intro__photo {
  margin: 0;
  min-width: 0;
}

.intro__photo img {
  width: 100%;
  height: auto;
  aspect-ratio: 177 / 139;
  object-fit: cover;
  border-radius: 6px;
  box-shadow: 0 6px 18px rgb(0 0 0 / 0.12);
}

@media (max-width: 720px) {
  .intro__grid {
    grid-template-columns: 1fr;
  }
  .intro__photo {
    order: -1;
  }
}
</style>
