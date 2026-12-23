<template>
  <div
    :class="[
      { 'neon-notification-counter--large-count': count > 9, 'neon-notification-counter--active': active },
      `neon-notification-counter--${color}`,
    ]"
    class="neon-notification-counter"
  >
    {{ count > 9 ? '9+' : count }}
  </div>
</template>

<script lang="ts" src="./NeonNotificationCounter.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';

.neon-notification-counter {
  transform: scale(0);
  transition: transform linear var(--neon-animation-speed-fast);
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  font-size: 12rem;
  z-index: var(--neon-z-index-above);
  position: absolute;
  width: 23rem;
  height: 23rem;
  top: -10rem;
  right: -10rem;
  user-select: none;
  font-weight: var(--neon-font-weight-medium);

  @each $color in palettes.$neon-notification-counter-colors {
    &--#{$color} {
      color: var(--neon-color-inverse);
      background-color: var(--neon-color-#{$color});
    }
  }

  &--active {
    transform: scale(1);
    transition: transform cubic-bezier(0.175, 0.885, 0.32, 1.275) var(--neon-animation-speed-slow);
  }
}
</style>
