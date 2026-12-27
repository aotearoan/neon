<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonLayoutSize, NeonPassword, NeonStack } from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('An HTML password input');

const value = ref('1234567');

const passwordExample = '<neon-password v-model="value" />';

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonPassword')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          <strong>NeonPassword</strong> is the equivalent of an &lt;input type="password" /&gt;. It supports the same
          properties as NeonInput with the exception of the icon which is used to toggle the display of the password.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Example</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-password v-model="value" />
          </neon-stack>
          <editor :model-value="passwordExample" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
