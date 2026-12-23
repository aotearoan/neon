<template>
  <div
    :class="[
      {
        'neon-dropdown--with-indicator': indicator,
        'neon-dropdown--open': modelValue,
        'neon-dropdown--open-on-hover': openOnHover,
        'neon-dropdown--icon-only': icon && !label,
        'neon-dropdown--disabled': disabled,
      },
      `neon-dropdown--${size}`,
      `neon-dropdown--${color}`,
    ]"
    class="neon-dropdown"
  >
    <div ref="dropdownButton">
      <!-- @slot optionally replace the dropdown button with a custom control -->
      <slot name="dropdown-button">
        <div v-if="isButtonStyle" class="neon-dropdown__button-wrapper">
          <neon-button
            :id="id"
            :alternate-color="alternateColor"
            :aria-expanded="modelValue"
            :button-style="dropdownStyle"
            :color="color"
            :disabled="disabled"
            :icon="icon"
            :icon-aria-label="iconAriaLabel"
            :icon-position="dropdownStyle === 'input' ? 'right' : 'left'"
            :indicator="indicator"
            :indicator-expanded="modelValue"
            :label="label"
            :size="size"
            aria-haspopup="true"
            class="neon-dropdown__button"
            @blur="onBlur()"
            @focus="onFocus()"
            @click.stop.prevent.capture="toggleOpen"
            @keydown.enter.stop.prevent.capture="toggleOpen"
            @keydown.space.stop.prevent.capture="toggleOpen"
          />
        </div>
        <div
          v-else
          :id="id"
          ref="dropdownButton"
          :tabindex="!disabled ? 0 : undefined"
          class="neon-dropdown__badge-wrapper"
          role="button"
          @click.stop.prevent.capture="toggleOpen"
          @keydown.enter.stop.prevent.capture="toggleOpen"
          @keydown.space.stop.prevent.capture="toggleOpen"
        >
          <neon-badge
            :alternate-color="alternateColor"
            :circular="dropdownStyle === 'circular-badge'"
            :color="color"
            :disabled="disabled"
            :icon="icon"
            :image="image"
            :image-alt="imageAlt"
            :label="label"
            :size="size"
            class="neon-dropdown__badge"
          />
          <neon-expansion-indicator
            v-if="indicator"
            :color="color"
            :disabled="disabled"
            :expanded="modelValue"
            class="neon-button__indicator"
          />
        </div>
      </slot>
    </div>
    <div class="neon-dropdown__click-blocker" />
    <div
      v-show="openOnHover || modelValue"
      ref="dropdownContent"
      :class="`neon-dropdown__content--${dropdownPlacement}`"
      class="neon-dropdown__content"
    >
      <!-- @slot The content of the open dropdown -->
      <slot></slot>
    </div>
  </div>
</template>

<script lang="ts" src="./NeonDropdown.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';
@use '../../../sass/includes/layout';
@use '../../../sass/includes/outline';

@mixin dropdown-size($offset) {
  .neon-dropdown__content {
    &--top-left,
    &--top-right {
      bottom: calc(100% + #{$offset} * var(--neon-space-4));
    }

    &--bottom-left,
    &--bottom-right {
      top: calc(100% + #{$offset} * var(--neon-space-4));
    }

    &--left-top,
    &--left-bottom {
      right: calc(100% + #{$offset} * var(--neon-space-4));
    }

    &--right-top,
    &--right-bottom {
      left: calc(100% + #{$offset} * var(--neon-space-4));
    }
  }
}

.neon-dropdown {
  position: relative;
  width: fit-content;

  @each $color in palettes.$neon-button-colors {
    &--#{$color}:not(.neon-dropdown--disabled) {
      .neon-dropdown__badge-wrapper {
        &:focus {
          .neon-dropdown__badge {
            @include outline.box-shadow-outline(var(--neon-color-outline-#{$color}));
          }
        }
      }
    }
  }

  &__content {
    position: absolute;
    z-index: var(--neon-z-index-below-top);
    border-radius: var(--neon-border-radius);
    overflow: hidden;
    min-width: var(--neon-min-width-dropdown);
    background-color: var(--neon-background-color-dropdown-content);
    box-shadow: var(--neon-box-shadow-dropdown);

    & > :deep(.neon-card-body) {
      @include layout.padding(0.75);
    }

    &--bottom-left,
    &--top-left {
      left: 0;
    }

    &--bottom-right,
    &--top-right {
      right: 0;
    }

    &--left-top,
    &--right-top {
      top: 0;
    }

    &--right-bottom,
    &--left-bottom {
      bottom: 0;
    }
  }

  &__content-close {
    display: none;
  }

  &--s {
    @include dropdown-size(1);

    &.neon-dropdown--open-on-hover {
      @include dropdown-size(0);
    }
  }

  &--m {
    @include dropdown-size(1);

    &.neon-dropdown--open-on-hover {
      @include dropdown-size(0);
    }
  }

  &--l {
    @include dropdown-size(1);

    &.neon-dropdown--open-on-hover {
      @include dropdown-size(0);
    }
  }

  &__click-blocker {
    display: none;
  }

  &--open,
  &--open-on-hover:hover {
    .neon-dropdown__content {
      border: var(--neon-border-width) var(--neon-border-style) var(--neon-border-color-dropdown);
    }
  }

  &--open-on-hover {
    .neon-dropdown__content {
      display: none;
    }

    &.neon-dropdown--open,
    &:hover {
      .neon-dropdown__content {
        display: flex;
      }

      .neon-expansion-indicator {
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
    }
  }

  &--open {
    .neon-dropdown__click-blocker {
      position: absolute;
      top: 0;
      left: 0;
      display: flex;
      width: 100%;
      height: 100%;
      z-index: var(--neon-z-index-top);
    }
  }

  &__button {
    flex: 1 0 auto;
    width: inherit;
    gap: var(--neon-space-8);
  }

  &__badge-wrapper {
    outline: none;
    flex-direction: row;
    align-items: center;
    cursor: pointer;

    .neon-expansion-indicator {
      margin-left: var(--neon-space-8);
    }

    :deep(.neon-dropdown__badge) {
      box-shadow: var(--neon-box-shadow);
      position: relative;

      &:not(.neon-badge--disabled) {
        opacity: 0.9;
      }
    }

    &:hover {
      .neon-dropdown__badge {
        opacity: 1;
      }
    }

    &:active {
      :deep(.neon-dropdown__badge) {
        &:not(.neon-badge--disabled) {
          .neon-badge__label,
          svg {
            top: 1rem;
          }
        }
      }
    }

    &:focus {
      outline: none;
    }
  }
}
</style>
