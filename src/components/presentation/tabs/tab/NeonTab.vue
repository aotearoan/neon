<template>
  <transition :name="transition ? 'neon-tab-transition' : undefined" mode="out-in">
    <div
      v-if="selected"
      :id="id"
      :aria-labelledby="id ? `${id}Button` : undefined"
      :class="{ 'neon-tab--selected': selected }"
      class="neon-tab"
      role="tabpanel"
      tabindex="0"
    >
      <!-- @slot The tab content -->
      <slot></slot>
    </div>
  </transition>
</template>

<script lang="ts" src="./NeonTab.ts"></script>

<style lang="scss" scoped>
@use '../../../../sass/includes/layout';

.neon-tab {
  position: relative;
  display: none;
  border-radius: var(--neon-border-radius);
  @include layout.padding-vertical;

  &--selected {
    display: flex;
  }

  &:focus-visible {
    outline: none;
  }
}
</style>
