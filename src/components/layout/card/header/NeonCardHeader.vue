<template>
  <div class="neon-card-header">
    <!-- @slot card header content -->
    <slot></slot>
  </div>
</template>

<script lang="ts" src="./NeonCardHeader.ts"></script>

<style lang="scss" scoped>
.neon-card-header {
  flex-direction: row;
  justify-content: space-between;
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

  .neon-h1,
  .neon-h2,
  .neon-h3,
  .neon-h4,
  .neon-h5,
  .neon-h6,
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
</style>
