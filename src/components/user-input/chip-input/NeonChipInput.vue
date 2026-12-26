<template>
  <div class="neon-chip-input__wrapper">
    <div
      :class="[
        `neon-chip-input__container--${size}`,
        `neon-chip-input__container--${color}`,
        {
          'neon-chip-input__container--disabled': disabled,
          'neon-chip-input__container--focused': focused,
          'neon-chip-input__container--error': computedState === 'error',
        },
      ]"
      class="neon-chip-input__container"
      @click="focus()"
    >
      <template v-if="modelValue.length > 0">
        <neon-chip
          v-for="chipItem in modelValue"
          :id="chipItem.key"
          :key="chipItem.key"
          :color="chipItem.chipColor"
          :disabled="disabled"
          :icon="chipItem.icon"
          :label="chipItem.label"
          :size="size"
          action="remove"
          class="neon-chip-input__chip"
          @close="removeChip(chipItem)"
        />
      </template>
      <neon-input
        ref="chipInput"
        :autocomplete="autocomplete"
        :color="color"
        :disabled="disabled"
        :hide-icon="true"
        :inputmode="inputmode"
        :model-value="currentInputValue"
        :placeholder="placeholder"
        :size="size"
        :state="computedState"
        :state-highlight="stateHighlight"
        :state-icon="stateIcon"
        class="neon-chip-input__input"
        v-bind="sanitizedAttributes"
        @blur="onBlur()"
        @focus="onFocus()"
        @keydown="handleKeyDown"
        @update:model-value="handleInputChange"
      />
    </div>
    <span v-if="computedErrorMessage" class="neon-chip-input__error neon-color-error">
      {{ computedErrorMessage }}
    </span>
  </div>
</template>

<script lang="ts" src="./NeonChipInput.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';

.neon-chip-input {
  @each $color in palettes.$neon-chip-colors {
    &--#{$color} {
      .neon-chip-input__container {
        &--focused {
          border-color: var(--neon-color-#{$color});
          background-color: rgba(var(--neon-rgb-#{$color}), var(--neon-opacity-input-background-active));

          .neon-chip-input__input {
            :deep(.neon-input__textfield) {
              background-color: transparent;
            }
          }
        }
      }
    }
  }

  &__wrapper {
    position: relative;
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  &__container {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    border-radius: var(--neon-border-radius-input);
    padding-left: calc(3 * var(--neon-base-space));
    padding-right: calc(3 * var(--neon-base-space));
    padding-top: calc(0.5 * var(--neon-base-space));
    padding-bottom: calc(0.5 * var(--neon-base-space));
    border: var(--neon-border-width) var(--neon-border-style) var(--neon-border-color-input);
    background-color: var(--neon-background-color-input);
    box-shadow: var(--neon-inset-shadow);
    cursor: text;
    transition:
      border-color var(--neon-animation-speed-fast) ease-in-out,
      background-color var(--neon-animation-speed-fast) ease-in-out;

    .neon-chip-input__input {
      flex: 1;
      min-width: var(--neon-min-width-chip-input);

      :deep(.neon-input__textfield) {
        background-color: transparent;
        border: none;
        box-shadow: none;
        padding: 0;
      }
    }

    &--disabled {
      cursor: not-allowed;
      box-shadow: none;
      border-color: var(--neon-color-disabled-border);
      background-color: var(--neon-color-disabled-background);
      color: var(--neon-color-disabled-text);

      &::placeholder {
        color: var(--neon-color-disabled-text);
      }
    }

    &--error {
      border-color: var(--neon-color-error);
    }

    .neon-chip-input__chip {
      margin: calc(0.5 * var(--neon-base-space));

      & + .neon-chip-input__input {
        margin-left: var(--neon-base-space);
      }
    }

    &--xxs {
      min-height: var(--neon-size-xxs);

      .neon-chip-input__input {
        max-height: calc(var(--neon-size-xxs) - 2 * var(--neon-border-width));
      }

      .neon-chip-input__chip {
        height: calc(var(--neon-size-xxs) - 3 * var(--neon-base-space));
      }
    }

    &--xs {
      min-height: var(--neon-size-xs);

      .neon-chip-input__input {
        max-height: calc(var(--neon-size-xs) - 2 * var(--neon-border-width));
      }

      .neon-chip-input__chip {
        height: calc(var(--neon-size-xs) - 3 * var(--neon-base-space));
      }
    }

    &--s {
      min-height: var(--neon-size-s);

      .neon-chip-input__input {
        max-height: calc(var(--neon-size-s) - 2 * var(--neon-border-width));
      }

      .neon-chip-input__chip {
        height: calc(var(--neon-size-s) - 3 * var(--neon-base-space));
      }
    }

    &--m {
      min-height: var(--neon-size-m);

      .neon-chip-input__input {
        max-height: calc(var(--neon-size-m) - 2 * var(--neon-border-width));
      }

      .neon-chip-input__chip {
        height: calc(var(--neon-size-m) - 3 * var(--neon-base-space));
      }
    }

    &--l {
      min-height: var(--neon-size-l);

      .neon-chip-input__input {
        max-height: calc(var(--neon-size-l) - 2 * var(--neon-border-width));
      }

      .neon-chip-input__chip {
        height: calc(var(--neon-size-l) - 3 * var(--neon-base-space));
      }
    }
  }

  &__error {
    margin-top: calc(0.5 * var(--neon-base-space));
    font-size: var(--neon-font-size-xs);
    min-height: calc(var(--neon-font-size-xs) + var(--neon-base-space));
  }

  &__container {
    :deep(.neon-chip-input__input.neon-input--state-error) {
      .neon-input__text,
      .neon-input__textarea {
        background-color: transparent;
      }

      &.neon-input--focused .neon-input__text,
      &.neon-input--focused .neon-input__textarea {
        background-color: transparent;
      }
    }
  }
}
</style>
