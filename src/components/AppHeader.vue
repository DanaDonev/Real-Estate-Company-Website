<script setup>
import { RouterLink } from 'vue-router'
import { company } from '@/config/company'

// "overlay" = transparent header on top of the home page image
defineProps({
  overlay: { type: Boolean, default: false },
})

const links = [
  { to: '/', label: 'Home' },
  { to: '/buildings', label: 'Buildings' },
  { to: '/apartments', label: 'Apartments' },
  { to: '/#contact', label: 'Contact' },
]
</script>

<template>
  <header class="header" :class="{ 'header--overlay': overlay }">
    <div class="container header__inner">
      <RouterLink to="/" class="header__logo">{{ company.name }}</RouterLink>
      <nav class="header__nav" aria-label="Main">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to">{{ link.label }}</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  background: var(--color-ink);
  color: #ffffff;
}

.header--overlay {
  position: absolute;
  inset: 0 0 auto;
  z-index: 10;
  background: transparent;
}

.header__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 32px;
  min-height: 80px;
}

.header__logo {
  font-size: 20px;
  font-weight: 800;
  color: #ffffff;
  text-decoration: none;
}

.header__nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 28px;
}

.header__nav a {
  color: #ffffff;
  text-decoration: none;
  font-weight: 500;
  opacity: 0.88;
}

.header__nav a:hover {
  opacity: 1;
  text-decoration: underline;
}

.header__nav a.router-link-exact-active {
  opacity: 1;
  font-weight: 700;
}
</style>
