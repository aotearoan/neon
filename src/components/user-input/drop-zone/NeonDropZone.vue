<template>
  <div
    ref="dropzone"
    :class="[
      {
        'neon-drop-zone--disabled': disabled,
        'neon-square neon-drop-zone--circular': circular,
        'neon-drop-zone--active': active,
      },
      `neon-drop-zone--state-${state}`,
    ]"
    class="neon-drop-zone"
  >
    <!-- @slot Drop zone content (e.g. images, text etc...) -->
    <div class="neon-drop-zone__container">
      <slot></slot>
    </div>
  </div>
</template>

<script lang="ts" src="./NeonDropZone.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/layout';

.neon-drop-zone {
  border: var(--neon-border-drop-zone);
  border-radius: var(--neon-border-radius);
  @include layout.padding(1, true);
  cursor: copy;
  background-color: var(--neon-background-color-drop-zone);
  color: var(--neon-color-drop-zone);
  transition:
    background-color ease-in-out var(--neon-animation-speed-fast),
    color ease-in-out var(--neon-animation-speed-fast),
    border-left-color ease-in-out var(--neon-animation-speed-fast),
    border-top-color ease-in-out var(--neon-animation-speed-fast),
    border-bottom-color ease-in-out var(--neon-animation-speed-fast),
    border-right-color ease-in-out var(--neon-animation-speed-fast);

  &--circular {
    border-radius: 50%;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;

    &:after {
      content: '';
      padding-bottom: 100%;
    }
  }

  &--disabled {
    color: var(--neon-color-disabled-text);
    background-color: transparent;
    border-color: var(--neon-color-disabled-border);
    cursor: not-allowed;
  }

  &--state-loading {
    cursor: progress;
  }

  &__container {
    justify-content: center;
    align-items: center;
    text-align: center;
  }
}
</style>
