<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonCardHeader, NeonInline, NeonLayoutSize, NeonResponsive } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display evenly spaced horizontal content');

const template = `<neon-inline>
  <div>Spicy jalapeno bacon ipsum dolor</div>
  <div>Flank turkey cupim chuck pastrami</div>
  <div>Kielbasa salami flank cow, beef sausage biltong</div>
</neon-inline>

<neon-inline gap="l">
  <div>Spicy jalapeno bacon ipsum dolor</div>
  <div>Flank turkey cupim chuck pastrami</div>
  <div>Kielbasa salami flank cow, beef sausage biltong</div>
</neon-inline>

<neon-inline breakpoint="desktop">
  <div>Spicy jalapeno bacon ipsum dolor</div>
  <div>Flank turkey cupim chuck pastrami</div>
  <div>Kielbasa salami flank cow, beef sausage biltong</div>
</neon-inline>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonInline')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          A horizontal layout component. NeonInline provides a way of laying out it's contents with standard gaps at
          each breakpoint. A breakpoint can be provided at which point the layout switches to vertical.
        </p>
      </neon-card-body>
      <neon-card-header>
        <h2 class="neon-h3">Inline examples</h2>
      </neon-card-header>
      <neon-card-body>
        <h3 class="neon-h4">Default example (with default gap of 0)</h3>
        <neon-inline>
          <div>Spicy jalapeno bacon ipsum dolor</div>
          <div>Flank turkey cupim chuck pastrami</div>
          <div>Kielbasa salami flank cow, beef sausage biltong</div>
        </neon-inline>
      </neon-card-body>
      <neon-card-body>
        <h3 class="neon-h4">With a large gap</h3>
        <neon-inline :gap="NeonLayoutSize.Large">
          <div>Spicy jalapeno bacon ipsum dolor</div>
          <div>Flank turkey cupim chuck pastrami</div>
          <div>Kielbasa salami flank cow, beef sausage biltong</div>
        </neon-inline>
      </neon-card-body>
      <neon-card-body>
        <h3 class="neon-h4">Breakpoint + gap example</h3>
        <neon-inline :breakpoint="NeonResponsive.Desktop" :gap="NeonLayoutSize.Small">
          <div>Spicy jalapeno bacon ipsum dolor</div>
          <div>Flank turkey cupim chuck pastrami</div>
          <div>Kielbasa salami flank cow, beef sausage biltong</div>
        </neon-inline>
      </neon-card-body>
      <neon-card-body>
        <editor :model-value="template" />
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
