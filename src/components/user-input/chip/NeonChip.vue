<template>
  <transition name="neon-transition-chip">
    <div
      v-if="open"
      ref="chip"
      :aria-disabled="disabled"
      :class="[
        `neon-chip--${size}`,
        `neon-chip--${color}`,
        `neon-chip--${action}`,
        { 'neon-chip--disabled': disabled, 'neon-chip--active': active },
      ]"
      :role="role"
      :tabindex="!disabled ? 0 : undefined"
      class="no-style neon-chip"
      v-bind="attrs"
      @click="clicked()"
      @keyup="keyUp"
      @keydown.space.prevent="keyDown()"
      @keydown.enter="keyDown()"
      @keydown.delete="action === 'remove' && keyDown()"
    >
      <neon-icon v-if="icon" :color="color" :disabled="disabled" :name="icon" class="neon-chip__icon" />
      <span class="neon-chip__label">{{ label }}</span>
      <neon-icon v-if="action === 'remove'" :color="color" :disabled="disabled" class="neon-chip__close" name="times" />
    </div>
  </transition>
</template>

<script lang="ts" src="./NeonChip.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';

@mixin chip-size($size, $font-size, $icon-size, $padding) {
  height: calc(var(--neon-size-#{$size}) - var(--neon-space-8));
  font-size: var(--neon-font-size-#{$font-size});
  transition: transform var(--neon-animation-speed-fast) ease-in-out;
  padding-left: calc(#{$padding} * var(--neon-space-4));

  &.neon-chip--click {
    padding-right: calc(#{$padding} * var(--neon-space-4));
  }

  &.neon-chip--remove {
    padding-right: calc(0.667 * #{$padding} * var(--neon-space-4));
  }

  .neon-chip__icon {
    max-height: var(--neon-font-size-#{$font-size});
    max-width: var(--neon-font-size-#{$font-size});
  }

  .neon-chip__close {
    max-height: calc(#{$icon-size} * var(--neon-space-4));
    max-width: calc(#{$icon-size} * var(--neon-space-4));
    margin-left: var(--neon-space-6);
  }
}

.neon-chip {
  outline: none;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  flex: 0 0 auto;
  user-select: none;
  border-radius: var(--neon-border-radius-chip);
  width: fit-content;
  font-weight: var(--neon-font-weight-normal);
  letter-spacing: var(--neon-letter-spacing-m);

  @each $color in palettes.$neon-chip-colors {
    &.neon-chip--#{$color} {
      &:not(.neon-chip--disabled) {
        background-color: var(--neon-background-color-#{$color});
        color: var(--neon-color-#{$color}-chip);

        &:focus,
        &:hover {
          background-color: var(--neon-color-hover-#{$color});
        }
      }
    }
  }

  &.neon-chip--disabled {
    background-color: var(--neon-color-disabled-background);
    color: var(--neon-color-disabled-text);
  }

  &--xxs {
    @include chip-size('xs', 'xxxs', 2.5, 1.5);
  }

  &--xs {
    @include chip-size('xs', 'xxs', 3, 2);
  }

  &--s {
    @include chip-size('s', 'xs', 4, 3);
  }

  &--m {
    @include chip-size('m', 's', 4.5, 3);
  }

  &--l {
    @include chip-size('l', 'm', 5, 5);
  }

  &:not(.neon-chip--disabled) {
    cursor: pointer;

    &:active,
    &.neon-chip--active {
      transform: scale(0.95);
    }
  }

  .neon-chip__icon + .neon-chip__label {
    margin-left: var(--neon-space-8);
  }

  &--disabled {
    cursor: not-allowed;
  }
}

.neon-transition-chip-leave-active {
  transform: scale(0.5);
  transition: transform var(--neon-animation-speed-fast) ease-in-out;
}
</style>
