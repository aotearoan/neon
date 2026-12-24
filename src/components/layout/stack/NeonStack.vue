<template>
  <div :class="`neon-stack--gap-${gap}`" class="neon-stack">
    <!-- @slot stack contents -->
    <slot></slot>
  </div>
</template>

<script lang="ts" src="./NeonStack.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/responsive';
@use '../../../sass/includes/layout';

.neon-stack {
  flex-direction: column;
  justify-content: flex-start;
  width: 100%;

  @include layout.layout-gaps;
}
</style>
