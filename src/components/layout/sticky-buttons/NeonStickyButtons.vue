<template>
  <div class="neon-sticky-buttons">
    <div class="neon-sticky-buttons__container">
      <!-- @slot slot for adding buttons -->
      <slot></slot>
    </div>
  </div>
</template>

<script lang="ts" src="./NeonStickyButtons.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/responsive';

.neon-sticky-buttons {
  width: 100%;

  &__container {
    flex-direction: row;
    gap: var(--neon-space-16);
  }

  @include responsive.responsive(mobile-large) {
    min-height: var(--neon-min-height-sticky-buttons);

    .neon-sticky-buttons__container {
      background-color: var(--neon-background-color-sticky-buttons);
      position: fixed;
      width: 100%;
      bottom: calc(var(--neon-height-mobile-menu) + var(--neon-height-mobile-menu-indicator));
      left: 0;
      padding: var(--neon-space-16);
      flex-direction: column-reverse;
      gap: var(--neon-space-8);
      z-index: var(--neon-z-index-below-top);

      &:before {
        content: '';
        position: absolute;
        top: calc(-1 * var(--neon-space-16));
        background: linear-gradient(to bottom, transparent, var(--neon-background-color));
        width: 100%;
        height: 16rem;
        pointer-events: none;
        touch-action: none;
      }

      :deep(.neon-button) {
        width: 100%;
      }
    }
  }
}
</style>
