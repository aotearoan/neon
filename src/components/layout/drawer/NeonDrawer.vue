<template>
  <div
    :class="[
      `neon-drawer--${position}`,
      {
        'neon-drawer--open': open,
        'neon-drawer--with-overlay': overlay,
      },
    ]"
    aria-describedby="neonDrawerDesc"
    class="neon-drawer"
    role="dialog"
  >
    <div class="neon-drawer__overlay"></div>
    <div
      id="neonDrawerDesc"
      ref="drawer"
      :class="{ 'neon-drawer__container--full-width': fullWidth }"
      class="neon-drawer__container"
    >
      <neon-button
        v-if="closeIcon"
        :icon-aria-label="closeLabel"
        button-style="outline"
        class="neon-drawer__close"
        icon="times"
        size="xs"
        @click="onClose"
      />
      <!-- @slot the contents of the drawer -->
      <slot></slot>
    </div>
  </div>
</template>

<script lang="ts" src="./NeonDrawer.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/responsive';
@use '../../../sass/includes/layout';

.neon-drawer {
  &__container {
    position: fixed;
    overflow: hidden;
    padding: var(--neon-space-20);
    margin: 0;
    z-index: var(--neon-z-index-top);
    @include layout.padding($multiplier: 0.75);
    transition:
      margin-left ease-in-out var(--neon-animation-speed-slow),
      margin-right ease-in-out var(--neon-animation-speed-slow),
      margin-top ease-in-out var(--neon-animation-speed-slow),
      margin-bottom ease-in-out var(--neon-animation-speed-slow);
    background-color: var(--neon-background-color-drawer);
    box-shadow: var(--neon-box-shadow);

    &--full-width {
      padding: 0;
    }
  }

  &--left,
  &--right {
    .neon-drawer__container {
      top: 0;
      width: var(--neon-width-drawer);
      @include layout.min-height(100);
      @include layout.height(100);
    }
  }

  &--left {
    .neon-drawer__container {
      left: 0;
      border-right: var(--neon-border-width-drawer) var(--neon-border-style) var(--neon-border-color);
      border-top-right-radius: var(--neon-border-radius-drawer);
      border-bottom-right-radius: var(--neon-border-radius-drawer);
    }

    &:not(.neon-drawer--open) .neon-drawer__container {
      margin-left: -200%;
    }
  }

  &--right {
    .neon-drawer__container {
      right: 0;
      border-left: var(--neon-border-width-drawer) var(--neon-border-style) var(--neon-border-color);
      border-top-left-radius: var(--neon-border-radius-drawer);
      border-bottom-left-radius: var(--neon-border-radius-drawer);
    }

    &:not(.neon-drawer--open) .neon-drawer__container {
      margin-right: -200%;
    }
  }

  &--top,
  &--bottom {
    .neon-drawer__container {
      left: 0;
      @include layout.width(100);
      height: var(--neon-height-drawer);
    }
  }

  &--top {
    .neon-drawer__container {
      top: 0;
      margin-top: 0;
      border-bottom: var(--neon-border-width-drawer) var(--neon-border-style) var(--neon-border-color);
      border-bottom-left-radius: var(--neon-border-radius-drawer);
      border-bottom-right-radius: var(--neon-border-radius-drawer);
    }

    &:not(.neon-drawer--open) .neon-drawer__container {
      margin-top: -200%;
    }
  }

  &--bottom {
    .neon-drawer__container {
      bottom: 0;
      border-top: var(--neon-border-width-drawer) var(--neon-border-style) var(--neon-border-color);
      border-top-left-radius: var(--neon-border-radius-drawer);
      border-top-right-radius: var(--neon-border-radius-drawer);
    }

    &:not(.neon-drawer--open) .neon-drawer__container {
      margin-bottom: -200%;
    }
  }

  .neon-drawer__overlay {
    opacity: 0;
    z-index: var(--neon-z-index-below);
    position: fixed;
    pointer-events: none;
    touch-action: none;
    top: 0;
    left: 0;
    @include layout.width(100);
    @include layout.min-height(100);
    @include layout.height(100);
  }

  &.neon-drawer--open {
    .neon-drawer__overlay {
      opacity: 1;
      pointer-events: auto;
      z-index: var(--neon-z-index-top);
      transition: opacity ease-in-out calc(0.5 * var(--neon-animation-speed-fast));
      padding: var(--neon-space-20);
    }
  }

  &--with-overlay {
    .neon-drawer__overlay {
      background-color: var(--neon-background-color-overlay);
    }
  }

  &__close {
    --neon-border-color-outline-button-inactive-primary: transparent;
    position: absolute;
    z-index: var(--neon-z-index-above);
    @include layout.top($multiplier: 0.5);
    @include layout.right($multiplier: 0.5);
  }
}
</style>
