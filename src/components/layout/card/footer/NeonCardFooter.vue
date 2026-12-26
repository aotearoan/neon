<template>
  <div class="neon-card-footer">
    <!-- @slot card footer content -->
    <slot></slot>
  </div>
</template>

<script lang="ts" src="./NeonCardFooter.ts"></script>

<style lang="scss" scoped>
.neon-card-footer {
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  gap: var(--neon-space-16);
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
}
</style>
