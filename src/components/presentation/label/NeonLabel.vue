<template>
  <div
    :class="[
      `neon-label--${color}`,
      alternateColor ? `neon-label--alternate-color-${alternateColor}` : '',
      `neon-label--${size}`,
      icon ? `neon-label--icon-${iconPosition}` : '',
      {
        'neon-label--with-icon': icon,
        'neon-label--with-label': label,
        'neon-label--disabled': disabled,
      },
    ]"
    class="neon-label"
  >
    <neon-icon v-if="icon" :color="color" :disabled="disabled" :name="icon" class="neon-label__icon" />
    <span v-if="label" class="neon-label__label">{{ label }}</span>
  </div>
</template>

<script lang="ts" src="./NeonLabel.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/layout';
@use '../../../sass/includes/gradient';
@use '../../../sass/includes/palettes';

@mixin neon-label-size($neon-label-height, $neon-height-scalar, $neon-label-font-size) {
  height: calc(var(--neon-size-#{$neon-label-height}) - #{$neon-height-scalar} * var(--neon-space-4));
  min-width: calc(var(--neon-size-#{$neon-label-height}) - #{$neon-height-scalar} * var(--neon-space-4));
  font-size: var(--neon-font-size-#{$neon-label-font-size});

  .neon-label__label {
    line-height: var(--neon-font-size-#{$neon-label-font-size});
  }

  .neon-label__icon {
    height: var(--neon-font-size-#{$neon-label-font-size});
  }
}

.neon-label {
  @each $color in palettes.$neon-label-colors {
    &--#{$color} {
      color: var(--neon-color-#{$color});
      background: var(--neon-background-color-#{$color});

      @each $alternateColor in palettes.$neon-label-colors {
        &.neon-label--alternate-color-#{$alternateColor} {
          color: var(--neon-color-text-primary);
          background: linear-gradient(
            90deg,
            var(--neon-background-color-#{$color}),
            var(--neon-background-color-#{$alternateColor})
          );

          .neon-label__label {
            @include gradient.neon-gradient-text($color, $alternateColor);
          }
        }
      }
    }
  }

  &.neon-label--disabled {
    color: var(--neon-color-disabled-text);
    background: var(--neon-color-disabled-background);
  }

  &--xxs {
    padding: 0 var(--neon-space-4);
    @include neon-label-size('xxs', 0, 'xxs');
  }

  &--xs {
    padding: 0 var(--neon-space-6);
    @include neon-label-size('xs', 1, 'xs');
  }

  &--s {
    padding: 0 var(--neon-space-8);
    @include neon-label-size('s', 1, 's');
  }

  &--m {
    padding: 0 calc(3.5 * var(--neon-space-4));
    @include neon-label-size('m', 1, 'm');
  }

  &--l {
    padding: 0 var(--neon-space-16);
    @include neon-label-size('l', 1, 'l');
  }

  text-transform: var(--neon-text-transform-label);
  border-radius: var(--neon-border-radius-label);
  letter-spacing: var(--neon-letter-spacing-s);
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  user-select: none;
  min-width: fit-content;
  width: fit-content;
  font-weight: var(--neon-font-weight-medium);

  &__label {
    white-space: nowrap;
  }

  &--with-icon {
    &:not(.neon-label--with-label) {
      padding: 0;
    }

    &.neon-label--with-label {
      &.neon-label--icon-left .neon-label__icon {
        margin-right: var(--neon-space-4);
      }

      &.neon-label--icon-right .neon-label__icon {
        order: 1;
        margin-left: var(--neon-space-4);
      }
    }
  }
}
</style>
