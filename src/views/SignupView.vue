<script setup>
import { reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import FormField from '@/components/FormField.vue'
import AuthLayout from '@/components/AuthLayout.vue'

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  passwordRepeat: '',
  acceptPrivacy: false,
  newProjects: false,
})
const errors = ref({})
const message = ref('')

function validate() {
  const e = {}
  if (!form.firstName.trim()) e.firstName = 'Enter your name.'
  if (!form.lastName.trim()) e.lastName = 'Enter your surname.'
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = 'Enter a valid email.'
  if (form.password.length < 8) e.password = 'Use at least 8 characters.'
  if (form.passwordRepeat !== form.password) e.passwordRepeat = 'The passwords do not match.'
  if (!form.acceptPrivacy) e.acceptPrivacy = 'You need to accept the privacy policy.'
  return e
}

function submit() {
  message.value = ''
  errors.value = validate()
  if (Object.keys(errors.value).length) return

  // TODO: create the account with Supabase (supabase.auth.signUp),
  // sending first_name, last_name, phone and the new-projects choice as user metadata.
  message.value =
    'Creating an account will work once the site is connected to Supabase. ' +
    'You will then get an email to confirm your address.'
}
</script>

<template>
  <AuthLayout>
    <h1 class="auth__title">Create an account</h1>
    <p class="auth__lead">Free. Unlocks documents and floor plans, and lets you book viewings.</p>

    <form class="auth__form" novalidate @submit.prevent="submit">
      <div class="field-row">
        <FormField v-model="form.firstName" label="Name" autocomplete="given-name" :error="errors.firstName" />
        <FormField v-model="form.lastName" label="Surname" autocomplete="family-name" :error="errors.lastName" />
      </div>
      <FormField v-model="form.email" label="Email" type="email" autocomplete="email" :error="errors.email" />
      <FormField v-model="form.phone" label="Phone" type="tel" autocomplete="tel" optional />
      <div class="field-row">
        <FormField v-model="form.password" label="Password" type="password" autocomplete="new-password" :error="errors.password" />
        <FormField v-model="form.passwordRepeat" label="Repeat password" type="password" autocomplete="new-password" :error="errors.passwordRepeat" />
      </div>

      <div class="auth__checks">
        <div>
          <label class="check">
            <input v-model="form.acceptPrivacy" type="checkbox" :aria-invalid="!!errors.acceptPrivacy" />
            <span>I accept the <a href="#">privacy policy</a>.</span>
          </label>
          <p v-if="errors.acceptPrivacy" class="field__error">{{ errors.acceptPrivacy }}</p>
        </div>
        <label class="check">
          <input v-model="form.newProjects" type="checkbox" />
          <span>Email me about new buildings.</span>
        </label>
      </div>

      <p v-if="message" class="notice" role="status">{{ message }}</p>

      <button type="submit" class="btn btn-primary auth__submit">Create account</button>
    </form>

    <p class="auth__switch">
      Already have an account? <RouterLink to="/login">Sign in</RouterLink>
    </p>
  </AuthLayout>
</template>
