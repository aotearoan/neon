<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonEmptyState, NeonEmptyStateType } from '@/neon';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display an empty state or a page error.');

const templateEmptyState = `<neon-empty-state title="Inventory is empty" :ctas="emptyCtas">
  <template #description>
    <span>Manage the items you own, sell, or have documented.</span>
  </template>
</neon-empty-state>`;

const templateError = `<neon-empty-state type="error" title="404" subtitle="Page not found" :ctas="errorCtas">
  <template #description>
    <span>The page you're looking for does not exist, please check the url or click below.</span>
  </template>
</neon-empty-state>`;

const emptyCtas = [
  {
    href: '/',
    label: 'Upload items',
  },
  { href: '/', label: 'Add item', icon: 'add' },
];

const errorCtas = [
  {
    href: '/',
    label: 'Back to homepage',
  },
];

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonEmptyState')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="empty-state-page">
    <template #default>
      <neon-card>
        <neon-card-body>
          <p>
            NeonEmptyState is a component for displaying an empty state message with an image and optional
            call-to-action buttons. It can also be used to render error pages.
          </p>
        </neon-card-body>
        <neon-card-body>
          <h2 class="neon-h3">Empty state example</h2>
          <neon-empty-state :ctas="emptyCtas" title="You have no items">
            <template #description>
              <span>Manage your items.</span>
            </template>
          </neon-empty-state>
          <editor :model-value="templateEmptyState" />
        </neon-card-body>
        <neon-card-body>
          <h2 class="neon-h3">Error page example</h2>
          <neon-empty-state :ctas="errorCtas" :type="NeonEmptyStateType.Error" subtitle="Page not found" title="404">
            <template #description>
              <span>The page you're looking for does not exist, please check the url or click below.</span>
            </template>
          </neon-empty-state>
          <editor :model-value="templateError" />
        </neon-card-body>
      </neon-card>
    </template>
  </component-documentation>
</template>

<style lang="scss">
.empty-state-page {
  .neon-empty-state {
    height: auto;
    margin-bottom: var(--neon-space-64);
  }
}
</style>
