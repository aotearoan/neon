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
        <neon-stack gap="l">
          <neon-input v-model="filter" placeholder="Filter..." />

          <neon-inline class="icon-options" gap="l">
            <neon-select
              v-model="selectedPalette"
              :options="paletteOptions"
              class="icon-select"
              placeholder="Select palette"
              size="m"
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
<script lang="ts" src="./Icons.ts"></script>
<style lang="scss" scoped>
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
