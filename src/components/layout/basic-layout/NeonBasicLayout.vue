<template>
  <div :class="{ 'neon-basic-layout--with-sticky-buttons': stickyButtons }" class="neon-basic-layout">
    <!-- @slot display a fixed banner above the page content (NOTE: this is not a parallax scrolling 'Hero' banner, for
    this use the neon-hero-layout component) -->
    <slot name="banner" />
    <div class="neon-basic-layout__container">
      <!-- @slot override default header for richer content -->
      <slot v-if="hasHeader" name="header">
        <neon-header
          :back-button="backButton"
          :back-label="backLabel"
          :breadcrumbs="breadcrumbs"
          :level="NeonHeaderLevel.Page"
          :subtitle="subtitle"
          :title="title"
        >
          <template #actions>
            <!-- @slot provide a list of action buttons to be placed in the header -->
            <slot name="actions"></slot>
          </template>
          <template #subtitle>
            <!-- @slot override the subtitle for richer content - for simple usage just provide the subtitle property -->
            <slot name="subtitle"></slot>
          </template>
          <template #labels>
            <!-- @slot provide one or more labels to be places beside the title -->
            <slot name="labels"></slot>
          </template>
        </neon-header>
      </slot>
      <!-- @slot the page contents -->
      <slot name="default"></slot>
    </div>
  </div>
</template>

<script lang="ts" src="./NeonBasicLayout.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/responsive';

.neon-basic-layout {
  position: relative;
  padding-bottom: calc(var(--neon-space-20) + var(--neon-height-mobile-menu) + var(--neon-border-width));
  width: 100%;
  max-width: var(--neon-max-width-page);
  margin: 0 auto;
  flex: 1 0 auto;

  &.neon-basic-layout--with-sticky-buttons {
    padding-bottom: calc(
      var(--neon-height-basic-layout-sticky-buttons) + var(--neon-space-20) + var(--neon-height-mobile-menu) +
        var(--neon-height-mobile-menu-indicator)
    );
  }

  @include responsive.responsive(mobile-large) {
    min-height: 100%;
  }
}
</style>
