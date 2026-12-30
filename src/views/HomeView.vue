<script setup>
import { company } from '@/config/company'
import heroImage from '@/assets/images/hero.jpg'

const steps = [
  {
    title: 'Browse',
    text: 'See every building, apartment, parking space and storage room, with plans, prices and availability.',
  },
  {
    title: 'Create an account',
    text: 'Unlock the technical documents, detailed floor plans and the property certificate.',
  },
  {
    title: 'Book a viewing',
    text: 'Pick an apartment, add a parking space or storage room, and choose a time that suits you.',
  },
  {
    title: 'Become an owner',
    text: 'Your contract and monthly electricity and water bills arrive in My properties.',
  },
]
</script>

<template>
  <section class="hero" :style="{ backgroundImage: `url(${heroImage})` }">
    <div class="hero__overlay" aria-hidden="true"></div>
    <div class="container hero__content">
      <p class="hero__company">{{ company.name }}</p>
      <h1 class="hero__title">Find your apartment, from the first visit to the keys.</h1>
      <RouterLink to="/apartments" class="btn btn-primary hero__button">Find an apartment</RouterLink>
    </div>
  </section>

  <section class="how">
    <div class="container">
      <h2 class="how__title">How it works</h2>
      <p class="how__lead">Everything from the first look to the utility bills happens here.</p>
      <ol class="how__steps">
        <li v-for="(step, i) in steps" :key="step.title">
          <span class="how__number" aria-hidden="true">{{ i + 1 }}</span>
          <h3 class="how__step-title">{{ step.title }}</h3>
          <p class="how__text">{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: min(92vh, 860px);
  display: flex;
  background-color: #4a3d3b;
  background-size: cover;
  background-position: center 40%;
  color: #ffffff;
}

/* Darkens the image so the white text stays readable */
.hero__overlay {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 60% 45% at 50% 50%, rgba(22, 14, 13, 0.45) 0%, rgba(22, 14, 13, 0) 100%),
    linear-gradient(180deg, rgba(22, 14, 13, 0.6) 0%, rgba(22, 14, 13, 0.3) 40%, rgba(22, 14, 13, 0.6) 100%);
}

.hero__content {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding-top: 80px;
}

.hero__company {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-rose);
  margin-bottom: 18px;
}

.hero__title {
  max-width: 900px;
  font-size: clamp(38px, 6vw, 68px);
  line-height: 1.05;
  font-weight: 800;
  text-shadow: 0 2px 24px rgba(0, 0, 0, 0.25);
}

.hero__button {
  margin-top: 32px;
  min-height: 52px;
  padding: 0 32px;
  font-size: 16px;
}

/* ---------- How it works ---------- */
.how {
  background: var(--color-surface);
  padding: 80px 0;
}

.how__title {
  font-size: 34px;
  font-weight: 800;
}

.how__lead {
  margin-top: 6px;
  font-size: 17px;
  color: var(--color-text-muted);
}

.how__steps {
  list-style: none;
  margin: 32px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 28px;
}

.how__number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius);
  background: var(--color-rose-tint);
  color: var(--color-primary);
  font-weight: 800;
  margin-bottom: 14px;
}

.how__step-title {
  font-size: 19px;
  font-weight: 800;
  margin-bottom: 6px;
}

.how__text {
  color: var(--color-text-muted);
  line-height: 1.6;
}
</style>
