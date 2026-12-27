<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonCardHeader, NeonLayoutSize, NeonStack } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display evenly spaced vertical content');

const template = `<neon-stack>
  <div>Spicy jalapeno bacon ipsum dolor</div>
  <div>Flank turkey cupim chuck pastrami</div>
  <div>Kielbasa salami flank cow, beef sausage biltong</div>
</neon-stack>

<neon-stack gap="l">
  <div>Spicy jalapeno bacon ipsum dolor</div>
  <div>Flank turkey cupim chuck pastrami</div>
  <div>Kielbasa salami flank cow, beef sausage biltong</div>
</neon-stack>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonStack')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          A vertical layout component. NeonStack provides a way of laying out it's contents with standard gaps at each
          breakpoint. For cases where the gap needs to be different it is recommended to just use a <em>div</em> & apply
          a gap using CSS. Alternatively, NeonStack could be used by also applying a gap in CSS.
        </p>
      </neon-card-body>
      <neon-card-header>
        <h2 class="neon-h3">Stack example</h2>
      </neon-card-header>
      <neon-card-body>
        <h3 class="neon-h4">Default example (with default gap of 0)</h3>
        <neon-stack>
          <div>Spicy jalapeno bacon ipsum dolor</div>
          <div>Flank turkey cupim chuck pastrami</div>
          <div>Kielbasa salami flank cow, beef sausage biltong</div>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h3 class="neon-h4">With a large gap</h3>
        <neon-stack :gap="NeonLayoutSize.Large">
          <div>Spicy jalapeno bacon ipsum dolor</div>
          <div>Flank turkey cupim chuck pastrami</div>
          <div>Kielbasa salami flank cow, beef sausage biltong</div>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <editor :model-value="template" />
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
