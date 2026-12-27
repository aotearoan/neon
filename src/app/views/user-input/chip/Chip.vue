<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import {
  NeonCard,
  NeonCardBody,
  NeonChip,
  NeonChipAction,
  NeonChipColor,
  NeonChipSize,
  NeonLayoutSize,
  NeonStack,
} from '@/neon';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Removable chips for tagging and inputs');

const click = () => console.log('clicked!');
const remove = () => console.log('removed!');

const chipSizes = `<neon-chip label="XX Small" size="xxs" />
<neon-chip label="Extra Small" size="xs" />
<neon-chip label="Small" size="s" />
<neon-chip label="Medium" size="m" />
<neon-chip label="Large" size="l" />`;

const chipColors = `<neon-chip label="High Contrast" color="high-contrast" />
<neon-chip label="Brand" color="brand" />
<neon-chip label="Info" color="info" />
<neon-chip label="Success" color="success" />
<neon-chip label="Warning" color="warn" />
<neon-chip label="Error" color="error" />`;

const chipActions = `<neon-chip label="Clickable" color="info" @click="click" />
<neon-chip action="remove" label="Removable" color="info" @close="remove" />
<neon-chip :disabled="true" action="remove" label="Disabled" color="info" />`;

const chipIcons = `<neon-chip icon="moon" label="With icon" />`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonChip')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            <strong>NeonChip</strong> is a clickable or removable chip which can be used as a tag or to indicate
            selected values in filters and other more complex inputs (e.g. search / multiselect). Clicking the chip
            results in a callback and in the case it is removable, also removal of the chip. Chips are designed to fit
            inside inputs for creating more complex input components.
          </p>
          <p>
            Chips are navigable via tab (tabindex). When focussed, use space, return or enter to click on clickable tabs
            and, in the case of removable tabs, use backspace and delete to remove a tab. Escape will blur a focussed
            tab.
          </p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Chip sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-chip :size="NeonChipSize.ExtraExtraSmall" label="XX Small" />
            <neon-chip :size="NeonChipSize.ExtraSmall" label="Extra Small" />
            <neon-chip :size="NeonChipSize.Small" label="Small" />
            <neon-chip :size="NeonChipSize.Medium" label="Medium" />
            <neon-chip :size="NeonChipSize.Large" label="Large" />
          </neon-stack>
          <editor :model-value="chipSizes" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Chip colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-chip :color="NeonChipColor.LowContrast" label="Low Contrast" />
            <neon-chip :color="NeonChipColor.HighContrast" label="High Contrast" />
            <neon-chip :color="NeonChipColor.Brand" label="Brand" />
            <neon-chip :color="NeonChipColor.Info" label="Info" />
            <neon-chip :color="NeonChipColor.Success" label="Success" />
            <neon-chip :color="NeonChipColor.Warn" label="Warning" />
            <neon-chip :color="NeonChipColor.Error" label="Error" />
          </neon-stack>
          <editor :model-value="chipColors" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Chip actions</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-chip :color="NeonChipColor.Info" label="Clickable" @click="click" />
            <neon-chip :action="NeonChipAction.Remove" :color="NeonChipColor.Info" label="Removable" @close="remove" />
            <neon-chip :action="NeonChipAction.Remove" :color="NeonChipColor.Info" :disabled="true" label="Disabled" />
          </neon-stack>
          <editor :model-value="chipActions" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Chip with icon</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-chip icon="moon" label="With icon" />
          </neon-stack>
          <editor :model-value="chipIcons" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
