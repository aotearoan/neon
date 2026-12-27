<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonFilterList, NeonInputColor, NeonLayoutSize, NeonSize, NeonStack } from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('A list of items to filter by');

const items = ref([
  {
    key: 'key1',
    label: 'Item 1',
    count: 5837,
  },
  {
    key: 'key2',
    label: 'Item 2',
    count: 433,
  },
  {
    key: 'key3',
    label: 'Item 3',
    count: 327,
  },
  {
    key: 'key4',
    label: 'Disabled item',
    count: 100,
    disabled: true,
  },
]);

const longItemList = ref([
  {
    key: 'key1',
    label: 'Item 1',
    count: 5837,
  },
  {
    key: 'key2',
    label: 'Item 2',
    count: 433,
  },
  {
    key: 'key3',
    label: 'Item 3',
    count: 327,
  },
  {
    key: 'key4',
    label: 'Item 4',
    count: 100,
  },
  {
    key: 'key5',
    label: 'Item 5',
    count: 5837,
  },
  {
    key: 'key6',
    label: 'Item 6',
    count: 433,
  },
  {
    key: 'key7',
    label: 'Item 7',
    count: 327,
  },
  {
    key: 'key8',
    label: 'Item 8',
    count: 100,
  },
]);

const smallModel = ref([items.value[0].key]);
const mediumModel = ref([items.value[0].key]);
const largeModel = ref([items.value[0].key]);
const highContrastModel = ref([items.value[0].key]);
const accentModel = ref([items.value[0].key]);
const brandModel = ref([items.value[0].key]);
const primaryModel = ref([items.value[0].key]);
const singleModel = ref([items.value[0].key]);
const multipleModel = ref([items.value[0].key]);
const customLimitModel = ref([items.value[0].key]);
const unlimitedModel = ref([items.value[0].key]);

const sizeExamples = `<neon-filter-list v-model="smallModel"
                  :items="items"
                  size="s"
/>
<neon-filter-list v-model="mediumModel"
                  :items="items"
/>
<neon-filter-list v-model="largeModel"
                  :items="items"
                  size="l"
/>`;

const colorExamples = `<neon-filter-list v-model="highContrastModel"
                  :items="items"
                  color="high-contrast"
/>
<neon-filter-list v-model="accentModel"
                  :items="items"
                  color="accent"
/>
<neon-filter-list v-model="brandModel"
                  :items="items"
                  color="brand"
/>
<neon-filter-list v-model="primaryModel"
                  :items="items"
                  color="primary"
/>`;

const typeExamples = `<neon-filter-list v-model="singleModel"
                  :items="items"
                  :multiple="false"
/>
<neon-filter-list v-model="multipleModel"
                  :items="items"
/>`;

const limitExamples = `<neon-filter-list v-model="unlimitedModel"
                  :display-count="0"
                  :items="longItemList"
/>
<neon-filter-list v-model="customLimitModel"
                  :display-count="5"
                  :items="longItemList"
                  color="brand"
/>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonFilterList')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          <strong>NeonFilterList</strong> is an alternative component to a select where the values are displayed in a
          visible list to the user. This component is particularly useful for presenting filters to the user and also
          provides the option of displaying the item counts with each list item.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Filter list sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h4>Small</h4>
            <neon-filter-list v-model="smallModel" :items="items" :size="NeonSize.Small" />
            <h4>Medium</h4>
            <neon-filter-list v-model="mediumModel" :items="items" />
            <h4>Large</h4>
            <neon-filter-list v-model="largeModel" :items="items" :size="NeonSize.Large" />
          </neon-stack>
          <editor :model-value="sizeExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Filter list colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h4>High Contrast</h4>
            <neon-filter-list v-model="highContrastModel" :color="NeonInputColor.HighContrast" :items="items" />
            <h4>Accent</h4>
            <neon-filter-list v-model="accentModel" :color="NeonInputColor.Accent" :items="items" />
            <h4>Brand</h4>
            <neon-filter-list v-model="brandModel" :color="NeonInputColor.Brand" :items="items" />
            <h4>Primary</h4>
            <neon-filter-list v-model="primaryModel" :color="NeonInputColor.Primary" :items="items" />
          </neon-stack>
          <editor :model-value="colorExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Filter list selection type</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h4>Single select</h4>
            <neon-filter-list v-model="singleModel" :items="items" :multiple="false" />
            <h4>Multi select</h4>
            <neon-filter-list v-model="multipleModel" :items="items" />
          </neon-stack>
          <editor :model-value="typeExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Limit items displayed</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h4>Unlimited (default)</h4>
            <neon-filter-list v-model="unlimitedModel" :display-count="0" :items="longItemList" />
            <h4>Limited</h4>
            <neon-filter-list
              v-model="customLimitModel"
              :color="NeonInputColor.Brand"
              :display-count="5"
              :items="longItemList"
            />
          </neon-stack>
          <editor :model-value="limitExamples" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
