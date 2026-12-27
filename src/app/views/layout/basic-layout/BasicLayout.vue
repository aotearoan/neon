<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonCardHeader, NeonInline, NeonLayoutSize } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Defines a basic page layout component');

const templateBasic = `<neon-page>
  <template #content>
    <neon-basic-layout title="Your requests">
      <p>Page contents goes here</p>
    </neon-basic-layout>
  </template>
</neon-page>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonBasicLayout')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="basic-layout">
    <neon-card>
      <neon-card-body>
        <p>
          NeonBasicLayout is a component for a basic page layout with a header (NeonHeader) followed by the page
          content.
        </p>
      </neon-card-body>
      <neon-card-header>
        <h2 class="neon-h3">Example</h2>
      </neon-card-header>
      <neon-card-body>
        <neon-inline :gap="NeonLayoutSize.Large" class="basic-layout__example-images">
          <img alt="basic layout example" src="/images/basic-layout.jpg" />
          <img alt="basic layout example desktop" src="/images/basic-layout-desktop.jpg" />
        </neon-inline>
      </neon-card-body>
      <neon-card-body>
        <editor :model-value="templateBasic" />
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.basic-layout {
  .basic-layout__example-images {
    align-items: flex-start;

    img {
      border: var(--neon-border);
      max-width: 45%;
    }
  }
}
</style>
