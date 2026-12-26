<template>
  <form ref="form" :class="{ 'neon-form--full-height': fullHeight }" class="neon-form" @submit.prevent="onSubmit">
    <neon-stack :gap="gap" class="neon-form__wrapper">
      <div ref="content" class="neon-form__content">
        <!-- @slot form contents -->
        <slot name="content"></slot>
      </div>
      <div
        v-if="hasActions"
        :class="{ 'neon-form__actions-container--sticky': useStickyActions }"
        class="neon-form__actions-container"
      >
        <div ref="actions" class="neon-form__actions">
          <!-- @slot form actions -->
          <slot name="actions"></slot>
        </div>
      </div>
    </neon-stack>
  </form>
</template>

<script lang="ts" src="./NeonForm.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/scrollbars';

.neon-form {
  overflow: auto;
  position: relative;

  @include scrollbars.scrollbars;

  &--full-height {
    height: 100%;

    .neon-form__wrapper {
      &.neon-stack {
        height: 100%;
      }
    }

    .neon-form__content {
      height: 100%;
    }
  }

  &__actions-container {
    &--sticky {
      position: sticky;
      bottom: 0;
      background-color: var(--neon-background-color-sticky-buttons);

      &:before {
        content: '';
        position: absolute;
        top: calc(-1 * var(--neon-space-16));
        left: 0;
        background: linear-gradient(to bottom, transparent, var(--neon-background-color));
        width: 100%;
        height: var(--neon-space-16);
        pointer-events: none;
        touch-action: none;
      }
    }
  }
}
</style>
