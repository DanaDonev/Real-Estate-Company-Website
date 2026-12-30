<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import FormField from '@/components/FormField.vue'
import AuthLayout from '@/components/AuthLayout.vue'

const email = ref('')
const error = ref('')
const message = ref('')

function submit() {
  error.value = ''
  message.value = ''

  if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) {
    error.value = 'Enter a valid email.'
    return
  }

  // TODO: send the reset link with Supabase (supabase.auth.resetPasswordForEmail)
  message.value = 'Sending the reset link will work once the site is connected to Supabase.'
}
</script>

<template>
  <AuthLayout>
    <h1 class="auth__title">Forgot your password?</h1>
    <p class="auth__lead">Enter your email and we will send you a link to choose a new one.</p>

    <form class="auth__form" novalidate @submit.prevent="submit">
      <FormField v-model="email" label="Email" type="email" autocomplete="email" :error="error" />

      <p v-if="message" class="notice" role="status">{{ message }}</p>

      <button type="submit" class="btn btn-primary auth__submit">Send reset link</button>
    </form>

    <p class="auth__switch">
      Remembered it? <RouterLink to="/login">Back to sign in</RouterLink>
    </p>
  </AuthLayout>
</template>
