<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonInline,
  NeonInputColor,
  NeonLayoutSize,
  NeonNote,
  NeonNoteColor,
  NeonStack,
  NeonToggleChip,
  NeonToggleChipSize,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Chips for toggling state');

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
const checked13 = ref(false);
const checked14 = ref(true);
const checked15 = ref(false);
const checked16 = ref(false);
const checked17 = ref(false);

const sizeTemplate = `<neon-toggle-chip v-model="checked1" label="Extra Small" size="xs" />
<neon-toggle-chip v-model="checked2" label="Small" size="s" />
<neon-toggle-chip v-model="checked3" label="Medium" />
<neon-toggle-chip v-model="checked4" label="Large" size="l" />`;

const noCheckTemplate = `<neon-toggle-chip v-model="checked5" :show-check="false" label="Extra small" size="xs" />
<neon-toggle-chip v-model="checked6" :show-check="false" label="Small" size="s" />
<neon-toggle-chip v-model="checked7" :show-check="false" label="Medium" size="m" />
<neon-toggle-chip v-model="checked8" :show-check="false" label="Large" size="l" />`;

const colorTemplate = `<neon-toggle-chip v-model="checked9" color="brand" label="Brand" />
<neon-toggle-chip v-model="checked10" color="primary" label="Primary" />
<neon-toggle-chip v-model="checked11" color="info" label="Info" />
<neon-toggle-chip v-model="checked12" color="warn" label="Warning" />`;

const fewOptionsTemplate = `<neon-toggle-chip v-model="checked13" :show-check="false" label="Bacon" size="s" />
<neon-toggle-chip v-model="checked14" :show-check="false" label="Cheese" size="s" />
<neon-toggle-chip v-model="checked15" :show-check="false" label="Pineapple" size="s" />
<neon-toggle-chip v-model="checked16" :show-check="false" label="Mushrooms" size="s" />`;

const stateTemplate =
  '<neon-toggle-chip v-model="checked17" :disabled="true" color="primary" label="Disabled" size="m" />';

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonToggleChip')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          A Toggle chip component used to indicate an on/off state in form inputs. This is equivalent to a checkbox.
          This is a variation of a checkbox/switch which can be used as an on/off button to trigger an action or used in
          a group for filtering.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Toggle chip sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-toggle-chip v-model="checked1" :size="NeonToggleChipSize.ExtraSmall" label="Extra Small" />
            <neon-toggle-chip v-model="checked2" :size="NeonToggleChipSize.Small" label="Small" />
            <neon-toggle-chip v-model="checked3" label="Medium" />
            <neon-toggle-chip v-model="checked4" :size="NeonToggleChipSize.Large" label="Large" />
          </neon-stack>
          <editor :model-value="sizeTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Toggle chip with no check</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-toggle-chip
              v-model="checked5"
              :show-check="false"
              :size="NeonToggleChipSize.ExtraSmall"
              label="Extra small"
            />
            <neon-toggle-chip v-model="checked6" :show-check="false" :size="NeonToggleChipSize.Small" label="Small" />
            <neon-toggle-chip v-model="checked7" :show-check="false" :size="NeonToggleChipSize.Medium" label="Medium" />
            <neon-toggle-chip v-model="checked8" :show-check="false" :size="NeonToggleChipSize.Large" label="Large" />
          </neon-stack>
          <editor :model-value="noCheckTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Toggle chip colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-toggle-chip v-model="checked9" :color="NeonInputColor.Brand" label="Brand" />
            <neon-toggle-chip v-model="checked10" :color="NeonInputColor.Primary" label="Primary" />
            <neon-toggle-chip v-model="checked11" :color="NeonInputColor.Info" label="Info" />
            <neon-toggle-chip v-model="checked12" :color="NeonInputColor.Warn" label="Warning" />
          </neon-stack>
          <editor :model-value="colorTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Group toggle chips</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-note :color="NeonNoteColor.Info">
            <span
              ><strong>Note:</strong> Use toggle chips as an alternative to a multi-select with only a few options</span
            >
          </neon-note>
          <neon-inline :gap="NeonLayoutSize.Medium">
            <neon-toggle-chip v-model="checked13" :show-check="false" :size="NeonToggleChipSize.Small" label="Bacon" />
            <neon-toggle-chip v-model="checked14" :show-check="false" :size="NeonToggleChipSize.Small" label="Cheese" />
            <neon-toggle-chip
              v-model="checked15"
              :show-check="false"
              :size="NeonToggleChipSize.Small"
              label="Pineapple"
            />
            <neon-toggle-chip
              v-model="checked16"
              :show-check="false"
              :size="NeonToggleChipSize.Small"
              label="Mushrooms"
            />
          </neon-inline>
          <editor :model-value="fewOptionsTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Disabled toggle chip</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-toggle-chip
            v-model="checked17"
            :color="NeonInputColor.Primary"
            :disabled="true"
            :size="NeonToggleChipSize.Medium"
            label="Disabled"
          />
          <editor :model-value="stateTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
