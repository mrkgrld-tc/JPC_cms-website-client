<template>
  <section class="mv">
    <div class="container">
      <h2 class="mv__title">Our Mission &amp; Vision</h2>

      <div class="mv__grid">
        <div class="mv__col">
          <h3>Our Mission</h3>
          <p>
            John Paul College shall be a leading academic center, particularly in Southern Mindoro. It
            shall provide the essentials for quality education through competent human resource,
            responsive to the needs of the community, attuned to technological advancements, and
            promoting cooperation with other institutions.
          </p>
          <p>
            Conforming to its academic mission, John Paul College will create righteous, self-reliant,
            ecologically sensible and fully competitive graduates. It shall advocate innovations and
            modernism while protecting Mindoro's indigenous cultural heritage through progressive
            research and dedicated community service.
          </p>
        </div>

        <div class="mv__col">
          <h3>Our Vision</h3>
          <p>
            John Paul College, founded in 1998, envisions itself as the center of learning and
            academic excellence in the Province of Oriental Mindoro. It is inspired by the ideals of
            John Paul II on self-giving, social justice, love of nature and intellectual toughness as
            it pursues the formation of a holistic individual living up to the standards of Christian
            faith.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mv {
  padding-block: 4rem 3rem;
}

.mv__title {
  text-align: center;
  font-size: clamp(1.6rem, 4vw, 2.1rem);
  font-weight: 600;
  margin-bottom: 2.5rem;
}

.mv__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(1.5rem, 6vw, 5rem);
  align-items: start;
}

.mv__col {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 0;
}

.mv__col h3 {
  font-size: 1.15rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.mv__col p {
  font-size: 0.72rem;
  line-height: 1.75;
}

@media (max-width: 720px) {
  .mv__grid {
    grid-template-columns: 1fr;
  }
}
</style>
