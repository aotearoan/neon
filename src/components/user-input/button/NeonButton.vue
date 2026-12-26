<template>
  <neon-link
    v-if="href"
    ref="button"
    :class="classes"
    :disabled="disabled || state !== NeonState.Ready"
    :href="disabled ? void 0 : href"
    :tabindex="!disabled ? 0 : -1"
    class="neon-button"
    no-style
    outline-style="none"
    role="button"
    v-bind="sanitizedAttributes"
    @keydown.space.prevent="clickLink"
  >
    <neon-icon
      v-if="icon || state !== NeonState.Ready"
      :color="
        buttonStyle === NeonButtonStyle.Solid
          ? NeonButtonColor.Inverse
          : buttonStyle === NeonButtonStyle.Input
            ? NeonButtonColor.HighContrast
            : color
      "
      :disabled="disabled"
      :name="iconName"
    />
    <span v-if="label" class="neon-button__label">{{ label }}</span>
  </neon-link>
  <button
    v-else
    ref="button"
    :class="classes"
    :disabled="disabled || state !== NeonState.Ready"
    :tabindex="!disabled ? 0 : -1"
    :type="buttonType"
    class="neon-button"
    v-bind="sanitizedAttributes"
    @click="clickButton"
  >
    <neon-icon
      v-if="icon || state !== NeonState.Ready"
      :aria-label="iconAriaLabel"
      :color="
        buttonStyle === NeonButtonStyle.Solid
          ? color === NeonButtonColor.LowContrast
            ? NeonButtonColor.HighContrast
            : NeonButtonColor.Inverse
          : buttonStyle === NeonButtonStyle.Input
            ? NeonButtonColor.HighContrast
            : color
      "
      :disabled="disabled"
      :name="iconName"
    />
    <span v-if="label || buttonStyle === 'input'" class="neon-button__label">
      {{ label || (buttonStyle === 'input' && '') }}
    </span>
    <neon-expansion-indicator
      v-if="indicator"
      :color="
        buttonStyle === NeonButtonStyle.Text
          ? color
          : buttonStyle === NeonButtonStyle.Solid && color === NeonButtonColor.LowContrast
            ? NeonButtonColor.HighContrast
            : buttonStyle === NeonButtonStyle.Input
              ? NeonButtonColor.LowContrast
              : NeonButtonColor.Inverse
      "
      :disabled="disabled"
      :expanded="indicatorExpanded"
      class="neon-button__indicator"
    />
  </button>
</template>

<script lang="ts" src="./NeonButton.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';
@use '../../../sass/includes/responsive';
@use '../../../sass/includes/outline';

@mixin gradient-button($from-color, $to-color) {
  --neon-gradient-button-c1: var(--neon-color-#{$from-color});
  --neon-gradient-button-c2: var(--neon-color-#{$to-color});

  background: linear-gradient(
    var(--neon-background-gradient-angle),
    var(--neon-gradient-button-c1) var(--neon-background-gradient-offset),
    var(--neon-gradient-button-c2) 100%
  );
  transition: all ease-in-out var(--neon-animation-speed-fast);
  transition: background ease-in-out 0ms;

  &:active:not(.neon-button--disabled),
  &:hover:not(.neon-button--disabled) {
    background: linear-gradient(
      var(--neon-background-gradient-angle),
      var(--neon-gradient-button-c1) var(--neon-background-gradient-offset-hover),
      var(--neon-gradient-button-c2) 100%
    );
  }

  &:focus-visible:not(.neon-button--disabled):not(.neon-button--no-outline) {
    @include outline.box-shadow-outline(var(--neon-color-outline-#{$from-color}));
  }
}

@mixin solid-button($color) {
  transition: all ease-in-out var(--neon-animation-speed-fast);
  transition: background ease-in-out 0ms;
  background: linear-gradient(
    var(--neon-background-solid-button-light-#{$color}),
    var(--neon-background-solid-button-dark-#{$color})
  );

  &:hover:not(.neon-button--disabled) {
    background: linear-gradient(
      var(--neon-background-solid-button-light-#{$color}),
      var(--neon-background-solid-button-light-#{$color})
    );
  }

  &:hover:not(.neon-button--disabled),
  &:active:not(.neon-button--disabled) {
    background: var(--neon-background-solid-button-dark-#{$color});
  }

  &:focus-visible:not(.neon-button--disabled):not(.neon-button--no-outline) {
    @include outline.box-shadow-outline(var(--neon-color-outline-#{$color}));
  }
}

@mixin outline-button($color) {
  transition: all ease-in-out var(--neon-animation-speed-fast);
  border: var(--neon-border-width-outline-button) var(--neon-border-style)
    var(--neon-border-color-outline-button-inactive-#{$color});

  &:not(.neon-button--disabled) {
    $text-color: var(--neon-background-outline-button-active-#{$color});
    @if ($color == 'high-contrast') {
      $text-color: var(--neon-color-text-primary);
    } @else if ($color == 'low-contrast') {
      $text-color: var(--neon-color-text-tertiary);
    } @else if ($color == 'inverse') {
      $text-color: var(--neon-color-inverse);
    }

    color: $text-color;
  }

  &:hover:not(.neon-button--disabled),
  &:active:not(.neon-button--disabled) {
    @if ($color == 'inverse') {
      &,
      :deep(.neon-icon) {
        color: var(--neon-color-text-primary);
      }
    } @else {
      &,
      :deep(.neon-icon) {
        color: var(--neon-color-inverse);
      }
    }
  }

  &:hover:not(.neon-button--disabled) {
    background: var(--neon-background-outline-button-hover-#{$color});
    border-color: var(--neon-background-outline-button-hover-#{$color});
  }

  &:active:not(.neon-button--disabled) {
    background: var(--neon-background-outline-button-active-#{$color});
    border-color: var(--neon-background-outline-button-active-#{$color});
  }

  &:focus-visible:not(.neon-button--disabled):not(.neon-button--no-outline) {
    @include outline.box-shadow-outline(var(--neon-color-outline-#{$color}));
  }
}

@mixin text-button($color) {
  transition: all ease-in-out var(--neon-animation-speed-fast);
  color: var(--neon-color-#{$color});

  @if ($color == 'high-contrast') {
    color: var(--neon-color-text-primary);
  } @else if ($color == 'low-contrast') {
    color: var(--neon-color-text-tertiary);
  }

  &:not(.neon-button--text-transparent) {
    background: var(--neon-background-color-text-button);
  }

  &:hover:not(.neon-button--disabled),
  &:focus-visible:not(.neon-button--disabled) {
    background: var(--neon-background-color-text-button-hover);
  }

  &:active:not(.neon-button--disabled) {
    background: var(--neon-background-color-text-button-active);
  }
}

@mixin input-button($color) {
  &:active:not(.neon-button--disabled),
  &:focus-visible:not(.neon-button--disabled) {
    background-color: rgba(var(--neon-rgb-#{$color}), var(--neon-opacity-input-background-active));
    border: var(--neon-border-width-input) var(--neon-border-style) var(--neon-color-#{$color});
  }
}

@mixin button-extra-small {
  height: var(--neon-size-xs);
  min-height: var(--neon-size-xs);
  font-size: var(--neon-font-size-xs);
  font-weight: var(--neon-font-weight-bold);
  line-height: var(--neon-line-height-one);
  padding: 0 calc(0.75 * (var(--neon-size-xs) - var(--neon-font-size-xs)));

  :deep(.neon-icon) {
    width: calc(var(--neon-font-size-xs) * var(--neon-line-height-one));
    height: calc(var(--neon-font-size-xs) * var(--neon-line-height-one));
  }

  &.neon-button--icon-only {
    min-width: var(--neon-size-xs);
    padding: 0;

    &.neon-button--circular {
      border-radius: 50%;
    }

    :deep(.neon-icon) {
      width: var(--neon-font-size-m);
      height: var(--neon-font-size-m);
    }
  }
}

@mixin button-small {
  height: var(--neon-size-s);
  min-height: var(--neon-size-s);
  font-size: var(--neon-font-size-s);
  line-height: var(--neon-line-height-one);
  padding: 0 calc(0.75 * (var(--neon-size-s) - var(--neon-font-size-s)));

  :deep(.neon-icon) {
    width: calc(var(--neon-font-size-s) * var(--neon-line-height-one));
    height: calc(var(--neon-font-size-s) * var(--neon-line-height-one));
  }

  &.neon-button--icon-only {
    min-width: var(--neon-size-s);
    padding: 0;

    &.neon-button--circular {
      border-radius: 50%;
    }

    :deep(.neon-icon) {
      width: var(--neon-font-size-l);
      height: var(--neon-font-size-l);
    }
  }
}

@mixin button-medium {
  height: var(--neon-size-m);
  min-height: var(--neon-size-m);
  font-size: var(--neon-font-size-m);
  line-height: var(--neon-line-height-one);
  padding: 0 calc(0.75 * (var(--neon-size-m) - var(--neon-font-size-m)));

  :deep(.neon-icon) {
    width: calc(var(--neon-font-size-m) * var(--neon-line-height-one));
    height: calc(var(--neon-font-size-m) * var(--neon-line-height-one));
  }

  &.neon-button--icon-only {
    min-width: var(--neon-size-m);
    padding: 0;

    &.neon-button--circular {
      border-radius: 50%;
    }

    :deep(.neon-icon) {
      width: var(--neon-font-size-xl);
      height: var(--neon-font-size-xl);
    }
  }
}

@mixin button-large {
  height: var(--neon-size-l);
  min-height: var(--neon-size-l);
  font-size: var(--neon-font-size-m);
  line-height: var(--neon-line-height-one);
  padding: 0 calc(0.75 * (var(--neon-size-l) - var(--neon-font-size-m)));

  :deep(.neon-icon) {
    width: calc(var(--neon-font-size-m) * var(--neon-line-height-one));
    height: calc(var(--neon-font-size-m) * var(--neon-line-height-one));
  }

  &.neon-button--icon-only {
    min-width: var(--neon-size-l);
    padding: 0;

    &.neon-button--circular {
      border-radius: 50%;
    }

    :deep(.neon-icon) {
      width: var(--neon-font-size-xxl);
      height: var(--neon-font-size-xxl);
    }
  }
}

@mixin button-extra-large {
  height: var(--neon-size-xl);
  font-size: var(--neon-h5-size);
  line-height: var(--neon-line-height-one);
  padding: 0 calc(0.75 * (var(--neon-size-xl) - var(--neon-h5-size)));

  :deep(.neon-icon) {
    width: calc(var(--neon-h5-size) * var(--neon-line-height-one));
    height: calc(var(--neon-h5-size) * var(--neon-line-height-one));
  }

  &.neon-button--icon-only {
    min-width: var(--neon-size-xl);
    padding: 0;

    &.neon-button--circular {
      border-radius: 50%;
    }

    :deep(.neon-icon) {
      width: var(--neon-font-size-xxl);
      height: var(--neon-font-size-xxl);
    }
  }

  border-radius: var(--neon-border-radius-button-xl);

  @include responsive.responsive(tablet) {
    @include button-large;
  }
}

.neon-button {
  margin-left: 0;
  margin-right: 0;
  cursor: pointer;
  text-decoration: none;
  font-family: var(--neon-font-family-button);
  border-radius: var(--neon-border-radius-button);
  font-weight: var(--neon-font-weight-button);
  text-transform: var(--neon-text-transform-button);
  letter-spacing: var(--neon-letter-spacing-button);
  display: flex;
  align-items: center;
  justify-content: center;
  width: fit-content;
  outline: none;
  user-select: none;

  &--xs {
    @include button-extra-small;
  }

  &--s {
    @include button-small;
  }

  &--m {
    @include button-medium;
  }

  &--l {
    @include button-large;
  }

  &--xl {
    @include button-extra-large;
  }

  .neon-button__label {
    white-space: nowrap;
    text-align: left;
  }

  &:active:not(.neon-button--disabled).neon-button--ready {
    .neon-button__label,
    :deep(.neon-icon) {
      position: relative;
      top: 1rem;
    }

    :deep(.neon-button__indicator) {
      top: 1rem;
    }
  }

  &.neon-button--full-width {
    width: 100%;
    justify-content: center;

    .neon-button__label {
      text-align: center;
    }
  }

  &--icon-left {
    :deep(.neon-icon) {
      margin-right: var(--neon-space-8);
    }
  }

  &--icon-right {
    :deep(.neon-icon) {
      order: 1;
      margin-left: var(--neon-space-8);
    }
  }

  @each $color in palettes.$neon-button-colors {
    &--#{$color} {
      &.neon-button--solid:not(.neon-button--disabled) {
        @if ($color == 'inverse') {
          color: var(--neon-color-solid-button-inverse);
        } @else if ($color == 'low-contrast') {
          color: var(--neon-color-solid-button-inverse);
        } @else {
          color: var(--neon-color-solid-button);
        }

        @include solid-button($color);

        @each $alternateColor in palettes.$neon-button-colors {
          &.neon-button--alternate-color-#{$alternateColor}:not(.neon-button--disabled) {
            @include gradient-button($color, $alternateColor);
          }
        }
      }

      &.neon-button--outline {
        @include outline-button($color);
      }

      &.neon-button--text {
        @include text-button($color);
      }

      &.neon-button--input {
        @include input-button($color);
      }
    }
  }

  &--solid {
    border: none;
    box-shadow: var(--neon-box-shadow);
    color: var(--neon-color-inverse);

    &:active {
      box-shadow: var(--neon-inset-shadow);
    }

    &.neon-button--disabled {
      color: var(--neon-color-disabled-text);
      background: var(--neon-color-disabled-background);
      box-shadow: none;
    }
  }

  &--outline {
    background: var(--neon-background-color-outline-button);

    &.neon-button--disabled {
      color: var(--neon-color-disabled-text);
      border-color: var(--neon-color-disabled-border);
    }
  }

  &.neon-button--text {
    background-color: transparent;
    border: none;

    &.neon-button--disabled {
      &:not(.neon-button--text-transparent) {
        background: var(--neon-color-disabled-background);
      }

      color: var(--neon-color-disabled-text);
    }
  }

  &.neon-button--input {
    border-radius: var(--neon-border-radius-input);
    border: var(--neon-border-input);
    background-color: var(--neon-background-color-input);
    color: var(--neon-color-input);

    &.neon-button--disabled {
      color: var(--neon-color-disabled-text);
      border: var(--neon-border-input-disabled);
    }
  }

  &--state-loading,
  &--state-success,
  &--state-error {
    &:not(.neon-button--with-icon) {
      .neon-button__label {
        opacity: 0;
      }

      :deep(.neon-icon) {
        position: absolute;
        z-index: var(--neon-z-index-above);
      }
    }
  }

  &--state-loading {
    cursor: progress;
  }

  &__indicator:not(:first-child) {
    margin-left: var(--neon-space-8);
  }

  &--disabled {
    cursor: not-allowed;

    &:is(.neon-link) {
      cursor: not-allowed;
    }
  }
}
</style>
