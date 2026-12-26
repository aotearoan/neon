<template>
  <neon-stack :class="`neon-header--${level}`" class="neon-header" gap="l">
    <neon-breadcrumbs
      v-if="level === NeonHeaderLevel.Page && (backButton || breadcrumbs.length !== 0)"
      :back-button="backButton"
      :back-label="backLabel"
      :breadcrumbs="breadcrumbs"
    />
    <neon-inline class="neon-header__content" gap="l">
      <neon-stack class="neon-header__content-copy" gap="s">
        <neon-inline class="neon-header__title-wrapper" gap="m">
          <component :is="titleLevel" class="neon-header__title">{{ title }}</component>
          <neon-inline v-if="slots.labels" class="neon-header__labels" gap="m">
            <!-- @slot a slot for adding labels/info popovers next to the title. NOTE: these are rendered in reverse order on mobile -->
            <slot name="labels"></slot>
          </neon-inline>
        </neon-inline>
        <span v-if="subtitle || slots.subtitle" class="neon-header__subtitle">
          <!-- @slot a slot for overriding the default subtitle styling and proving richer content -->
          <slot name="subtitle">
            <span v-if="subtitle">{{ subtitle }}</span>
          </slot>
        </span>
      </neon-stack>
      <neon-inline v-if="slots.actions" class="neon-header__actions" gap="s">
        <!-- @slot a slot for adding contextual action buttons to the header. The wrapper is provided, just add the buttons here in order to apply the correct spacings -->
        <slot name="actions"></slot>
      </neon-inline>
    </neon-inline>
  </neon-stack>
</template>

<script lang="ts" src="./NeonHeader.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/responsive';
@use '../../../sass/includes/typography';

.neon-header {
  margin-top: var(--neon-space-24);
  margin-bottom: var(--neon-space-40);
  gap: var(--neon-space-24);

  &__content {
    justify-content: space-between;
  }

  &__content-copy {
    gap: var(--neon-space-8);
  }

  &__title-wrapper {
    align-items: center;
  }

  &__actions {
    justify-content: flex-end;
    gap: var(--neon-space-8);
  }

  &__title {
    white-space: nowrap;
  }

  &__subtitle {
    font-size: var(--neon-font-size-header-subtitle);
    color: var(--neon-color-header-subtitle);
    white-space: nowrap;
  }

  &--section {
    .neon-header__title {
      @include typography.neon-h3;
      margin-bottom: 0;
    }
  }

  &--sub-section {
    .neon-header__title-wrapper {
      gap: var(--neon-space-10);
    }

    .neon-header__title {
      font-size: 16rem; // TODO: discuss with design team as this is not consistent with the typography scale}
    }

    .neon-header__subtitle {
      font-size: var(--neon-font-size-xs);
    }
  }

  @include responsive.responsive(mobile-large) {
    &__content {
      flex-direction: column;
    }

    &__content-copy {
      gap: var(--neon-space-4);
    }

    &__actions {
      justify-content: flex-start;
    }

    .neon-header__title-wrapper {
      flex-direction: column;
      align-items: flex-start;
      gap: var(--neon-space-4);
    }

    &__labels {
      flex-direction: column-reverse;
      align-items: flex-start;
      gap: var(--neon-space-4);
    }
  }
}
</style>
