<template>
  <div
    :class="{
      'neon-field--optional': optional,
      'neon-field--disabled': disabled,
      'neon-field--with-message': !noMessage,
    }"
    class="neon-field"
  >
    <span class="neon-field__label-wrapper">
      <label v-if="label" :for="labelFor" class="neon-field__label">{{ label }}</label>
      <span v-if="optional" class="neon-field__optional">{{ optionalLabel }}</span>
    </span>
    <div class="neon-field__contents">
      <!-- @slot optionally wrap the field with the label -->
      <slot></slot>
      <span
        v-if="!noMessage"
        :class="`neon-color-${messageColor || 'text-tertiary'}`"
        class="neon-field__message"
        @click.prevent.stop=""
      >
        {{ message }}
      </span>
    </div>
  </div>
</template>

<script lang="ts" src="./NeonField.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/responsive';
@use '../../../sass/includes/typography';

.neon-field {
  width: 100%;
  margin-bottom: var(--neon-margin-bottom-field);

  label.neon-field__label {
    margin-bottom: 0;
  }

  &__label-wrapper {
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    margin-bottom: var(--neon-space-4);
    gap: var(--neon-space-6);
    @include typography.label;
  }

  &__optional {
    font-size: var(--neon-font-size-s);
    color: var(--neon-color-text-tertiary);
    user-select: none;
  }

  &.neon-field--disabled {
    cursor: not-allowed;

    .neon-field__message,
    .neon-field__label {
      color: var(--neon-color-disabled-text);
    }
  }

  &--with-message {
    .neon-field__message {
      bottom: 0;
      font-size: var(--neon-font-size-s);
      min-height: calc(var(--neon-font-size-s) * var(--neon-line-height-ratio));
      height: 100%;
      text-transform: none;
      letter-spacing: initial;
      font-weight: var(--neon-font-weight-normal);
      max-width: var(--neon-max-paragraph-width);
    }
  }

  & + :deep(.neon-switch) {
    margin-top: calc(var(--neon-font-size-xs) + var(--neon-space-16));
  }
}
</style>
