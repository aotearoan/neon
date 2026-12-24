<template>
  <neon-stack :class="`neon-empty-state--${type}`" class="neon-empty-state" gap="l">
    <neon-icon v-if="image" :color="imageColor" :name="image" class="neon-empty-state__illustration" />
    <h1 class="neon-empty-state__title">{{ title }}</h1>
    <h2 v-if="subtitle" class="neon-h3 neon-empty-state__subtitle">{{ subtitle }}</h2>
    <div class="neon-empty-state__description">
      <!-- @slot description rendered between the empty state title & any CTAs -->
      <slot name="description"></slot>
    </div>
    <neon-inline v-if="ctas.length > 0" class="neon-empty-state__ctas" gap="m">
      <neon-button
        v-for="(cta, index) in ctas"
        :key="cta.label || cta.icon"
        :button-style="cta.style || (index === ctas.length - 1 ? NeonButtonStyle.Solid : NeonButtonStyle.Outline)"
        :color="
          cta.color || (index === ctas.length - 1 ? NeonEmptyStateColor.Primary : NeonEmptyStateColor.HighContrast)
        "
        :disabled="!!cta.disabled"
        :href="cta.href"
        :icon="cta.icon"
        :label="cta.label"
        class="neon-empty-state__cta"
        @click="!cta.href && emit('cta-click', index)"
      />
    </neon-inline>
  </neon-stack>
</template>

<script lang="ts" src="./NeonEmptyState.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/responsive';

.neon-empty-state {
  margin-left: auto;
  margin-right: auto;
  margin-top: var(--neon-space-32);
  width: 100%;
  height: 100%;
  max-width: var(--neon-max-width-empty-state);
  text-align: center;

  .neon-empty-state__title {
    padding-top: 0;
  }

  .neon-empty-state__illustration {
    width: 100%;
  }

  .neon-empty-state__ctas {
    justify-content: center;
  }

  .neon-empty-state__cta {
    margin-bottom: var(--neon-space-8);
  }

  &.neon-empty-state--error {
    .neon-empty-state__title {
      color: var(--neon-color-disabled-text);
    }

    .neon-empty-state__subtitle {
      font-size: var(--neon-h1-size);
    }
  }

  @include responsive.responsive(larger-than-mobile-large) {
    align-items: center;

    .neon-empty-state__title {
      align-content: center;
    }
  }
}
</style>
