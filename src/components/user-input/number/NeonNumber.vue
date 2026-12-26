<template>
  <neon-field-group
    :class="[
      `neon-number--${size}`,
      `neon-number--${color}`,
      {
        'neon-number--disabled': disabled,
        'neon-number--editable': editable,
        'neon-number--with-buttons': spinButtons,
      },
    ]"
    class="neon-number"
    indicator-style="external"
  >
    <neon-button
      v-if="spinButtons"
      :aria-label="decrementLabel"
      :disabled="disabled || (min !== undefined && min === modelValue)"
      :size="size"
      button-style="outline"
      class="neon-number__decrement"
      color="high-contrast"
      icon="minus"
      @click="decrement()"
    />
    <neon-input
      :id="id"
      :aria-valuemax="max"
      :aria-valuemin="min"
      :aria-valuenow="modelValue"
      :color="color"
      :disabled="disabled || !editable"
      :inputmode="inputmode"
      :max="max"
      :min="min"
      :model-value="displayValue"
      :placeholder="placeholder"
      :size="size"
      :step="computedStep"
      class="neon-number__input"
      role="spinbutton"
      type="text"
      v-bind="sanitizedAttributes"
      @blur="onBlur()"
      @focus="onFocus()"
      @update:model-value="valueChanged"
      @keydown.up.prevent="increment()"
      @keydown.down.prevent="decrement()"
    />
    <neon-button
      v-if="spinButtons"
      :aria-label="incrementLabel"
      :disabled="disabled || (max !== undefined && max === modelValue)"
      :size="size"
      button-style="outline"
      class="neon-number__increment"
      color="high-contrast"
      icon="plus"
      @click="increment()"
    />
  </neon-field-group>
</template>

<script lang="ts" src="./NeonNumber.ts" />

<style lang="scss" scoped>
@use 'sass:list';
@use '../../../sass/includes/palettes';

.neon-number {
  @each $color in palettes.$neon-input-colors {
    &.neon-number--#{$color}:not(.neon-number--with-buttons) {
      :deep(.neon-input__textfield) {
        border: var(--neon-border-width) var(--neon-border-style) var(--neon-border-color-input);

        &:focus {
          border: var(--neon-border-width) var(--neon-border-style) var(--neon-color-#{$color});
        }
      }
    }
  }

  :deep(.neon-button) {
    &:not(.neon-button--disabled).neon-number__increment {
      border-left: var(--neon-border);
    }

    &.neon-button--disabled {
      &.neon-number__decrement,
      &.neon-number__increment {
        background-color: var(--neon-color-disabled-background);
        border: none;
      }
    }
  }

  &:not(.neon-number--editable) {
    &:not(.neon-number--disabled) .neon-number__input {
      :deep(.neon-input__textfield) {
        box-shadow: none;
        background-color: var(--neon-color-disabled-background);
        color: inherit;
        -webkit-text-fill-color: inherit;
      }
    }
  }

  &.neon-number--disabled {
    :deep(.neon-button) {
      &.neon-button--disabled {
        &.neon-number__decrement,
        &.neon-number__increment {
          border: var(--neon-border-width) var(--neon-border-style) var(--neon-color-disabled-border);
        }
      }
    }

    &:not(.neon-number--with-buttons) {
      :deep(.neon-input__textfield) {
        border: var(--neon-border-width) var(--neon-border-style) var(--neon-color-disabled-border);
      }
    }
  }

  &--with-buttons.neon-number {
    &--s {
      max-width: calc(4 * var(--neon-size-s));
    }

    &--m {
      max-width: calc(4 * var(--neon-size-m));
    }

    &--l {
      max-width: calc(4 * var(--neon-size-l));
    }

    :deep(.neon-input) {
      .neon-input__textfield {
        padding-right: var(--neon-space-8);
        font-variant: tabular-nums;
        border-right: none;
        -moz-appearance: textfield;

        &::-webkit-outer-spin-button,
        &::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
      }

      .neon-icon {
        display: none;
      }
    }
  }
}
</style>
