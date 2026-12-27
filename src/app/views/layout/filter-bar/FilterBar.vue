<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import {
  NeonCard,
  NeonCardBody,
  NeonFilter,
  NeonFilterBar,
  NeonInputColor,
  NeonLayoutSize,
  NeonSearchFilter,
  NeonSelect,
  NeonStack,
} from '@/neon';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display search, filters & sort above a list.');

const searchValue = ref('');
const count = ref(0);

const items = ref([
  {
    label: 'Item 1',
    count: 5837,
    selected: true,
  },
  {
    label: 'Item 2',
    count: 433,
    selected: true,
  },
  {
    label: 'Item 3',
    count: 327,
    selected: false,
  },
  {
    label: 'Disabled item',
    count: 100,
    disabled: true,
    selected: false,
  },
]);

const label = 'Artists | {itemLabel} | {count} artists';

const sortValue = ref('newest');

const sortModel = ref([
  {
    key: 'newest',
    label: 'Newest first',
    separatorBefore: false,
  },
  {
    key: 'oldest',
    label: 'Oldest first',
    separatorBefore: false,
  },
]);

const template = `<neon-filter-bar>
  <template #filters>
    <neon-search-filter v-model="searchValue" :search-count="count" />
    <neon-filter v-model="items" :label="label" />
  </template>
  <template #sort>
    <neon-select v-model="sortValue" :options="sortModel" color="high-contrast" placeholder="Sort" />
  </template>
</neon-filter-bar>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonFilterBar')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="footer-examples">
    <neon-card>
      <neon-card-body>
        <p>A filter bar to be placed above a list of items providing search, filter and sort options.</p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Filter bar example</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-filter-bar>
            <template #filters>
              <neon-search-filter v-model="searchValue" :search-count="count" />
              <neon-filter v-model="items" :label="label" />
            </template>
            <template #sort>
              <neon-select
                v-model="sortValue"
                :color="NeonInputColor.HighContrast"
                :options="sortModel"
                placeholder="Sort"
              />
            </template>
          </neon-filter-bar>
          <editor :model-value="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
