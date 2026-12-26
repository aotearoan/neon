<template>
  <header class="neon-top-nav">
    <div class="neon-top-nav__container">
      <!-- @slot top navigation contents -->
      <slot></slot>
    </div>
  </header>
</template>

<script lang="ts" src="./NeonTopNav.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/layout';
@use '../../../sass/includes/responsive';

.neon-top-nav {
  @include responsive.responsive(larger-than-tablet) {
    --neon-gutter: var(--neon-space-24);
  }

  width: 100%;
  position: sticky;
  top: 0;
  left: 0;
  display: flex;
  z-index: var(--neon-z-index-above-3);
  background-color: var(--neon-background-color-top-nav);
  border-bottom: var(--neon-border-width-top-nav) var(--neon-border-style) var(--neon-border-color-top-nav);

  &__container {
    padding: 0 var(--neon-gutter);
    width: 100%;
    max-width: 100vw;
    display: flex;
    flex-direction: row;
    align-items: center;
  }

  @include responsive.responsive(larger-than-tablet) {
    height: var(--neon-top-nav-height-desktop);
  }

  @include responsive.responsive(tablet) {
    height: var(--neon-top-nav-height-tablet);
  }

  @include responsive.responsive(mobile-large) {
    height: var(--neon-top-nav-height-mobile);
  }
}
</style>
