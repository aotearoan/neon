<template>
  <neon-swiper
    v-if="breadcrumbs.length !== 0 || backButton"
    :class="[{ 'neon-breadcrumbs--breadcrumbs-only': !backButton }, `neon-breadcrumbs--responsive-${responsiveStyle}`]"
    class="neon-breadcrumbs"
  >
    <div class="neon-breadcrumbs__container">
      <neon-link v-if="backButton" class="neon-breadcrumbs__back" no-style @click="back()">
        <neon-icon class="neon-breadcrumbs__back-icon" name="chevron-left" />
        <span class="neon-breadcrumbs__back-label">{{ backLabel }}</span>
      </neon-link>
      <div v-if="breadcrumbs.length !== 0" ref="linksRef" class="neon-breadcrumbs__links">
        <template v-for="(breadcrumb, index) in breadcrumbs" :key="index">
          <neon-icon v-if="index !== 0" class="neon-breadcrumbs__separator" name="chevron-right" />
          <neon-link v-if="breadcrumb.url" :href="breadcrumb.url" class="neon-breadcrumbs__link" no-style>
            {{ breadcrumb.label }}
          </neon-link>
          <span v-else class="neon-breadcrumbs__link-text">{{ breadcrumb.label }}</span>
        </template>
      </div>
    </div>
  </neon-swiper>
</template>

<script lang="ts" src="./NeonBreadcrumbs.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/responsive';

.neon-breadcrumbs {
  flex-direction: row;
  flex-wrap: nowrap;
  align-items: center;
  height: 16rem;

  &__links,
  &__container {
    flex-direction: row;
  }

  &__links {
    gap: var(--neon-space-8);
    height: 10rem;
    align-self: center;
  }

  &__back-icon {
    color: var(--neon-color-text-tertiary);

    width: 12rem;
    height: 12rem;
    margin-right: var(--neon-space-8);
  }

  &__separator {
    color: var(--neon-border-color-input);

    width: 10rem;
    height: 10rem;
  }

  .neon-breadcrumbs__back {
    padding-right: var(--neon-space-16);
    margin-right: var(--neon-space-16);

    &:not(:last-child) {
      border-right: var(--neon-border-style) var(--neon-border-width) var(--neon-border-color-input);
    }

    &:hover {
      color: var(--neon-color-text-primary);
      text-decoration: underline;
    }
  }

  .neon-breadcrumbs__back,
  .neon-breadcrumbs__link {
    color: var(--neon-color-text-secondary);
    white-space: nowrap;
    font-size: var(--neon-font-size-xs);

    &:not(:last-child) {
      font-weight: var(--neon-font-weight-semi-bold);
    }
  }

  .neon-breadcrumbs__back,
  .neon-breadcrumbs__link:not(:last-child) {
    font-weight: var(--neon-font-weight-semi-bold);
  }

  .neon-breadcrumbs__links {
    .neon-breadcrumbs__link {
      &:last-child {
        color: var(--neon-color-text-tertiary);
      }

      &:hover {
        color: var(--neon-color-text-primary);
        text-decoration: underline;
      }
    }
  }

  .neon-breadcrumbs__link-text {
    display: flex;
    align-items: center;
    cursor: default;
    color: var(--neon-color-text-secondary);
    white-space: nowrap;
    font-size: var(--neon-font-size-xs);
    line-height: var(--neon-line-height-one);

    &:not(:last-child) {
      font-weight: var(--neon-font-weight-semi-bold);
    }

    &:last-child {
      color: var(--neon-color-text-tertiary);
    }
  }
}

@include responsive.responsive(mobile-large) {
  .neon-breadcrumbs--responsive-back-only {
    .neon-breadcrumbs--breadcrumbs-only {
      display: none;
    }

    .neon-breadcrumbs__separator,
    .neon-breadcrumbs__links,
    .neon-breadcrumbs__link-text:last-child,
    .neon-breadcrumbs__link {
      display: none;
    }

    .neon-breadcrumbs__back:not(:last-child) {
      border-right: none;
    }
  }
}
</style>
