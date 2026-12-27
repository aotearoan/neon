<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonButton,
  NeonButtonColor,
  NeonButtonSize,
  NeonCard,
  NeonCardBody,
  NeonInline,
  NeonLayoutSize,
  NeonLinearProgress,
  NeonLinearProgressColor,
  NeonSize,
  NeonStack,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Indicate deterministic progress to users');
const progressPercentage = ref(0.35);
const progressCounter = ref(12);
const progressNoOutput = ref(35);
const progressLabel = ref(22);
const progressCompletedIcon = ref(55);

const styleExamples = `<div>
  <neon-linear-progress :model-value="progressPercentage" />
  <neon-button size="s" label="Complete" @click="progressPercentage = 1.00" />
</div>
<div>
  <neon-linear-progress :model-value="progressCounter" :total="55" />
  <neon-button size="s" label="Complete" @click="progressCounter = 55" />
</div>
<div>
  <neon-linear-progress :model-value="progressNoOutput" :total="55" :output="false" />
  <neon-button size="s" label="Complete" @click="progressNoOutput = 55" />
</div>
<neon-linear-progress :model-value="progressLabel" label="Label goes here" :total="55" />
<neon-linear-progress :model-value="progressCompletedIcon" :total="55" completed-icon="check" color="success" />
<neon-linear-progress :model-value="progressLabel" label="Label goes here" :total="55" />`;

const sizeExamples = `<neon-linear-progress size="s" :model-value="progressPercentage" />
<neon-linear-progress :model-value="progressCounter" :total="55" />
<neon-linear-progress size="l" :model-value="progressNoOutput" :total="55" :output="false" />`;

const colorExamples = `<neon-linear-progress :model-value="progressPercentage" />
<neon-linear-progress color="info" :model-value="progressCounter" :total="55" />
<neon-linear-progress color="success" alternate-color="info" :model-value="progressNoOutput" :total="55" :output="false" />`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonLinearProgress')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          A component for displaying linear progress. The progress can be displayed as a percentage by default or as a
          counter (x / y).
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Linear progress styles</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Large">
            <h4 class="neon-h5">Percentage</h4>
            <neon-inline :gap="NeonLayoutSize.Large">
              <neon-linear-progress :model-value="progressPercentage" />
              <neon-button
                :color="NeonButtonColor.LowContrast"
                :size="NeonButtonSize.Small"
                label="Complete"
                @click="progressPercentage = 1.0"
              />
            </neon-inline>
            <h4 class="neon-h5">Counter</h4>
            <neon-inline :gap="NeonLayoutSize.Large">
              <neon-linear-progress :model-value="progressCounter" :total="55" />
              <neon-button
                :color="NeonButtonColor.LowContrast"
                :size="NeonButtonSize.Small"
                label="Complete"
                @click="progressCounter = 55"
              />
            </neon-inline>
            <h4 class="neon-h5">No output</h4>
            <neon-inline :gap="NeonLayoutSize.Large">
              <neon-linear-progress :model-value="progressNoOutput" :output="false" :total="55" />
              <neon-button
                :color="NeonButtonColor.LowContrast"
                :size="NeonButtonSize.Small"
                label="Complete"
                @click="progressNoOutput = 55"
              />
            </neon-inline>
            <h4 class="neon-h5">With label</h4>
            <neon-inline :gap="NeonLayoutSize.Large">
              <neon-linear-progress :model-value="progressLabel" :total="55" label="Label goes here" />
            </neon-inline>
            <h4 class="neon-h5">With completion icon</h4>
            <neon-inline :gap="NeonLayoutSize.Large">
              <neon-linear-progress
                :color="NeonLinearProgressColor.Success"
                :model-value="progressCompletedIcon"
                :total="55"
                completed-icon="check"
              />
            </neon-inline>
            <h4 class="neon-h5">With completed icon</h4>
            <neon-inline :gap="NeonLayoutSize.Large">
              <neon-linear-progress :model-value="progressLabel" :total="55" label="Label goes here" />
            </neon-inline>
          </neon-stack>
          <editor :model-value="styleExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Linear progress sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Large">
            <h4 class="neon-h5">Small</h4>
            <neon-inline :gap="NeonLayoutSize.Large">
              <neon-linear-progress :model-value="progressPercentage" :size="NeonSize.Small" />
            </neon-inline>
            <h4 class="neon-h5">Medium (default)</h4>
            <neon-inline :gap="NeonLayoutSize.Large">
              <neon-linear-progress :model-value="progressCounter" :total="55" />
            </neon-inline>
            <h4 class="neon-h5">Large</h4>
            <neon-inline :gap="NeonLayoutSize.Large">
              <neon-linear-progress
                :model-value="progressNoOutput"
                :output="false"
                :size="NeonSize.Large"
                :total="55"
              />
            </neon-inline>
          </neon-stack>
          <editor :model-value="sizeExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Linear progress colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Large">
            <h4 class="neon-h5">Default (primary)</h4>
            <neon-inline :gap="NeonLayoutSize.Large">
              <neon-linear-progress :model-value="progressPercentage" />
            </neon-inline>
            <h4 class="neon-h5">Color override</h4>
            <neon-inline :gap="NeonLayoutSize.Large">
              <neon-linear-progress :color="NeonLinearProgressColor.Info" :model-value="progressCounter" :total="55" />
            </neon-inline>
            <h4 class="neon-h5">Gradient</h4>
            <neon-inline :gap="NeonLayoutSize.Large">
              <neon-linear-progress
                :alternate-color="NeonLinearProgressColor.Info"
                :color="NeonLinearProgressColor.Success"
                :model-value="progressNoOutput"
                :output="false"
                :total="55"
              />
            </neon-inline>
          </neon-stack>
          <editor :model-value="colorExamples" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
