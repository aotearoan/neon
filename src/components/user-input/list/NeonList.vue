<template>
  <transition-group
    :aria-disabled="disabled"
    :class="[`neon-list--${size}`, `neon-list--${color}`, { 'neon-list--disabled': disabled }]"
    class="no-style neon-list"
    name="neon-transition-list-item"
    role="group"
    tag="ul"
  >
    <li
      v-for="item in modelValue"
      :key="item.key"
      aria-checked="true"
      class="neon-list__item"
      role="switch"
      tabindex="0"
      @click="remove(item.key)"
      @keydown.enter="remove(item.key)"
      @keydown.space="remove(item.key)"
      @keydown.space.prevent=""
    >
      <span>{{ item.label }}</span>
      <neon-icon v-if="!disabled" class="neon-list__item-icon" name="times" />
    </li>
  </transition-group>
</template>

<script lang="ts" src="./NeonList.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';

.neon-list {
  gap: var(--neon-space-4);

  @each $color in palettes.$neon-input-colors {
    &--#{$color} {
      $list-color-rgb: var(--neon-rgb-#{$color});

      .neon-list__item {
        background-color: rgba($list-color-rgb, 0.125);
        color: var(--neon-color-#{$color});

        &:hover,
        &:focus {
          background-color: rgba($list-color-rgb, 0.25);
        }
      }
    }
  }

  &--high-contrast {
    .neon-list__item {
      background-color: var(--neon-background-color-list-high-contrast);
      color: var(--neon-color-text-primary);

      &:hover,
      &:focus {
        background-color: var(--neon-background-color-list-high-contrast-hover);
      }
    }
  }

  &--low-contrast {
    .neon-list__item {
      background-color: var(--neon-background-color-list-low-contrast);
      color: var(--neon-color-text-tertiary);

      &:hover,
      &:focus {
        background-color: var(--neon-background-color-list-low-contrast-hover);
      }
    }
  }

  &.neon-list--disabled {
    .neon-list__item {
      &,
      &:focus,
      &:hover {
        background-color: var(--neon-color-disabled-background);
        color: var(--neon-color-disabled-text);
      }
    }
  }

  &__item {
    cursor: pointer;
    border-radius: var(--neon-border-radius);
    font-size: var(--neon-font-size-s);
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    user-select: none;
    overflow: hidden;
    max-width: 100%;
    width: 100%;
    flex: 1 1 auto;
    outline: none;

    span {
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
      width: 100%;
      max-width: 100%;
    }

    .neon-list__item-icon {
      width: 16rem;
      min-width: 16rem;
      min-height: 16rem;
      height: 16rem;
    }
  }

  &--s {
    .neon-list__item {
      padding: var(--neon-space-1) var(--neon-space-6);
    }
  }

  &--m {
    .neon-list__item {
      padding: calc(1.25 * var(--neon-space-4)) var(--neon-space-8);
    }
  }

  &--l {
    .neon-list__item {
      font-size: var(--neon-font-size-m);
      padding: calc(1.375 * var(--neon-space-4)) var(--neon-space-12);
    }
  }

  &--disabled {
    .neon-list__item {
      cursor: not-allowed;
    }
  }
}

.neon-transition-list-item-leave-active {
  transform: scale(0);
  opacity: 0;
  transition: all var(--neon-animation-speed-slow) ease-in-out;
}
</style>
