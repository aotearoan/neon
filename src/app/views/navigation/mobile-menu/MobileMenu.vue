<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonLayoutSize, NeonMenuColor, NeonMobileMenu, NeonStack } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import { Menu, type MenuModel } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Bottom navigation menu for mobile devices');

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonMobileMenu')));

const menu = ref([
  {
    key: 'mobile-menu',
    label: 'Payments',
    icon: 'moon',
    href: '/navigation/mobile-menu',
  },
  {
    key: 'transfer',
    label: 'Transfers',
    icon: 'sun',
    href: '/navigation/link',
  },
  {
    key: 'mail',
    label: 'Mail',
    icon: 'contrast',
    href: '/navigation/menu',
  },
]);

const menuWithDisabledItem = menu.value.map((item, index) => ({ ...item, disabled: index === 2 }));

const template = `<neon-mobile-menu :menu="menu" color="primary"/>
<neon-mobile-menu :menu="menuWithDisabledItem" color="primary"/>`;
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          <strong>NeonMobileMenu</strong> is a menu designed for mobile navigation. It is designed to be placed at the
          bottom of the screen to maximise mobile usability.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Examples</h2>
        <br />
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Large" class="mobile-menu-container">
            <neon-mobile-menu :color="NeonMenuColor.Primary" :menu="menu" />
            <neon-mobile-menu :color="NeonMenuColor.Primary" :menu="menuWithDisabledItem" />
          </neon-stack>
          <editor :model-value="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.mobile-menu-container {
  --neon-height-mobile-menu: 70rem;
  --neon-height-mobile-menu-indicator: 2rem;
  max-width: 414rem;
}
</style>
