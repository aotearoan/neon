<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonButton, NeonCard, NeonCardBody, NeonStickyButtons } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Transform buttons into a sticky bar when on mobile');

const template = `<neon-sticky-buttons>
  <neon-button label="Button 1" />
  <neon-button label="Button 2" />
</neon-sticky-buttons>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonStickyButtons')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>A container for placing buttons that becomes sticky at the bottom of the page on mobile.</p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Example</h2>
        <p>Adjust the page size to see the buttons become sticky at the <em>mobile-large</em> breakpoint</p>
        <br />
        <neon-sticky-buttons>
          <neon-button label="Button 1" />
          <neon-button label="Button 2" />
        </neon-sticky-buttons>
        <br />
        <editor :model-value="template" />
      </neon-card-body>
    </neon-card>
    <br />
    <br />
    <br />
  </component-documentation>
</template>
