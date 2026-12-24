<template>
  <div
    :class="[`neon-card-list--${listStyle}`, { 'neon-card-list--single-select': selectable && !multiple }]"
    class="neon-card-list"
  >
    <!-- @slot slot for providing a filter bar component -->
    <slot name="filters"></slot>
    <neon-inline v-if="slots.header" class="neon-card-list__header" gap="l">
      <!-- @slot slot for providing titles for the card list -->
      <slot name="header"></slot>
    </neon-inline>
    <transition-group ref="cards" class="neon-card-list__cards" tag="div">
      <template v-if="selectable && !multiple">
        <neon-toggle
          :color="color"
          :model="singleSelectModel"
          :model-value="singleSelectValue"
          class="neon-card-list__card neon-card-list__card--selectable"
          name="neonCardListToggle"
          toggle-style="table"
          @update:model-value="toggleSingleSelect"
        >
          <template #option="{ index }">
            <template v-if="!(pagination && loading)">
              <transition mode="out-in" name="neon-fade-transition">
                <!--
                     @slot slot for rendering card contents, two parameters are available:
                     @binding {T} model - the model item to be rendered
                     @binding {number} index - the index of the item in the list
                -->
                <slot name="card" v-bind="{ model: items[index].model, index }"></slot>
              </transition>
            </template>
            <template v-else>
              <!-- @slot override the default loading state card -->
              <slot v-if="pagination && loading" name="loadingStateCard">
                <neon-loading-state-card />
              </slot>
            </template>
          </template>
        </neon-toggle>
      </template>
      <template v-else>
        <template v-for="(item, index) in items">
          <component
            :is="getSortableComponent(!!item.href)"
            v-if="!item.disabled && (sortable || item.href)"
            :key="`${item.model.id ?? index}-link`"
            :class="color && `neon-card-list__link--${color}`"
            :href="item.href"
            class="neon-card-list__link"
            no-style
            outline-style="background"
          >
            <neon-draggable-card
              :color="color"
              :drag-index="dragIndex"
              :draggable="sortable && items.length > 1"
              :index="index"
              :item="item"
              @drop="onDrop"
              @on-drag="onDrag"
            >
              <div class="neon-card-list__card">
                <!-- @slot override the default loading state card -->
                <slot v-if="pagination && loading" name="loadingStateCard">
                  <neon-loading-state-card />
                </slot>
                <template v-else>
                  <transition mode="out-in" name="neon-fade-transition">
                    <!-- @slot slot for rendering card contents, two parameters are available:
        @binding {T} model - the model item to be rendered
        @binding {number} index - the index of the item in the list -->
                    <slot name="card" v-bind="{ model: item.model, index: index }"></slot>
                  </transition>
                </template>
              </div>
            </neon-draggable-card>
          </component>
          <neon-selectable-card
            v-else-if="selectable"
            :key="`${item.model.id ?? index}-selectable`"
            :class="{
              'neon-card-list__card--disabled': item.disabled,
              'neon-card-list__card--selected': item.selected,
            }"
            :disabled="item.disabled"
            :model-value="!!item.selected"
            class="neon-card-list__card neon-card-list__card--selectable"
            @update:model-value="emit('toggle-selected', item.model.id, $event)"
          >
            <!-- @slot override the default loading state card -->
            <slot v-if="pagination && loading" name="loadingStateCard">
              <neon-loading-state-card />
            </slot>
            <template v-else>
              <transition mode="out-in" name="neon-fade-transition">
                <!-- @slot slot for rendering card contents, two parameters are available:
        @binding {T} model - the model item to be rendered
        @binding {number} index - the index of the item in the list -->
                <slot name="card" v-bind="{ model: item.model, index: index }"></slot>
              </transition>
            </template>
          </neon-selectable-card>
          <div
            v-else
            :key="`${item.model.id ?? index}-card`"
            :class="{ 'neon-card-list__card--disabled': item.disabled }"
            class="neon-card-list__card"
          >
            <!-- @slot override the default loading state card -->
            <slot v-if="pagination && loading" name="loadingStateCard">
              <neon-loading-state-card />
            </slot>
            <template v-else>
              <transition mode="out-in" name="neon-fade-transition">
                <!-- @slot slot for rendering card contents, two parameters are available:
                  @binding {T} model - the model item to be rendered
                  @binding {number} index - the index of the item in the list -->
                <div v-if="isTreeList && $slots['tree-card']" class="neon-card-list__tree">
                  <div class="neon-card-list__tree-parent">
                    <neon-link
                      v-if="item.href"
                      :href="item.href"
                      class="neon-card-list__link"
                      no-style
                      outline-style="background"
                    >
                      <slot name="tree-card" v-bind="{ model: item.model, index }" />
                    </neon-link>
                    <template v-else>
                      <slot name="tree-card" v-bind="{ model: item.model, index }" />
                    </template>
                  </div>

                  <div class="neon-card-list__tree-children">
                    <div v-if="(item.model?.children?.length ?? 0) > 0" class="neon-card-list__tree-line-column">
                      <div class="neon-card-list__tree-vertical-line"></div>
                    </div>

                    <div class="neon-card-list__tree-children-content">
                      <div
                        v-for="(child, cIndex) in item.model?.children || []"
                        :key="`${child.model.id ?? cIndex}-child`"
                        class="neon-card-list__tree-child-item"
                      >
                        <div class="neon-card-list__card neon-card-list__tree-child">
                          <neon-link
                            v-if="child.href"
                            :href="child.href"
                            class="neon-card-list__link"
                            no-style
                            outline-style="background"
                          >
                            <slot
                              name="tree-card"
                              v-bind="{ model: child.model ?? child, index: `${index}.${cIndex}` }"
                            />
                          </neon-link>
                          <template v-else>
                            <slot
                              name="tree-card"
                              v-bind="{ model: child.model ?? child, index: `${index}.${cIndex}` }"
                            />
                          </template>
                        </div>
                      </div>

                      <neon-skeleton-loader v-if="loading" :count="2" />

                      <div v-if="item.hasMoreChildren" class="neon-card-list__show-more-button">
                        <neon-button
                          :label="showMoreLabel || 'Load more'"
                          :size="NeonSize.Small"
                          :state="loading ? NeonState.Loading : NeonState.Ready"
                          button-style="outline"
                          color="high-contrast"
                          @click="emit('show-more', item.model.id)"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <slot v-else name="card" v-bind="{ model: item.model, index }" />
              </transition>
            </template>
          </div>
        </template>
      </template>
    </transition-group>
    <template v-if="loadOnDemand && !isTreeList">
      <span v-if="resultCountLabel" class="neon-card-list__result-count-label">{{ resultCountLabel }}</span>
      <neon-button
        v-if="items.length < total"
        :label="showMoreLabel"
        :size="NeonSize.Large"
        :state="loading ? NeonState.Loading : NeonState.Ready"
        class="neon-card-list__show-more"
        @click="emit('show-more', $event)"
      />
    </template>
    <neon-pagination
      v-else-if="pagination"
      :color="color"
      :display-first-and-last="pagination.displayFirstAndLast"
      :page="pagination.page"
      :page-size="pagination.pageSize"
      :total="pagination.total"
      :url-template="pagination.urlTemplate"
      @page-change="onPageChange"
    />
  </div>
</template>

<script lang="ts" src="./NeonCardList.ts"></script>

<style lang="scss" scoped>
@use '../../../sass/includes/palettes';
@use '../../../sass/includes/responsive';
@use '../../../sass/includes/scrollbars';

.neon-card-list {
  &__result-count-label {
    align-self: center;
    user-select: none;
    font-size: var(--neon-font-size-xs);
    color: var(--neon-color-text-secondary);
    margin-top: var(--neon-space-32);
  }

  &__show-more {
    align-self: center;
    user-select: none;
    margin-top: calc(4 * var(--neon-base-space));
    font-size: var(--neon-font-size-s);
    color: var(--neon-color-text-tertiary);
  }

  &__header {
    align-items: center;
    user-select: none;
    margin-bottom: var(--neon-space-8);
    font-size: var(--neon-font-size-xs);
    color: var(--neon-color-text-primary);
    @include responsive.responsive(mobile-large) {
      display: none;
    }
  }

  &__total {
    white-space: nowrap;
    user-select: none;
    font-size: var(--neon-font-size-l);
    font-weight: var(--neon-font-weight-medium);
    width: 30%;
    text-align: right;
    margin-left: auto;
  }

  &__cards {
    @include scrollbars.scrollbars;
    overflow-y: auto;
    border-top: var(--neon-border);
    position: relative;
  }

  .neon-card-list__card {
    padding: var(--neon-space-16);
    user-select: none;
    width: 100%;

    &:not(:focus-visible) {
      border: none;
      border-bottom: var(--neon-border);
    }

    &.neon-card-list__card--selectable {
      padding-left: var(--neon-space-12);
      box-shadow: none;

      :deep(.neon-card-header) {
        padding: 0;
      }
    }

    &--disabled {
      cursor: not-allowed;
    }

    @include responsive.responsive(mobile-large) {
      padding-left: 0;
      padding-right: 0;
    }
  }

  .neon-card-list__link {
    width: 100%;
    min-width: 100%;

    @each $color in palettes.$neon-card-list-colors {
      &--#{$color} {
        &:hover {
          background-color: rgba(var(--neon-rgb-#{$color}), 0.03125);
        }
      }
    }
  }

  &.neon-card-list--single-select {
    .neon-card-list__card {
      padding: 0;
      border-bottom: none;

      :deep(.neon-toggle__label) {
        justify-content: flex-start;
      }
    }
  }

  &.neon-card-list--grid {
    .neon-card-list__cards {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(var(--neon-min-width-card-list-grid-card), 1fr));
      gap: var(--neon-space-32);
      margin-top: var(--neon-space-32);
      border-top: none;
    }

    .neon-card-list__link {
      width: 100%;
      display: inline-flex;
      align-items: flex-start;
    }

    .neon-card-list__card {
      width: 100%;
      padding: 0 0 var(--neon-space-24) 0;
    }
  }

  &.neon-card-list--tree {
    .neon-card-list__cards {
      border: none;

      &:not(:focus-visible) {
        border: none;
      }

      & > .neon-card-list__card {
        padding: 0;
        border: none;
      }
    }

    .neon-card-list__show-more {
      margin-top: 0;
      border-radius: var(--neon-border-radius);
      border: var(--neon-border-width) var(--neon-border-style) var(--neon-border-color-input);
      background: var(--neon-background-color-light);
    }

    .neon-card-list__show-more-button {
      margin: var(--neon-space-16) 0;
      align-self: start;
    }

    .neon-card-list__tree-parent {
      position: relative;
      padding: var(--neon-space-16);
    }

    .neon-card-list__tree-children {
      display: flex;
      flex-direction: row;
      position: relative;
      width: 100%;
      margin-bottom: var(--neon-space-16);

      .neon-card-list__tree-child-item {
        &:first-of-type .neon-card-list__tree-child {
          border-top: var(--neon-border-width) var(--neon-border-style) var(--neon-border-color-input);
        }

        .neon-card-list__tree-child {
          border-bottom: var(--neon-border);
          transition: background-color 0.2s ease;
          cursor: pointer;

          &:hover {
            background-color: rgba(var(--neon-rgb-brand), 0.03125);
          }

          .neon-card-list__tree-card__title {
            color: var(--neon-color-text-primary);
            font-size: var(--neon-base-font-size);
            font-weight: var(--neon-font-weight-semi-bold);
            line-height: var(--neon-line-height-one);
          }

          a.neon-card-list__link:first-of-type {
            display: block;
          }

          @include responsive.responsive(mobile-large) {
            padding-top: 0;
          }
        }
      }

      .neon-card-list__tree-children-content {
        width: 100%;
        max-width: inherit;
      }

      .neon-card-list__tree-line-column {
        width: 74rem;
        position: relative;
      }

      .neon-card-list__tree-vertical-line {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 57%;
        transform: translateX(-50%);
        width: 2px;
        background-color: var(--neon-border-color);

        &::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: var(--neon-border-color);
        }
      }
    }
  }
}
</style>
