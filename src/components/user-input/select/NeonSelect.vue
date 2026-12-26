<template>
  <div class="neon-select__wrapper">
    <neon-dropdown
      :id="id"
      ref="dropdown"
      v-model="open"
      :aria-activedescendant="multiple ? modelValue[0] : modelValue"
      :aria-multiselectable="multiple"
      :class="[
        `neon-select--${color}`,
        {
          'neon-select--grouped': groupedOptions,
          'neon-select--multiple': multiple,
          'neon-select--with-placeholder': labelIsPlaceholder,
        },
      ]"
      :color="color"
      :disabled="disabled"
      :dropdown-style="buttonStyle"
      :icon="computedIcon"
      :label="computedLabel"
      :size="size"
      class="neon-select"
      role="listbox"
      v-bind="sanitizedAttributes"
      @dropdown-placement="onPlacement"
    >
      <ul class="no-style neon-select__options">
        <li
          v-if="placeholderAsOption"
          :class="`neon-select__option--${size}`"
          class="neon-select__option neon-select__option--disabled neon-select__option-placeholder"
        >
          <div class="neon-select__option-container">
            <span class="neon-select__option-label">{{ placeholder }}</span>
          </div>
        </li>
        <template v-for="group in computedOptions">
          <li v-if="group.group !== ''" :key="group.group" class="neon-select__option-title">{{ group.group }}</li>
          <li
            v-for="option in group.options"
            :id="option.key"
            :key="option.key"
            :aria-selected="multiple ? modelValue.indexOf(option.key) >= 0 : option.key === modelValue"
            :class="[
              {
                'neon-select__option--disabled': option.disabled,
                'neon-select__option--separator-before': option.separatorBefore,
                'neon-select__option--selected': multiple
                  ? modelValue.indexOf(option.key) >= 0
                  : option.key === modelValue,
                'neon-select__option--highlighted': option.key === highlightedKey,
              },
              `neon-select__option--${size}`,
            ]"
            class="neon-select__option"
            role="option"
            tabindex="0"
            @mouseover="changeHighlighted(option.key)"
            @click.stop.prevent.capture="!option.disabled && clickOption(option)"
            @enter.stop.prevent="!option.disabled && clickOption(option)"
          >
            <div class="neon-select__option-container">
              <!-- @slot provide a custom template for an option.<br />Bindings: <strong>option</strong>
              (<em>NeonSelectOption</em>). This slot is purely for formatting the option, all accessibility actions
              still apply. -->
              <slot :option="option" name="option">
                <neon-switch
                  v-if="multiple"
                  :color="color"
                  :model-value="modelValue.indexOf(option.key) >= 0"
                  :size="size === 'l' ? 'm' : 's'"
                  switch-style="checkbox"
                />
                <neon-icon
                  v-if="option.icon"
                  :disabled="option.disabled"
                  :name="option.icon"
                  class="neon-select__option-icon"
                />
                <span class="neon-select__option-label">{{ option.label }}</span>
              </slot>
            </div>
          </li>
        </template>
      </ul>
    </neon-dropdown>
    <select
      :disabled="disabled"
      :multiple="multiple"
      class="neon-select__native"
      v-bind="sanitizedAttributes"
      @input="nativeSelectChange"
    >
      <option :selected="multiple ? modelValue.length === 0 : modelValue === ''" disabled hidden value="">
        {{ placeholder }}
      </option>
      <template v-if="groupedOptions">
        <optgroup v-for="group in groupedOptions" :key="group.group" :label="group.group">
          <option
            v-for="(option, index) in group.options"
            :key="`${option.key}-native`"
            :data-index="index"
            :disabled="option.disabled"
            :multiple="multiple"
            :selected="multiple ? modelValue.indexOf(option.key) >= 0 : option.key === modelValue"
            :value="option.key"
          >
            {{ option.label }}
          </option>
        </optgroup>
      </template>
      <template v-else>
        <option
          v-for="(option, index) in options"
          :key="`${option.key}-native`"
          :data-index="index"
          :disabled="option.disabled"
          :multiple="multiple"
          :selected="multiple ? modelValue.indexOf(option.key) >= 0 : option.key === modelValue"
          :value="option.key"
        >
          {{ option.label }}
        </option>
      </template>
    </select>
  </div>
</template>

<script lang="ts" src="./NeonSelect.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';
@use '../../../sass/includes/responsive';
@use '../../../sass/includes/scrollbars';

.neon-select {
  width: 100%;

  :deep(.neon-expansion-indicator) {
    margin-left: auto;
  }

  :deep(.neon-dropdown__button) {
    --neon-text-transform-button: none;
    --neon-font-family-button: var(--neon-font-family-body);
    padding-left: var(--neon-space-8);
    font-weight: var(--neon-font-weight-input);

    &.neon-button--xs {
      font-size: var(--neon-font-size-input-xs);
    }

    &.neon-button--s {
      font-size: var(--neon-font-size-input-s);
    }

    &.neon-button--m {
      font-size: var(--neon-font-size-input-m);
    }

    &.neon-button--l {
      font-size: var(--neon-font-size-input-l);
    }

    &.neon-button--xl {
      font-size: var(--neon-font-size-input-xl);
    }
  }

  @each $color in palettes.$neon-input-colors {
    &--#{$color} {
      .neon-select__option {
        &--selected {
          background-color: var(--neon-color-hover-#{$color}-2);
        }

        &--highlighted:not(.neon-select__option--disabled):not(.neon-select__option--selected) {
          background-color: var(--neon-color-hover-#{$color}-2);
        }
      }

      &:not(.neon-select--disabled):focus-within {
        :deep(.neon-dropdown__button.neon-button--input) {
          &,
          &:active {
            border: var(--neon-border-input);
          }
        }
      }
    }
  }

  &--with-placeholder {
    :deep(.neon-dropdown__button) {
      color: var(--neon-color-disabled-text);
      font-style: var(--neon-font-style-placeholder);
      font-weight: var(--neon-font-weight-placeholder);
    }
  }

  &__wrapper {
    position: relative;
    display: flex;
    flex: 1 1 auto;
    max-width: 100%;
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

    :deep(.neon-link) {
      color: var(--neon-color-text-secondary);
    }

    &--disabled {
      cursor: not-allowed;

      &,
      :deep(.neon-link) {
        color: var(--neon-color-disabled-text);
      }
    }

    &-placeholder {
      cursor: default;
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

    :deep(.neon-switch) {
      pointer-events: none;
      touch-action: none;
    }

    .neon-select__option-container {
      padding-left: var(--neon-space-16);
      padding-right: var(--neon-space-16);
      height: var(--neon-size-m);
      flex: 1 1 auto;
      font-size: var(--neon-font-size-s);
      gap: var(--neon-space-8);
    }

    .neon-select__option-icon {
      width: var(--neon-font-size-s);
      height: var(--neon-font-size-s);
    }
  }

  &--grouped:not(.neon-select--multiple) {
    .neon-select__option {
      padding-left: var(--neon-space-16);
    }
  }

  &:not(.neon-select--grouped) {
    .neon-select__options {
      flex-direction: column-reverse;
    }
  }

  &__native {
    display: none;

    @include responsive.touchscreen {
      font-size: var(--neon-font-size-m);
      display: flex;
      position: absolute;
      top: 0;
      left: 0;
      z-index: var(--neon-z-index-above);
      width: 100%;
      height: 100%;
      opacity: 0;
    }
  }

  .neon-select__option {
    &--separator-before {
      &:first-child {
        border-top: var(--neon-border-width-separator-before) var(--neon-border-style) var(--neon-border-color-dropdown);
      }

      &:last-child {
        border-top: none;
      }
    }
  }
}
</style>
