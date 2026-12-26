<template>
  <div
    :class="{
      'neon-focus-layout--with-sticky-buttons': stickyButtons,
    }"
    class="neon-focus-layout"
  >
    <div class="neon-focus-layout__container">
      <!-- @slot the page contents -->
      <slot name="default"></slot>
    </div>
  </div>
</template>

<script lang="ts" src="./NeonFocusLayout.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/responsive';

.neon-focus-layout {
  position: relative;
  padding-bottom: calc(var(--neon-space-20) + var(--neon-height-mobile-menu) + var(--neon-border-width));
  width: 100%;
  max-width: calc(var(--neon-max-width-page-narrow) + 2 * var(--neon-gutter));
  margin: 0 auto;
  flex: 1 0 auto;

  .neon-focus-layout__container {
    padding-left: var(--neon-gutter);
    padding-right: var(--neon-gutter);
    gap: var(--neon-space-32);
    width: 100%;

    @include responsive.responsive(mobile-large) {
      min-height: 100%;
    }
  }

  &.neon-focus-layout--with-sticky-buttons {
    padding-bottom: calc(
      var(--neon-height-focus-layout-sticky-buttons) + var(--neon-space-20) + var(--neon-height-mobile-menu) +
        var(--neon-height-mobile-menu-indicator)
    );
  }
}
</style>
