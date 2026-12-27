<script lang="ts" setup></script>

<template>
  <div class="not-found">
    <h1 class="neon-h0">404</h1>
    <h2 class="neon-h1">Not Found</h2>
    <p>They page you're looking for does not exist.<br />Please check the URL or select another page from the menu.</p>
  </div>
</template>

<style lang="scss">
@use '../../../sass/includes/responsive';

.not-found {
  height: 75%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;

  @include responsive.responsive(mobile-large) {
    height: 60%;
  }

  h1 {
    font-size: 20vw;
    font-weight: var(--neon-font-weight-semi-bold);
    color: var(--app-color-404);

    @include responsive.responsive(tablet) {
      font-size: 30vw;
    }
  }

  h2 {
    font-weight: var(--neon-font-weight-semi-bold);
  }

  p {
    font-size: var(--neon-font-size-l);
  }
}
</style>
