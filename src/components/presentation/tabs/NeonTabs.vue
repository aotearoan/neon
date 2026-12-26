<template>
  <div :class="[`neon-tabs--${size}`, `neon-tabs--${color}`]" class="neon-tabs" role="tablist">
    <neon-swiper
      :class="{
        'neon-tabs__menu-items--underlined': underline,
        'neon-tabs__menu-items--full-width-mobile': fullWidthMobile,
      }"
      class="neon-tabs__menu-items"
    >
      <neon-link
        v-for="(tab, index) in tabs"
        :id="`${tab.key}Button`"
        :key="tab.key"
        ref="menuItem"
        :aria-controls="tab.key"
        :aria-selected="tab.key === modelValue"
        :class="{ 'neon-tabs__menu-item--selected': tab.key === modelValue }"
        :href="tab.href"
        class="neon-tabs__menu-item"
        no-style
        role="tab"
        tabindex="-1"
        @click="tab.key !== modelValue && onClick(tab.key)"
      >
        <div
          :id="`${tab.key}ButtonContainer`"
          :tabindex="tab.key === modelValue ? 0 : -1"
          class="neon-tabs__menu-item-container"
          @keydown.right="onClick(tabs[index + 1 === tabs.length ? 0 : index + 1].key, true)"
          @keydown.left="onClick(tabs[index === 0 ? tabs.length - 1 : index - 1].key, true)"
        >
          <neon-icon
            v-if="tab.icon"
            :color="tab.key === modelValue ? color : null"
            :name="tab.icon"
            class="neon-tabs__menu-icon"
          />
          <span v-if="tab.label" class="neon-tabs__menu-label">{{ tab.label }}</span>
        </div>
      </neon-link>
    </neon-swiper>
    <!-- @slot Add tabs here (NeonTab). NOTE: Tabs can also be added outside the component if preferred -->
    <slot></slot>
  </div>
</template>

<script lang="ts" src="./NeonTabs.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';
@use '../../../sass/includes/responsive';

.neon-tabs {
  @each $color in palettes.$neon-menu-colors {
    &.neon-tabs--#{$color} {
      $tab-selected-color: var(--neon-color-tab-selected-#{$color});
      $tab-hover-color: var(--neon-color-tab-hover-#{$color});

      .neon-tabs__menu-item {
        &.neon-tabs__menu-item--selected {
          .neon-tabs__menu-item-container {
            color: $tab-selected-color;
            transition: all ease-in-out var(--neon-animation-speed-fast);

            &:before {
              background-color: $tab-selected-color;
            }
          }
        }

        &:hover,
        &:active {
          .neon-tabs__menu-item-container {
            color: $tab-hover-color;

            &:before {
              background-color: $tab-hover-color;
            }
          }
        }

        .neon-tabs__menu-item-container:focus {
          background-color: rgba(var(--neon-rgb-#{$color}), var(--neon-opacity-tab-focus));
        }

        &-container:focus:before {
          background-color: $tab-hover-color;
        }
      }
    }
  }

  .neon-tabs__menu-items {
    height: var(--neon-height-tabs);
    display: flex;
    flex-direction: row;
    align-items: center;
  }

  .neon-tabs__menu-item {
    --neon-text-decoration-thickness-link: 0rem;
    --neon-text-decoration-thickness-link-hover: 0rem;

    text-decoration: none;
    position: relative;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;
    height: 100%;
    user-select: none;
    cursor: pointer;
    transition: color ease-in-out var(--neon-animation-speed-fast);
    color: var(--neon-color-tab);

    font-weight: var(--neon-font-weight-tabs);

    &--selected {
      font-weight: var(--neon-font-weight-tabs-selected);
    }

    &:focus {
      outline: none;
    }

    &-container {
      pointer-events: none;
      touch-action: none;
      outline: none;
      height: 100%;
      align-items: center;
      color: var(--neon-color-tab);

      &:before {
        content: '';
        display: flex;
        width: 100%;
        background-color: transparent;
        position: absolute;
        height: var(--neon-border-width-tabs);
        bottom: 0;
        left: 0;
        border-radius: var(--neon-border-radius-tabs);
        transition: all ease-in-out var(--neon-animation-speed-fast);
      }
    }
  }

  &.neon-tabs--s {
    .neon-tabs__menu-items {
      font-size: var(--neon-font-size-m);

      .neon-tabs__menu-icon {
        width: var(--neon-font-size-m);
        height: var(--neon-font-size-m);
        margin-right: var(--neon-base-space);
      }
    }
  }

  &.neon-tabs--m {
    .neon-tabs__menu-items {
      font-size: var(--neon-font-size-l);

      .neon-tabs__menu-icon {
        width: var(--neon-font-size-l);
        height: var(--neon-font-size-l);
        margin-right: calc(2 * var(--neon-base-space));
      }
    }
  }

  &.neon-tabs--l {
    .neon-tabs__menu-items {
      font-size: var(--neon-font-size-l);

      .neon-tabs__menu-icon {
        width: var(--neon-font-size-l);
        height: var(--neon-font-size-l);
        margin-right: calc(2 * var(--neon-base-space));
      }
    }
  }

  .neon-tabs__menu-items--full-width-mobile {
    @include responsive.responsive(mobile-large) {
      margin: 0 calc(-1 * var(--neon-gutter));
      max-width: 100vw;
      width: 100vw;
    }
  }

  .neon-tabs__menu-items--underlined {
    :deep(.neon-swiper__container) {
      position: relative;

      &:after {
        content: '';
        position: absolute;
        display: flex;
        bottom: 0;
        left: 0;
        width: 100%;
        height: var(--neon-border-width-tabs);
        background-color: var(--neon-border-color);
      }
    }

    .neon-tabs__menu-item-container:before {
      bottom: 0;
      z-index: var(--neon-z-index-above);
    }
  }

  .neon-tabs__menu-item {
    &-container {
      padding: 0 calc(8 * var(--neon-base-space));
      flex-direction: row;
    }

    .neon-tabs__menu-label {
      white-space: nowrap;
    }
  }
}
</style>
