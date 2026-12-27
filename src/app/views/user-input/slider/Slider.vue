<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonInputColor, NeonLayoutSize, NeonSlider, NeonStack } from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('HTML single value slider input');

const basicSlider = ref(50);
const minMaxSlider = ref(0);
const outputSlider = ref(50);
const legendSlider = ref(50);
const tooltipSlider = ref(50);
const percentageSlider = ref(0.42);
const decimalSlider = ref(50.0);
const noFormattingSlider = ref(2020);
const templateSlider = ref(100.0);
const disabledSlider = ref(50);
const primarySlider = ref(50);
const brandSlider = ref(50);
const warnSlider = ref(50);

const coreExamples = `<neon-slider id="basicSliderId" v-model="basicSlider" />
<neon-slider v-model="minMaxSlider" :max="100" :min="-100" :step="10" />
<neon-slider v-model="disabledSlider" :disabled="true" />`;

const formattingExamples = `<neon-slider v-model="percentageSlider" :percentage="true" />
<neon-slider v-model="decimalSlider" :decimals="2" />
<neon-slider v-model="noFormattingSlider" :disable-formatting="true" :max="2050" :min="2000" />
<neon-slider v-model="templateSlider" :decimals="2" :max="200.0" :step="0.5" value-template="\${value}" />`;

const colorExamples = `<neon-slider v-model="primarySlider" color="primary" />
<neon-slider v-model="brandSlider" color="brand" />
<neon-slider v-model="warnSlider" color="warn" />`;

const displayExamples = `<neon-slider v-model="outputSlider" :output="false" />
<neon-slider v-model="legendSlider" :legend="false" />
<neon-slider v-model="tooltipSlider" :tooltip="false" />`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonSlider')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="slider-examples">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            The <strong>NeonSlider</strong> component is the equivalent of an
            <strong>&lt;input type="range" /&gt;</strong>. In addition to this, there is support for automatic
            formatting the min, max and selected value plus options for percentage formatting and providing custom
            templates, e.g. currency formatting.
          </p>
          <p><strong>NeonSlider</strong> also supports all relevant properties found on an HTML &lt;input&gt;.</p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Basic usage</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h3 class="neon-h6">Basic slider</h3>
            <neon-slider id="basicSliderId" v-model="basicSlider" />
            <h3 class="neon-h6">With Min, max and step</h3>
            <neon-slider v-model="minMaxSlider" :max="100" :min="-100" :step="10" />
            <h3 class="neon-h6">Disabled</h3>
            <neon-slider v-model="disabledSlider" :disabled="true" />
          </neon-stack>
          <editor :model-value="coreExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Formatting options</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h3 class="neon-h6">Percentage</h3>
            <neon-slider v-model="percentageSlider" :percentage="true" />
            <h3 class="neon-h6">Decimal values</h3>
            <neon-slider v-model="decimalSlider" :decimals="2" />
            <h3 class="neon-h6">Formatting disabled (e.g. year)</h3>
            <neon-slider v-model="noFormattingSlider" :disable-formatting="true" :max="2050" :min="2000" />
            <h3 class="neon-h6">With template (e.g. currency)</h3>
            <neon-slider v-model="templateSlider" :decimals="2" :max="200.0" :step="0.5" value-template="${value}" />
          </neon-stack>
          <editor :model-value="formattingExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Slider colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-slider v-model="primarySlider" :color="NeonInputColor.Primary" />
            <neon-slider v-model="brandSlider" :color="NeonInputColor.Brand" />
            <neon-slider v-model="warnSlider" :color="NeonInputColor.Warn" />
          </neon-stack>
          <editor :model-value="colorExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Display options</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <h3 class="neon-h6">Output hidden</h3>
            <neon-slider v-model="outputSlider" :output="false" />
            <h3 class="neon-h6">Legend hidden</h3>
            <neon-slider v-model="legendSlider" :legend="false" />
            <h3 class="neon-h6">Tooltip hidden</h3>
            <neon-slider v-model="tooltipSlider" :tooltip="false" />
          </neon-stack>
          <editor :model-value="displayExamples" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.slider-examples {
  .example__output {
    max-width: 400rem;
  }
}
</style>
