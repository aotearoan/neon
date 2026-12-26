<template>
  <neon-card
    :class="[
      `neon-selectable-card--${color}`,
      { 'neon-selectable-card--selected': modelValue },
      { 'neon-selectable-card--disabled': disabled },
    ]"
    :horizontal-borders="false"
    :no-break="true"
    :tabindex="disabled ? -1 : 0"
    class="neon-selectable-card"
    orientation="horizontal"
    size="s"
    @click="clicked()"
    @keydown.enter.stop.prevent="clicked()"
    @keydown.space.stop.prevent="clicked()"
  >
    <neon-card-header>
      <neon-switch
        :color="color"
        :disabled="disabled"
        :model-value="modelValue"
        class="neon-selectable-card__checkbox"
        switch-style="checkbox"
        @update:model-value="clicked()"
      />
    </neon-card-header>
    <!-- @slot the card sections to add to the card after the checkbox -->
    <slot name="default"></slot>
  </neon-card>
</template>

<script lang="ts" src="./NeonSelectableCard.ts" />

<style lang="scss" scoped>
@use '../../../../sass/includes/palettes';

.neon-selectable-card {
  --neon-border-radius-card: 0;
  cursor: pointer;
  user-select: none;
  transition: all var(--neon-animation-speed-fast) ease-in-out;
  outline: none;
  width: 100%;
  background-color: var(--neon-background-color-card);

  & > :deep(.neon-card-header),
  & > :deep(.neon-card-body),
  & > :deep(.neon-card-footer) {
    background-color: transparent;
  }

  &__checkbox {
    cursor: pointer;
    margin-right: var(--neon-space-24);
  }

  @each $color in palettes.$neon-selectable-card-colors {
    &--#{$color} {
      &:focus-visible {
        border: var(--neon-border-width) var(--neon-border-style) var(--neon-color-#{$color});
      }

      &:not(.neon-selectable-card--disabled) {
        &:hover {
          background-color: rgba(var(--neon-rgb-#{$color}), 0.03125);
        }

        &.neon-selectable-card--selected {
          background-color: rgba(var(--neon-rgb-#{$color}), 0.0625);
        }
      }
    }
  }

  &--disabled {
    color: var(--neon-color-disabled-background);

    &,
    .neon-selectable-card__checkbox {
      cursor: not-allowed;
    }
  }
}
</style>
