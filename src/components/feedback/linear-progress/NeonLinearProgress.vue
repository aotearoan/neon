<template>
  <div
    :aria-valuemax="computedTotal"
    :aria-valuenow="calculatedValue"
    :class="[
      `neon-linear-progress--${color}`,
      `neon-linear-progress--${size}`,
      alternateColor ? `neon-linear-progress--alternate-color-${alternateColor}` : '',
    ]"
    aria-valuemin="0"
    class="neon-linear-progress"
    role="progressbar"
  >
    <div class="neon-linear-progress__container">
      <span v-if="label" class="neon-linear-progress__label">{{ label }}</span>
      <div class="neon-linear-progress__bar">
        <div
          :class="{ 'neon-linear-progress__indicator--completed': completed }"
          :style="`width:${computedPercentage}%`"
          class="neon-linear-progress__indicator"
        ></div>
      </div>
    </div>
    <neon-icon
      v-if="completedIcon && completed"
      :color="completedIconColor || alternateColor || color"
      :name="completedIcon"
      class="neon-linear-progress__icon"
    />
    <span v-if="output" class="neon-linear-progress__output">{{ computedOutput }}</span>
  </div>
</template>

<script lang="ts" src="./NeonLinearProgress.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';

.neon-linear-progress {
  user-select: none;
  flex-direction: row;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: center;
  max-width: 100%;

  @each $color in palettes.$neon-linear-progress-colors {
    &.neon-linear-progress--#{$color} {
      $progress-rgb: var(--neon-rgb-#{$color});

      .neon-linear-progress__bar {
        background: rgba($progress-rgb, var(--neon-opacity-background-progress));
      }

      .neon-linear-progress__indicator {
        background: rgb($progress-rgb);
      }

      @each $alternateColor in palettes.$neon-linear-progress-colors {
        &.neon-linear-progress--alternate-color-#{$alternateColor} {
          .neon-linear-progress__indicator {
            background: linear-gradient(90deg, var(--neon-color-#{$alternateColor}) 0%, rgb($progress-rgb) 100%);
          }
        }
      }
    }
  }

  &__bar {
    overflow: hidden;
    border-radius: var(--neon-border-radius);
  }

  &,
  &__container,
  &__bar,
  &__indicator {
    display: flex;
    flex: 1 0 auto;
  }

  &__icon {
    width: var(--neon-font-size-l);
    height: var(--neon-font-size-l);
    margin-left: var(--neon-space-8);
  }

  &--s {
    .neon-linear-progress__bar,
    .neon-linear-progress__indicator {
      height: 4rem;
    }
  }

  &--m {
    .neon-linear-progress__bar,
    .neon-linear-progress__indicator {
      height: 8rem;
    }
  }

  &--l {
    .neon-linear-progress__bar,
    .neon-linear-progress__indicator {
      height: 12rem;
    }
  }

  &__indicator {
    align-items: flex-end;
    justify-content: center;
    border-radius: var(--neon-border-radius) var(--neon-border-radius-progress-indicator)
      var(--neon-border-radius-progress-indicator) var(--neon-border-radius);
    transition: all 25ms ease-in-out;

    &--completed {
      border-top-right-radius: var(--neon-border-radius);
      border-bottom-right-radius: var(--neon-border-radius);
    }
  }

  &__output {
    margin-left: var(--neon-space-8);
    font-weight: var(--neon-font-weight-semi-bold);
    font-variant: tabular-nums;
  }
}
</style>
