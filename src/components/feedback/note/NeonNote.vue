<template>
  <div
    :class="[
      `neon-note--${color}`,
      { 'neon-note--with-title': title, 'neon-note--with-title-only': title && !slots.default },
    ]"
    class="neon-note"
    role="note"
  >
    <div class="neon-note__container">
      <neon-stack gap="s">
        <span v-if="title" class="neon-note__title">{{ title }}</span>
        <!-- @slot the contents of the note description -->
        <slot></slot>
      </neon-stack>
    </div>
    <neon-button
      v-if="closable"
      :aria-label="ariaLabelCloseNote"
      :circular="true"
      :transparent="true"
      button-style="text"
      class="neon-note__close"
      color="low-contrast"
      icon="times"
      size="s"
      tabindex="0"
      @click="closeNote"
      @keydown.enter="closeNote"
      @keydown.space.stop="closeNote"
    ></neon-button>
  </div>
</template>

<script lang="ts" src="./NeonNote.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';
@use '../../../sass/includes/responsive';

.neon-note {
  display: flex;
  flex-direction: row;
  max-width: var(--neon-max-width-note);
  width: 100%;
  margin: 0;
  border-radius: 0 var(--neon-border-radius) var(--neon-border-radius) 0;

  color: var(--neon-color-note);
  font-size: var(--neon-font-size-note-text);
  font-weight: var(--neon-font-weight-note-text);
  justify-content: space-between;

  @include responsive.responsive(mobile-large) {
    font-size: var(--neon-font-size-note-text-mobile);
  }

  &__title {
    font-size: var(--neon-font-size-note-title);
    font-weight: var(--neon-font-weight-note-title);
    line-height: var(--neon-line-height-one);

    @include responsive.responsive(mobile-large) {
      font-size: var(--neon-font-size-note-title-mobile);
    }
  }

  @each $color in palettes.$neon-note-colors {
    &--#{$color} {
      background-color: var(--neon-background-color-note);
      border-left: var(--neon-border-width-note) var(--neon-border-style) var(--neon-color-#{$color});

      .neon-note__title {
        color: var(--neon-color-#{$color});
      }
    }
  }

  .neon-note__close {
    min-width: var(--neon-size-xs);
    min-height: var(--neon-size-xs);
    width: var(--neon-size-xs);
    height: var(--neon-size-xs);
    opacity: 0.75;
    align-self: flex-start;

    @include responsive.responsive(larger-than-tablet) {
      margin: var(--neon-space-8);
    }

    @include responsive.responsive(tablet) {
      margin: var(--neon-space-4);
    }

    @include responsive.responsive(mobile-large) {
      margin: var(--neon-space-2);
    }

    &:hover {
      background-color: transparent;
      opacity: 1;
    }
  }

  span {
    display: inline;
  }

  &__container {
    padding: var(--neon-padding-note);
    width: 100%;
    justify-items: flex-start;
    align-items: flex-start;
    flex-direction: row;
  }

  &--with-title-only {
    .neon-note__close {
      align-self: center;
    }
  }
}
</style>
