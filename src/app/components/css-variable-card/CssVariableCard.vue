<script lang="ts" setup>
import { NeonInline, NeonLabel, NeonLabelColor, NeonLabelSize, NeonLayoutSize, NeonStack } from '@/neon';
import type { CssVariable } from '@/app/model/css';

interface Props {
  variable: CssVariable;
}

const props = defineProps<Props>();
</script>

<template>
  <neon-stack :gap="NeonLayoutSize.Medium" class="css-variable-card">
    <span class="css-variable-card__name">{{ props.variable.name }}</span>
    <neon-inline v-if="props.variable.type === 'global'" :gap="NeonLayoutSize.Medium">
      <neon-label
        :color="NeonLabelColor.HighContrast"
        :size="NeonLabelSize.ExtraSmall"
        class="css-variable-card__default-label"
        label="Default"
      />
      <span class="css-variable-card__default">{{ variable.defaultValue }}</span>
    </neon-inline>
    <neon-stack v-else :gap="NeonLayoutSize.Small">
      <neon-inline :gap="NeonLayoutSize.Medium">
        <neon-label
          :color="NeonLabelColor.HighContrast"
          :size="NeonLabelSize.ExtraSmall"
          class="css-variable-card__default-label"
          label="Light"
        />
        <span class="css-variable-card__default">{{ variable.defaultValue }}</span>
      </neon-inline>
      <neon-inline :gap="NeonLayoutSize.Medium">
        <neon-label
          :color="NeonLabelColor.HighContrast"
          :size="NeonLabelSize.ExtraSmall"
          class="css-variable-card__default-label"
          label="Dark"
        />
        <span class="css-variable-card__default">{{ variable.defaultValueAlt }}</span>
      </neon-inline>
    </neon-stack>
    <p class="css-variable-card__description">
      <em v-html="variable.description" />
    </p>
  </neon-stack>
</template>

<style lang="scss" scoped>
@use '../../../sass/includes/responsive';

.css-variable-card {
  &__name,
  &__default {
    user-select: all;
  }

  &__name {
    color: var(--neon-color-text-primary);
    font-weight: var(--neon-font-weight-semi-bold);
    font-size: var(--neon-font-size-m);
    line-height: var(--neon-line-height-one);
  }

  &__default-label {
    min-width: 60rem;
  }

  &__default {
    color: var(--neon-color-text-secondary);
    font-weight: var(--neon-font-weight-medium);
    font-size: var(--neon-font-size-s);
    line-height: var(--neon-line-height-one);
  }

  &__description {
    margin-top: var(--neon-space-4);
    color: var(--neon-color-text-tertiary);
    font-size: var(--neon-font-size-s);
    user-select: text;
  }
}
</style>
