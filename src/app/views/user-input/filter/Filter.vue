<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonFilter, NeonInputColor, NeonLayoutSize, NeonSize, NeonStack } from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Filtering list items by a specific attribute');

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

const sizeExamples = `<neon-filter v-model="items" :label="label" size="s" />
<neon-filter v-model="items" :label="label" />
<neon-filter v-model="items" :label="label" size="l" />`;
const colorExamples = `<neon-filter v-model="items" :label="label" />
<neon-filter v-model="items" :label="label" color="brand" />
<neon-filter v-model="items" :label="label" color="primary" />`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonFilter')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          <strong>NeonFilter</strong> is a filtering component consisting of a button and a dropdown with a list of
          options. The button either displayed the label or information about the selected items (the selected item or
          the count of selected items).
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Filter sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h4>Small</h4>
            <neon-filter v-model="items" :label="label" :size="NeonSize.Small" />
            <h4>Medium</h4>
            <neon-filter v-model="items" :label="label" />
            <h4>Large</h4>
            <neon-filter v-model="items" :label="label" :size="NeonSize.Large" />
          </neon-stack>
          <editor :model-value="sizeExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Filter colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h4>Default (High contrast)</h4>
            <neon-filter v-model="items" :label="label" />
            <h4>Brand</h4>
            <neon-filter v-model="items" :color="NeonInputColor.Brand" :label="label" />
            <h4>Primary</h4>
            <neon-filter v-model="items" :color="NeonInputColor.Primary" :label="label" />
          </neon-stack>
          <editor :model-value="colorExamples" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
