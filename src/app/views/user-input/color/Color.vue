<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonColor, NeonLayoutSize, NeonSize, NeonStack } from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Enhanced HTML native color picker');

const colorSmall = ref('#BADA55');
const colorMedium = ref('#BADA55');
const colorLarge = ref('#BADA55');

const colorSizeExamples = `<neon-color v-model="colorSmall"
            placeholder="Choose a color"
            size="s"
/>
<neon-color v-model="colorMedium"
            placeholder="Choose a color"
            size="m"
/>
<neon-color v-model="colorLarge"
            placeholder="Choose a color"
            size="l"
/>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonColor')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="color-examples">
    <neon-card>
      <neon-card-body>
        <p>
          <strong>NeonColor</strong> is the equivalent of an HTML &lt;input type="color"&gt;. This component extends the
          native color picker functionality to include a text field where the user can paste or directly edit the
          color's hex value as an alternative to using the native color picker.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Color input sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-color v-model="colorSmall" :size="NeonSize.Small" placeholder="Choose a color" />
            <neon-color v-model="colorMedium" :size="NeonSize.Medium" placeholder="Choose a color" />
            <neon-color v-model="colorLarge" :size="NeonSize.Large" placeholder="Choose a color" />
          </neon-stack>
          <editor :model-value="colorSizeExamples" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
