<script setup>
import { company } from '@/config/company'
import heroImage from '@/assets/images/hero.jpg'
</script>

<template>
  <section class="hero" :style="{ backgroundImage: `url(${heroImage})` }">
    <div class="hero__overlay" aria-hidden="true"></div>
    <div class="container hero__content">
      <p class="hero__company">{{ company.name }}</p>
      <h1 class="hero__title">Find your apartment, from the first visit to the keys.</h1>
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
</style>
