<template>
  <div
    v-if="icon"
    :class="[`neon-icon--name-${name}`, `neon-icon--${color}`, { 'neon-icon--disabled': disabled }]"
    class="neon-icon"
    v-bind="sanitizedAttributes"
    v-html="icon"
  ></div>
</template>

<script lang="ts" src="./NeonIcon.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';

.neon-icon {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;

  $neon-icon-colors: (low-contrast, high-contrast, inverse, brand, accent, primary, info, success, warn, error);

  @each $color in $neon-icon-colors {
    &--#{$color}:not(.neon-icon--disabled) {
      color: var(--neon-color-#{$color});
      transition: color ease-in-out var(--neon-animation-speed-fast);
    }
  }

  &.neon-icon--disabled {
    color: var(--neon-color-disabled-text);
  }
}
</style>
