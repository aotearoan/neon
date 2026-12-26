<template>
  <nav class="neon-action-menu">
    <ul class="no-style">
      <li v-for="item in model" :key="item.key" class="neon-action-menu__item">
        <neon-link
          :class="[
            {
              'neon-action-menu__link--selected': item.key === modelValue,
              'neon-action-menu__link--disabled': item.disabled,
            },
            `neon-action-menu__link--${color}`,
          ]"
          :no-style="true"
          :tabindex="item.disabled ? -1 : 0"
          class="neon-action-menu__link"
          outline-style="none"
          @click="!item.disabled && onClick(item.key)"
          @keydown.space.prevent="!item.disabled && onClick(item.key)"
        >
          <div class="neon-action-menu__link-label">{{ item.label }}</div>
          <div v-if="item.count" class="neon-action-menu__link-count">{{ item.count.toLocaleString() }}</div>
        </neon-link>
      </li>
    </ul>
  </nav>
</template>

<script lang="ts" src="./NeonActionMenu.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';

.neon-action-menu {
  .neon-link.neon-action-menu__link {
    display: flex;
    flex: 1 0 auto;
    letter-spacing: var(--neon-letter-spacing-s);
    border-radius: var(--neon-border-radius);
    margin: var(--neon-space-2) calc(-1 * var(--neon-space-8));
    padding: var(--neon-space-4) var(--neon-space-8);
    font-size: var(--neon-font-size-s);
    font-weight: var(--neon-font-weight-normal);
    user-select: none;
    max-width: none;
    width: 100%;
    justify-content: space-between;

    &:not(.neon-action-menu__link--selected):not(.neon-action-menu__link--disabled) {
      &:hover,
      &:focus {
        background-color: var(--neon-color-action-menu-hover);
        color: var(--neon-color-text-primary);
      }
    }

    &.neon-action-menu__link--selected {
      @each $color in palettes.$neon-menu-colors {
        &.neon-action-menu__link--#{$color} {
          background-color: var(--neon-color-#{$color});
        }
      }

      &,
      &:hover,
      &:focus {
        color: var(--neon-color-inverse);
      }

      transition:
        background-color ease-in-out var(--neon-animation-speed-slow),
        color ease-in-out var(--neon-animation-speed-slow);
    }

    &.neon-action-menu__link--disabled {
      &,
      &:hover,
      &:focus {
        color: var(--neon-color-disabled-text);
      }
    }

    &:hover {
      cursor: pointer;
    }

    &:focus {
      outline: none;
    }

    &.neon-action-menu__link--disabled {
      cursor: not-allowed;
    }

    .neon-action-menu__link-count {
      font-variant: tabular-nums;
      font-weight: var(--neon-font-weight-semi-bold);
    }
  }
}
</style>
