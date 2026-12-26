<template>
  <neon-dropdown v-model="open" class="neon-search-filter">
    <template #dropdown-button>
      <neon-field-group v-if="modelValue !== ''" indicator-style="external">
        <neon-button
          :color="color"
          :disabled="disabled"
          :label="computedLabel"
          :size="size"
          :title="editTitle"
          button-style="solid"
          @click="onOpen"
        />
        <neon-button
          :color="color"
          :disabled="disabled"
          :size="size"
          :title="clearTitle"
          button-style="solid"
          icon="times"
          @click="updateSearch('')"
        />
      </neon-field-group>
      <neon-button
        v-else
        :color="color"
        :disabled="disabled"
        :label="label"
        :size="size"
        button-style="outline"
        icon="search"
        icon-position="right"
        @click="onOpen"
      />
    </template>
    <template #default>
      <neon-stack class="neon-search-filter__content" gap="l">
        <neon-stack gap="m">
          <span class="neon-search-filter__title">{{ label }}</span>
          <neon-input
            ref="searchElement"
            :color="color"
            :icon="search === '' ? 'search' : 'times'"
            :model-value="search"
            :placeholder="placeholder"
            @icon-click="onSearchClear()"
            @update:model-value="onSearchChange"
          />
        </neon-stack>
        <neon-button
          :button-style="isDirty ? 'solid' : 'outline'"
          :color="color"
          :disabled="searchCount === 0"
          :label="computedShowLabel"
          class="neon-search-filter__cta"
          full-width
          @click="updateSearch(search)"
        />
      </neon-stack>
    </template>
  </neon-dropdown>
</template>

<script lang="ts" src="./NeonSearchFilter.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/responsive';

.neon-search-filter {
  .neon-search-filter__content {
    flex: 1;
    padding: var(--neon-space-16);
    width: var(--neon-width-filter-content);

    @include responsive.responsive(mobile-large) {
      flex: 1 0 auto;
    }

    .neon-search-filter__title {
      user-select: none;
      font-size: var(--neon-font-size-xl);
      font-weight: var(--neon-font-weight-medium);
    }

    &__cta {
      margin-top: auto;
    }
  }
}
</style>
