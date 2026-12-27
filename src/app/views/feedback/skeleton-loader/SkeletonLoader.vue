<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonLayoutSize, NeonSkeletonLoader, NeonStack } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Indicate loading in progress');

const template = '<neon-skeleton-loader :count="5" />';

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonSkeletonLoader')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          Use <strong>NeonSkeletonLoader</strong> to create loading state patterns indicating data loading is in
          progress.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Skeleton loader with 5 rows</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Large">
            <neon-skeleton-loader :count="5" />
          </neon-stack>
          <editor :model-value="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
