<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonDropdownStyle,
  NeonInputColor,
  NeonLayoutSize,
  NeonLink,
  NeonSelect,
  NeonStack,
} from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Styled HTML select equivalent');

const selectSmall = ref('');
const selectMedium = ref('');
const selectLarge = ref('');
const selectMulti = ref([]);
const selectGrouped = ref('');
const selectGroupedMulti = ref([]);
const selectHighContrast = ref('');
const selectBrand = ref('');
const selectInfo = ref('');
const selectSuccess = ref('');
const selectWarning = ref('');
const selectError = ref('');
const selectSolid = ref('');
const selectSolidBrand = ref('');

const model = ref([
  {
    key: 'k1',
    label: 'Item 1',
    separatorBefore: true,
  },
  {
    key: 'k2',
    label: 'Item 2',
    separatorBefore: true,
  },
  {
    key: 'k3',
    label: 'Item 3',
    separatorBefore: true,
  },
  {
    key: 'k4',
    label: 'Item 4',
    separatorBefore: true,
  },
  {
    key: 'k5',
    label: 'Item 5',
    separatorBefore: true,
  },
  {
    key: 'k6',
    label: 'Item 6',
    disabled: true,
    separatorBefore: true,
  },
]);

const modelWithIcons = ref([
  {
    key: 'k1',
    label: 'Item 1',
    icon: 'contrast',
    separatorBefore: true,
  },
  {
    key: 'k2',
    label: 'Item 2',
    icon: 'user',
    separatorBefore: true,
  },
  {
    key: 'k3',
    label: 'Item 3',
    icon: 'plus',
    separatorBefore: true,
  },
  {
    key: 'k4',
    label: 'Item 4',
    icon: 'download',
    separatorBefore: true,
  },
  {
    key: 'k5',
    label: 'Item 5',
    icon: 'hammer',
    separatorBefore: true,
  },
  {
    key: 'k6',
    label: 'Item 6',
    icon: 'images',
    disabled: true,
    separatorBefore: true,
  },
]);

const groupedModel = ref([
  {
    group: 'Africa',
    options: [
      {
        key: 'AGO',
        label: 'Angola',
      },
      {
        key: 'BFA',
        label: 'Burkina Faso',
      },
      {
        key: 'KEN',
        label: 'Kenya',
      },
      {
        key: 'MLI',
        label: 'Mali',
      },
    ],
  },
  {
    group: 'America',
    options: [
      {
        key: 'CAN',
        label: 'Canada',
      },
      {
        key: 'PAN',
        label: 'Panama',
      },
      {
        key: 'USA',
        label: 'United States',
      },
      {
        key: 'VEN',
        label: 'Venezuela',
      },
    ],
  },
  {
    group: 'Asia',
    options: [
      {
        key: 'CHN',
        label: 'China',
      },
      {
        key: 'PHL',
        label: 'Philippines',
      },
      {
        key: 'SNG',
        label: 'Singapore',
      },
      {
        key: 'THA',
        label: 'Thailand',
      },
    ],
  },
  {
    group: 'Europe',
    options: [
      {
        key: 'BEL',
        label: 'Belgium',
      },
      {
        key: 'FRA',
        label: 'France',
      },
      {
        key: 'DEU',
        label: 'Germany',
      },
      {
        key: 'NOR',
        label: 'Norway',
      },
    ],
  },
  {
    group: 'Oceania',
    options: [
      {
        key: 'AUS',
        label: 'Australia',
      },
      {
        key: 'FJI',
        label: 'Fiji',
      },
      {
        key: 'NZL',
        label: 'New Zealand',
      },
      {
        key: 'TKL',
        label: 'Tokelau',
      },
    ],
  },
]);

const sizesTemplate = `<neon-select v-model="selectSmall" :options="model" placeholder="Select item" size="s" />
<neon-select v-model="selectMedium" :options="model" placeholder="Select item" size="m" />
<neon-select v-model="selectLarge" :options="model" placeholder="Select item" size="l" />`;

const colorsTemplate = `<neon-select v-model="selectBrand" :options="modelWithIcons" color="brand" placeholder="Select item(s)" />
<neon-select v-model="selectInfo" :options="modelWithIcons" color="info" placeholder="Select item(s)" />
<neon-select v-model="selectSuccess" :options="modelWithIcons" color="success" placeholder="Select item(s)" />
<neon-select v-model="selectWarning" :options="modelWithIcons" color="warn" placeholder="Select item(s)" />
<neon-select id="select1"
             v-model="selectError"
             :options="modelWithIcons"
             color="error"
             placeholder="Select item(s)"
/>`;

const solidTemplate = `<neon-select
  v-model="selectHighContrast"
  :options="modelWithIcons"
  button-style="solid"
  color="high-contrast"
  placeholder="Select item(s)"
/>
<neon-select
  v-model="selectSolid"
  :options="modelWithIcons"
  button-style="solid"
  placeholder="Select item"
/>
<neon-select
  v-model="selectSolidBrand"
  :options="modelWithIcons"
  button-style="solid"
  color="brand"
  placeholder="Select item"
/>`;

const multiSelectTemplate = `<neon-select v-model="selectMulti" :multiple="true" :options="modelWithIcons" placeholder="Select item(s)" />`;
const groupedTemplate = `<neon-select v-model="selectGrouped" :grouped-options="groupedModel" placeholder="Select item" />
<neon-select v-model="selectGroupedMulti" :grouped-options="groupedModel" :multiple="true" placeholder="Select item(s)" />`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonSelect')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="select-examples">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            The <strong>NeonSelect</strong> is the equivalent of an HTML &lt;select&gt; form control. On touch devices
            NeonSelect will use the native select for input. <strong>NeonSelect</strong> supports grouping, multiselect
            and filtering.
          </p>
          <p>
            For dropdown menus please use <strong>NeonDropdownMenu</strong>, for dropdowns with more complex content
            please use <strong>NeonDropdown</strong>
          </p>
          <p>
            <strong>Note:</strong> As well as the options described below, pass through attributes supported by
            <neon-link href="/presentation/dropdown">NeonDropdown</neon-link>
            to change the style of the dropdown button.
          </p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Select sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-select v-model="selectSmall" :options="model" placeholder="Select item" size="s" />
            <neon-select v-model="selectMedium" :options="model" placeholder="Select item" size="m" />
            <neon-select v-model="selectLarge" :options="model" placeholder="Select item" size="l" />
          </neon-stack>
          <editor :model-value="sizesTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Selects with colors and icons</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-select
              v-model="selectBrand"
              :color="NeonInputColor.Brand"
              :options="modelWithIcons"
              placeholder="Select item(s)"
            />
            <neon-select
              v-model="selectInfo"
              :color="NeonInputColor.Info"
              :options="modelWithIcons"
              placeholder="Select item(s)"
            />
            <neon-select
              v-model="selectSuccess"
              :color="NeonInputColor.Success"
              :options="modelWithIcons"
              placeholder="Select item(s)"
            />
            <neon-select
              v-model="selectWarning"
              :color="NeonInputColor.Warn"
              :options="modelWithIcons"
              placeholder="Select item(s)"
            />
            <neon-select
              id="select1"
              v-model="selectError"
              :color="NeonInputColor.Error"
              :options="modelWithIcons"
              placeholder="Select item(s)"
            />
          </neon-stack>
          <editor :model-value="colorsTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Select solid style</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-select
              v-model="selectHighContrast"
              :button-style="NeonDropdownStyle.SolidButton"
              :color="NeonInputColor.HighContrast"
              :options="modelWithIcons"
              placeholder="Select item(s)"
            />
            <neon-select
              v-model="selectSolid"
              :button-style="NeonDropdownStyle.SolidButton"
              :options="modelWithIcons"
              placeholder="Select item"
            />
            <neon-select
              v-model="selectSolidBrand"
              :button-style="NeonDropdownStyle.SolidButton"
              :color="NeonInputColor.Brand"
              :options="modelWithIcons"
              placeholder="Select item"
            />
          </neon-stack>
          <editor :model-value="solidTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Multiple selection</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-select
              v-model="selectMulti"
              :multiple="true"
              :options="modelWithIcons"
              placeholder="Select item(s)"
            />
          </neon-stack>
          <editor :model-value="multiSelectTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Grouped options</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-select v-model="selectGrouped" :grouped-options="groupedModel" placeholder="Select item" />
            <neon-select
              v-model="selectGroupedMulti"
              :grouped-options="groupedModel"
              :multiple="true"
              placeholder="Select item(s)"
            />
          </neon-stack>
          <editor :model-value="groupedTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.select-examples {
  .neon-select {
    min-width: calc(50 * var(--neon-space-4));
    width: fit-content;
  }
}
</style>
