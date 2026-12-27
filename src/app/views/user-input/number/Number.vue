<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonFieldGroup,
  NeonInputColor,
  NeonInputIndicator,
  NeonLayoutSize,
  NeonNumber,
  NeonSize,
  NeonStack,
} from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('HTML number input component');

const smallNumber = ref(undefined);
const mediumNumber = ref(undefined);
const largeNumber = ref(0);
const primaryNumber = ref(1);
const brandNumber = ref(2.5);
const infoNumber = ref(2.5);
const minMaxNumber = ref(30);
const decimalMinMaxNumber = ref(5);
const notEditableNumber = ref(10);
const noButtonsNumber = ref(10);
const percentageNumber = ref(0.42);
const customNumber = ref(10.35);
const indicatorNumber = ref(10.35);
const disabledNumber = ref(10);

const numberSizeExamples = `<neon-number v-model="smallNumber" placeholder="Value" size="s" />
<neon-number v-model="mediumNumber" placeholder="Value" size="m" />
<neon-number v-model="largeNumber" placeholder="Value" size="l" />`;

const numberColorExamples = `<neon-number v-model="primaryNumber" color="primary" placeholder="Value" />
<neon-number v-model="brandNumber" :spin-buttons="true" color="brand" placeholder="Value" />
<neon-number v-model="infoNumber" :editable="false" :spin-buttons="true" color="info" placeholder="Value" />`;

const numberValueExamples = `<neon-number v-model="noButtonsNumber" :spin-buttons="true" placeholder="Value" />
<neon-number v-model="notEditableNumber" :editable="false" placeholder="Value" />
<neon-number v-model="notEditableNumber" :editable="false" :spin-buttons="true" placeholder="Value" />
<neon-number v-model="minMaxNumber" :max="90" :min="20" :spin-buttons="true" :step="10" placeholder="Value" />
<neon-number
  v-model="decimalMinMaxNumber"
  :decimals="2"
  :max="10.0"
  :min="-10.0"
  :spin-buttons="true"
  :step="0.05"
  placeholder="Value"
/>
<neon-number v-model="percentageNumber" :percentage="true" placeholder="Value" />
<neon-number
  v-model="customNumber"
  :decimals="2"
  :step="0.05"
  placeholder="Value"
  value-template="\${value}"
/>
<neon-field-group>
  <neon-input-indicator label="USD"/>
  <neon-number
    v-model="indicatorNumber"
    :decimals="2"
    :step="0.05"
    placeholder="Value"
  />
</neon-field-group>
<neon-number v-model="disabledNumber" disabled="disabled" placeholder="Value" />
<neon-number v-model="disabledNumber" :spin-buttons="true" disabled="disabled" placeholder="Value" />`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonNumber')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            The <strong>NeonNumber</strong> component is the equivalent of an
            <strong>&lt;input type="number" /&gt;</strong>
            with -/+ spin buttons. In addition, it supports formatting as a percentage or with a provided custom
            template and also pasting of values in the user's locale, e.g. 6,543.12.
          </p>
          <p><strong>NeonNumber</strong> supports all the properties found on an HTML &lt;input&gt;.</p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Number sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-number v-model="smallNumber" :size="NeonSize.Small" placeholder="Value" />
            <neon-number v-model="mediumNumber" :size="NeonSize.Medium" placeholder="Value" />
            <neon-number v-model="largeNumber" :size="NeonSize.Large" placeholder="Value" />
          </neon-stack>
          <editor :model-value="numberSizeExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Various number options</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h3 class="neon-h6">spinButtons = true</h3>
            <neon-number v-model="noButtonsNumber" :spin-buttons="true" placeholder="Value" />
            <h3 class="neon-h6">Editable = false</h3>
            <neon-number v-model="notEditableNumber" :editable="false" placeholder="Value" />
            <neon-number v-model="notEditableNumber" :editable="false" :spin-buttons="true" placeholder="Value" />
            <h3 class="neon-h6">With min, max, step</h3>
            <neon-number
              v-model="minMaxNumber"
              :max="90"
              :min="20"
              :spin-buttons="true"
              :step="10"
              placeholder="Value"
            />
            <h3 class="neon-h6">Decimal min, max, step</h3>
            <neon-number
              v-model="decimalMinMaxNumber"
              :decimals="2"
              :max="10.0"
              :min="-10.0"
              :spin-buttons="true"
              :step="0.05"
              placeholder="Value"
            />
            <h3 class="neon-h6">Percentage</h3>
            <neon-number v-model="percentageNumber" :percentage="true" placeholder="Value" />
            <h3 class="neon-h6">Custom template</h3>
            <neon-number
              v-model="customNumber"
              :decimals="2"
              :step="0.05"
              placeholder="Value"
              value-template="${value}"
            />
            <h3 class="neon-h6">With input indicator</h3>
            <neon-field-group>
              <neon-input-indicator label="USD" />
              <neon-number v-model="indicatorNumber" :decimals="2" :step="0.05" placeholder="Value" />
            </neon-field-group>
            <h3 class="neon-h6">Disabled</h3>
            <neon-number v-model="disabledNumber" :disabled="true" placeholder="Value" />
            <neon-number v-model="disabledNumber" :disabled="true" :spin-buttons="true" placeholder="Value" />
          </neon-stack>
          <editor :model-value="numberValueExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Number colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-number v-model="primaryNumber" :color="NeonInputColor.Primary" placeholder="Value" />
            <neon-number v-model="brandNumber" :color="NeonInputColor.Brand" :spin-buttons="true" placeholder="Value" />
            <neon-number
              v-model="infoNumber"
              :color="NeonInputColor.Info"
              :editable="false"
              :spin-buttons="true"
              placeholder="Value"
            />
          </neon-stack>
          <editor :model-value="numberColorExamples" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
