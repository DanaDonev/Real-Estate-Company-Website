<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import FormField from '@/components/FormField.vue'
import AuthLayout from '@/components/AuthLayout.vue'

const email = ref('')
const password = ref('')
const errors = ref({})
const message = ref('')

function submit() {
  errors.value = {}
  message.value = ''

  if (!email.value.trim()) errors.value.email = 'Enter your email.'
  if (!password.value) errors.value.password = 'Enter your password.'
  if (Object.keys(errors.value).length) return

  // TODO: sign in with Supabase (supabase.auth.signInWithPassword)
  message.value = 'Logging in will work once the site is connected to Supabase.'
}
</script>

<template>
  <AuthLayout>
    <h1 class="auth__title">Sign in</h1>
    <p class="auth__lead">See documents, book viewings and follow your property.</p>

    <form class="auth__form" novalidate @submit.prevent="submit">
      <FormField v-model="email" label="Email" type="email" autocomplete="email" :error="errors.email" />
      <FormField v-model="password" label="Password" type="password" autocomplete="current-password" :error="errors.password" />

      <RouterLink to="/forgot-password" class="auth__forgot">Forgot password?</RouterLink>

      <p v-if="message" class="notice" role="status">{{ message }}</p>

      <button type="submit" class="btn btn-primary auth__submit">Sign in</button>
    </form>

    <p class="auth__switch">
      Don't have an account? <RouterLink to="/signup">Create one</RouterLink>
    </p>
  </AuthLayout>
</template>
