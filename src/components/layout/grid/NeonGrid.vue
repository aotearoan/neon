<template>
  <article :id="id" class="neon-grid">
    <!-- @slot contents of the grid, namely neon-grid-area components -->
    <slot></slot>
  </article>
</template>

<script lang="ts" src="./NeonGrid.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/layout';
@use '../../../sass/includes/responsive';

.neon-grid {
  width: 100%;
  max-width: 100%;
  @include layout.min-height(100, 'var(--neon-footer-height) + var(--neon-border-width-footer)');
  display: grid;
  padding: var(--neon-gutter);
  gap: var(--neon-gutter);

  @include responsive.responsive(mobile-large) {
    display: flex;
    flex-direction: column;
  }
}
</style>
