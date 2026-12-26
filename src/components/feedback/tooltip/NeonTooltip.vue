<template>
  <div
    ref="tooltip"
    :aria-describedby="id"
    :class="[
      { 'neon-tooltip--open': open },
      `neon-tooltip--${tooltipStyle}`,
      `neon-tooltip--${tooltipPlacement}`,
      `neon-tooltip--outline-${outlineStyle}`,
      `neon-tooltip--outline-color-${outlineColor}`,
    ]"
    class="neon-tooltip"
    tabindex="0"
    @mouseenter="openTooltip()"
    @mouseleave="closeTooltip()"
    @keydown.enter="toggleTooltip()"
    @keydown.esc="closeTooltip()"
    @keydown.space.prevent="toggleTooltip()"
  >
    <div ref="content" class="neon-tooltip__content-wrapper">
      <div class="neon-tooltip__content-group">
        <div class="neon-tooltip__arrow"></div>
        <div v-if="tooltipStyle === 'popover'" class="neon-tooltip__arrow-overlay"></div>
        <div :id="id" class="neon-tooltip__content" role="tooltip">
          <!-- @slot the tooltip content -->
          <slot name="content"></slot>
        </div>
      </div>
    </div>
    <!-- @slot the tooltip target, i.e. the text, icon or otherwise which when hovered over triggers the tooltip to open  -->
    <slot name="target"></slot>
  </div>
</template>

<script lang="ts" src="./NeonTooltip.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';
@use '../../../sass/includes/outline';

.neon-tooltip {
  display: inline-flex;
  position: relative;
  margin: 0;
  padding: 0;
  cursor: pointer;
  width: fit-content;

  @each $color in palettes.$neon-tooltip-colors {
    &--outline-color-#{$color} {
      &.neon-tooltip {
        @include outline.focus-outline-styles(var(--neon-rgb-#{$color}));
      }
    }
  }

  &.neon-tooltip--outline-border {
    border-radius: var(--neon-border-radius);
  }

  .neon-tooltip__content-wrapper {
    z-index: var(--neon-z-index-top);
    position: absolute;
    display: none;
    width: var(--neon-tooltip-max-width);
    cursor: default;
    user-select: none;
  }

  .neon-tooltip__arrow,
  .neon-tooltip__arrow-overlay {
    position: absolute;
    width: 0;
    height: 0;
  }

  &.neon-tooltip--tooltip {
    .neon-tooltip__arrow {
      z-index: var(--neon-z-index-above);
    }
  }

  .neon-tooltip__arrow-overlay {
    z-index: var(--neon-z-index-above-2);
  }

  .neon-tooltip__content {
    max-width: var(--neon-tooltip-max-width);
    max-height: var(--neon-tooltip-max-height);
    margin: 0 auto;
    position: relative;
    border-radius: var(--neon-border-radius);
    padding: var(--neon-space-4) var(--neon-space-8);
    font-size: var(--neon-font-size-xs);
    text-transform: none;
    line-height: var(--neon-line-height-ratio);
    font-weight: var(--neon-font-weight-medium);
    background: var(--neon-color-text-primary);
    color: var(--neon-color-inverse);
    border: var(--neon-border-width-tooltip) solid var(--neon-border-color);
    box-shadow: var(--neon-box-shadow-tooltip);
    z-index: var(--neon-z-index-above);
  }

  &.neon-tooltip--top,
  &.neon-tooltip--bottom {
    .neon-tooltip__content-wrapper {
      left: 50%;
      margin-left: calc(-0.5 * var(--neon-tooltip-max-width));
    }

    .neon-tooltip__arrow,
    .neon-tooltip__arrow-overlay {
      left: calc(50% - 1rem);
      margin-left: -4rem;
      border-left: 5rem solid transparent;
      border-right: 5rem solid transparent;
    }
  }

  &.neon-tooltip--top {
    .neon-tooltip__content-wrapper {
      bottom: calc(100% + var(--neon-space-4));
    }

    .neon-tooltip__arrow {
      top: calc(100% + var(--neon-space-4));
      margin-top: -6rem;
      border-top: 6rem solid var(--neon-color-text-primary);
      z-index: var(--neon-z-index-above-2);
    }
  }

  &.neon-tooltip--bottom {
    .neon-tooltip__content-wrapper {
      top: calc(100% + var(--neon-space-4));
    }

    .neon-tooltip__arrow {
      bottom: calc(100% + var(--neon-space-4));
      margin-bottom: -6rem;
      border-bottom: 6rem solid var(--neon-color-text-primary);
      z-index: var(--neon-z-index-above-2);
    }
  }

  &.neon-tooltip--left,
  &.neon-tooltip--right {
    .neon-tooltip__content-wrapper {
      height: var(--neon-tooltip-max-height);
      top: 50%;
      margin-top: calc(-0.5 * var(--neon-tooltip-max-height));
      justify-content: center;
    }

    .neon-tooltip__arrow,
    .neon-tooltip__arrow-overlay {
      top: 50%;
      margin-top: -4rem;
      border-top: 5rem solid transparent;
      border-bottom: 5rem solid transparent;
    }
  }

  &.neon-tooltip--left {
    .neon-tooltip__content-wrapper {
      right: calc(100% + var(--neon-space-4));
    }

    .neon-tooltip__content {
      margin-right: 0;
    }

    .neon-tooltip__arrow {
      left: calc(100% + var(--neon-space-4));
      margin-left: -6rem;
      border-left: 6rem solid var(--neon-color-text-primary);
      z-index: var(--neon-z-index-above-2);
    }
  }

  &.neon-tooltip--right {
    .neon-tooltip__content-wrapper {
      left: calc(100% + var(--neon-space-4));
    }

    .neon-tooltip__content {
      margin-left: 0;
    }

    .neon-tooltip__arrow {
      right: calc(100% + var(--neon-space-4));
      margin-right: -6rem;
      border-right: 6rem solid var(--neon-color-text-primary);
      z-index: var(--neon-z-index-above-2);
    }
  }

  &.neon-tooltip--open {
    .neon-tooltip__content-wrapper {
      display: flex;
      animation: tooltipFadeIn 0.5s ease-in-out;
    }
  }

  @keyframes tooltipFadeIn {
    0% {
      opacity: 0;
    }

    80% {
      opacity: 0;
    }

    100% {
      opacity: 1;
    }
  }

  /** Popover styles */
  &.neon-tooltip--popover {
    .neon-tooltip {
      &__content {
        max-width: var(--neon-popover-max-width);
        max-height: var(--neon-popover-max-height);
        font-size: var(--neon-font-size-m);
        padding: var(--neon-space-16);
        text-transform: none;
        line-height: var(--neon-line-height-ratio);
        font-weight: var(--neon-font-weight-normal);
        background: var(--neon-background-color);
        color: var(--neon-color-text-secondary);
      }

      &__content-wrapper {
        width: var(--neon-popover-max-width);
      }

      &__arrow {
        z-index: var(--neon-z-index-above);
      }
    }

    &.neon-tooltip--top {
      .neon-tooltip__content-wrapper {
        width: var(--neon-popover-max-width);
        left: 50%;
        margin-left: calc(-0.5 * var(--neon-popover-max-width));
      }

      .neon-tooltip__arrow {
        top: calc(100% + var(--neon-space-4) + 1rem);
        margin-top: -6rem;
        border-top-color: var(--neon-tooltip-border-color);
      }

      .neon-tooltip__arrow-overlay {
        top: calc(100% + var(--neon-space-4) - 1rem);
        margin-top: -6rem;
        border-top: 6rem solid var(--neon-color-inverse);
      }
    }

    &.neon-tooltip--bottom {
      .neon-tooltip__content-wrapper {
        width: var(--neon-popover-max-width);
        left: 50%;
        margin-left: calc(-0.5 * var(--neon-popover-max-width));
      }

      .neon-tooltip__arrow {
        bottom: calc(100% + var(--neon-space-4) + 1rem);
        margin-bottom: -6rem;
        border-bottom-color: var(--neon-tooltip-border-color);
      }

      .neon-tooltip__arrow-overlay {
        bottom: calc(100% + var(--neon-space-4) - 1rem);
        margin-bottom: -6rem;
        border-bottom: 6rem solid var(--neon-color-inverse);
      }
    }

    &.neon-tooltip--left {
      .neon-tooltip__content-wrapper {
        height: var(--neon-popover-max-height);
        top: 50%;
        margin-top: calc(-0.5 * var(--neon-popover-max-height));
      }

      .neon-tooltip__arrow {
        left: calc(100% + var(--neon-space-4) + 1rem);
        margin-left: -6rem;
        border-left-color: var(--neon-tooltip-border-color);
      }

      .neon-tooltip__arrow-overlay {
        left: calc(100% + var(--neon-space-4) - 1rem);
        margin-left: -6rem;
        border-left: 6rem solid var(--neon-color-inverse);
      }
    }

    &.neon-tooltip--right {
      .neon-tooltip__content-wrapper {
        height: var(--neon-popover-max-height);
        top: 50%;
        margin-top: calc(-0.5 * var(--neon-popover-max-height));
      }

      .neon-tooltip__arrow {
        right: calc(100% + var(--neon-space-4) + 1rem);
        margin-right: -6rem;
        border-right-color: var(--neon-tooltip-border-color);
      }

      .neon-tooltip__arrow-overlay {
        right: calc(100% + var(--neon-space-4) - 1rem);
        margin-right: -6rem;
        border-right: 6rem solid var(--neon-color-inverse);
      }
    }
  }
}
</style>
