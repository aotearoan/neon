<template>
  <div :class="{ 'neon-card-body--full-width': fullWidth }" class="neon-card-body">
    <!-- @slot card body content -->
    <slot></slot>
  </div>
</template>

<script lang="ts" src="./NeonCardBody.ts"></script>

<style lang="scss" scoped>
.neon-card-body {
  position: relative;
  background-color: var(--neon-background-color-card);

  &:first-child {
    border-top-left-radius: var(--neon-border-radius-card);
    border-top-right-radius: var(--neon-border-radius-card);
  }

  &:last-child {
    border-bottom-left-radius: var(--neon-border-radius-card);
    border-bottom-right-radius: var(--neon-border-radius-card);
  }

  &.neon-card-body--full-width {
    padding: 0;
    width: calc(100% + 2 * var(--neon-border-width-card));

    :deep(img) {
      margin-left: calc(-1 * var(--neon-border-width-card));
    }

    &:not(:first-child) {
      :deep(img) {
        margin-top: -1rem;
      }
    }

    & > :deep(*) {
      max-width: calc(100% + var(--neon-border-width-card));
      width: 100%;
    }

    &:first-child {
      & > :deep(*) {
        border-top-left-radius: var(--neon-border-radius-card);
        border-top-right-radius: var(--neon-border-radius-card);
      }
    }

    &:last-child {
      & > :deep(*) {
        border-bottom-left-radius: var(--neon-border-radius-card);
        border-bottom-right-radius: var(--neon-border-radius-card);
      }
    }
  }
}
</style>
