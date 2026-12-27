<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonFooter, NeonLayoutSize, NeonStack } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Page footer component');

const template = `<neon-footer>
  <span>Footer content</span>
</neon-footer>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonFooter')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="footer-examples">
    <neon-card>
      <neon-card-body>
        <p>
          The page footer component. Place directly inside the <strong>NeonPage</strong> component
          <strong>#footer</strong> slot to have it rendered at the bottom of the page even when the content is shorter
          than the page.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Footer example</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-footer>
            <span>Footer content</span>
          </neon-footer>
          <editor :model-value="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.footer-examples {
  .neon-footer {
    margin-left: 0 !important;
    width: 100% !important;
  }
}
</style>
