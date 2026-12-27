<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonInput,
  NeonInputColor,
  NeonInputMode,
  NeonInputType,
  NeonLayoutSize,
  NeonSize,
  NeonStack,
  NeonState,
} from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('HTML input and textarea component');

const small = ref('');
const medium = ref('');
const large = ref('');
const extraLarge = ref('');
const ready = ref('');
const loading = ref('');
const success = ref('');
const error = ref('');
const brand = ref('');
const primary = ref('');
const info = ref('');
const disabled = ref('');
const textArea = ref('');
const textAreaDisabled = ref('');
const inputmodeText = ref('');
const inputmodeEmail = ref('');

const inputSizeExamples = `<neon-input v-model="small"
  placeholder="Type here"
  size="s"
  type="text"
/>
<neon-input v-model="medium"
  placeholder="Type here"
  size="m"
  type="text"
/>
<neon-input v-model="large"
  placeholder="Type here"
  size="l"
  type="text"
/>
<neon-input v-model="extra large"
  placeholder="Type here"
  size="xl"
  type="text"
/>`;

const inputModeExamples = `<neon-input v-model="inputmodeText" placeholder="Default mode" />
<neon-input v-model="inputmodeEmail" placeholder="Email mode" inputmode="email" type="email" />`;

const inputStateExamples = `<neon-input v-model="ready"
  placeholder="Type here"
  size="l" state="ready"
  type="text"
/>
<neon-input v-model="loading"
  placeholder="Type here"
  size="l"
  state="loading"
  type="text"
/>
<neon-input v-model="success"
  placeholder="Type here"
  size="l"
  state="success"
  type="text"
/>
<neon-input v-model="error"
  placeholder="Type here"
  size="l"
  state="error"
  type="text"
/>`;

const inputColorExamples = `<neon-input v-model="brand"
  color="brand"
  placeholder="Type here"
  type="text"
/>
<neon-input v-model="primary"
  color="primary"
  placeholder="Type here"
  type="text"
/>
<neon-input v-model="info"
  color="info"
  placeholder="Type here"
  type="text"
/>
<neon-input v-model="disabled"
  disabled="disabled"
  placeholder="Type here"
  type="text"
/>`;

const textareaExamples = `<neon-input v-model="textArea"
  :maxlength="100"
  :rows="5"
  placeholder="Type here"
  type="text"
/>
<neon-input v-model="textAreaDisabled"
  :maxlength="100"
  :rows="5"
  disabled="disabled"
  placeholder="Type here"
  type="text"
/>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonInput')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          The <strong>NeonInput</strong> component covers the basic input types: <strong>email</strong>,
          <strong>number</strong> <strong>tel</strong>, <strong>text</strong> & <strong>url</strong> as well as
          <strong>textarea</strong>. There are custom components defined for the other input types.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Input sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-input v-model="small" :size="NeonSize.Small" :type="NeonInputType.Text" placeholder="Type here" />
            <neon-input v-model="medium" :size="NeonSize.Medium" :type="NeonInputType.Text" placeholder="Type here" />
            <neon-input v-model="large" :size="NeonSize.Large" :type="NeonInputType.Text" placeholder="Type here" />
            <neon-input
              v-model="extraLarge"
              :size="NeonSize.ExtraLarge"
              :type="NeonInputType.Text"
              placeholder="Type here"
            />
          </neon-stack>
          <editor :model-value="inputSizeExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Input colors</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-input
              v-model="brand"
              :color="NeonInputColor.Brand"
              :type="NeonInputType.Text"
              placeholder="Type here"
            />
            <neon-input
              v-model="primary"
              :color="NeonInputColor.Primary"
              :type="NeonInputType.Text"
              placeholder="Type here"
            />
            <neon-input
              v-model="info"
              :color="NeonInputColor.Info"
              :type="NeonInputType.Text"
              placeholder="Type here"
            />
            <neon-input v-model="disabled" :disabled="true" :type="NeonInputType.Text" placeholder="Type here" />
          </neon-stack>
          <editor :model-value="inputColorExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Input mode</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-input v-model="inputmodeText" placeholder="Default mode" />
            <neon-input
              v-model="inputmodeEmail"
              :inputmode="NeonInputMode.Email"
              :type="NeonInputType.Email"
              placeholder="Email mode"
            />
          </neon-stack>
          <editor :model-value="inputModeExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Input states</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-input
              v-model="ready"
              :size="NeonSize.Large"
              :state="NeonState.Ready"
              :type="NeonInputType.Text"
              placeholder="Type here"
            />
            <neon-input
              v-model="loading"
              :size="NeonSize.Large"
              :state="NeonState.Loading"
              :type="NeonInputType.Text"
              placeholder="Type here"
            />
            <neon-input
              v-model="success"
              :size="NeonSize.Large"
              :state="NeonState.Success"
              :type="NeonInputType.Text"
              placeholder="Type here"
            />
            <neon-input
              v-model="error"
              :size="NeonSize.Large"
              :state="NeonState.Error"
              :type="NeonInputType.Text"
              placeholder="Type here"
            />
          </neon-stack>
          <editor :model-value="inputStateExamples" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Textarea examples</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-input
              v-model="textArea"
              :maxlength="100"
              :rows="5"
              :type="NeonInputType.Text"
              placeholder="Type here"
            />
            <neon-input
              v-model="textAreaDisabled"
              :disabled="true"
              :maxlength="100"
              :rows="5"
              :type="NeonInputType.Text"
              placeholder="Type here"
            />
          </neon-stack>
          <editor :model-value="textareaExamples" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
