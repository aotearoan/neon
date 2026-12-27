<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonCardHeader, NeonTopNav } from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display fixed content at the top of the page');

const template = `<neon-top-nav>
  <span>Top navigation content</span>
</neon-top-nav>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonTopNav')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          Top navigation component. This is a fixed container at the top of the page for displaying the site logo, menus
          , user login and other important actions which need to be visible at all times.
        </p>
      </neon-card-body>
      <neon-card-header>
        <h2 class="neon-h3">Top Nav example</h2>
      </neon-card-header>
      <neon-card-body :full-width="true">
        <div class="example__output--fixed-content">
          <neon-top-nav>
            <span>Top navigation content</span>
          </neon-top-nav>
        </div>
      </neon-card-body>
      <neon-card-body>
        <editor :model-value="template" />
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
