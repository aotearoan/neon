<template>
  <div class="neon-banner__wrapper">
    <neon-note v-for="message in messages" :key="message.id" :color="message.level" :icon="false" class="neon-banner">
      <neon-inline breakpoint="mobile-large" gap="m">
        <span class="neon-banner__message" v-html="message.message" />
        <neon-button
          :color="message.level"
          :label="message.action.label"
          button-style="outline"
          class="neon-banner__action"
          size="s"
          @click="onAction()"
        />
      </neon-inline>
    </neon-note>
  </div>
</template>

<script lang="ts" src="./NeonBanner.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/responsive';

.neon-banner {
  @include responsive.responsive(larger-than-tablet) {
    --neon-gutter: var(--neon-space-24);
  }

  z-index: var(--neon-z-index-top);

  &__message {
    --neon-font-weight-strong: var(--neon-font-weight-semi-bold);
    margin-right: auto;
  }
}
</style>
