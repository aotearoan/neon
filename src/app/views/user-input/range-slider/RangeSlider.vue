<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonInputColor, NeonLayoutSize, NeonRangeSlider, NeonStack } from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Select a range of discrete values');

const basicSlider = ref([20, 80]);
const minMaxSlider = ref([-50, 50]);
const outputSlider = ref([20, 80]);
const legendSlider = ref([20, 80]);
const tooltipSlider = ref([20, 80]);
const percentageSlider = ref([0.25, 0.75]);
const decimalSlider = ref([21.5, 82.5]);
const noFormattingSlider = ref([2015, 2020]);
const templateSlider = ref([75.25, 125.75]);
const disabledSlider = ref([20, 80]);
const primarySlider = ref([20, 80]);
const brandSlider = ref([20, 80]);
const warnSlider = ref([20, 80]);

const coreExamples = `<neon-range-slider id="basicSliderId" v-model="basicSlider" />
<neon-range-slider :max="100" :min="-100" v-model="minMaxSlider" :step="10" />
<neon-range-slider :disabled="true" v-model="disabledSlider" />`;

const formattingExamples = `<neon-range-slider v-model="percentageSlider" :percentage="true" />
<neon-range-slider v-model="decimalSlider" :decimals="2" />
<neon-range-slider v-model="noFormattingSlider" :disable-formatting="true" :max="2050" :min="2000" />
<neon-range-slider v-model="templateSlider"
                   :decimals="2"
                   :max="200.0"
                   :step="0.5"
                   value-template="\${value}"
/>`;

const colorExamples = `<neon-range-slider v-model="primarySlider" color="primary" />
<neon-range-slider v-model="brandSlider" color="brand" />
<neon-range-slider v-model="warnSlider" color="warn" />`;

const displayExamples = `<neon-range-slider v-model="outputSlider" :output="false" />
<neon-range-slider v-model="legendSlider" :legend="false" />
<neon-range-slider v-model="tooltipSlider" :tooltip="false" />`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonRangeSlider')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="slider-examples">
    <neon-card>
      <neon-card-body>
        <p>
          The <strong>NeonRangeSlider</strong> is an input control for allowing users to select a discrete range of
          values. <strong>NeonRangeSlider</strong> supports the same color, formatting and display options available on
          <strong>NeonSlider</strong>.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Basic usage</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h3 class="neon-h6">Basic range slider</h3>
            <neon-range-slider id="basicSliderId" v-model="basicSlider" />
            <h3 class="neon-h6">With Min, max and step</h3>
            <neon-range-slider v-model="minMaxSlider" :max="100" :min="-100" :step="10" />
            <h3 class="neon-h6">Disabled</h3>
            <neon-range-slider v-model="disabledSlider" :disabled="true" />
          </neon-stack>
          <editor :model-value="coreExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Formatting options</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h3 class="neon-h6">Percentage</h3>
            <neon-range-slider v-model="percentageSlider" :percentage="true" />
            <h3 class="neon-h6">Decimal values</h3>
            <neon-range-slider v-model="decimalSlider" :decimals="2" />
            <h3 class="neon-h6">Formatting disabled (e.g. year)</h3>
            <neon-range-slider v-model="noFormattingSlider" :disable-formatting="true" :max="2050" :min="2000" />
            <h3 class="neon-h6">With template (e.g. currency)</h3>
            <neon-range-slider
              v-model="templateSlider"
              :decimals="2"
              :max="200.0"
              :step="0.5"
              value-template="${value}"
            />
          </neon-stack>
          <editor :model-value="formattingExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Range slider colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-range-slider v-model="primarySlider" :color="NeonInputColor.Primary" />
            <neon-range-slider v-model="brandSlider" :color="NeonInputColor.Brand" />
            <neon-range-slider v-model="warnSlider" :color="NeonInputColor.Warn" />
          </neon-stack>
          <editor :model-value="colorExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Display options</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h3 class="neon-h6">Output hidden</h3>
            <neon-range-slider v-model="outputSlider" :output="false" />
            <h3 class="neon-h6">Legend hidden</h3>
            <neon-range-slider v-model="legendSlider" :legend="false" />
            <h3 class="neon-h6">Tooltip hidden</h3>
            <neon-range-slider v-model="tooltipSlider" :tooltip="false" />
          </neon-stack>
          <editor :model-value="displayExamples" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
