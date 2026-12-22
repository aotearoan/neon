<template>
  <div
    :class="[
      `neon-toggle--${toggleStyle}`,
      `neon-toggle--${color}`,
      `neon-toggle--${orientation}`,
      `neon-toggle--${size}`,
      { 'neon-toggle--disabled': disabled },
    ]"
    class="neon-toggle"
    role="radiogroup"
  >
    <template v-for="(option, index) in model" :key="option.key">
      <label
        :aria-checked="option.key === modelValue"
        :aria-disabled="disabled || option.disabled"
        :class="{
          'neon-toggle__label--disabled': disabled || option.disabled,
          'neon-toggle__label--checked': option.key === modelValue,
          'neon-toggle__label--with-icon': option.icon,
          'neon-toggle__label--with-slot-override': slots.option,
        }"
        :tabindex="!disabled && !option.disabled ? 0 : undefined"
        class="neon-toggle__label no-style"
        role="radio"
        @keydown.enter="selectOption(option)"
        @keydown.space.prevent="selectOption(option)"
      >
        <input
          :checked="option.key === modelValue"
          :disabled="disabled || option.disabled"
          :name="name"
          :tabindex="-1"
          :value="option.key"
          class="neon-toggle__input"
          type="radio"
          v-bind="sanitizedAttributes"
          @click="onInput(option)"
        />
        <div v-if="toggleStyle !== NeonToggleStyle.Toggle" class="neon-toggle__radio-button">
          <div v-if="option.key === modelValue" class="neon-toggle__radio-button-indicator"></div>
        </div>
        <!-- @slot This slot is for overriding the option rendering, it is passed two arguments:
  @binding {NeonToggleModel} option - the option for which to render additional content.
  @binding {number} index - the index of the option in the list. -->
        <slot :index="index" :option="option" name="option">
          <neon-icon
            v-if="option.icon"
            :color="toggleStyle === NeonToggleStyle.Toggle ? color : NeonInputColor.HighContrast"
            :disabled="disabled || option.disabled"
            :name="option.icon"
          />
          <span v-if="option.label">{{ option.label }}</span>
        </slot>
      </label>
      <!-- @slot slot for rendering additional option content:
  @binding {NeonToggleModel} option - the option for which to render additional content.
  @binding {number} index - the index of the option in the list. -->
      <div v-if="slots.additionalContent" class="neon-toggle__additional-content">
        <slot name="additionalContent" v-bind="{ option, index }"></slot>
      </div>
    </template>
  </div>
</template>

<script lang="ts" src="./NeonToggle.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';
@use '../../../sass/includes/outline';
@use '../../../sass/includes/toggle-mixins';

.neon-toggle {
  width: fit-content;
  height: fit-content;

  input {
    display: none;
  }

  &__label {
    user-select: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    white-space: nowrap;

    &:focus-visible {
      outline: none;
    }

    &--disabled {
      cursor: not-allowed;
    }
  }

  &--toggle {
    .neon-toggle__label {
      border: var(--neon-border-toggle);
      padding: var(--neon-space-8) var(--neon-space-12);
    }

    @include toggle-mixins.toggle-layout;

    @each $color in palettes.$neon-input-colors {
      &.neon-toggle--#{$color} {
        color: var(--neon-color-#{$color});

        .neon-toggle__label:not(.neon-toggle__label--disabled) {
          &.neon-toggle__label--checked {
            border: var(--neon-border-toggle-checked);
          }

          &:hover:not(.neon-toggle__label--disabled),
          &:focus-visible {
            background-color: var(--neon-color-hover);
          }
        }

        &.neon-toggle--disabled .neon-toggle__label,
        .neon-toggle__label--disabled {
          color: var(--neon-color-disabled-text);
        }

        &.neon-toggle--disabled .neon-toggle__label--checked,
        .neon-toggle__label--disabled.neon-toggle__label--checked {
          color: var(--neon-color-disabled-text);
          border: var(--neon-border-toggle-checked);
        }
      }
    }
  }

  &--card,
  &--table,
  &--radio-buttons {
    align-items: flex-start;

    .neon-toggle__label {
      padding: var(--neon-space-8) 0;
    }

    .neon-toggle__radio-button {
      transition: background-color ease-in-out var(--neon-animation-speed-fast);
    }

    @include toggle-mixins.radio-button-layout;

    @each $color in palettes.$neon-input-colors {
      &.neon-toggle--#{$color}:not(.neon-toggle--disabled) {
        .neon-toggle__label:not(.neon-toggle__label--disabled) {
          .neon-toggle__radio-button {
            border: var(--neon-border-width) var(--neon-border-style) var(--neon-color-#{$color});
            background: var(--neon-background-radio-button);
          }

          color: var(--neon-color-radio-button-label);

          &:focus-visible {
            .neon-toggle__radio-button {
              @include outline.box-shadow-outline(var(--neon-color-outline-#{$color}));
            }
          }

          &:focus-visible {
            border-bottom-color: var(--neon-color-#{$color});
          }

          &.neon-toggle__label--checked {
            color: var(--neon-color-text-secondary);

            .neon-toggle__radio-button {
              border: var(--neon-border-width-radio-button) var(--neon-border-style) var(--neon-color-#{$color});
              background: var(--neon-color-#{$color});

              &-indicator {
                background-color: var(--neon-background-color);
                box-shadow: var(--neon-box-shadow);
              }
            }
          }
        }

        &.neon-toggle--card {
          .neon-toggle__label {
            &.neon-toggle__label--checked,
            &.neon-toggle__label:hover,
            &.neon-toggle__label:focus-visible {
              border-color: var(--neon-color-#{$color});
            }
          }

          &.neon-toggle--table {
            .neon-toggle__label:not(.neon-toggle__label--disabled) {
              &.neon-toggle__label:hover,
              &.neon-toggle__label:focus-visible {
                background-color: rgba(var(--neon-rgb-#{$color}), 0.03125);
                border-bottom-color: var(--neon-border-color);

                .neon-toggle__radio-button {
                  box-shadow: none;
                }
              }
            }
          }
        }
      }
    }

    &.neon-toggle--disabled .neon-toggle__label,
    .neon-toggle__label--disabled {
      color: var(--neon-color-disabled-text);

      .neon-toggle__radio-button {
        color: var(--neon-color-disabled-text);
        border: var(--neon-border-style) var(--neon-border-width) var(--neon-color-disabled-border);
      }

      &.neon-toggle__label--checked .neon-toggle__radio-button {
        border: none;
        background-color: var(--neon-color-disabled-border);

        &-indicator {
          background-color: var(--neon-color-disabled-background);
        }
      }
    }
  }

  &--card {
    gap: var(--neon-space-16);

    .neon-toggle__label {
      padding: var(--neon-space-16);
      border: var(--neon-border-input);
      width: 100%;
      border-radius: var(--neon-border-radius-input);
    }
  }

  &.neon-toggle--table {
    width: 100%;
    align-items: center;
    gap: 0;
    border-top: var(--neon-border);

    .neon-toggle__label {
      outline: none;
      padding: var(--neon-space-16);
      padding-left: var(--neon-space-8);
      border-bottom: var(--neon-border);
      width: 100%;
      border-radius: 0;
      gap: var(--neon-space-20);

      .neon-toggle__radio-button {
        align-self: center;

        &:not(.neon-toggle__label--disabled):not(.neon-toggle__label--checked) {
          border-color: var(--neon-border-color);
        }
      }
    }
  }

  &--horizontal {
    flex-direction: row;
    gap: var(--neon-space-24);
  }

  &--disabled,
  &--disabled .neon-toggle__label {
    cursor: not-allowed;
  }
}
</style>
