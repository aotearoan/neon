<template>
  <neon-dropdown
    ref="dropdown"
    v-model="open"
    :class="`neon-dropdown-menu--${color}`"
    :color="color"
    :disabled="disabled"
    :indicator="indicator"
    :open-on-hover="openOnHover"
    :placement="placement"
    :size="size"
    class="neon-dropdown-menu"
    v-bind="attrs"
    @blur="onBlur()"
    @focus="onFocus()"
    @update:model-value="open = $event"
    @dropdown-placement="onPlacement"
  >
    <ul class="no-style neon-dropdown-menu__items" role="menu">
      <li
        v-for="item in model"
        :key="item.key"
        ref="items"
        :class="[
          {
            'neon-dropdown-menu__item--disabled': item.disabled,
            'neon-dropdown-menu__item--separator-before': item.separatorBefore,
            'neon-dropdown-menu__item--group-title': item.isGroup,
            'neon-dropdown-menu__item--grouped': item.grouped,
            'neon-dropdown-menu__item--highlighted': item.key === highlightedKey,
            'neon-dropdown-menu__item--icon-right': item.icon && item.iconPosition === NeonHorizontalPosition.Right,
          },
          `neon-dropdown-menu__item--${size}`,
        ]"
        class="neon-dropdown-menu__item"
        tabindex="0"
        @mouseover="changeHighlighted(item.key)"
      >
        <div v-if="item.isGroup" class="neon-dropdown-menu__item-container">
          <neon-icon
            v-if="item.icon"
            :disabled="item.disabled"
            :name="item.icon"
            class="neon-dropdown-menu__item-icon"
          />
          <span class="neon-dropdown-menu__item-label">{{ item.label }}</span>
        </div>
        <neon-link
          v-else-if="item.href && !item.disabled"
          :href="item.href"
          :no-style="true"
          class="neon-dropdown-menu__item-link"
          outline-style="none"
          role="menuitem"
        >
          <neon-icon
            v-if="item.icon"
            :disabled="item.disabled"
            :name="item.icon"
            class="neon-dropdown-menu__item-icon"
          />
          <span class="neon-dropdown-menu__item-label">{{ item.label }}</span>
        </neon-link>
        <div v-else class="neon-dropdown-menu__item-container" role="menuitem" @click="clickItem(item)">
          <neon-icon
            v-if="item.icon"
            :disabled="item.disabled"
            :name="item.icon"
            class="neon-dropdown-menu__item-icon"
          />
          <span class="neon-dropdown-menu__item-label">{{ item.label }}</span>
        </div>
      </li>
    </ul>
  </neon-dropdown>
</template>

<script lang="ts" src="./NeonDropdownMenu.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/scrollbars';

.neon-dropdown-menu {
  &__items {
    max-height: var(--neon-max-height-dropdown);
    overflow-y: auto;
    @include scrollbars.scrollbars;
  }

  &__item {
    display: flex;
    flex: 1 0 auto;
    flex-direction: row;
    user-select: none;
    cursor: pointer;
    transition: none;
    outline: none;

    &--separator-before {
      border-top: var(--neon-border-width-separator-before) var(--neon-border-style) var(--neon-border-color-dropdown);

      &:first-child {
        border-top: none;
      }
    }

    .neon-dropdown-menu__item-link,
    &-container {
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      align-items: center;
      gap: var(--neon-space-12);
    }

    &-label {
      white-space: nowrap;
    }

    .neon-dropdown-menu__item-link {
      text-decoration: none;
      color: var(--neon-color-text-secondary);
    }

    .neon-dropdown-menu__item-link,
    .neon-dropdown-menu__item-container {
      padding-left: var(--neon-space-16);
      padding-right: var(--neon-space-16);
      height: var(--neon-size-m);
      flex: 1 1 auto;
      font-size: var(--neon-font-size-s);
    }

    .neon-dropdown-menu__item-icon {
      width: var(--neon-font-size-s);
      height: var(--neon-font-size-s);
    }

    &--icon-right {
      .neon-dropdown-menu__item-container,
      .neon-dropdown-menu__item-link {
        flex-direction: row-reverse;
        justify-content: flex-end;
      }
    }

    &--grouped {
      .neon-dropdown-menu__item-container,
      .neon-dropdown-menu__item-link {
        padding-left: var(--neon-space-32);
        padding-right: var(--neon-space-32);
      }
    }

    &--group-title {
      .neon-dropdown-menu__item-container {
        font-weight: var(--neon-font-weight-medium);
        letter-spacing: var(--neon-letter-spacing-s);
        cursor: default;

        &:hover {
          background-color: transparent;
        }
      }
    }

    &--disabled {
      cursor: not-allowed;

      &,
      .neon-dropdown-menu__item-link {
        color: var(--neon-color-disabled-text);
      }
    }
  }

  .neon-dropdown-menu__item {
    &--highlighted:not(.neon-dropdown-menu__item--disabled):not(.neon-dropdown-menu__item--selected):not(
        .neon-dropdown-menu__item--group-title
      ) {
      background-color: var(--neon-color-hover);
    }
  }
}

.neon-dropdown__content {
  &--top-left,
  &--top-right,
  &--left-bottom,
  &--right-bottom {
    .neon-dropdown-menu__items {
      flex-direction: column-reverse;
    }

    .neon-dropdown-menu__item {
      &--separator-before {
        &:first-child {
          border-top: var(--neon-border-width-separator-before) var(--neon-border-style)
            var(--neon-border-color-dropdown);
        }

        &:last-child {
          border-top: none;
        }
      }
    }
  }
}
</style>
