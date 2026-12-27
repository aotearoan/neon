<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonExpansionIndicator,
  NeonIconColor,
  NeonInline,
  NeonLayoutSize,
  NeonStack,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Indicate expanded / collapsed');

const template = `<neon-expansion-indicator :expanded="false" />
<neon-expansion-indicator :expanded="true" />
<neon-expansion-indicator :expanded="false" color="primary" />
<div class="example-inverse-bg">
  <neon-expansion-indicator :expanded="false" color="inverse" />
</div>
<neon-expansion-indicator :disabled="true" />`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonExpansionIndicator')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          The <strong>NeonExpansionIndicator</strong> is a small animated chevron which is used by other components to
          indicate the expansion of a container. It's unlikely that it would be used on it's own but rather as part of
          creating a more complex expandable component.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3>">Examples</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-expansion-indicator :expanded="false" />
            <neon-expansion-indicator :expanded="true" />
            <neon-expansion-indicator :color="NeonIconColor.Primary" :expanded="false" />
            <div class="example-inverse-bg">
              <neon-expansion-indicator :color="NeonIconColor.Inverse" :expanded="false" />
            </div>
            <neon-expansion-indicator :disabled="true" />
          </neon-inline>
          <editor :model-value="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
