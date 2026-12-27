<script lang="ts" setup>
import { computed, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonCardHeader,
  NeonIcon,
  NeonIconColor,
  NeonIconRegistry,
  NeonInline,
  NeonInput,
  NeonLayoutSize,
  NeonSelect,
  type NeonSelectOption,
  NeonStack,
  NeonSwitch,
} from '@/neon';

const icons = NeonIconRegistry.list();

const filter = ref<string>('');

const selectedPalette = ref<NeonIconColor>(NeonIconColor.HighContrast);
const paletteOptions: NeonSelectOption[] = Object.entries(NeonIconColor).map(([label, key]) => ({
  key,
  label: label === 'LowContrast' ? 'Low contrast' : label === 'HighContrast' ? 'High contrast' : label,
}));
paletteOptions.unshift({ key: 'text', label: 'Text color (default)' });

const disabled = ref<boolean>(false);
const filteredIcons = computed(() =>
  icons.filter((icon) => icon.toLowerCase().includes(filter.value.toLowerCase())).sort(),
);
</script>

<template>
  <div>
    <neon-card>
      <neon-card-header>
        <h2 class="neon-h3">Icons</h2>
      </neon-card-header>
      <neon-card-body>
        <p>
          Below is the set of icons provided with Neon for components or used in the showcase examples. This set is
          intentionally kept small so that it is easier to replace this set with custom icons.
        </p>
        <br />
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-input v-model="filter" placeholder="Filter..." />

          <neon-inline :gap="NeonLayoutSize.Large" class="icon-options">
            <neon-select
              v-model="selectedPalette"
              :options="paletteOptions"
              class="icon-select"
              placeholder="Select palette"
            />
            <neon-switch v-model="disabled" class="icon-disabled" label="Disabled" />
          </neon-inline>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <div :class="{ 'icons-inverse': selectedPalette === NeonIconColor.Inverse }" class="icons-wrapper">
          <div v-for="icon in filteredIcons" :key="`icon-${icon}`" class="icon-container">
            <neon-icon :color="selectedPalette" :disabled="disabled" :name="icon" />
            <label>{{ icon }}</label>
          </div>
        </div>
      </neon-card-body>
    </neon-card>
  </div>
</template>

<style lang="scss">
.icon-options {
  .icon-select {
    width: 200rem;
    max-width: 200rem;
  }

  .icon-disabled {
    margin-right: 100%;
  }
}
</style>
