<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonButton,
  NeonButtonColor,
  NeonCard,
  NeonCardBody,
  NeonForm,
  NeonFormButtonPositionType,
  NeonInline,
  NeonInput,
  NeonLayoutSize,
  NeonStack,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Build forms with content and action slots that can switch to sticky actions');

const template = `<neon-form gap="m" button-position-type="${NeonFormButtonPositionType.Auto}">
  <template #content>
    <neon-stack gap="m">
      <p>Use the content slot for fields and supporting copy.</p>
      <neon-input placeholder="First name" />
      <neon-input placeholder="Last name" />
      <neon-input placeholder="Email" />
      <neon-input placeholder="Company" />
      <neon-input placeholder="Job title" />
    </neon-stack>
  </template>
  <template #actions>
    <neon-inline gap="m">
      <neon-button color="low-contrast" label="Cancel" />
      <neon-button label="Save" />
    </neon-inline>
  </template>
</neon-form>`;

const templateFixedHeight = `<neon-form gap="l" button-position-type="${NeonFormButtonPositionType.Auto}" style="height: 200rem">
  <template #content>
    <neon-stack gap="m">
      <p>Use the content slot for fields and supporting copy.</p>
      <neon-input placeholder="First name" />
      <neon-input placeholder="Last name" />
      <neon-input placeholder="Email" />
      <neon-input placeholder="Company" />
      <neon-input placeholder="Job title" />
    </neon-stack>
  </template>
  <template #actions>
    <neon-inline gap="l">
      <neon-button color="low-contrast" label="Cancel" />
      <neon-button label="Save" />
    </neon-inline>
  </template>
</neon-form>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonForm')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <template #default>
      <neon-card>
        <neon-card-body>
          <h2 class="neon-h3">Example</h2>
          <p>Reduce the viewport height to see the action area switch to sticky positioning automatically.</p>
          <neon-form :gap="NeonLayoutSize.Large">
            <template #content>
              <neon-stack :gap="NeonLayoutSize.Medium">
                <p>Use the content slot for fields and explanatory copy.</p>
                <neon-input placeholder="First name" />
                <neon-input placeholder="Last name" />
                <neon-input placeholder="Email" />
                <neon-input placeholder="Company" />
                <neon-input placeholder="Job title" />
              </neon-stack>
            </template>
            <template #actions>
              <neon-inline :gap="NeonLayoutSize.Large">
                <neon-button :color="NeonButtonColor.LowContrast" label="Cancel" />
                <neon-button label="Save" />
              </neon-inline>
            </template>
          </neon-form>
          <br />

          <editor :model-value="template" />
          <br />

          <h2 class="neon-h3">Example (Fixed Height)</h2>
          <p>This example forces the form height to <em>200rem</em> using the style attribute.</p>
          <neon-form :gap="NeonLayoutSize.Large" style="height: 200rem">
            <template #content>
              <neon-stack :gap="NeonLayoutSize.Medium">
                <p>Use the content slot for fields and explanatory copy.</p>
                <neon-input placeholder="First name" />
                <neon-input placeholder="Last name" />
                <neon-input placeholder="Email" />
                <neon-input placeholder="Company" />
                <neon-input placeholder="Job title" />
              </neon-stack>
            </template>
            <template #actions>
              <neon-inline :gap="NeonLayoutSize.Large">
                <neon-button :color="NeonButtonColor.LowContrast" label="Cancel" />
                <neon-button label="Save" />
              </neon-inline>
            </template>
          </neon-form>
          <br />

          <editor :model-value="templateFixedHeight" />
        </neon-card-body>
      </neon-card>
    </template>
    <template #description>
      <neon-card>
        <neon-card-body>
          <neon-stack :gap="NeonLayoutSize.Large">
            <p>
              A form wrapper with named <em>content</em> and <em>actions</em> slots. The actions container becomes
              sticky based on the <em>button-position-type</em> prop.
            </p>
            <p>
              Use <em>button-position-type="auto"</em> to decide sticky behavior from the form height compared to the
              internal content and action area height. Use <em>sticky</em> to force sticky actions, or <em>free</em>
              to prevent sticky behavior entirely.
            </p>
            <p>
              Use the <em>gap</em> prop to control the internal <em>NeonStack</em> spacing between the content and
              actions areas.
            </p>
            <p>
              NeonForm emits <em>submitted</em> when the form is submitted and prevents the native browser submit
              behavior by default.
            </p>
            <p>
              Provide the main form body in the <em>content</em> slot and the buttons or submit controls in the
              <em>actions</em> slot.
            </p>
          </neon-stack>
        </neon-card-body>
      </neon-card>
    </template>
  </component-documentation>
</template>
