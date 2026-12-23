<template>
  <div
    :class="[
      `neon-field-group--${indicatorStyle}`,
      `neon-field-group--${color}`,
      { 'neon-field-group--disabled': disabled },
    ]"
    class="neon-field-group"
  >
    <!-- @slot The slot for the inputs, buttons and input indicators to compose into a single component -->
    <slot></slot>
  </div>
</template>

<script lang="ts" src="./NeonFieldGroup.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';

.neon-field-group {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;

  &.neon-field-group--external {
    & > :deep(*) {
      &,
      & > input,
      & .neon-button {
        border-radius: 0;
        min-height: 100%;
      }

      &:first-child {
        &,
        & > input,
        & .neon-button {
          border-top-left-radius: var(--neon-border-radius-input);
          border-bottom-left-radius: var(--neon-border-radius-input);
        }
      }

      &:not(:first-child) {
        &,
        & > input,
        & .neon-button {
          &:not(:focus) {
            border-left: none;
          }
        }

        & > input,
        & .neon-button {
          &:focus {
            margin-left: calc(-1 * var(--neon-border-width));
            margin-right: calc(-1 * var(--neon-border-width));
            width: calc(100% + 2 * var(--neon-border-width));
          }
        }
      }

      &:last-child {
        &,
        & > input,
        & .neon-button {
          border-top-right-radius: var(--neon-border-radius-input);
          border-bottom-right-radius: var(--neon-border-radius-input);
        }
      }
    }

    & > :deep(.neon-input) {
      & > :deep(input:focus) {
        max-width: 100%;
      }
    }

    :deep(.neon-button:hover) {
      z-index: var(--neon-z-index-above-2);
    }

    :deep(.neon-button + .neon-button) {
      border-left: none;
    }
  }

  &.neon-field-group--internal {
    border: var(--neon-border-input);
    border-radius: var(--neon-border-radius-input);

    :deep(.neon-input-indicator) {
      background-color: var(--neon-background-color-input);
      border: none;

      &:not(:last-child) {
        .neon-input-indicator__label {
          padding-right: 0;
        }

        .neon-input-indicator__icon {
          min-width: 16rem;
          margin-left: var(--neon-space-12);
          width: 16rem;

          svg {
            width: 16rem;
            min-width: 16rem;
          }
        }
      }
    }

    @each $color in palettes.$neon-input-colors {
      &.neon-field-group--#{$color} {
        &:focus-within {
          border-color: var(--neon-color- #{$color});

          :deep(.neon-input-indicator) {
            background-color: rgba(var(--neon-rgb- #{$color}), var(--neon-opacity-input-background-active));
          }
        }
      }
    }

    &.neon-field-group--disabled {
      border-color: var(--neon-color-disabled-border);

      :deep(.neon-input-indicator) {
        background-color: var(--neon-color-disabled-background);
      }
    }

    & > :deep(*) {
      &,
      & > input {
        border-radius: 0;
        border: none;
        min-height: 100%;
      }
    }

    & > :deep(.neon-input) {
      & > input:focus {
        max-width: 100%;
      }
    }

    & > :deep(*) {
      &:first-child {
        &,
        & > input {
          border-top-left-radius: var(--neon-border-radius-input);
          border-bottom-left-radius: var(--neon-border-radius-input);
        }
      }

      &:last-child {
        &,
        & > input {
          border-top-right-radius: var(--neon-border-radius-input);
          border-bottom-right-radius: var(--neon-border-radius-input);
        }
      }
    }
  }

  :deep(.neon-button) {
    z-index: var(--neon-z-index-above);

    &:not(:first-child) {
      margin-left: calc(-1 * var(--neon-border-width));
    }
  }

  :deep(.neon-number) {
    width: 100%;

    .neon-number__input input.neon-input__textfield {
      &,
      &:focus {
        border: none;
      }
    }
  }
}
</style>
