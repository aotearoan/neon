<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonActionMenu, NeonCard, NeonCardBody, NeonLayoutSize, NeonMenuColor, NeonStack } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Side navigation actions');

const model = ref([
  {
    label: 'Option 1',
    key: 'option-1',
  },
  {
    label: 'Option 2',
    key: 'option-2',
  },
  {
    label: 'Option 3',
    key: 'option-3',
    disabled: true,
  },
]);

const modelWithCounts = ref([
  {
    label: 'Option 1',
    key: 'option-1',
    count: 4322,
  },
  {
    label: 'Option 2',
    key: 'option-2',
    count: 42,
  },
  {
    label: 'Option 3',
    key: 'option-3',
    disabled: true,
    count: 911,
  },
]);

const selected = ref('option-1');

const selected2 = ref('option-1');

const basicTemplate = '<neon-action-menu v-model="selected" :model="model" color="primary" />';
const withCountsTemplate = '<neon-action-menu v-model="selected2" :model="modelWithCounts" color="primary" />';

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonActionMenu')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="action-menu-examples">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            <strong>NeonActionMenu</strong> is designed for use in <strong>NeonSideNav</strong>. It provides a list of
            menu items which effectively act as tabs, allowing the interface to switch without necessarily updating the
            URL.
          </p>
          <p>
            Use these in the same way you would use tabs - to break up the presentation of information to the user when
            there is too much information to display at once.
          </p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Basic example</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-action-menu v-model="selected" :color="NeonMenuColor.Primary" :model="model" />
          <editor :model-value="basicTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">With counts</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-action-menu v-model="selected2" :color="NeonMenuColor.Primary" :model="modelWithCounts" />
          <editor :model-value="withCountsTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.action-menu-examples {
  .neon-action-menu {
    max-width: var(--neon-side-nav-width);
  }
}
</style>
