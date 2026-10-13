<script setup lang="ts">
const precepts = [
  {
    icon: 'burst',
    text: '"The future starts today, not tomorrow." Thus, exhorting students to put their goals into action today without any excuses. They must learn not to wait until tomorrow to start what they can do now.'
  },
  {
    icon: 'book',
    text: 'Education is explored by giving importance to the person, the action, community, solidarity and participation. Thus, anchoring in an educational philosophy which is more person-centered by recognizing the need to be conscious of the personal experience of each student.'
  },
  {
    icon: 'scholar',
    text: 'An education that recognizes that faith and reason are both essential for students to grow in knowledge and wisdom. Thus, believing that to grow in relationship with God is achieved by loving knowledge, striving for virtue, and caring for others.'
  }
]
</script>

<template>
  <section class="precepts">
    <div class="container">
      <header class="precepts__head">
        <h2>Inspired by St. John Paul II</h2>
        <p>
          Our approach to education follows three precepts drawn from the teachings and philosophy of
          St. John Paul II.
        </p>
      </header>

      <div class="precepts__cards">
        <article v-for="p in precepts" :key="p.icon" class="card">
          <span class="card__icon" aria-hidden="true">
            <svg v-if="p.icon === 'burst'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
              <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
            </svg>
            <svg v-else-if="p.icon === 'book'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z" />
            </svg>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 4 3 8l9 4 9-4zM7 10.5V14c0 1.5 2.2 3 5 3s5-1.5 5-3v-3.5M21 8v5" />
              <path d="M8 20c.8-1 2.2-1.6 4-1.6s3.2.6 4 1.6" />
            </svg>
          </span>
          <p>{{ p.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.precepts {
  background: var(--panel);
  padding-block: 2.5rem 3.5rem;
  box-shadow: 0 10px 24px rgb(0 0 0 / 0.06);
}

.precepts__head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  text-align: center;
  margin-bottom: 2rem;
}

.precepts__head h2 {
  font-size: clamp(1.15rem, 2.5vw, 1.4rem);
  font-weight: 600;
}

.precepts__head p {
  max-width: 34rem;
  font-size: 0.7rem;
  line-height: 1.5;
}

.precepts__cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1rem, 3vw, 2rem);
}

.card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem 1.25rem 2rem;
  background: var(--white);
  border-radius: 6px;
  box-shadow: 0 8px 22px rgb(0 0 0 / 0.14);
}

.card__icon {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 4px;
  background: var(--blue);
  color: var(--white);
}

.card__icon svg {
  width: 1.5rem;
  height: 1.5rem;
}

.card p {
  font-size: 0.72rem;
  line-height: 1.7;
}

@media (max-width: 860px) {
  .precepts__cards {
    grid-template-columns: 1fr;
  }
}
</style>
