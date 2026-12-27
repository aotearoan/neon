<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonHorizontalPosition,
  NeonInputColor,
  NeonLayoutSize,
  NeonSize,
  NeonStack,
  NeonSwitch,
  NeonSwitchStyle,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Switch and toggle on or off');

const checked1 = ref(true);
const checked2 = ref(true);
const checked3 = ref(true);
const checked4 = ref(true);
const checked5 = ref(true);
const checked6 = ref(true);
const checked7 = ref(true);
const checked8 = ref(true);
const checked9 = ref(true);
const checked10 = ref(true);
const checked11 = ref(true);
const checked12 = ref(true);
const checked13 = ref(true);
const checked14 = ref(true);
const indeterminate = ref(true);

const setIndeterminate = () => {
  indeterminate.value = false;
};

const sizeTemplate = `<neon-switch v-model="checked1" label="Small" size="s" />
<neon-switch v-model="checked2" label="Medium" />
<neon-switch v-model="checked3" label="Large" size="l" />`;

const colorTemplate = `<neon-switch v-model="checked4" color="primary" label="Primary" size="m" />
<neon-switch v-model="checked5" color="info" label="Info" size="m" />`;

const labelTemplate = `<neon-switch v-model="checked6" color="primary" label="Right label" size="m" />
<neon-switch v-model="checked7" color="primary" label="Left label" label-position="left" size="m" />`;

const stateTemplate = '<neon-switch v-model="checked8" :disabled="true" color="primary" label="Disabled" size="m" />';

const checkboxTemplate = `<neon-switch v-model="checked9" label="Small checkbox" size="s" switch-style="checkbox" />
<neon-switch v-model="checked10" label="Medium checkbox" switch-style="checkbox" />
<neon-switch v-model="checked11" label="Large checkbox" size="l" switch-style="checkbox" />
<neon-switch v-model="checked12" label="Left label" label-position="left" switch-style="checkbox" />
<neon-switch
  v-model="checked13"
  :indeterminate="indeterminate"
  label="Indeterminate checkbox"
  switch-style="checkbox"
  @indeterminate-change="setIndeterminate()"
/>
<neon-switch v-model="checked14" :disabled="true" label="Disabled checkbox" switch-style="checkbox" />`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonSwitch')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          A Switch or Checkbox component used to indicate an on/off state. This is equivalent to a checkbox. The switch
          supports both <em>Switch</em> and <em>Checkbox</em> styles which can be used in different scenarios.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Switch sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <div>
            <neon-switch v-model="checked1" :size="NeonSize.Small" label="Small" />
            <neon-switch v-model="checked2" label="Medium" />
            <neon-switch v-model="checked3" :size="NeonSize.Large" label="Large" />
          </div>
          <editor :model-value="sizeTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Switch colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <div>
            <neon-switch v-model="checked4" :color="NeonInputColor.Primary" :size="NeonSize.Medium" label="Primary" />
            <neon-switch v-model="checked5" :color="NeonInputColor.Info" :size="NeonSize.Medium" label="Info" />
          </div>
          <editor :model-value="colorTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Label position</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <div>
            <neon-switch
              v-model="checked6"
              :color="NeonInputColor.Primary"
              :size="NeonSize.Medium"
              label="Right label"
            />
            <neon-switch
              v-model="checked7"
              :color="NeonInputColor.Primary"
              :label-position="NeonHorizontalPosition.Left"
              :size="NeonSize.Medium"
              label="Left label"
            />
          </div>
          <editor :model-value="labelTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Disabled switch</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <div>
            <neon-switch
              v-model="checked8"
              :color="NeonInputColor.Primary"
              :disabled="true"
              :size="NeonSize.Medium"
              label="Disabled"
            />
          </div>
          <editor :model-value="stateTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Checkbox style</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <div>
            <neon-switch
              v-model="checked9"
              :size="NeonSize.Small"
              :switch-style="NeonSwitchStyle.Checkbox"
              label="Small checkbox"
            />
            <neon-switch v-model="checked10" :switch-style="NeonSwitchStyle.Checkbox" label="Medium checkbox" />
            <neon-switch
              v-model="checked11"
              :size="NeonSize.Large"
              :switch-style="NeonSwitchStyle.Checkbox"
              label="Large checkbox"
            />
            <neon-switch
              v-model="checked12"
              :label-position="NeonHorizontalPosition.Left"
              :switch-style="NeonSwitchStyle.Checkbox"
              label="Left label"
            />
            <neon-switch
              v-model="checked13"
              :indeterminate="indeterminate"
              :switch-style="NeonSwitchStyle.Checkbox"
              label="Indeterminate checkbox"
              @indeterminate-change="setIndeterminate()"
            />
            <neon-switch
              v-model="checked14"
              :disabled="true"
              :switch-style="NeonSwitchStyle.Checkbox"
              label="Disabled checkbox"
            />
          </div>
          <editor :model-value="checkboxTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
