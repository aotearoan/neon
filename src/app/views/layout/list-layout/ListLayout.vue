<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonCardHeader, NeonInline, NeonLayoutSize } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('List page layout component');

const templateAll = `<neon-list-layout
  title="Inventory"
  :items="items"
  :pagination="pagination"
  :breadcrumbs="breadcrumbs"
>
  <template #actions>
    <neon-button button-style="outline" color="high-contrast" label="Upload multiple items" />
    <neon-button label="New item" />
  </template>
  <template #filters>
    <neon-filter-bar>
      <neon-search-filter v-model="searchString" search-count="searchCount" />
    </neon-filter-bar>
  </template>
  <template #header>
    <span>Item</span>
    <span>Price</span>
  </template>
  <template #empty-state>
    <neon-empty-state
      title="No items found"
      description="Try changing your search criteria"
    />
  </template>
</neon-list-layout>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonListLayout')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="list-layout-page">
    <neon-card>
      <neon-card-body>
        <p>
          A page level layout component for displaying a list with a page header, filter bar, card list, pagination & an
          empty state. Use this component directly inside the NeonPage <em>contents</em> slot.
        </p>
      </neon-card-body>
      <neon-card-header>
        <h2 class="neon-h3">Example</h2>
      </neon-card-header>
      <neon-card-body>
        <neon-inline :gap="NeonLayoutSize.Large" class="list-layout-page__example-images">
          <img alt="list layout example" src="/images/list-layout.png" />
        </neon-inline>
      </neon-card-body>
      <neon-card-body>
        <editor :model-value="templateAll" />
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.list-layout-page {
  .list-layout-page__example-images {
    align-items: flex-start;

    img {
      border: var(--neon-border);
      max-width: 65%;
    }
  }
}
</style>
