<template>
  <div :class="id" class="neon-grid-area">
    <!-- @slot This slot is for grid area content -->
    <slot />
  </div>
</template>

<script lang="ts" src="./NeonGridArea.ts"></script>

<style lang="scss" scoped>
@use '../../../../sass/includes/responsive';

.neon-grid-area {
  display: flex;
  width: 100%;
  max-width: 100%;

  & > :deep(.neon-card) {
    flex: 1 0 auto;

    & > .neon-card-body {
      flex: 0 1 auto;

      @include responsive.responsive(mobile-large) {
        flex: 0 0 auto;
      }
    }

    & > .neon-card-body:last-child,
    & > .neon-card-footer:last-child {
      flex: 1 0 auto;
    }
  }
}
</style>
