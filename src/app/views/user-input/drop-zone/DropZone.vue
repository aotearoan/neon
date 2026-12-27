<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonDropZone, NeonInline, NeonLayoutSize, NeonStack } from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('A target for uploading files');

const dropZoneExamples = `<neon-drop-zone>
  <span>Drop files here to upload</span>
</neon-drop-zone>
<neon-drop-zone :circular="true" :disabled="false">
  <span>Circular drop zone</span>
</neon-drop-zone>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonDropZone')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          The <strong>NeonDropZone</strong> component allows users to drag and drop multiple files for upload. The
          dropzone can either be circular or square amd there is a slot to present any text/image inside the drop zone.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Drop zone example</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large" class="drop-zone-examples">
            <neon-drop-zone>
              <span>Drop files here to upload</span>
            </neon-drop-zone>
            <neon-drop-zone :circular="true" :disabled="false">
              <span>Circular drop zone</span>
            </neon-drop-zone>
          </neon-inline>
          <editor :model-value="dropZoneExamples" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
@use '../../../../sass/includes/responsive';

.drop-zone-examples {
  margin-bottom: var(--neon-space-16);

  .neon-drop-zone {
    align-items: center;
    justify-content: center;
    width: 250rem;
    height: 250rem;

    h4 {
      line-height: var(--neon-line-height-one);
      margin: 0;
    }
  }

  .neon-drop-zone--circular {
    width: 250rem;
    height: 250rem;
    margin-left: var(--neon-space-32);

    @include responsive.responsive(tablet) {
      margin-left: 0;
      margin-top: var(--neon-space-16);
    }
  }
}
</style>
