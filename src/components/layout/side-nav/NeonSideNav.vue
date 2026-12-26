<template>
  <div :class="{ 'neon-side-nav--full-width': fullWidth }" class="neon-side-nav">
    <div v-if="slots.sticky" class="neon-side-nav__sticky">
      <!-- @slot sticky (fixed, non-scrolling) content -->
      <slot name="sticky"></slot>
    </div>
    <hr v-if="slots.sticky && slots.scrolling" />
    <div v-if="slots.scrolling" class="neon-side-nav__scrolling">
      <!-- @slot scrolling content -->
      <div class="neon-side-nav__scrolling-container">
        <slot name="scrolling"></slot>
      </div>
    </div>
  </div>
</template>

<script lang="ts" src="./NeonSideNav.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/layout';
@use '../../../sass/includes/responsive';
@use '../../../sass/includes/scrollbars';

.neon-side-nav {
  position: sticky;
  top: 0;
  background-color: var(--neon-background-color-side-nav);
  border-right: var(--neon-border);

  @include responsive.responsive(larger-than-tablet) {
    width: var(--neon-side-nav-width);
    min-width: var(--neon-side-nav-width);
    @include layout.min-height(100);
    @include layout.height(100);
  }

  @include responsive.responsive(tablet) {
    display: none;
  }

  &__sticky {
    @include layout.padding-horizontal(0.75, 0.75);
    @include layout.padding-vertical(0.5, 0.5);
    flex: 1 0 auto;
  }

  &__scrolling {
    @include scrollbars.scrollbars;
    @include layout.padding-horizontal(0.75, 0.75);
    @include layout.padding-vertical(0.5, 0.5);
    overflow-y: auto;
    height: 100%;
  }

  &--full-width {
    .neon-side-nav {
      &__sticky,
      &__scrolling {
        padding: 0;
      }
    }
  }
}
</style>
