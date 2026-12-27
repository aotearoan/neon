<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonLabelledContent } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Render a piece of content with a label.');

const labelValueTemplate = '<neon-labelled-content label="Label" value="Value" />';
const importantTemplate = '<neon-labelled-content label="Label" important value="Value" />';
const numericTemplate = '<neon-labelled-content label="Label" numeric value="12,000.55" />';
const slotTemplate = `<neon-labelled-content label="Label">
  <p>Paragraph 1</p>
  <p>Paragraph 2</p>
</neon-labelled-content>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonLabelledContent')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>A component for rendering a piece of content with a label.</p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Label + Value</h2>
        <neon-labelled-content label="Label" value="Value" />
        <editor v-model="labelValueTemplate" />
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Important label</h2>
        <neon-labelled-content important label="Label" value="Value" />
        <editor v-model="importantTemplate" />
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Numeric value</h2>
        <neon-labelled-content label="Label" numeric value="12,000.55" />
        <editor v-model="numericTemplate" />
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Value slot</h2>
        <neon-labelled-content label="Label">
          <p>Paragraph 1</p>
          <p>Paragraph 2</p>
        </neon-labelled-content>
        <editor v-model="slotTemplate" />
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
