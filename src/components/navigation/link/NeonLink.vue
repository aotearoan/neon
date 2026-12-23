<template>
  <router-link
    v-if="routerUrl"
    ref="neonLink"
    :class="[
      { 'neon-link--no-style': noStyle, 'neon-link--active': activeRoute, 'neon-link--exact-active': exactRoute },
      `neon-link--outline-${outlineStyle}`,
    ]"
    :to="routerUrl"
    class="neon-link neon-link--router-link"
    tabindex="0"
    v-bind="sanitizedAttributes"
    @click="onClick"
    @keydown.enter="onClick"
    @keydown.space.prevent="onSpace"
  >
    <!-- @slot the content of the link -->
    <slot></slot>
  </router-link>
  <a
    v-else-if="href"
    ref="neonLink"
    :class="[
      {
        'neon-link--no-style': noStyle,
        'neon-link--with-external-indicator': externalIndicator,
        'neon-link--active': activeRoute,
        'neon-link--exact-active': exactRoute,
      },
      `neon-link--outline-${outlineStyle}`,
    ]"
    :href="href"
    class="neon-link neon-link--external-link"
    rel="noopener"
    tabindex="0"
    v-bind="sanitizedAttributes"
    @click="onClick"
    @keydown.enter="onClick"
    @keydown.space.prevent="onSpace"
  >
    <!-- @slot the content of the link -->
    <slot></slot>
    <neon-icon
      v-if="externalIndicator"
      class="neon-link__external-indicator"
      color="low-contrast"
      name="link-external"
    />
  </a>
  <a
    v-else
    ref="neonLink"
    :class="[{ 'neon-link--no-style': noStyle }, `neon-link--outline-${outlineStyle}`]"
    class="neon-link"
    tabindex="0"
    v-bind="sanitizedAttributes"
    @click="onClick"
    @keydown.enter="onClick"
    @keydown.space.prevent="onSpace"
  >
    <!-- @slot the content of the link -->
    <slot></slot>
  </a>
</template>

<script lang="ts" src="./NeonLink.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/outline';
@use '../../../sass/includes/link';

.neon-link {
  @include link.neon-link-style;

  &__external-indicator {
    width: var(--neon-font-size-s);
    height: var(--neon-font-size-s);
    margin-left: var(--neon-space-8);
    vertical-align: -2rem;
  }

  &.neon-link--outline-text.neon-link--with-external-indicator {
    &:after {
      width: calc(100% - 4.5 * var(--neon-space-4));
    }

    &:hover,
    &:focus-visible {
      &:after {
        width: calc(100% - 4.5 * var(--neon-space-4));
      }
    }
  }
}
</style>
