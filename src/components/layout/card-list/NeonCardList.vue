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
                    <div v-if="(item.model?.children?.length ?? 0) > 0" class="tree-line-column">
                      <div class="tree-vertical-line"></div>
                    </div>

                    <div class="tree-children-content">
                      <div
                        v-for="(child, cIndex) in item.model?.children || []"
                        :key="`${child.model.id ?? cIndex}-child`"
                        class="tree-child-item"
                      >
                        <div class="neon-card-list__card tree-child">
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
