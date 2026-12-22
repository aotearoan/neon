<template>
  <div
    :class="[
      `neon-card--${orientation}`,
      `neon-card--${size}`,
      `neon-card--horizontal-breakpoint-${horizontalBreakpoint}`,
      noBreak && 'neon-card--horizontal-breakpoint-no-break',
      orientation === NeonOrientation.Horizontal && horizontalBorders && 'neon-card--with-horizontal-borders',
    ]"
    class="neon-card"
    v-bind="attrs"
  >
    <!-- @slot card contents -->
    <slot></slot>
  </div>
</template>

<script lang="ts" src="./NeonCard.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/layout';
@use '../../../sass/includes/responsive';

@mixin horizontal-card-responsive {
  flex-direction: row;

  :deep(.neon-card-header),
  :deep(.neon-card-body),
  :deep(.neon-card-footer) {
    margin-bottom: 0;
    margin-left: var(--neon-space-16);
    margin-right: var(--neon-space-16);
    justify-content: center;

    &:first-child {
      border-bottom-left-radius: var(--neon-border-radius-card);
      border-top-right-radius: 0;
      margin-left: 0;
    }

    &:last-child {
      border-bottom-left-radius: 0;
      border-top-right-radius: var(--neon-border-radius-card);
      margin-right: 0;
    }
  }

  :deep(.neon-card-header) {
    align-items: center;
  }

  :deep(.neon-card-body) {
    flex: 1 1 auto;
  }
}

@mixin horizontal-card-responsive-borders {
  :deep(.neon-card-header),
  :deep(.neon-card-body),
  :deep(.neon-card-footer) {
    &:not(:last-child) {
      border-right: var(--neon-border-card);
    }
  }
}

.neon-card {
  position: relative;
  border-radius: var(--neon-border-radius-card);
  border: var(--neon-border-card);
  box-shadow: var(--neon-box-shadow-card);
  max-width: calc(100vw - 2 * var(--neon-gutter));

  &--s {
    & > :deep(.neon-card-header),
    & > :deep(.neon-card-body),
    & > :deep(.neon-card-footer) {
      @include layout.padding(0.5);
    }
  }

  &--m {
    & > :deep(.neon-card-header),
    & > :deep(.neon-card-body),
    & > :deep(.neon-card-footer) {
      @include layout.padding(0.75);
    }
  }

  &--l {
    & > :deep(.neon-card-header),
    & > :deep(.neon-card-body),
    & > :deep(.neon-card-footer) {
      @include layout.padding;
    }
  }

  &.neon-card--horizontal {
    &.neon-card--horizontal-breakpoint-mobile-large {
      @include responsive.responsive(larger-than-mobile-large) {
        @include horizontal-card-responsive;

        &.neon-card--with-horizontal-borders {
          @include horizontal-card-responsive-borders;
        }
      }
    }

    &.neon-card--horizontal-breakpoint-mobile {
      @include responsive.responsive(larger-than-mobile) {
        @include horizontal-card-responsive;

        &.neon-card--with-horizontal-borders {
          @include horizontal-card-responsive-borders;
        }
      }
    }

    &.neon-card--horizontal-breakpoint-tablet {
      @include responsive.responsive(larger-than-tablet) {
        @include horizontal-card-responsive;

        &.neon-card--with-horizontal-borders {
          @include horizontal-card-responsive-borders;
        }
      }
    }

    &.neon-card--horizontal-breakpoint-no-break {
      @include horizontal-card-responsive;

      &.neon-card--with-horizontal-borders {
        @include horizontal-card-responsive-borders;
      }
    }
  }
}

.neon-card.neon-card--vertical {
  & > :deep(.neon-card-header) {
    &:not(:last-child) {
      padding-bottom: 0;
    }
  }

  & > :deep(.neon-card-footer) {
    &:not(:first-child) {
      padding-top: 0;
    }
  }
}
</style>
