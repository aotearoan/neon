<template>
  <div
    :class="[
      `neon-swiper--${orientation}`,
      {
        'neon-swiper--fade': fade,
        'neon-swiper--overflowing': isOverflowing,
        'neon-swiper--start': isScrollStart,
        'neon-swiper--end': isScrollEnd,
        'neon-swiper--hide-fade-start': hideFadeStart,
        'neon-swiper--hide-fade-end': hideFadeEnd,
      },
    ]"
    class="neon-swiper"
  >
    <div ref="scrollable" class="neon-swiper__container">
      <!-- @slot contents of swiper with which to apply overflow scrolling. -->
      <slot></slot>
    </div>
    <div class="neon-swiper__fade-out"></div>
  </div>
</template>

<script lang="ts" src="./NeonSwiper.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/scrollbars';

.neon-swiper {
  position: relative;
  flex-direction: row;
  max-width: 100%;
  width: 100%;

  .neon-swiper__container {
    position: relative;
    top: 0;
    left: 0;
    overscroll-behavior: contain;
    width: 100%;
    height: inherit;
  }

  .neon-swiper__fade-out {
    position: absolute;
    top: 0;
    left: 0;
    pointer-events: none;
    touch-action: none;
    z-index: var(--neon-z-index-above);
    width: 100%;
    height: 100%;
  }

  &--horizontal {
    overflow-x: hidden;

    .neon-swiper__container {
      overflow-x: auto;
      overflow-y: hidden;
      flex-direction: row;
      @include scrollbars.hide-scrollbars();
    }

    .neon-swiper__fade-out {
      &:before {
        content: '';
        position: absolute;
        left: 0;
        background: linear-gradient(to left, transparent, var(--neon-background-color-swiper));
        height: 100%;
        width: 0;
        transition: width ease-in-out var(--neon-animation-speed-fast);
      }

      &:after {
        content: '';
        position: absolute;
        right: 0;
        background: linear-gradient(to right, transparent, var(--neon-background-color-swiper));
        height: 100%;
        width: 0;
        transition: width ease-in-out var(--neon-animation-speed-fastest);
      }
    }

    &.neon-swiper--overflowing.neon-swiper--fade {
      &:not(.neon-swiper--start) {
        .neon-swiper__fade-out:before {
          width: 24rem;
        }
      }

      &:not(.neon-swiper--end) {
        .neon-swiper__fade-out:after {
          width: 24rem;
        }
      }
    }
  }

  &--vertical {
    overflow-y: hidden;

    .neon-swiper__container {
      overflow-y: auto;
      overflow-x: hidden;
    }

    .neon-swiper__fade-out {
      &:before {
        content: '';
        position: absolute;
        top: 0;
        background: linear-gradient(to top, transparent, var(--neon-background-color-swiper));
        width: 100%;
        height: 0;
        transition: width ease-in-out var(--neon-animation-speed-fastest);
      }

      &:after {
        content: '';
        position: absolute;
        bottom: 0;
        background: linear-gradient(to bottom, transparent, var(--neon-background-color-swiper));
        width: 100%;
        height: 0;
        transition: width ease-in-out var(--neon-animation-speed-fastest);
      }
    }

    &.neon-swiper--overflowing.neon-swiper--fade {
      &:not(.neon-swiper--start) {
        .neon-swiper__fade-out:before {
          height: 24rem;
        }
      }

      &:not(.neon-swiper--end) {
        .neon-swiper__fade-out:after {
          height: 24rem;
        }
      }
    }
  }

  &.neon-swiper--hide-fade-start {
    .neon-swiper__fade-out:before {
      display: none;
    }
  }

  &.neon-swiper--hide-fade-end {
    .neon-swiper__fade-out:after {
      display: none;
    }
  }
}
</style>
