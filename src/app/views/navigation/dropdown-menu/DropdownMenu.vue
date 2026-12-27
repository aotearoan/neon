<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonButtonColor,
  NeonCard,
  NeonCardBody,
  NeonDropdownMenu,
  NeonLayoutSize,
  NeonLink,
  NeonSize,
  NeonStack,
} from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display navigation and actions in a dropdown');

const model = ref([
  {
    key: 'k1',
    label: 'Clickable option',
    separatorBefore: true,
  },
  {
    key: 'k2',
    label: 'External link',
    href: 'http://getskeleton.com',
    separatorBefore: true,
  },
  {
    key: 'k3',
    label: 'Internal link',
    href: '/presentation/dropdown',
    separatorBefore: true,
  },
  {
    key: 'k4',
    label: 'Disabled link',
    href: '/presentation/dropdown',
    separatorBefore: true,
    disabled: true,
  },
]);

const modelWithIcons = ref([
  {
    key: 'k1',
    label: 'Clickable option',
    icon: 'user',
    separatorBefore: true,
  },
  {
    key: 'k2',
    label: 'External link',
    href: 'http://getskeleton.com',
    icon: 'download',
    separatorBefore: true,
  },
  {
    key: 'k3',
    label: 'Internal link',
    href: '/presentation/dropdown',
    icon: 'images',
    separatorBefore: true,
  },
  {
    key: 'k4',
    label: 'Disabled link',
    href: '/presentation/dropdown',
    icon: 'lock',
    separatorBefore: true,
    disabled: true,
  },
]);

const sizeTemplate = `<neon-dropdown-menu size="s" label="Small menu" :model="model" />
<neon-dropdown-menu size="m" label="Medium menu" :model="model" />
<neon-dropdown-menu size="l" label="Large menu" :model="model" />`;

const colorTemplate = `<neon-dropdown-menu color="brand" label="Brand" :model="modelWithIcons" />
<neon-dropdown-menu color="primary" label="Primary" :model="modelWithIcons" />
<neon-dropdown-menu color="info" label="Info" :model="modelWithIcons" />
<neon-dropdown-menu color="success" label="Success" :model="modelWithIcons" />
<neon-dropdown-menu color="warn" label="Warning" :model="modelWithIcons" />
<neon-dropdown-menu color="error" label="Error" :model="modelWithIcons" />`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonDropdownMenu')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            The <strong>NeonDropdownMenu</strong> is designed to display a list of clickable options which can either
            trigger a callback or open a URL.
          </p>
          <p>
            Use <strong>NeonDropdownMenu</strong> to display options to the user behind a dropdown button. This is
            useful when there is limited space, or the actions are secondary.
          </p>
          <p>
            <strong>Note:</strong> As well as the options described below, pass through attributes supported by
            <neon-link href="/presentation/dropdown">NeonDropdown</neon-link>
            to change the style of the dropdown button.
          </p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Dropdown sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-dropdown-menu :model="model" :size="NeonSize.Small" label="Small menu" />
            <neon-dropdown-menu :model="model" :size="NeonSize.Medium" label="Medium menu" />
            <neon-dropdown-menu :model="model" :size="NeonSize.Large" label="Large menu" />
          </neon-stack>
          <editor :model-value="sizeTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Dropdowns with colors and icons</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-dropdown-menu :color="NeonButtonColor.Brand" :model="modelWithIcons" label="Brand" />
            <neon-dropdown-menu :color="NeonButtonColor.Primary" :model="modelWithIcons" label="Primary" />
            <neon-dropdown-menu :color="NeonButtonColor.Info" :model="modelWithIcons" label="Info" />
            <neon-dropdown-menu :color="NeonButtonColor.Success" :model="modelWithIcons" label="Success" />
            <neon-dropdown-menu :color="NeonButtonColor.Warn" :model="modelWithIcons" label="Warning" />
            <neon-dropdown-menu :color="NeonButtonColor.Error" :model="modelWithIcons" label="Error" />
          </neon-stack>
          <editor :model-value="colorTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
