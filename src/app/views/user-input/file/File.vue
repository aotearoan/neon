<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonFile, NeonInputColor, NeonLayoutSize, NeonStack } from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('HTML file upload input');

const files = ref([]);

const fileExamples = `<neon-file @update:modelValue="files = $event" label="Select file" />
<neon-file @update:modelValue="files = $event" color="brand" :multiple="true" label="Add files" icon="plus" />
<neon-file @update:modelValue="files = $event" :multiple="true" label="Add SVG files" />
<neon-file @update:modelValue="files = $event" :direct-upload="true" :multiple="true" label="Direct upload" />`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonFile')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          The <strong>NeonFile</strong> component is an alternative to <strong>&lt;input type="file" /&gt;</strong>. It
          displayed a button which opens the file dialog and allows the users to select files using the native
          interface. The selected file(s) are then displayed in a list where the user has the ability to remove these
          individually or all at once.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">File examples</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Medium">
            <neon-file label="Select file" @update:model-value="files = $event" />
            <neon-file
              :color="NeonInputColor.Brand"
              :multiple="true"
              icon="plus"
              label="Add files"
              @update:model-value="files = $event"
            />
            <neon-file
              :multiple="true"
              accept="image/svg+xml"
              label="Add SVG files"
              @update:model-value="files = $event"
            />
            <neon-file
              :direct-upload="true"
              :multiple="true"
              label="Direct upload"
              @update:model-value="files = $event"
            />
          </neon-stack>
          <editor :model-value="fileExamples" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
