<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonLayoutSize, NeonMenu, NeonMenuColor, NeonSize, NeonStack } from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu as MenuGlobal } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Responsive aware horizontal menu');

const menu = ref([
  {
    key: 'action-menu',
    label: 'Action Menu',
    href: '/navigation/action-menu',
  },
  {
    key: 'link',
    label: 'Link',
    href: '/navigation/link',
  },
  {
    key: 'menu',
    label: 'Menu',
    href: '/navigation/menu',
  },
  {
    key: 'click-link',
    icon: 'contrast',
    label: 'Click link',
  },
  {
    key: 'disabled',
    label: 'Disabled',
    disabled: true,
  },
  {
    key: 'tree-menu',
    label: 'Tree Menu',
    href: '/navigation/tree-menu',
    children: [
      {
        key: 'tree-menu-description',
        label: 'Description',
        href: '/navigation/tree-menu#description',
      },
      {
        key: 'tree-menu-api',
        label: 'API',
        href: '/navigation/tree-menu#api',
      },
      {
        key: 'tree-menu-examples',
        label: 'Examples',
        href: '/navigation/tree-menu#examples',
      },
    ],
  },
]);

const onClick = (value: string) => {
  console.log(value);
};

const sizesTemplate = `<neon-menu :menu="menu" size="s" @click="onClick" />
<neon-menu :menu="menu" size="m" @click="onClick" />
<neon-menu :menu="menu" size="l" @click="onClick" />`;

const colorsTemplate = `<neon-menu :menu="menu" color="primary" />
<neon-menu :menu="menu" color="info" />`;

onMounted(() => (menuModel.value = MenuGlobal.getComponentConfig('NeonMenu')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          <strong>NeonMenu</strong> is a responsive aware menu that progressively collapses options into the mobile menu
          as the screen size gets smaller. This is a more flexible option than moving directly to a hamburger menu at
          tablet and below. It is a best effort approach to keep displaying the most important menu items for as long as
          possible, giving the user a better experience. Use NeonMenu inside NeonTopNav for primary navigation.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Menu sizes - small, medium, large</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack>
            <div class="menu__sample-wrapper">
              <neon-menu :menu="menu" :size="NeonSize.Small" @click="onClick" />
            </div>
            <div class="menu__sample-wrapper">
              <neon-menu :menu="menu" :size="NeonSize.Medium" @click="onClick" />
            </div>
            <div class="menu__sample-wrapper">
              <neon-menu :menu="menu" :size="NeonSize.Large" @click="onClick" />
            </div>
          </neon-stack>
          <editor :model-value="sizesTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Menu colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-menu :color="NeonMenuColor.Primary" :menu="menu" />
            <neon-menu :color="NeonMenuColor.Info" :menu="menu" />
          </neon-stack>
          <editor :model-value="colorsTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.menu__sample-wrapper {
  border: var(--neon-border);
  height: 80rem;
}
</style>
