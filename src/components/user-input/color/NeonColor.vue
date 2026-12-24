<template>
  <div
    :class="[`neon-color--${size}`, `neon-color--${color}`, { 'neon-color--disabled': disabled }]"
    class="neon-color"
  >
    <neon-input
      v-if="!pickerOnly"
      v-model="localValue"
      :color="color"
      :disabled="disabled"
      :hide-icon="true"
      :pattern="'#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})'"
      :placeholder="placeholder"
      :size="size"
      class="neon-color__text-input"
      type="text"
      v-bind="attrs"
    >
    </neon-input>
    <neon-input
      :id="id"
      v-model="localValue"
      :color="color"
      :disabled="disabled"
      :hide-icon="true"
      :size="size"
      class="neon-color__input"
      type="color"
      v-bind="attrs"
    >
    </neon-input>
    <div
      :style="`background-color:${modelValue || '#000000'};box-shadow: 0 0 0 2rem ${modelValue || '#000000'}4D`"
      class="neon-color__indicator"
    ></div>
  </div>
</template>

<script lang="ts" src="./NeonColor.ts"></script>

<style lang="scss" scoped>
.neon-color {
  position: relative;
  width: fit-content;
  max-width: 150rem;

  &__input {
    position: absolute;
    right: 0;
    opacity: 0;
    z-index: var(--neon-z-index-above);

    &:not(:focus-within) + .neon-color__indicator {
      box-shadow: none !important;
    }

    :deep(.neon-icon) {
      display: none;
    }
  }

  &__indicator {
    position: absolute;
    top: 0;
    right: 0;
    border-radius: var(--neon-border-radius-input-color);
    border: var(--neon-border);
    margin: var(--neon-space-8);
  }

  &--s {
    .neon-color__input {
      width: var(--neon-size-s);
    }

    .neon-color__indicator {
      width: calc(var(--neon-size-s) - var(--neon-space-12));
      height: calc(var(--neon-size-s) - var(--neon-space-12));
      margin: var(--neon-space-6);
    }

    :deep(.neon-input) {
      .neon-icon {
        right: calc(var(--neon-size-s) + var(--neon-space-4));
      }
    }
  }

  &--m {
    .neon-color__input {
      width: var(--neon-size-m);
    }

    .neon-color__indicator {
      width: calc(var(--neon-size-m) - var(--neon-space-16));
      height: calc(var(--neon-size-m) - var(--neon-space-16));
    }

    :deep(.neon-input) {
      .neon-icon {
        right: calc(var(--neon-size-m) + var(--neon-space-4));
      }
    }
  }

  &--l {
    .neon-color__input {
      width: var(--neon-size-l);
    }

    .neon-color__indicator {
      width: calc(var(--neon-size-l) - var(--neon-space-16));
      height: calc(var(--neon-size-l) - var(--neon-space-16));
    }

    :deep(.neon-input) {
      .neon-icon {
        right: calc(var(--neon-size-l) + var(--neon-space-8));
      }
    }
  }

  &--disabled {
    cursor: not-allowed;
  }
}
</style>
