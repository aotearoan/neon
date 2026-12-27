<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonHorizontalPosition,
  NeonInline,
  NeonLabel,
  NeonLabelColor,
  NeonLabelSize,
  NeonLayoutSize,
  NeonStack,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Tag or emphasize content with labels');

const sizesTemplate = `<neon-label size="xxs" label="XX Small" />
<neon-label size="xs" label="Extra small" />
<neon-label size="s" label="Small" />
<neon-label size="m" label="Medium" />
<neon-label size="l" label="Large" />`;

const colorsTemplate = `<neon-label label="Default" />
<neon-label color="brand" label="Brand" />
<neon-label color="primary" label="Primary" />
<neon-label color="info" label="Info" />`;

const gradientsTemplate = `<neon-label alternate-color="warn" color="error" label="Primary" />
<neon-label alternate-color="success" color="info" label="Success" />
<neon-label alternate-color="primary" color="brand" label="Covfefe" />
<neon-label alternate-color="brand" color="primary" label="Hamberders" />`;

const withIconsTemplate = `<neon-label icon="check" size="xs" color="warn" label="Extra small" />
<neon-label icon="check" color="error" label="Small" />
<neon-label icon="lock" icon-position="right" color="high-contrast" label="Icon right" />`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonLabel')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          Use <strong>NeonLabel</strong> to emphasize content in the UI. Labels can be text only, icon only or contain
          both text and icons.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Label sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-label :size="NeonLabelSize.ExtraExtraSmall" label="XX Small" />
            <neon-label :size="NeonLabelSize.ExtraSmall" label="Extra small" />
            <neon-label :size="NeonLabelSize.Small" label="Small" />
            <neon-label :size="NeonLabelSize.Medium" label="Medium" />
            <neon-label :size="NeonLabelSize.Large" label="Large" />
          </neon-inline>
          <editor :model-value="sizesTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Label colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-label label="Default" />
            <neon-label :color="NeonLabelColor.Brand" label="Brand" />
            <neon-label :color="NeonLabelColor.Primary" label="Primary" />
            <neon-label :color="NeonLabelColor.Info" label="Info" />
          </neon-inline>
          <editor :model-value="colorsTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Gradient labels</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-label :color="NeonLabelColor.Error" alternate-:color="NeonLabelColor.Warn" label="Primary" />
            <neon-label :color="NeonLabelColor.Info" alternate-:color="NeonLabelColor.Success" label="Success" />
            <neon-label :color="NeonLabelColor.Brand" alternate-:color="NeonLabelColor.Primary" label="Covfefe" />
            <neon-label :color="NeonLabelColor.Primary" alternate-:color="NeonLabelColor.Brand" label="Hamberders" />
          </neon-inline>
          <editor :model-value="gradientsTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Labels with icons</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-label
              :color="NeonLabelColor.Warn"
              :size="NeonLabelSize.ExtraSmall"
              icon="check"
              label="Extra small"
            />
            <neon-label :color="NeonLabelColor.Error" icon="check" label="Small" />
            <neon-label
              :color="NeonLabelColor.HighContrast"
              :icon-position="NeonHorizontalPosition.Right"
              icon="lock"
              label="Icon right"
            />
          </neon-inline>
          <editor :model-value="withIconsTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
