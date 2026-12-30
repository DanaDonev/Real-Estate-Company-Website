<script setup>
// Split screen for sign in, sign up and forgot password:
// the building photo on the left, the form (passed in as the slot) on white on the right.
import heroImage from '@/assets/images/hero.jpg'
</script>

<template>
  <div class="split">
    <div class="split__photo" :style="{ backgroundImage: `url(${heroImage})` }" aria-hidden="true"></div>

    <section class="split__form">
      <div class="split__inner">
        <slot />
      </div>
    </section>
  </div>
</template>

<style scoped>
.split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: calc(100vh - 80px);
}

.split__photo {
  background-color: #4a3d3b;
  background-size: cover;
  background-position: center 40%;
}

.split__form {
  background: var(--color-surface); /* solid white panel */
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 48px 24px 48px clamp(32px, 7vw, 112px); /* form sits nearer the photo, not in the middle */
}

.split__inner {
  width: 100%;
  max-width: 360px;
}

/* phones and small tablets: the photo becomes a strip above the form */
@media (max-width: 860px) {
  .split {
    grid-template-columns: 1fr;
    min-height: 0;
  }

  .split__photo {
    min-height: 140px;
  }

  .split__form {
    justify-content: center;
    padding: 32px 20px 56px;
  }
}
</style>
