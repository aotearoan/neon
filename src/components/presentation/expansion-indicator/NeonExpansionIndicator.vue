<template>
  <div
    :class="[
      {
        'neon-expansion-indicator--expanded': expanded,
        'neon-expansion-indicator--disabled': disabled,
      },
      `neon-expansion-indicator--${color}`,
    ]"
    class="neon-expansion-indicator"
    role="presentation"
  >
    <svg height="16" preserveAspectRatio="xMidYMid" viewbox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">
      <g class="neon-expansion-indicator__container">
        <line class="neon-expansion-indicator__line1" stroke="currentColor" x1="2" x2="8" y1="8" y2="8"></line>
        <line class="neon-expansion-indicator__line2" stroke="currentColor" x1="14" x2="8" y1="8" y2="8"></line>
      </g>
    </svg>
  </div>
</template>

<script lang="ts" src="./NeonExpansionIndicator.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';

.neon-expansion-indicator__line1,
.neon-expansion-indicator__line2 {
  stroke-width: 1;
  stroke-linecap: round;
  transition: all ease-in-out var(--neon-animation-speed-fast);
  transform-origin: 8rem 8rem;
}

.neon-expansion-indicator {
  display: flex;
  font-size: var(--neon-font-size-m);
  position: relative;

  &__container {
    transition: all ease-in-out var(--neon-animation-speed-fast);
    transform: translateY(2rem);
  }

  &__line1 {
    transform: rotate(35deg);
    transition: all ease-in-out var(--neon-animation-speed-fast) !important;
  }

  &__line2 {
    transform: rotate(-35deg);
    transition: all ease-in-out var(--neon-animation-speed-fast) !important;
  }

  &--expanded {
    .neon-expansion-indicator__container {
      transform: translateY(-2rem);
    }

    .neon-expansion-indicator__line1 {
      transform: rotate(-35deg);
    }

    .neon-expansion-indicator__line2 {
      transform: rotate(35deg);
    }
  }

  color: var(--neon-color-inverse);

  @each $color in palettes.$neon-icon-colors {
    &--#{$color} {
      color: var(--neon-color-#{$color});
    }
  }

  &--disabled {
    color: var(--neon-color-disabled-text);
  }
}
</style>
