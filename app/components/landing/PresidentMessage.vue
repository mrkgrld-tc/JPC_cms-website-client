<template>
  <section class="message">
    <div class="container message__inner">
      <div class="message__copy">
        <svg class="message__quote" viewBox="0 0 48 36" aria-hidden="true">
          <path
            fill="currentColor"
            d="M0 22C0 10 7 3 18 0l2 4c-6 2-9 5-9 9h8v14H0zM27 22c0-12 7-19 18-22l2 4c-6 2-9 5-9 9h8v14H27z"
          />
        </svg>
        <blockquote>
          At John Paul College, we believe true education forms not just the mind, but the whole
          person — grounded in faith, driven by purpose, and rooted in service to others.
        </blockquote>
        <div class="message__who">
          <p class="message__name">Dr. Rosalina S. Andaya</p>
          <p class="message__role">President, John Paul College</p>
        </div>
        <NuxtLink to="/president-message" class="btn">Read the full message
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </NuxtLink>
      </div>

      <figure class="message__photo">
        <img src="/images/president.jpg" alt="Dr. Rosalina S. Andaya, President of John Paul College" width="161" height="170" />
      </figure>
    </div>
  </section>
</template>

<style scoped>
.message {
  position: relative;
  margin-top: 4.5rem;
  padding-block: clamp(5rem, 12vw, 8rem) 4rem;
  color: var(--white);
  background: linear-gradient(180deg, #0a2fc4 0%, #04127a 100%);
  clip-path: polygon(0 4.5rem, 100% 0, 100% 100%, 0 100%);
}

.message__inner {
  display: grid;
  grid-template-columns: 1fr minmax(0, 0.8fr);
  gap: clamp(1.5rem, 5vw, 4rem);
  align-items: center;
}

.message__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1.25rem;
  text-align: right;
  min-width: 0;
}

.message__quote {
  width: 2.25rem;
  align-self: flex-start;
  color: var(--white);
}

blockquote {
  margin: 0;
  max-width: 24rem;
  font-size: 0.78rem;
  line-height: 1.7;
}

.message__name {
  font-size: clamp(1.4rem, 3vw, 1.75rem);
  font-weight: 600;
  line-height: 1.2;
}

.message__role {
  font-size: 0.78rem;
  font-weight: 500;
}

.message .btn {
  color: var(--ink);
}

.message__photo {
  margin: 0;
  min-width: 0;
}

.message__photo img {
  width: 100%;
  height: auto;
  aspect-ratio: 161 / 170;
  object-fit: cover;
  border-radius: 4px;
}

@media (max-width: 720px) {
  .message__inner {
    grid-template-columns: 1fr;
  }
  .message__copy {
    align-items: flex-start;
    text-align: left;
  }
  .message__photo {
    order: -1;
    max-width: 18rem;
  }
}
</style>
