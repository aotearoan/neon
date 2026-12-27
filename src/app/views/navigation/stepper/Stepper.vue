<script lang="ts" setup>
import { NeonCard, NeonCardBody, NeonLayoutSize, NeonStack, NeonStepper, NeonStepperColor } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import Editor from '@/app/components/editor/Editor.vue';
import { onMounted, ref } from 'vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Assist navigation through user flows');

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonStepper')));

const defaultTemplate = `<neon-stepper
  :model-value="2"
  :steps="['Step 1', 'Step 2', 'Step 3', 'Step 4', 'Step 5 with the long name']"
  :completed-index="3"
/>`;

const colorTemplate = `<neon-stepper
  color="success"
  :model-value="3"
  :steps="['Step 1', 'Step 2', 'Step 3', 'Step 4', 'Step 5 with the long name']"
  :completed-index="3"
/>`;
</script>
<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          A stepper component for assisting users in navigating through complex flows. Use this component when you want
          to lead a user through a specific flow with know steps up front. This informs the user how much effort & the
          types of information required to complete the flow.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Default Stepper</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stepper
            :completed-index="3"
            :model-value="2"
            :steps="['Step 1', 'Step 2', 'Step 3', 'Step 4', 'Step 5 with the long name']"
          />
          <editor :model-value="defaultTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Color Example</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stepper
            :color="NeonStepperColor.Success"
            :completed-index="3"
            :model-value="3"
            :steps="['Step 1', 'Step 2', 'Step 3', 'Step 4', 'Step 5 with the long name']"
          />
          <editor :model-value="colorTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
