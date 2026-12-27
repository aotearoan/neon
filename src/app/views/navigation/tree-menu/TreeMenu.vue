<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonLayoutSize, NeonStack, NeonTreeMenu } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('A multi-level menu for the side nav');

const modelValue = ref([
  {
    key: 'feedback',
    label: 'Feedback',
    icon: 'send',
    expanded: false,
    children: [
      {
        key: 'alert',
        label: 'Alert',
        href: '/feedback/alert',
      },
      {
        key: 'note',
        label: 'Note',
        href: '/feedback/note',
      },
      {
        key: 'notification-counter',
        label: 'Notification Counter',
        href: '/feedback/notification-counter',
      },
    ],
  },
  {
    key: 'layoutCard',
    label: 'Layout Card',
    href: '/layout/Card',
    expanded: false,
  },
  {
    key: 'navigation',
    label: 'Navigation',
    expanded: true,
    children: [
      {
        key: 'action-menu',
        label: 'Action Menu',
      },
      {
        key: 'dropdown-menu',
        label: 'Dropdown Menu',
        href: '/navigation/dropdown-menu',
      },
      {
        key: 'link',
        label: 'Link',
        href: '/navigation/link',
      },
      {
        key: 'tree-menu',
        label: 'Tree Menu',
        href: '/navigation/tree-menu',
      },
    ],
  },
  {
    key: 'presentation',
    label: 'Presentation',
    href: '/presentation',
  },
  {
    key: 'disabled-section',
    label: 'Disabled Section',
    disabled: true,
    children: [
      {
        key: 'disabled-menu',
        label: 'Disabled Menu',
        href: '/disabled-url',
      },
    ],
  },
  {
    key: 'help-center',
    label: 'Help Center',
    href: 'https://support.aotearoan.com/',
    external: true,
  },
]);

const template = '<neon-tree-menu id="treeMenu" v-model="modelValue" />';

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonTreeMenu')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          Use the <strong>NeonTreeMenu</strong> to display a multi-level tree in the
          <strong>NeonSideNav</strong> component. The top level is the page group, second level the actual pages and the
          third level is the (optional) page fragments.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Example</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-tree-menu id="treeMenu" v-model="modelValue" class="tree-menu__example" />
          <editor :model-value="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.tree-menu__example {
  max-width: 250rem;
}
</style>
