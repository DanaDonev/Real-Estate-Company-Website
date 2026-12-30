<script setup>
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const route = useRoute()
// Pages with a full-width image at the top set meta.overlayHeader in the router
const overlay = computed(() => route.meta.overlayHeader === true)
</script>

<template>
  <AppHeader :overlay="overlay" />
  <main>
    <RouterView />
  </main>
  <AppFooter />
</template>
