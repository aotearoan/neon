<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonButton,
  NeonButtonColor,
  NeonCard,
  NeonCardBody,
  NeonLayoutSize,
  NeonSplashLoader,
  NeonSplashLoaderSize,
  NeonStack,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Indicate loading progress');

const open = ref(false);
const openLoader = () => {
  setTimeout(() => {
    open.value = false;
  }, 2500);
  open.value = true;
};

const template = `<neon-button label="Show loader" @click="openLoader()" />
<neon-splash-loader v-if="open" :fullscreen="true" :overlay="true" size="xl" />`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonSplashLoader')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="splash-loader-page">
    <neon-card>
      <neon-card-body>
        <p>
          Use <strong>NeonSplashLoader</strong> to indicate loading progress to the user. This can be used fullscreen
          initial site loading as well as when updating data.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Splash loader example</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Large">
            <neon-button :color="NeonButtonColor.LowContrast" label="Show loader" @click="openLoader()" />
            <neon-splash-loader
              v-if="open"
              :fullscreen="true"
              :overlay="true"
              :size="NeonSplashLoaderSize.ExtraLarge"
            />
          </neon-stack>
          <editor :model-value="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
