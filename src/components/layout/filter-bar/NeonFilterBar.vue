<template>
  <neon-inline breakpoint="mobile" class="neon-filter-bar" gap="m">
    <neon-swiper v-if="slots.filters" class="neon-filter-bar__swiper">
      <neon-inline class="neon-filter-bar__filters" gap="l">
        <!-- @slot container for filters, e.g. search-filter & filter components -->
        <slot name="filters"></slot>
      </neon-inline>
    </neon-swiper>
    <div v-if="slots.sort" class="neon-filter-bar__sort">
      <!-- @slot sort component, e.g. select component -->
      <slot name="sort"></slot>
    </div>
  </neon-inline>
</template>

<script lang="ts" src="./NeonFilterBar.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/responsive';

.neon-filter-bar {
  :deep(.neon-swiper) {
    // display dropdowns as modals when overflowing as the overflow horizontal scrolling prevents the dropdown from
    // being displayed. See https://github.com/w3c/csswg-drafts/issues/4092
    @include responsive.responsive(mobile-large) {
      .neon-dropdown__content {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
      }

      .neon-dropdown__click-blocker {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background-color: var(--neon-background-color-overlay);
        z-index: var(--neon-z-index-below-top);
      }
    }

    @include responsive.responsive(larger-than-mobile-large) {
      &,
      .neon-swiper__container {
        overflow: visible;
      }
    }
  }

  .neon-filter-bar__filters {
    gap: var(--neon-space-8);
  }

  .neon-filter-bar__sort {
    flex-direction: row;
    margin-left: auto;

    @include responsive.responsive(mobile) {
      margin-left: 0;
    }

    :deep(.neon-select) {
      .neon-dropdown__button.neon-button {
        &,
        &:focus-within {
          border: none;
        }

        font-weight: var(--neon-font-weight-bold);
      }
    }
  }
}
</style>
