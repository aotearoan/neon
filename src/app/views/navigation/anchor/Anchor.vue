<script lang="ts" setup>
import { NeonCard, NeonCardBody, NeonLayoutSize, NeonStack } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import { onMounted, ref } from 'vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('HTML fragment scrolling helper');
const example = ref('<neon-anchor id="functional-palettes" />');

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonAnchor')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            An HTML anchor component. This component compensates for the <strong>NeonTopNav</strong> (at all responsive
            breakpoints) which means fragments will scroll to the correct position offset by the top nav. Just place
            NeonAnchor directly inside a positioned element you want to create a fragment for and give it the correct
            id.
          </p>
          <p>
            E.g. to create an anchor to scroll to the fragment <strong>#functional-palettes</strong> place the following
            <strong>NeonAnchor</strong> component inside the element to scroll to:
          </p>
          <editor :model-value="example" language="html" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
