<template>
  <div
    :class="[
      {
        'neon-pagination--empty': hidePagination,
      },
      `neon-pagination--${color}`,
    ]"
    class="neon-pagination"
  >
    <neon-button
      v-if="displayFirstAndLast"
      :disabled="disabledPrevious"
      :href="!disabledPrevious ? url(1) : undefined"
      button-style="outline"
      class="neon-pagination__nav-link neon-pagination__first"
      color="high-contrast"
      icon="first-page"
      @click="emit('page-change', 1)"
    />
    <neon-button
      :disabled="disabledPrevious"
      :href="!disabledPrevious ? url(previousPage) : undefined"
      button-style="outline"
      class="neon-pagination__nav-link neon-pagination__previous"
      color="high-contrast"
      icon="chevron-left"
      @click="emit('page-change', previousPage)"
    />
    <div class="neon-pagination__page-links">
      <neon-button
        v-if="showFirstPageWithEllipsis"
        :href="url(1)"
        button-style="text"
        class="neon-pagination__link"
        color="high-contrast"
        label="1"
        transparent
        @click="emit('page-change', 1)"
      />
      <neon-icon v-if="showFirstPageWithEllipsis" class="neon-pagination__less" color="low-contrast" name="ellipsis" />
      <!-- eslint-disable-next-line -->
      <template v-for="pageInRange in pageRange" :key="pageInRange">
        <span v-if="page === pageInRange" class="neon-pagination__link--selected">
          {{ pageInRange }}
        </span>
        <neon-button
          v-else
          :href="url(pageInRange)"
          :label="`${pageInRange}`"
          button-style="text"
          class="neon-pagination__link"
          color="high-contrast"
          transparent
          @click="emit('page-change', pageInRange)"
        />
      </template>
      <neon-icon v-if="showLastPageWithEllipsis" class="neon-pagination__more" color="low-contrast" name="ellipsis" />
      <neon-button
        v-if="showLastPageWithEllipsis"
        :href="url(pageCount)"
        :label="`${pageCount}`"
        button-style="text"
        class="neon-pagination__link"
        color="high-contrast"
        transparent
        @click="emit('page-change', pageCount)"
      />
    </div>
    <neon-button
      :disabled="disabledNext"
      :href="!disabledNext ? url(nextPage) : undefined"
      button-style="outline"
      class="neon-pagination__nav-link neon-pagination__next"
      color="high-contrast"
      icon="chevron-right"
      @click="emit('page-change', nextPage)"
    />
    <neon-button
      v-if="displayFirstAndLast"
      :disabled="disabledNext"
      :href="!disabledNext ? url(pageCount) : undefined"
      button-style="outline"
      class="neon-pagination__nav-link neon-pagination__last"
      color="high-contrast"
      icon="last-page"
      @click="emit('page-change', pageCount)"
    />
  </div>
</template>

<script lang="ts" src="./NeonPagination.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';
@use '../../../sass/includes/responsive';

.neon-pagination {
  user-select: none;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: var(--neon-space-8);
  width: 100%;
  margin: var(--neon-space-16) 0;

  &__page-links {
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: var(--neon-space-1);
  }

  &__link,
  &__link--selected {
    padding: 0 var(--neon-space-2);
    min-width: var(--neon-size-m);
  }

  &__link--selected {
    height: var(--neon-size-m);
    justify-content: center;
    align-items: center;
    display: flex;
    font-size: var(--neon-font-size-s);
    font-weight: var(--neon-font-weight-bold);
    line-height: var(--neon-line-height-one);
    border: var(--neon-border);
    border-radius: var(--neon-border-radius-button);
  }

  &__less,
  &__more {
    width: var(--neon-size-m);
    height: var(--neon-size-m);
    padding: var(--neon-space-10) var(--neon-space-4) var(--neon-space-4);
  }

  &--empty {
    display: none;
  }

  @each $color in palettes.$neon-card-list-colors {
    &.neon-pagination--#{$color} {
      .neon-pagination__link--selected {
        border-color: var(--neon-color-#{$color});
        color: var(--neon-color-#{$color});
      }

      .neon-pagination__nav-link {
        &:active:not(:disabled),
        &:hover:not(:disabled) {
          border-color: var(--neon-color-#{$color});
          background-color: var(--neon-color-#{$color});
        }
      }
    }
  }

  @include responsive.responsive(mobile-large) {
    .neon-pagination__first,
    .neon-pagination__last {
      display: none;
    }

    .neon-pagination {
      &__nav-link,
      &__link {
        min-width: var(--neon-size-s);
        width: var(--neon-size-s);
        min-height: var(--neon-size-s);
        height: var(--neon-size-s);
        font-size: var(--neon-font-size-xs);
      }

      &__nav-link {
        padding: var(--neon-space-8);
      }

      &__link--selected {
        min-width: var(--neon-size-s);
        height: var(--neon-size-s);
        font-size: var(--neon-font-size-xs);
      }

      &__less,
      &__more {
        width: var(--neon-size-s);
        height: var(--neon-size-s);
        padding: var(--neon-space-10) var(--neon-space-2) var(--neon-space-2);
      }
    }
  }
}
</style>
