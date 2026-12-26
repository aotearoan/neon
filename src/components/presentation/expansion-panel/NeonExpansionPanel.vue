<template>
  <div
    :aria-disabled="disabled"
    :aria-expanded="modelValue"
    :class="[
      {
        'neon-expansion-panel--expanded': modelValue,
        'neon-expansion-panel--full-width': fullWidth,
        'neon-expansion-panel--indented': indent,
        'neon-expansion-panel--disabled': disabled,
        'neon-expansion-panel--custom-header': slots.header,
      },
      `neon-expansion-panel--${position}`,
      `neon-expansion-panel--${size}`,
    ]"
    class="neon-expansion-panel neon-expansion-panel--outline-background"
    tabindex="0"
  >
    <div
      :aria-controls="id"
      :class="[`neon-expansion-panel__header--${indicatorPosition}`]"
      class="neon-expansion-panel__header"
      tabindex="-1"
      @click="toggleExpanded"
    >
      <div
        class="neon-expansion-panel__label-container"
        tabindex="0"
        @keydown.enter="toggleExpanded"
        @keydown.space.prevent="toggleExpanded"
      >
        <!-- @slot The expansion panel header slot
         @binding {boolean} expanded - the expanded state of the expansion panel -->
        <slot :expanded="modelValue" name="header">
          <neon-icon v-if="icon" :disabled="disabled" :name="icon" class="neon-expansion-panel__icon" />
          <span class="neon-expansion-panel__label">{{ label }}</span>
        </slot>
      </div>
      <neon-expansion-indicator :disabled="disabled" :expanded="modelValue" class="neon-expansion-panel__indicator" />
    </div>
    <div v-show="modelValue" :id="id" class="neon-expansion-panel__content">
      <!-- @slot The expansion panel contents -->
      <slot></slot>
    </div>
  </div>
</template>

<script lang="ts" src="./NeonExpansionPanel.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';
@use '../../../sass/includes/layout';
@use '../../../sass/includes/responsive';
@use '../../../sass/includes/outline';

.neon-expansion-panel {
  flex: 1 0 auto;
  max-height: fit-content;

  &--outline-background {
    transition: all var(--neon-animation-speed-fast) ease-in-out;

    &:focus {
      outline: none;
    }

    &:focus-visible {
      .neon-expansion-panel__header {
        background-color: rgba(var(--neon-rgb-neutral-d1), 0.125);
      }
    }
  }

  .neon-expansion-panel__label-container {
    color: var(--neon-color-text-primary);
  }

  &__header {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    flex: 1 0 auto;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
    letter-spacing: var(--neon-letter-spacing-s);
    font-weight: var(--neon-font-weight-semi-bold);
    @include layout.padding-horizontal(0.75, 0.75);
    padding-top: 0;
    padding-bottom: 0;
    user-select: none;

    &:focus {
      outline: none;
    }

    &--left {
      justify-content: flex-start;
      gap: var(--neon-space-16);
      flex: auto 0 1;

      .neon-expansion-panel__indicator {
        order: 0;
      }

      .neon-expansion-panel__label-container {
        order: 1;
      }
    }
  }

  &__label-container {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;
    width: 100%;
    pointer-events: all;
    outline: none;

    & > .neon-expansion-panel__icon {
      margin-right: var(--neon-space-8);
    }
  }

  &__content {
    @include layout.padding-horizontal(0.75, 0.75);
    padding-bottom: calc(0.75 * var(--neon-gutter-desktop));

    @include responsive.responsive(tablet) {
      padding-bottom: calc(0.75 * var(--neon-gutter-tablet));
    }

    @include responsive.responsive(mobile-large) {
      padding-bottom: calc(0.75 * var(--neon-gutter-mobile));
    }
  }

  &--s {
    &:not(.neon-expansion-panel--expanded) {
      height: var(--neon-size-s);
      max-height: var(--neon-size-s);
    }

    .neon-expansion-panel__header {
      height: var(--neon-size-s);
      max-height: var(--neon-size-s);
      font-size: var(--neon-font-size-s);

      .neon-expansion-panel__icon {
        width: var(--neon-font-size-s);
        height: var(--neon-font-size-s);
      }
    }
  }

  &--m {
    &:not(.neon-expansion-panel--expanded) {
      height: var(--neon-size-m);
      max-height: var(--neon-size-m);
    }

    .neon-expansion-panel__header {
      height: var(--neon-size-m);
      max-height: var(--neon-size-m);
      font-size: var(--neon-font-size-m);

      .neon-expansion-panel__icon {
        width: var(--neon-font-size-m);
        height: var(--neon-font-size-m);
      }
    }
  }

  &--l {
    &:not(.neon-expansion-panel--expanded) {
      height: 60rem;
      max-height: 60rem;
    }

    .neon-expansion-panel__header {
      height: 60rem;
      max-height: 60rem;
      font-size: var(--neon-font-size-xl);

      .neon-expansion-panel__icon {
        width: var(--neon-font-size-xl);
        height: var(--neon-font-size-xl);
      }
    }
  }

  &.neon-expansion-panel--custom-header {
    height: auto;
    max-height: unset;

    .neon-expansion-panel__header {
      height: auto;
      max-height: unset;
    }
  }

  &--disabled {
    &.neon-expansion-panel--disabled {
      .neon-expansion-panel__header,
      .neon-expansion-panel__label-container {
        cursor: not-allowed;
        color: var(--neon-color-disabled-text);
        background: none;
      }
    }
  }

  &--top {
    border-top: var(--neon-border-width-expansion-panel) var(--neon-border-style) var(--neon-border-color);

    &:last-of-type {
      border-bottom: var(--neon-border-width-expansion-panel) var(--neon-border-style) var(--neon-border-color);
    }
  }

  &--bottom {
    .neon-expansion-panel__header {
      order: 1;
      justify-content: center;
      border-top: var(--neon-border-width-expansion-panel) var(--neon-border-style) var(--neon-border-color);

      .neon-expansion-panel__label-container {
        margin-right: var(--neon-space-8);
      }
    }

    .neon-expansion-panel__content {
      @include layout.padding-vertical(0.75, 0.75);
    }
  }

  &--indented {
    .neon-expansion-panel__content {
      padding-left: var(--neon-space-40);
    }
  }

  .neon-expansion-panel__indicator {
    margin-right: -2rem;
  }

  &--full-width {
    .neon-expansion-panel__header,
    .neon-expansion-panel__content {
      padding-left: 0;
      padding-right: 0;
    }
  }
}
</style>
