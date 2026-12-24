<template>
  <div class="neon-labelled-content">
    <label
      :class="{ 'neon-labelled-content__label--important': important }"
      class="no-style neon-labelled-content__label"
    >
      {{ label }}
    </label>
    <!-- @slot slot for adding labelled content. NOTE: for a single line value use the value property instead -->
    <slot name="default">
      <span v-if="value" :class="{ 'neon-number': numeric }" class="neon-labelled-content__value">{{ value }}</span>
    </slot>
  </div>
</template>

<script lang="ts" src="./NeonLabelledContent.ts"></script>

<style lang="scss" scoped>
.neon-labelled-content {
  display: flex;
  flex-direction: column;
  align-self: flex-start;
  justify-content: flex-start;
  width: 100%;
  margin-bottom: var(--neon-space-4);
  font-weight: var(--neon-font-weight-semi-bold);
  --neon-color-link: var(--neon-color-text-secondary);
  --neon-color-link-hover: var(--neon-color-text-secondary);
  --neon-color-link-visited: var(--neon-color-text-secondary);

  &__label {
    color: var(--neon-color-text-tertiary);
    font-size: var(--neon-font-size-s);
    font-weight: var(--neon-font-weight-normal);
    margin: var(--neon-space-8) 0;

    &--important {
      color: var(--neon-color-text-primary);
    }
  }
}
</style>
