<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonButton,
  NeonButtonColor,
  NeonButtonSize,
  NeonCard,
  NeonCardBody,
  NeonField,
  NeonFieldGroup,
  NeonInput,
  NeonInputColor,
  NeonInputIndicator,
  NeonInputIndicatorStyle,
  NeonInputType,
  NeonLayoutSize,
  NeonSelect,
  NeonSize,
  NeonStack,
} from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Compose richer input components');

const indexFilter = ref('');
const currency = ref('NZD');
const currencies = ref([
  {
    key: 'CAD',
    label: 'CAD',
    separatorBefore: true,
  },
  {
    key: 'EUR',
    label: 'EUR',
    separatorBefore: true,
  },
  {
    key: 'NZD',
    label: 'NZD',
    separatorBefore: true,
  },
  {
    key: 'PLN',
    label: 'PLN',
    separatorBefore: true,
  },
  {
    key: 'USD',
    label: 'USD',
    separatorBefore: true,
  },
]);

const inputIndicatorInternalExamples = `<neon-field-group>
  <neon-input-indicator label="Salary" size="s"/>
  <neon-input v-model="indexFilter" color="primary" placeholder="Enter amount" size="s" type="text"/>
  <neon-input-indicator label="USD" size="s"/>
</neon-field-group>
<neon-field-group>
  <neon-input v-model="indexFilter" color="primary" placeholder="Enter rate" type="text"/>
  <neon-input-indicator label="%"/>
</neon-field-group>
<neon-field for="largeField" label="Large field">
  <neon-field-group>
    <neon-input-indicator for="largeField" label="USD" size="l"/>
    <neon-input id="largeField" v-model="indexFilter" placeholder="Enter amount" size="l" type="text"/>
  </neon-field-group>
</neon-field>
<neon-field for="largeDisabledField" label="Disabled field">
  <neon-field-group :disabled="true">
    <neon-input-indicator for="largeDisabledField" label="USD" size="l" :disabled="true"/>
    <neon-input
      id="largeDisabledField"
      v-model="indexFilter"
      placeholder="Enter amount"
      size="l"
      type="text"
      :disabled="true"
    />
  </neon-field-group>
</neon-field>`;

const inputIndicatorExternalExamples = `<neon-field-group indicator-style="external">
  <neon-input-indicator label="Salary" size="s"/>
  <neon-input v-model="indexFilter" color="primary" placeholder="Enter amount" size="s" type="text"/>
  <neon-select v-model="currency" :options="currencies" color="primary" placeholder="Currency" size="s"/>
</neon-field-group>
<neon-field-group indicator-style="external">
  <neon-input v-model="indexFilter" color="primary" placeholder="Enter rate" type="text"/>
  <neon-input-indicator label="%"/>
</neon-field-group>
<neon-field-group indicator-style="external">
  <neon-input-indicator label="$" size="l"/>
  <neon-input v-model="indexFilter" placeholder="Enter amount" size="l" type="text"/>
  <neon-button color="low-contrast" label="Submit" size="l"/>
</neon-field-group>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonFieldGroup')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel" class="field-group-examples">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            The <strong>NeonFieldGroup</strong> component can be used to combine inputs, button and input indicators
            into a single control.
          </p>
          <p>
            This is useful for providing a richer interface and also giving hints to the users about the input fields
            they need to complete.
          </p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Field Group internal style examples</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-field-group>
              <neon-input-indicator :size="NeonSize.Small" label="Salary" />
              <neon-input
                v-model="indexFilter"
                :color="NeonInputColor.Primary"
                :size="NeonSize.Small"
                :type="NeonInputType.Text"
                placeholder="Enter amount"
              />
              <neon-input-indicator :size="NeonSize.Small" label="USD" />
            </neon-field-group>
            <neon-field-group>
              <neon-input
                v-model="indexFilter"
                :color="NeonInputColor.Primary"
                :type="NeonInputType.Text"
                placeholder="Enter rate"
              />
              <neon-input-indicator label="%" />
            </neon-field-group>
            <neon-field for="largeField" label="Large field">
              <neon-field-group>
                <neon-input-indicator :size="NeonSize.Large" for="largeField" label="USD" />
                <neon-input
                  id="largeField"
                  v-model="indexFilter"
                  :size="NeonSize.Large"
                  :type="NeonInputType.Text"
                  placeholder="Enter amount"
                />
              </neon-field-group>
            </neon-field>
            <neon-field for="largeDisabledField" label="Disabled field">
              <neon-field-group :disabled="true">
                <neon-input-indicator :disabled="true" :size="NeonSize.Large" for="largeDisabledField" label="USD" />
                <neon-input
                  id="largeDisabledField"
                  v-model="indexFilter"
                  :disabled="true"
                  :size="NeonSize.Large"
                  :type="NeonInputType.Text"
                  placeholder="Enter amount"
                />
              </neon-field-group>
            </neon-field>
          </neon-stack>
          <editor :model-value="inputIndicatorInternalExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Field Group external style examples</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-field-group :indicator-style="NeonInputIndicatorStyle.External">
              <neon-input-indicator :size="NeonSize.Small" label="Salary" />
              <neon-input
                v-model="indexFilter"
                :color="NeonInputColor.Primary"
                :size="NeonSize.Small"
                :type="NeonInputType.Text"
                placeholder="Enter amount"
              />
              <neon-select
                v-model="currency"
                :color="NeonInputColor.Primary"
                :options="currencies"
                :size="NeonSize.Small"
                placeholder="Currency"
              />
            </neon-field-group>
            <neon-field-group :indicator-style="NeonInputIndicatorStyle.External">
              <neon-input
                v-model="indexFilter"
                :color="NeonInputColor.Primary"
                :type="NeonInputType.Text"
                placeholder="Enter rate"
              />
              <neon-input-indicator label="%" />
            </neon-field-group>
            <neon-field-group :indicator-style="NeonInputIndicatorStyle.External">
              <neon-input-indicator :size="NeonSize.Large" label="$" />
              <neon-input
                v-model="indexFilter"
                :size="NeonSize.Large"
                :type="NeonInputType.Text"
                placeholder="Enter amount"
              />
              <neon-button :color="NeonButtonColor.LowContrast" :size="NeonButtonSize.Large" label="Submit" />
            </neon-field-group>
          </neon-stack>
          <editor :model-value="inputIndicatorExternalExamples" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.field-group-examples {
  .neon-field-group {
    max-width: 500rem;
  }
}
</style>
