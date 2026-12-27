<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonCardHeader, NeonInline, NeonLayoutSize } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Focus the user on a single task');

const templateBasic = `<neon-page>
  <template #content>
    <neon-focus-layout>
      <p>Page contents goes here</p>
    </neon-focus-layout>
  </template>
</neon-page>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonFocusLayout')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="focus-layout">
    <neon-card>
      <neon-card-body>
        <p>
          NeonFocusLayout is a component for a focussed page layout with no headers, footers or side navigation and a
          narrow width to support registration, login forms and other use cases where we want to restrict the user's
          focus to a single task.
        </p>
      </neon-card-body>
      <neon-card-header>
        <h2 class="neon-h3">Example</h2>
      </neon-card-header>
      <neon-card-body>
        <neon-inline :gap="NeonLayoutSize.Large" class="focus-layout__example-images">
          <img alt="focus layout example" src="/images/focus-layout.png" />
          <img alt="focus layout example desktop" src="/images/focus-layout-desktop.png" />
        </neon-inline>
      </neon-card-body>
      <neon-card-body>
        <editor :model-value="templateBasic" />
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.focus-layout {
  .focus-layout__example-images {
    align-items: flex-start;

    img {
      border: var(--neon-border);
      max-width: 45%;
    }
  }
}
</style>
