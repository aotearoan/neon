<template>
  <div class="neon-list-layout">
    <neon-splash-loader v-if="initializing" color="brand" />
    <template v-else-if="!initializing">
      <neon-header
        :back-button="backButton"
        :back-label="backLabel"
        :breadcrumbs="breadcrumbs"
        :subtitle="subtitle"
        :title="title"
      >
        <template #labels>
          <!-- @slot a slot for adding labels/info popovers next to the title -->
          <slot name="labels"></slot>
        </template>
        <template v-if="items.length > 0" #actions>
          <!-- @slot a slot for adding contextual action buttons to the header. The wrapper is provided, just add the
          buttons here in order to apply the correct spacings -->
          <slot name="actions"></slot>
        </template>
      </neon-header>
      <!-- @slot the insert a note into the page -->
      <slot name="note"></slot>
      <template v-if="items.length > 0">
        <neon-card-list
          :color="color"
          :items="items"
          :list-style="listStyle"
          :load-on-demand="loadOnDemand"
          :loading="loading"
          :pagination="pagination"
          :selectable="selectable"
          @page-change="(page: number) => emit('page-change', page)"
          @show-more="showMore"
          @toggle-selected="toggleSelected"
        >
          <template #filters>
            <!-- @slot the insert a filter bar above the list -->
            <slot name="filters"></slot>
          </template>
          <template #header>
            <!-- @slot the list header -->
            <slot name="header"></slot>
          </template>
          <template #card="{ model, index }">
            <!-- @slot slot for rendering card contents, two parameters are available:
      @binding {T} model - the model item to be rendered
      @binding {number} index - the index of the item in the list -->
            <slot name="card" v-bind="{ model, index }"></slot>
          </template>
        </neon-card-list>
      </template>
      <template v-else-if="!loading && slots.emptyState">
        <!-- @slot page empty state rendered when there are no list items -->
        <slot name="emptyState"></slot>
      </template>
    </template>
  </div>
</template>

<script lang="ts" src="./NeonListLayout.ts" />

<style lang="scss" scoped>
@use '../../../sass/includes/responsive';

.neon-list-layout {
  position: relative;
  padding-bottom: calc(var(--neon-space-20) + var(--neon-height-mobile-menu) + var(--neon-border-width));
  gap: 0;
  width: 100%;
  max-width: var(--neon-max-width-page);
  margin: 0 auto;
  flex: 1 0 auto;

  @include responsive.responsive(tablet) {
    max-width: 100%;
  }
}
</style>
