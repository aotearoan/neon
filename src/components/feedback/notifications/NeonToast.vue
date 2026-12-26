<template>
  <div :class="`neon-toast--${placement}`" class="neon-toast">
    <transition-group name="neon-toast-transition">
      <div
        v-for="(message, index) in modelValue"
        :key="message.id"
        :aria-labelledby="`toastTitle${index}`"
        :class="[`neon-toast__message--${message.level}`, { 'neon-toast__message--dismissible': message.dismissible }]"
        :role="message.duration && message.duration > 0 ? 'alert' : 'alertdialog'"
        class="neon-toast__message"
        @click="message.dismissible && closeMessage(message.id)"
      >
        <div v-if="message.title" :id="`toastTitle${index}`" class="neon-toast__title">{{ message.title }}</div>
        <neon-icon
          v-if="message.dismissible"
          class="neon-toast__close"
          color="inverse"
          name="times"
          role="button"
          tabindex="0"
          @click="message.dismissible && closeMessage(message.id)"
          @keydown.space.prevent="message.dismissible && closeMessage(message.id)"
          @keydown.enter="message.dismissible && closeMessage(message.id)"
        />
      </div>
    </transition-group>
  </div>
</template>

<script lang="ts" src="./NeonToast.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';
@use '../../../sass/includes/outline';

.neon-toast {
  position: fixed;
  z-index: var(--neon-z-index-top);
  user-select: none;
  pointer-events: none;
  touch-action: none;

  &--top {
    top: 0;
  }

  &--bottom {
    bottom: 0;
  }

  &--top,
  &--bottom {
    min-width: 100%;
    max-width: 100%;
    align-items: center;
  }

  .neon-toast__message {
    pointer-events: visible;
    touch-action: auto;
    min-width: var(--neon-width-toast);
    margin: var(--neon-space-4);
    overflow: hidden;
    border-radius: var(--neon-border-radius-toast);
    display: flex;
    flex-direction: row;
    gap: var(--neon-gap-toast);
    align-items: center;
    justify-content: space-between;
    position: relative;
    padding: var(--neon-padding-toast);
    box-shadow: var(--neon-box-shadow-alert);

    @each $color in palettes.$neon-alert-colors {
      &.neon-toast__message--#{$color} {
        background-color: var(--neon-background-color-toast-#{$color});
        color: var(--neon-color-toast-#{$color});

        &:focus-within {
          @include outline.box-shadow-outline(var(--neon-color-outline-#{$color}));
        }
      }
    }

    &--dismissible {
      cursor: pointer;
    }

    .neon-toast__close {
      min-width: var(--neon-size-toast-close-icon);
      width: var(--neon-size-toast-close-icon);
      min-height: var(--neon-size-toast-close-icon);
      height: var(--neon-size-toast-close-icon);
      outline: none;
    }
  }

  .neon-toast__title {
    line-height: var(--neon-line-height-toast);
    font-size: var(--neon-font-size-toast);
    font-weight: var(--neon-font-weight-toast);
    font-family: var(--neon-font-family-toast);
    letter-spacing: var(--neon-letter-spacing-toast);
  }
}
</style>
