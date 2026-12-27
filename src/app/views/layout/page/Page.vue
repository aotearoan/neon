<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonCardHeader,
  NeonGrid,
  NeonGridArea,
  NeonPage,
  NeonResponsive,
  NeonSideNav,
  NeonTopNav,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('The basic container for a page');

const template = `<neon-page>
  <template #top-nav>
    <neon-top-nav>
      <span>Top Nav content</span>
    </neon-top-nav>
  </template>
  <template #content>
    <neon-side-nav>
      <template #sticky>
        <span>Side nav content</span>
      </template>
    </neon-side-nav>
    <neon-grid id="content" :layouts="layouts">
      <neon-grid-area id="section-content">
        <span>Grid area</span>
      </neon-grid-area>
    </neon-grid>
  </template>
</neon-page>`;

const layouts = [
  {
    breakpoint: NeonResponsive.All,
    grid: [['section-content']],
  },
];

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonPage')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          A "page" component, this is defined as a wrapper around the contents (NeonGrid, etc) and footer which provides
          the correct responsive layout accounting for NeonTopNav and NeonSideNav components being used.
        </p>
      </neon-card-body>
      <neon-card-header>
        <h2 class="neon-h3">Page example</h2>
      </neon-card-header>
      <neon-card-body :full-width="true">
        <div class="example__output--fixed-content">
          <neon-page>
            <template #top-nav>
              <neon-top-nav>
                <span>Top Nav content</span>
              </neon-top-nav>
            </template>
            <template #content>
              <neon-side-nav>
                <template #sticky>
                  <span>Side nav content</span>
                </template>
              </neon-side-nav>
              <neon-grid id="content" :layouts="layouts">
                <neon-grid-area id="section-content">
                  <span>Grid area</span>
                </neon-grid-area>
              </neon-grid>
            </template>
          </neon-page>
        </div>
      </neon-card-body>
      <neon-card-body>
        <editor :model-value="template" />
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
