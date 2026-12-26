<template>
  <footer class="neon-footer">
    <div class="neon-footer__container">
      <!-- @slot footer contents -->
      <slot></slot>
    </div>
  </footer>
</template>

<script lang="ts" src="./NeonFooter.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/layout';
@use '../../../sass/includes/responsive';

.neon-footer {
  display: flex;
  align-items: flex-start;
  background-color: var(--neon-background-color-footer);
  color: var(--neon-color-text-tertiary);
  margin: 0 calc(-1 * var(--neon-gutter));

  &__container {
    display: flex;
    flex-direction: row;
    justify-content: center;
    width: 100%;
    max-width: 100%;
    line-height: var(--neon-line-height-one);
    height: var(--neon-footer-height);

    @include responsive.responsive(larger-than-tablet) {
      padding: 0 var(--neon-gutter);
      font-size: var(--neon-font-size-m);
      max-width: var(--neon-max-width-page);
      margin: 0 auto;
    }

    @include responsive.responsive(tablet) {
      font-size: var(--neon-font-size-s);
      max-width: 100vw;
    }
  }
}
</style>
