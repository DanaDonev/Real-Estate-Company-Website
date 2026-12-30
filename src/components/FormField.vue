<script setup>
// A text field with the label inside it. The label moves up when you type.
defineProps({
  label: { type: String, required: true },
  type: { type: String, default: 'text' },
  autocomplete: { type: String, default: undefined },
  error: { type: String, default: '' },
  optional: { type: Boolean, default: false },
})

const model = defineModel({ type: String, default: '' })
const id = `field-${Math.random().toString(36).slice(2, 9)}`
</script>

<template>
  <div class="ff">
    <div class="ff__box" :class="{ 'ff__box--error': error }">
      <input
        :id="id"
        v-model="model"
        class="ff__input"
        :type="type"
        :autocomplete="autocomplete"
        placeholder=" "
        :aria-invalid="!!error"
        :aria-describedby="error ? `${id}-error` : undefined"
      />
      <label :for="id" class="ff__label">
        {{ label }}<span v-if="optional" class="ff__optional"> (optional)</span>
      </label>
    </div>
    <p v-if="error" :id="`${id}-error`" class="ff__error">{{ error }}</p>
  </div>
</template>

<style scoped>
.ff__box {
  position: relative;
}

.ff__input {
  width: 100%;
  height: 48px;
  padding: 18px 12px 4px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-bg);
  color: var(--color-text);
  font: inherit;
  font-size: 14px;
  transition:
    border-color 0.15s,
    background 0.15s,
    box-shadow 0.15s;
}

.ff__input:hover {
  border-color: var(--color-border-strong);
}

.ff__input:focus {
  outline: none;
  background: #ffffff;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-rose-tint);
}

.ff__label {
  position: absolute;
  left: 13px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 14px;
  color: var(--color-text-muted);
  pointer-events: none;
  transition:
    top 0.15s,
    font-size 0.15s,
    color 0.15s;
}

/* label moves up when the field is focused or has text */
.ff__input:focus + .ff__label,
.ff__input:not(:placeholder-shown) + .ff__label {
  top: 14px;
  font-size: 11px;
  font-weight: 600;
}

.ff__input:focus + .ff__label {
  color: var(--color-primary);
}

.ff__optional {
  font-weight: 400;
}

.ff__box--error .ff__input {
  border-color: var(--color-primary);
  background: #ffffff;
}

.ff__error {
  margin-top: 4px;
  font-size: 12px;
  font-weight: 600;
  color: var(--color-primary);
}
</style>
