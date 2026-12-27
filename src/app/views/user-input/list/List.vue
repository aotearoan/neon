<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonInputColor,
  NeonLayoutSize,
  NeonList,
  type NeonListItem,
  NeonSize,
  NeonStack,
} from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('A vertical list of removable items');

const items = ref<NeonListItem[]>([
  {
    key: 'key1',
    label: 'Item 1',
  },
  {
    key: 'key2',
    label: 'Item 2',
  },
  {
    key: 'key3',
    label: 'Item 3',
  },
  {
    key: 'key4',
    label: 'Item 4',
  },
]);

const smallItems = ref([...items.value]);
const mediumItems = ref([...items.value]);
const largeItems = ref([...items.value]);
const hcItems = ref([...items.value]);
const brandItems = ref([...items.value]);
const warnItems = ref([...items.value]);
const disabledItems = ref([...items.value]);

const onClose = (key: string) => console.log(`${key} removed`);

const sizeExamples = `<neon-list v-model="smallItems"
           size="s"
           @close="onClose"
/>
<neon-list v-model="mediumItems"
           @close="onClose"
/>
<neon-list v-model="largeItems"
           size="l"
           @close="onClose"
/>`;

const colorExamples = `<neon-list v-model="hcItems"
           color="high-contrast"
           @close="onClose"
/>
<neon-list v-model="brandItems"
           color="brand"
           @close="onClose"
/>
<neon-list v-model="warnItems"
           color="warn"
           @close="onClose"
/>`;

const stateExamples = '<neon-list v-model="disabledItems" :disabled="true" />';

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonList')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          The <strong>NeonList</strong> component renders a list of removable items. This can be used as an alternative
          to removable chips where a vertical list is more appropriate.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">List sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h4>Small</h4>
            <neon-list v-model="smallItems" :size="NeonSize.Small" @close="onClose" />
            <h4>Medium</h4>
            <neon-list v-model="mediumItems" @close="onClose" />
            <h4>Large</h4>
            <neon-list v-model="largeItems" :size="NeonSize.Large" @close="onClose" />
          </neon-stack>
          <editor :model-value="sizeExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">List colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h4>High contrast</h4>
            <neon-list v-model="hcItems" :color="NeonInputColor.HighContrast" @close="onClose" />
            <h4>Brand</h4>
            <neon-list v-model="brandItems" :color="NeonInputColor.Brand" @close="onClose" />
            <h4>Warn</h4>
            <neon-list v-model="warnItems" :color="NeonInputColor.Warn" @close="onClose" />
          </neon-stack>
          <editor :model-value="colorExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">List states</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h4>Disabled</h4>
            <neon-list v-model="disabledItems" :disabled="true" />
          </neon-stack>
          <editor :model-value="stateExamples" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
