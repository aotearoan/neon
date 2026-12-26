<template>
  <div
    :aria-activedescendant="
      multiple && Array.isArray(modelValue) ? modelValue[0] : (!Array.isArray(modelValue) && modelValue) || undefined
    "
    :aria-multiselectable="multiple"
    :class="[`neon-filter-list--${color}`, `neon-filter-list--${size}`, { 'neon-filter-list--multiple': multiple }]"
    class="neon-filter-list"
    role="listbox"
  >
    <div
      v-for="item in visibleItems"
      :key="item.key"
      :aria-selected="selected[item.key]"
      :class="[
        {
          'neon-filter-list__item--disabled': item.disabled,
          'neon-filter-list__item--enabled': !item.disabled,
          'neon-filter-list__item--selected': selected[item.key],
        },
      ]"
      :tabindex="!item.disabled ? 0 : -1"
      class="neon-filter-list__item"
      role="option"
      @click.stop.prevent="!item.disabled && toggleItem(item.key, $event)"
      @keydown.enter.stop.prevent="!item.disabled && toggleItem(item.key)"
      @keydown.space.stop.prevent="!item.disabled && toggleItem(item.key)"
    >
      <span class="neon-filter-list__item-label">{{ item.label }}</span>
      <span v-if="item.count" class="neon-filter-list__item-count">{{ item.count.toLocaleString() }}</span>
      <neon-icon
        v-if="!item.disabled && selected[item.key]"
        :color="color"
        :disabled="item.disabled"
        class="neon-filter-list__item-close"
        name="times"
      />
    </div>
    <neon-link v-if="displayShowAllToggle" class="neon-filter-list__show-toggle" no-style @click="toggleShowAll()">
      {{ toggleShowAllLabel }}
    </neon-link>
  </div>
</template>

<script lang="ts" src="./NeonFilterList.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';

.neon-filter-list {
  gap: var(--neon-space-2);

  .neon-filter-list__item {
    color: var(--neon-color-text-primary);
  }

  @each $color in palettes.$neon-input-colors {
    &.neon-filter-list--#{$color} {
      .neon-filter-list__item {
        &--selected:not(.neon-filter-list__item--disabled) {
          background-color: var(--neon-background-color-list-#{$color});
          color: var(--neon-color-#{$color});
        }
      }

      a.neon-filter-list__show-toggle {
        &:hover,
        &:focus-visible {
          color: var(--neon-color-#{$color});
        }
      }
    }
  }

  .neon-filter-list__item {
    cursor: pointer;
    border-radius: var(--neon-border-radius);
    font-size: var(--neon-font-size-s);
    display: flex;
    flex-direction: row;
    align-items: center;
    user-select: none;
    overflow: hidden;
    max-width: 100%;
    width: 100%;
    flex: 1 1 auto;
    outline: none;
    justify-content: flex-start;

    &-label {
      margin-right: var(--neon-space-8);
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
      width: 100%;
      max-width: 100%;
    }

    &-count {
      width: fit-content;
      min-width: fit-content;
      margin-right: var(--neon-space-24);
      font-size: var(--neon-font-size-xs);
      font-weight: var(--neon-font-weight-semi-bold);
      font-variant: tabular-nums;
      line-height: 1;
    }

    .neon-filter-list__item-close {
      width: 16rem;
      min-width: 16rem;
      min-height: 16rem;
      height: 16rem;
    }

    &--selected:not(.neon-filter-list__item--disabled) {
      .neon-filter-list__item-count {
        margin-right: var(--neon-space-8);
      }
    }

    &:not(.neon-filter-list__item--disabled) {
      color: var(--neon-color-text-secondary);

      &.neon-filter-list__item--selected,
      &.neon-filter-list__item:hover,
      &.neon-filter-list__item:focus {
        color: var(--neon-color-text-secondary);
      }

      &.neon-filter-list__item:hover,
      &.neon-filter-list__item:focus {
        background-color: var(--neon-color-hover);
      }
    }

    &--disabled {
      cursor: not-allowed;

      &,
      &:focus,
      &:hover {
        color: var(--neon-color-disabled-text);
      }

      &.neon-filter-list__item--selected {
        background-color: var(--neon-color-disabled-background);
      }
    }

    &-label,
    &-count,
    .neon-filter-list__item-close {
      pointer-events: none;
      touch-action: none;
    }
  }

  &--s {
    .neon-filter-list__item {
      padding: var(--neon-space-1) var(--neon-space-6);
    }
  }

  &--m {
    .neon-filter-list__item {
      padding: calc(1.25 * var(--neon-space-4)) var(--neon-space-8);
    }
  }

  &--l {
    .neon-filter-list__item {
      font-size: var(--neon-font-size-m);
      padding: calc(1.375 * var(--neon-space-4)) var(--neon-space-12);
    }
  }

  &__show-toggle {
    align-self: center;
    font-size: var(--neon-font-size-s);
    margin-top: var(--neon-space-8);
  }
}
</style>
