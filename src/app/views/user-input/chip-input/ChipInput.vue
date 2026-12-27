<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonChipInput, type NeonChipInputItem, NeonLayoutSize, NeonStack } from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('A multi-value input field with chips');

const basicExample = ref<NeonChipInputItem[]>([]);
const emailExample = ref<NeonChipInputItem[]>([]);
const validationExample = ref<NeonChipInputItem[]>([]);

const validateEmail = (value: string): boolean | string => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value)) {
    return 'Please enter a valid email address';
  }
  return true;
};

const basicTemplate = `<neon-chip-input
  v-model="basicExample"
  placeholder="Enter values separated by comma"
/>`;

const emailTemplate = `<neon-chip-input
  v-model="emailExample"
  placeholder="Enter email addresses"
  :validate-item="validateEmail"
/>`;

const validationTemplate = `<neon-chip-input
  v-model="validationExample"
  placeholder="Enter values (validation example)"
  :validate-item="validateEmail"
  :enter-separated="true"
/>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonChipInput')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="chip-input-examples">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            The <strong>NeonChipInput</strong> component is a multi-value input field where entered values are displayed
            as chips inside the input. Values are separated by a delimiter (comma by default) and can optionally support
            Enter key for adding chips.
          </p>
          <p>
            <strong>NeonChipInput</strong> supports validation of each value before it's added as a chip and displays
            error messages when validation fails.
          </p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Basic Example</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-chip-input v-model="basicExample" placeholder="Enter values separated by comma" />
          </neon-stack>
          <editor :model-value="basicTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Email Validation Example</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-chip-input
              v-model="emailExample"
              :validate-item="validateEmail"
              placeholder="Enter email addresses"
            />
          </neon-stack>
          <editor :model-value="emailTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Enter Key Support with Validation</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-chip-input
              v-model="validationExample"
              :enter-separated="true"
              :validate-item="validateEmail"
              placeholder="Enter values (validation example)"
            />
          </neon-stack>
          <editor :model-value="validationTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
