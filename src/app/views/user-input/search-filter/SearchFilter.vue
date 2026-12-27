<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonInputColor, NeonLayoutSize, NeonSearchFilter, NeonSize, NeonStack } from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Filter items with a text search');

const count = ref(100);
const searchValue = ref('');

const sizeExamples = `<neon-search-filter v-model="searchValue" :search-count="count" size="s" @on-search="updateSearchCount" />
<neon-search-filter v-model="searchValue" :search-count="count" @on-search="updateSearchCount" />
<neon-search-filter v-model="searchValue" :search-count="count" size="l" @on-search="updateSearchCount" />`;

const colorExamples = `<neon-search-filter v-model="searchValue" :search-count="count" @on-search="updateSearchCount" />
<neon-search-filter
  v-model="searchValue"
  :search-count="count"
  color="brand"
  @on-search="updateSearchCount"
/>
<neon-search-filter
  v-model="searchValue"
  :search-count="count"
  color="primary"
  @on-search="updateSearchCount"
/>`;

const updateSearchCount = () => (count.value = Math.floor(20 + Math.random() * 500));

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonSearchFilter')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          A search filter component consisting of a button and a dropdown with a search input. The button either
          displays the search label or the current search text.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Search filter sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h4>Small</h4>
            <neon-search-filter
              v-model="searchValue"
              :search-count="count"
              :size="NeonSize.Small"
              @on-search="updateSearchCount"
            />
            <h4>Medium</h4>
            <neon-search-filter v-model="searchValue" :search-count="count" @on-search="updateSearchCount" />
            <h4>Large</h4>
            <neon-search-filter
              v-model="searchValue"
              :search-count="count"
              :size="NeonSize.Large"
              @on-search="updateSearchCount"
            />
          </neon-stack>
          <editor :model-value="sizeExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Search filter colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h4>Default (High contrast)</h4>
            <neon-search-filter v-model="searchValue" :search-count="count" @on-search="updateSearchCount" />
            <h4>Brand</h4>
            <neon-search-filter
              v-model="searchValue"
              :color="NeonInputColor.Brand"
              :search-count="count"
              @on-search="updateSearchCount"
            />
            <h4>Primary</h4>
            <neon-search-filter
              v-model="searchValue"
              :color="NeonInputColor.Primary"
              :search-count="count"
              @on-search="updateSearchCount"
            />
          </neon-stack>
          <editor :model-value="colorExamples" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
