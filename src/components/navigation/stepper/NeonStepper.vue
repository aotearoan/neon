<template>
  <div :class="`neon-stepper--${color}`" class="neon-stepper">
    <div
      v-for="(step, index) in steps"
      :key="step"
      :class="{
        'neon-stepper__step--has-value': index <= modelValue || index <= completedIndex,
        'neon-stepper__step--active': index === modelValue,
        'neon-stepper__step--display-stepper': index <= completedIndex,
      }"
      class="neon-stepper__step"
    >
      <div
        :aria-label="step"
        class="neon-stepper__step-indicator-wrapper"
        role="button"
        tabindex="-1"
        @click="index !== modelValue && index <= completedIndex && emit('update:modelValue', index)"
      >
        <div
          :tabindex="index <= completedIndex ? 0 : -1"
          class="neon-stepper__step-indicator"
          @keydown.enter="index !== modelValue && index <= completedIndex && emit('update:modelValue', index)"
        >
          <neon-icon v-if="index < completedIndex" class="neon-stepper__step-completed-icon" name="check" />
          <neon-icon v-else-if="index === completedIndex" class="neon-stepper__step-completing-icon" name="dot" />
        </div>
      </div>
      <span
        class="neon-stepper__step-title"
        tabindex="-1"
        @click="index !== modelValue && index <= completedIndex && emit('update:modelValue', index)"
      >
        {{ step }}
      </span>
    </div>
  </div>
</template>

<script lang="ts" src="./NeonStepper.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';
@use '../../../sass/includes/outline';

.neon-stepper {
  position: relative;
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: space-between;
  user-select: none;
  min-height: 48rem;
  max-width: 100%;

  .neon-stepper__step {
    position: relative;
    display: flex;
    align-items: center;
    flex-direction: column;
    flex: 1 1 auto;
    width: 100%;

    &:not(:first-child) {
      &:before {
        position: absolute;
        z-index: var(--neon-z-index-default);
        content: '';
        width: calc(100% - var(--neon-space-20));
        left: calc(var(--neon-space-10) - 50%);
        top: calc(var(--neon-space-12) - 1rem);
        height: 1rem;
        border-top: 1rem dashed var(--neon-color-disabled-border);
      }
    }

    &-indicator-wrapper {
      position: relative;
      display: flex;
      align-items: center;
      flex-direction: column;
      z-index: var(--neon-z-index-above);
      width: 64rem;
      height: 32rem;
    }

    &-indicator {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 20rem;
      height: 20rem;
      border-radius: 50%;
      border: 1rem solid var(--neon-background-color);
      margin-top: 1rem;
      background: var(--neon-color-disabled-border);
      transition: all var(--neon-animation-speed-fast) ease-in-out;

      .neon-stepper__step-completed-icon,
      .neon-stepper__step-completing-icon {
        width: 10rem;
        height: 10rem;
        color: var(--neon-color-stepper-indicator);
      }
    }

    &-title {
      z-index: 1;
      font-size: var(--neon-font-size-xs);
      font-weight: var(--neon-font-weight-normal);
      color: var(--neon-color-disabled-text);
      text-align: center;
    }

    &--has-value {
      .neon-stepper__step-indicator-wrapper,
      .neon-stepper__step-title {
        cursor: pointer;
      }
    }

    &--active,
    &--has-value {
      .neon-stepper__step-title {
        color: var(--neon-color-text-primary);
      }
    }

    &--active {
      .neon-stepper__step-indicator {
        margin-top: -1rem;
        width: calc(6.5 * var(--neon-space-4));
        height: calc(6.5 * var(--neon-space-4));
      }

      .neon-stepper__step-title {
        font-weight: var(--neon-font-weight-semi-bold);
      }
    }
  }

  @each $color in palettes.$neon-stepper-colors {
    &--#{$color} {
      .neon-stepper__step--active,
      .neon-stepper__step--has-value {
        .neon-stepper__step-indicator {
          background: var(--neon-color-#{$color});

          &:focus {
            outline: none;
            @include outline.box-shadow-outline(var(--neon-coloe-outline-#{$color}));
          }
        }
      }

      .neon-stepper__step--display-stepper {
        &:not(:first-child) {
          &:before {
            border-top: 1rem solid var(--neon-color-#{$color});
          }
        }
      }
    }
  }
}
</style>
