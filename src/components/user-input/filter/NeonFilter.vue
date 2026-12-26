<template>
  <neon-dropdown v-model="open" class="neon-filter">
    <template #dropdown-button>
      <neon-field-group v-if="selected.length" indicator-style="external">
        <neon-button
          :color="color"
          :disabled="disabled"
          :label="computedLabel"
          :size="size"
          :title="editTitle"
          button-style="solid"
          @click="open = true"
        />
        <neon-button
          :color="color"
          :disabled="disabled"
          :size="size"
          :title="clearTitle"
          button-style="solid"
          icon="times"
          @click="clearSelection"
        />
      </neon-field-group>
      <neon-button
        v-else
        :color="color"
        :disabled="disabled"
        :label="computedLabel"
        :size="size"
        button-style="outline"
        indicator
        @click="open = true"
      />
    </template>
    <template #default>
      <neon-stack class="neon-filter__content" gap="l">
        <neon-stack gap="m">
          <span class="neon-filter__title">{{ computedTitle }}</span>
          <neon-link class="neon-filter__reset-link" @click="resetFilter">
            {{ resetLabel }}
          </neon-link>
          <neon-input
            v-model="filterString"
            :color="color"
            :icon="filterString === '' ? 'search' : 'close'"
            :placeholder="placeholder"
            @icon-click="filterString !== '' ? (filterString = '') : undefined"
          />
        </neon-stack>
        <neon-stack class="neon-filter__items" gap="s">
          <div v-for="item in filteredItems" :key="item.label" class="neon-filter__item">
            <neon-switch
              :disabled="item.disabled"
              :label="item.label"
              :model-value="item.selected"
              color="brand"
              switch-style="checkbox"
              @update:model-value="toggleSelected(item.label)"
            />
            <span
              :class="[
                'neon-number',
                'neon-filter__item-count',
                { 'neon-filter__item-count--disabled': item.disabled },
              ]"
              @click="!item.disabled && toggleSelected(item.label)"
            >
              {{ formatNumber(item.count) }}
            </span>
          </div>
        </neon-stack>
        <neon-button
          :button-style="isDirty ? 'solid' : 'outline'"
          :color="color"
          :label="computedShowLabel"
          class="neon-filter__cta"
          full-width
          @click="ctaClick"
        />
      </neon-stack>
    </template>
  </neon-dropdown>
</template>

<script lang="ts" src="./NeonFilter.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/responsive';
@use '../../../sass/includes/scrollbars';

.neon-filter {
  .neon-filter__content {
    flex: 1;
    padding: var(--neon-space-16);
    width: var(--neon-width-filter-content);

    @include responsive.responsive(mobile-large) {
      flex: 1 0 auto;
    }

    .neon-filter__items {
      max-height: 200rem;
      overflow-y: auto;
      @include scrollbars.scrollbars;
    }

    .neon-filter__title {
      user-select: none;
      font-size: var(--neon-font-size-xl);
      font-weight: var(--neon-font-weight-medium);
    }

    .neon-filter__item {
      user-select: none;
      flex-direction: row;
      justify-content: space-between;
      align-items: flex-start;
      gap: var(--neon-space-4);
    }

    :deep(.neon-switch) {
      .neon-switch__label {
        white-space: normal;
        word-break: break-word;
      }
    }

    .neon-filter__item-count {
      white-space: nowrap;
      flex-shrink: 0;
    }

    .neon-filter__item-count--disabled {
      cursor: not-allowed;
      color: var(--neon-color-disabled-text);
    }

    &__cta {
      margin-top: auto;
    }

    .neon-filter__reset-link {
      --neon-color-link: var(--neon-color-text-tertiary);
      --neon-color-link-visited: var(--neon-color-text-tertiary);
      --neon-color-link-hover: var(--neon-color-text-secondary);

      &:not(:hover) {
        text-decoration: none;
      }
    }
  }

  :deep(.neon-switch) {
    .neon-switch--checkbox {
      height: auto;
      margin-top: 0;
      margin-bottom: calc(2 * var(--checkbox-margin));

      &:last-child {
        margin-bottom: var(--checkbox-margin);
      }

      .neon-switch__checkbox {
        align-self: flex-start;
        min-width: var(--neon-space-20);
      }
    }
  }
}
</style>
