<template>
  <div
    :class="[{ 'neon-modal--open': open, 'neon-modal--no-offset': noOffset }, `neon-modal--breakpoint-${breakpoint}`]"
    class="neon-modal"
    role="dialog"
  >
    <div ref="modal" class="neon-modal__container">
      <!-- @slot modal contents -->
      <slot></slot>
      <neon-button
        v-if="dismissible"
        :circular="true"
        :transparent="true"
        button-style="text"
        class="neon-modal__close"
        color="high-contrast"
        icon="times"
        size="s"
        tabindex="0"
        @click="close"
      />
    </div>
    <div
      :class="{ 'neon-modal__overlay--opaque': opaque, 'neon-modal__overlay--show-top-nav': showTopNav }"
      class="neon-modal__overlay"
    ></div>
  </div>
</template>

<script lang="ts" src="./NeonModal.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/layout';
@use '../../../sass/includes/responsive';

@mixin modal-responsive() {
  &.neon-modal--open {
    &:not(.neon-dialog),
    &:not(.neon-dialog) .neon-modal__container {
      @include layout.width(100);
      @include layout.min-height(100);
      @include layout.max-height(100);

      & > :deep(.neon-card) {
        @include layout.min-height(100);
      }
    }

    &,
    .neon-modal__container {
      :deep(.neon-card) {
        .neon-card-body {
          flex: 1 1 auto;
        }
      }
    }
  }
}

@mixin modal-responsive-larger-than() {
  &,
  .neon-modal__overlay {
    transition: all ease-in-out var(--neon-animation-speed-fast);
  }

  .neon-modal__container {
    margin-top: var(--neon-margin-top-modal-closed);
    transition: all ease-in-out var(--neon-animation-speed-slow);
    padding-left: var(--neon-space-8);
    padding-right: var(--neon-space-8);

    & > :deep(.neon-card) {
      position: relative;
      top: 0;
      left: 0;
    }
  }

  &.neon-modal--open {
    .neon-modal__container {
      margin-top: var(--neon-margin-top-modal-open);
    }
  }

  .neon-modal__close {
    right: var(--neon-space-12);
  }
}

.neon-modal {
  align-items: center;
  justify-content: center;

  &__overlay {
    background-color: var(--neon-background-color-overlay);

    &--opaque {
      background-color: var(--neon-background-color-overlay-opaque);
    }
  }

  :deep(.neon-card) {
    box-shadow: var(--neon-box-shadow-alert);
  }

  &,
  .neon-modal__container,
  .neon-modal__overlay {
    position: fixed;
    opacity: 0;
    z-index: var(--neon-z-index-below);
    pointer-events: none;
    touch-action: none;
    transition: opacity ease-in-out var(--neon-animation-speed-fast);
  }

  &,
  .neon-modal__overlay {
    bottom: 0;
    left: 0;
    @include layout.width(100);
    @include layout.min-height(100);
    @include layout.height(100);

    &--show-top-nav {
      @include layout.min-height(100, 'var(--neon-top-nav-height)');
      @include layout.height(100, 'var(--neon-top-nav-height)');
    }
  }

  &.neon-modal--open {
    opacity: 1;

    .neon-modal__container,
    .neon-modal__overlay {
      opacity: 1;
      pointer-events: auto;
    }

    &,
    .neon-modal__container {
      z-index: var(--neon-z-index-top);
    }
  }

  &__close {
    position: fixed;
    top: 0;
    right: 0;
    display: flex;
    margin: var(--neon-space-2);

    @include responsive.responsive(larger-than-mobile-large) {
      display: none;
    }
  }

  &.neon-dialog {
    &,
    .neon-modal__container,
    .neon-modal__overlay {
      transition: all ease-in-out var(--neon-animation-speed-fast);

      :deep(.neon-card) {
        margin-top: var(--neon-margin-top-modal-closed);
        transition: all ease-in-out var(--neon-animation-speed-slow);
      }
    }

    &.neon-modal--open {
      :deep(.neon-card) {
        margin-top: var(--neon-margin-top-modal-open);
      }
    }

    .neon-modal__close {
      @include responsive.responsive(mobile-large) {
        display: none;
      }
    }
  }

  &.neon-modal--breakpoint-mobile {
    @include responsive.responsive(larger-than-mobile) {
      @include modal-responsive-larger-than();
    }

    @include responsive.responsive(mobile) {
      @include modal-responsive();
    }
  }

  &.neon-modal--breakpoint-mobile-large {
    @include responsive.responsive(larger-than-mobile-large) {
      @include modal-responsive-larger-than();
    }

    @include responsive.responsive(mobile-large) {
      @include modal-responsive();
    }
  }

  &--no-offset {
    --neon-margin-top-modal-closed: 0;
    --neon-margin-top-modal-open: 0;
  }
}
</style>
