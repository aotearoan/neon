<template>
  <div class="neon-search__wrapper">
    <neon-dropdown
      ref="dropdown"
      v-model="open"
      :aria-activedescendant="activeDescendant"
      :aria-multiselectable="multiple"
      :class="[
        `neon-search--${color}`,
        {
          'neon-search--multiple': multiple,
          'neon-search--disabled': disabled,
          'neon-search--empty': computedOptions.length === 0,
        },
      ]"
      :color="color"
      :disabled="disabled"
      :placement="dropdownPlacement"
      :size="size"
      class="neon-search"
      role="listbox"
      v-bind="sanitizedAttributes"
      @dropdown-placement="onPlacement"
    >
      <template #dropdown-button>
        <div
          ref="dropdownButton"
          :class="[
            `neon-search__container--${size}`,
            `neon-search__container--${color}`,
            { 'neon-search__container--disabled': disabled },
          ]"
          class="neon-search__container"
        >
          <neon-icon :disabled="disabled" class="neon-search__search-icon" color="low-contrast" name="search" />
          <template v-if="multiple && Array.isArray(modelValue)">
            <neon-chip
              v-for="(selected, index) in modelValue"
              :id="selected.key"
              :key="selected.key"
              :color="selected.chipColor"
              :disabled="disabled"
              :label="selected.label"
              :size="size"
              action="remove"
              aria-selected="true"
              class="neon-search__chip"
              role="option"
              @close="removeSelected(selected)"
            />
          </template>
          <neon-input
            ref="searchInput"
            :autocomplete="autocomplete"
            :color="color"
            :disabled="disabled"
            :model-value="filter"
            :placeholder="placeholder"
            :size="size"
            class="neon-search__input"
            v-bind="sanitizedAttributes"
            @focus="showOptions()"
            @keydown.enter.prevent.stop.capture=""
            @update:model-value="onFilterChange"
            @icon-click="onFilterChange('')"
          />
        </div>
      </template>
      <template #default>
        <ul class="no-style neon-search__options">
          <li
            v-for="option in computedOptions"
            :id="option.key"
            :key="option.key"
            :class="[
              {
                'neon-search__option--separator-before': option.separatorBefore,
                'neon-search__option--highlighted': option.key === highlightedKey,
              },
              `neon-search__option--${size}`,
            ]"
            aria-selected="false"
            class="neon-search__option"
            role="option"
            tabindex="0"
            @mouseover="changeHighlighted(option.key)"
            @click.stop.prevent.capture="clickOption(option)"
            @space.stop.prevent.capture="clickOption(option)"
            @enter.stop.prevent.capture="clickOption(option)"
          >
            <div class="neon-search__option-container">
              <!-- @slot provide a custom template for an option.<br />Bindings: <strong>option</strong>
              (<em>NeonSearchOption</em>). This slot is purely for formatting the option, all accessibility actions
              still apply. -->
              <slot :option="option" name="option">
                <neon-icon v-if="option.icon" :name="option.icon" class="neon-search__option-icon" />
                <span class="neon-search__option-label">{{ option.label }}</span>
              </slot>
            </div>
          </li>
        </ul>
      </template>
    </neon-dropdown>
  </div>
</template>

<script lang="ts" src="./NeonSearch.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';
@use '../../../sass/includes/scrollbars';

.neon-search {
  @each $color in palettes.$neon-input-colors {
    &--#{$color} {
      .neon-search__option {
        &--selected {
          background-color: rgba(var(--neon-rgb-#{$color}), 0.2);
        }

        &--highlighted:not(.neon-search__option--selected) {
          background-color: rgba(var(--neon-rgb-#{$color}), 0.05);
        }
      }
    }
  }

  &__wrapper {
    position: relative;
    display: flex;
    flex: 1 1 auto;
    width: auto;

    .neon-search {
      width: auto;
    }
  }

  &__input {
    flex: 1;
    min-width: 10ch;

    input {
      padding-left: var(--neon-space-4);
    }
  }

  &__search-icon {
    position: absolute;
    left: calc(var(--neon-space-16) + var(--neon-border-width));
  }

  &__container {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    border-radius: var(--neon-border-radius-input);
    padding-left: var(--neon-space-40);
    padding-top: var(--neon-space-2);
    padding-bottom: var(--neon-space-2);
    border: var(--neon-border-width) var(--neon-border-style) var(--neon-border-color-input);
    background-color: var(--neon-background-color-input);
    box-shadow: var(--neon-inset-shadow);

    .neon-search__input :deep(.neon-input__textfield) {
      background-color: transparent;
      border: none;
      box-shadow: none;
    }

    @each $color in palettes.$neon-input-colors {
      &--#{$color} {
        &:focus-within {
          border-color: var(--neon-color-#{$color});
          background-color: rgba(var(--neon-rgb-#{$color}), var(--neon-opacity-input-background-active));

          .neon-input .neon-input__text {
            background-color: transparent;
          }
        }
      }
    }

    &--disabled {
      box-shadow: none;
      border-color: var(--neon-color-disabled-border);
      background-color: var(--neon-color-disabled-background);
      color: var(--neon-color-disabled-text);

      &::placeholder {
        color: var(--neon-color-disabled-text);
      }
    }

    .neon-chip {
      margin: var(--neon-space-2);

      & + .neon-input {
        margin-left: var(--neon-space-4);
      }
    }

    &--xxs {
      min-height: var(--neon-size-xxs);

      .neon-search__search-icon {
        width: var(--neon-font-size-xxs);
        height: var(--neon-font-size-xxs);
      }

      .neon-search__input {
        max-height: calc(var(--neon-size-xxs) - 2 * var(--neon-border-width));

        :deep(.neon-icon) {
          right: calc(2 * var(--neon-base-space));
        }
      }

      .neon-chip--xxs {
        height: calc(var(--neon-size-xxs) - 3 * var(--neon-base-space));
      }
    }

    &--xs {
      min-height: var(--neon-size-xs);

      .neon-search__search-icon {
        width: var(--neon-font-size-xs);
        height: var(--neon-font-size-xs);
      }

      .neon-search__input {
        max-height: calc(var(--neon-size-xs) - 2 * var(--neon-border-width));

        :deep(.neon-icon) {
          right: calc(2 * var(--neon-base-space));
        }
      }

      .neon-chip--xs {
        height: calc(var(--neon-size-xs) - 3 * var(--neon-base-space));
      }
    }

    &--s {
      min-height: var(--neon-size-s);

      .neon-search__search-icon {
        width: var(--neon-font-size-s);
        height: var(--neon-font-size-s);
      }

      .neon-search__input {
        max-height: calc(var(--neon-size-s) - 2 * var(--neon-border-width));

        :deep(.neon-icon) {
          right: var(--neon-space-8);
        }
      }

      .neon-chip--s {
        height: calc(var(--neon-size-s) - 3 * var(--neon-base-space));
      }
    }

    &--m {
      min-height: var(--neon-size-m);

      .neon-search__search-icon {
        width: var(--neon-font-size-m);
        height: var(--neon-font-size-m);
      }

      .neon-search__input {
        max-height: calc(var(--neon-size-m) - 2 * var(--neon-border-width));

        :deep(.neon-icon) {
          right: calc(2 * var(--neon-base-space));
        }
      }

      .neon-chip--m {
        height: calc(var(--neon-size-m) - 3 * var(--neon-base-space));
      }
    }

    &--l {
      min-height: var(--neon-size-l);

      .neon-search__search-icon {
        width: var(--neon-font-size-m);
        height: var(--neon-font-size-m);
      }

      .neon-search__input {
        max-height: calc(var(--neon-size-l) - 2 * var(--neon-border-width));

        :deep(.neon-icon) {
          right: calc(2 * var(--neon-base-space));
        }
      }

      .neon-chip--l {
        height: calc(var(--neon-size-l) - 3 * var(--neon-base-space));
      }
    }
  }

  &__options {
    max-height: var(--neon-max-height-dropdown);
    overflow-y: auto;
    @include scrollbars.scrollbars;
  }

  &__option {
    display: flex;
    flex: 1 0 auto;
    flex-direction: row;
    user-select: none;
    cursor: pointer;
    outline: none;

    &--separator-before {
      border-top: var(--neon-border-width-separator-before) var(--neon-border-style) var(--neon-border-color-dropdown);

      &:first-child {
        border-top: none;
      }
    }

    .neon-link {
      color: var(--neon-color-text-secondary);
    }

    &-container {
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      align-items: center;
    }

    &-label {
      white-space: nowrap;
    }

    &-title {
      display: flex;
      flex: 1 0 auto;
      user-select: none;
      align-items: center;
      font-weight: var(--neon-font-weight-semi-bold);
      font-size: var(--neon-font-size-xs);
      text-transform: uppercase;
      padding: var(--neon-space-12) var(--neon-space-16) var(--neon-space-4);
      letter-spacing: var(--neon-letter-spacing-s);
    }

    .neon-search__option-icon {
    }

    .neon-search__option-container {
      padding-left: var(--neon-space-16);
      padding-right: var(--neon-space-16);
      height: var(--neon-size-m);
      flex: 1 1 auto;
      font-size: var(--neon-font-size-s);
    }

    .neon-search__option-icon {
      margin-right: var(--neon-space-12);
      width: var(--neon-font-size-s);
      height: var(--neon-font-size-s);
    }
  }

  .neon-search__options {
    flex-direction: column-reverse;
  }

  .neon-search__option {
    &--separator-before {
      &:first-child {
        border-top: var(--neon-border-width-separator-before) var(--neon-border-style) var(--neon-border-color-dropdown);
      }

      &:last-child {
        border-top: none;
      }
    }
  }

  &--empty {
    :deep(.neon-dropdown__content) {
      display: none;
    }
  }
}
</style>
