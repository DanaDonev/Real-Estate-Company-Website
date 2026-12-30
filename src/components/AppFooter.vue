<script setup>
import { company } from '@/config/company'

const year = new Date().getFullYear()
</script>

<template>
  <footer id="contact" class="footer">
    <div class="container footer__inner">
      <p class="footer__name">{{ company.name }}</p>
      <div class="footer__contact">
        <p>{{ company.phone }}</p>
        <p>{{ company.email }}</p>
        <p>{{ company.address }}</p>
      </div>
    </div>
    <div class="container footer__bottom">© {{ year }} {{ company.name }}</div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--color-ink);
  color: rgba(255, 255, 255, 0.85);
  padding: 48px 0 24px;
  font-size: 15px;
}

.footer__inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 24px;
}

.footer__name {
  font-size: 20px;
  font-weight: 800;
  color: #ffffff;
}

.footer__contact {
  display: grid;
  gap: 4px;
}

.footer__bottom {
  margin-top: 32px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 13px;
  color: rgba(255, 255, 255, 0.55);
}
</style>
