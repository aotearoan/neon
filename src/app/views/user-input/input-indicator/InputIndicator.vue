<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonFieldGroup,
  NeonInput,
  NeonInputIndicator,
  NeonInputIndicatorStyle,
  NeonInputType,
  NeonLayoutSize,
  NeonSize,
  NeonStack,
} from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Indicate read only information about an input');

const field1 = ref('');
const field2 = ref('');
const field3 = ref('');

const internalInputIndicatorExamples = `<neon-field-group>
  <neon-input v-model="field1" placeholder="Rate" size="s" type="text" />
  <neon-input-indicator label="%" size="s" />
</neon-field-group>
<neon-field-group>
  <neon-input-indicator aria-label="Username" for="userField" icon="single-neutral" />
  <neon-input id="userField" v-model="field2" placeholder="Username" type="text" />
</neon-field-group>
<neon-field-group>
  <neon-input-indicator icon="envelope" size="l" />
  <neon-input v-model="field3" placeholder="Username" size="l" type="text" />
  <neon-input-indicator label="@aol.com" size="l" />
</neon-field-group>`;

const externalInputIndicatorExamples = `<neon-field-group indicator-style="external">
  <neon-input v-model="field1" placeholder="Rate" size="s" type="text"/>
  <neon-input-indicator label="%" size="s"/>
</neon-field-group>
<neon-field-group indicator-style="external">
  <neon-input-indicator aria-label="Username" for="userField" icon="single-neutral"/>
  <neon-input id="userField" v-model="field2" placeholder="Username" type="text"/>
</neon-field-group>
<neon-field-group indicator-style="external">
  <neon-input-indicator icon="envelope" size="l"/>
  <neon-input v-model="field3" placeholder="Username" size="l" type="text"/>
  <neon-input-indicator label="@aol.com" size="l"/>
</neon-field-group>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonInputIndicator')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            The <strong>NeonInputIndicator</strong> component can be used to display non selectable information with
            input fields. This may be text or an icon denoting what the input is for, i.e. acting as a label. Or it may
            indicate the accepted units e.g. a unit of measure, currency code, % or $.
          </p>
          <p>
            Use <strong>NeonInputIndicator</strong> in combination with <strong>NeonFieldGroup</strong> to combine
            inputs, buttons and input indicators in any order.
          </p>
          <p>An input indicator is an HTML <em>label</em> so attributes like, e.g. <em>for</em> are accepted.</p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Internal input indicator examples</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-field-group>
              <neon-input v-model="field1" :size="NeonSize.Small" :type="NeonInputType.Text" placeholder="Rate" />
              <neon-input-indicator :size="NeonSize.Small" label="%" />
            </neon-field-group>
            <neon-field-group>
              <neon-input-indicator aria-label="Username" for="userField" icon="user" />
              <neon-input id="userField" v-model="field2" :type="NeonInputType.Text" placeholder="Username" />
            </neon-field-group>
            <neon-field-group>
              <neon-input-indicator :size="NeonSize.Large" icon="envelope" />
              <neon-input v-model="field3" :size="NeonSize.Large" :type="NeonInputType.Text" placeholder="Username" />
              <neon-input-indicator :size="NeonSize.Large" label="@aol.com" />
            </neon-field-group>
          </neon-stack>
          <editor :model-value="internalInputIndicatorExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">External input indicator examples</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-field-group :indicator-style="NeonInputIndicatorStyle.External">
              <neon-input v-model="field1" :size="NeonSize.Small" :type="NeonInputType.Text" placeholder="Rate" />
              <neon-input-indicator :size="NeonSize.Small" label="%" />
            </neon-field-group>
            <neon-field-group :indicator-style="NeonInputIndicatorStyle.External">
              <neon-input-indicator aria-label="Username" for="userField" icon="user" />
              <neon-input id="userField" v-model="field2" :type="NeonInputType.Text" placeholder="Username" />
            </neon-field-group>
            <neon-field-group :indicator-style="NeonInputIndicatorStyle.External">
              <neon-input-indicator :size="NeonSize.Large" icon="envelope" />
              <neon-input v-model="field3" :size="NeonSize.Large" :type="NeonInputType.Text" placeholder="Username" />
              <neon-input-indicator :size="NeonSize.Large" label="@aol.com" />
            </neon-field-group>
          </neon-stack>
          <editor :model-value="externalInputIndicatorExamples" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
