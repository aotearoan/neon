<template>
  <div
    :class="[
      {
        'neon-page--with-top-nav': slots['top-nav'],
        'neon-page--with-side-nav': slots['side-nav'],
        'neon-page--with-footer': slots['footer'],
      },
      `neon-page--${pageAlign}`,
    ]"
    class="neon-page"
  >
    <neon-banner />
    <!-- @slot The <strong>NeonTopNav</strong> slot. This slot is required to ensure the correct responsive page layout. -->
    <slot name="top-nav"></slot>
    <div class="neon-page__content-wrapper">
      <!-- @slot The <strong>NeonSideNav</strong> slot. This slot is required to ensure the correct responsive page layout. -->
      <slot name="side-nav"></slot>
      <div class="neon-page__container">
        <!-- @slot The main page content -->
        <slot name="content"></slot>
        <!-- @slot The <strong>NeonFooter</strong> slot. This slot is required to ensure the correct responsive page layout. -->
        <slot name="footer"></slot>
      </div>
    </div>
    <neon-notifications />
  </div>
</template>

<script lang="ts" src="./NeonPage.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/layout';
@use '../../../sass/includes/responsive';

.neon-page {
  position: relative;
  left: 0;
  width: 100%;
  @include layout.min-height(100);

  .neon-page__content-wrapper {
    flex-direction: row;
  }

  .neon-page__container {
    @include layout.min-height(100);
    overflow: hidden;
    padding-left: var(--neon-gutter);
    padding-right: var(--neon-gutter);
    max-width: 100vw;
    width: 100%;
  }

  &--with-top-nav {
    .neon-page__container {
      @include layout.min-height(100, 'var(--neon-top-nav-height)');

      :deep(.neon-side-nav) {
        top: var(--neon-top-nav-height);

        @include responsive.responsive(larger-than-tablet) {
          @include layout.min-height(100, 'var(--neon-top-nav-height-desktop)');
          @include layout.height(100, 'var(--neon-top-nav-height-desktop)');
        }
      }

      :deep(.neon-grid) {
        @include responsive.responsive(larger-than-tablet) {
          @include layout.min-height(
            100,
            'var(--neon-top-nav-height) + var(--neon-border-width-top-nav) + var(--neon-footer-height)'
          );
        }

        @include responsive.responsive(tablet) {
          @include layout.min-height(
            100,
            'var(--neon-top-nav-height) + var(--neon-border-width-top-nav) + var(--neon-footer-height)'
          );
        }

        @include responsive.responsive(mobile-large) {
          @include layout.min-height(
            100,
            'var(--neon-top-nav-height) + var(--neon-border-width-top-nav) + var(--neon-footer-height)'
          );
        }
      }

      :deep(.neon-anchor) {
        position: absolute;
        @include responsive.responsive(larger-than-tablet) {
          top: calc(-1 * var(--neon-top-nav-height-desktop));
        }

        @include responsive.responsive(tablet) {
          top: calc(-1 * var(--neon-top-nav-height-tablet));
        }

        @include responsive.responsive(mobile-large) {
          top: calc(-1 * var(--neon-top-nav-height-mobile));
        }
      }
    }

    :deep(.neon-drawer--top) {
      .neon-drawer__overlay {
        z-index: var(--neon-z-index-above-2);
      }

      .neon-drawer__container {
        z-index: var(--neon-z-index-above-2);
      }
    }

    :deep(.neon-drawer--top) {
      .neon-drawer__container {
        @include responsive.responsive(larger-than-tablet) {
          margin-top: var(--neon-top-nav-height-desktop);
        }

        @include responsive.responsive(tablet) {
          margin-top: var(--neon-top-nav-height-tablet);
        }

        @include responsive.responsive(mobile-large) {
          margin-top: var(--neon-top-nav-height-mobile);
        }
      }

      &:not(.neon-drawer--open) .neon-drawer__container {
        margin-top: -200%;
      }
    }
  }

  &--with-footer {
    @include responsive.responsive(larger-than-mobile-large) {
      :deep(.neon-basic-layout),
      :deep(.neon-list-layout) {
        min-height: calc(
          100% - (var(--neon-footer-height) + var(--neon-border-width-footer) + var(--neon-top-nav-height))
        );
      }
    }
  }

  &.neon-page--center {
    .neon-page__container {
      padding-left: 0;
      padding-right: 0;
    }

    .neon-page__container > * {
      @include responsive.responsive(larger-than-tablet) {
        --neon-gutter: var(--neon-space-80);
      }

      @include responsive.responsive(tablet) {
        --neon-gutter: var(--neon-space-48);
      }

      @include responsive.responsive(mobile-large) {
        --neon-gutter: var(--neon-space-32);
      }
      @include responsive.responsive(mobile) {
        --neon-gutter: var(--neon-space-16);
      }
    }

    :deep(.neon-top-nav) {
      .neon-top-nav__container {
        @include responsive.responsive(larger-than-tablet) {
          --neon-gutter: var(--neon-space-80);
        }

        @include responsive.responsive(tablet) {
          --neon-gutter: var(--neon-space-48);
        }

        @include responsive.responsive(mobile-large) {
          --neon-gutter: var(--neon-space-32);
        }

        @include responsive.responsive(mobile) {
          --neon-gutter: var(--neon-space-16);
        }

        max-width: calc(var(--neon-max-width-page) + 2 * var(--neon-gutter));
        margin: 0 auto;
      }
    }

    :deep(.neon-footer) {
      max-width: calc(var(--neon-max-width-page) + 2 * var(--neon-gutter));
      margin: 0 auto;
      padding-left: var(--neon-gutter);
      padding-right: var(--neon-gutter);
      width: 100%;

      .neon-footer__container {
        margin: 0 auto;
        padding: 0;
        border-top: var(--neon-border-top-footer);

        @include responsive.responsive(larger-than-tablet) {
          max-width: 100%;
        }
      }
    }
  }

  &.neon-page--left {
    &.neon-page--with-side-nav {
      :deep(.neon-footer) {
        margin: 0;
        position: relative;

        .neon-footer__container {
          z-index: var(--neon-z-index-above);
        }
      }
    }
  }
}
</style>
