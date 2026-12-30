<script setup>
import { RouterLink } from 'vue-router'
import { company } from '@/config/company'
import logo from '@/assets/images/logo.png'

// "overlay" = transparent header on top of the home page image
defineProps({
  overlay: { type: Boolean, default: false },
})

const links = [
  { to: '/', label: 'Home' },
  { to: '/buildings', label: 'Buildings' },
  { to: '/apartments', label: 'Apartments' },
  { to: '/contact', label: 'Contact' },
]
</script>

<template>
  <header class="header" :class="{ 'header--overlay': overlay }">
    <div class="container header__inner">
      <RouterLink to="/" class="header__logo">
        <img :src="logo" alt="" class="header__logo-img" />
        <span>{{ company.name }}</span>
      </RouterLink>
      <div class="header__right">
        <nav class="header__nav" aria-label="Main">
          <RouterLink v-for="link in links" :key="link.to" :to="link.to">{{ link.label }}</RouterLink>
        </nav>
        <RouterLink to="/login" class="btn header__signin">Sign in</RouterLink>
      </div>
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
  background: rgba(0, 0, 0, 0.5);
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
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 20px;
  font-weight: 800;
  color: #ffffff;
  text-decoration: none;
}

.header__logo-img {
  height: 40px;
  width: auto;
}

.header__right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 32px;
}

.header__signin {
  min-height: 42px;
  padding: 0 20px;
  background: #ffffff;
  color: var(--color-ink);
}

.header__signin:hover {
  background: var(--color-rose-tint);
  color: var(--color-ink);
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
