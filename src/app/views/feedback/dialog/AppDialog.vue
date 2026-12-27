<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonButton, NeonButtonColor, NeonCard, NeonCardBody, NeonDialog, NeonLayoutSize, NeonStack } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Confirm user actions in a dialog window');

const open = ref(false);
const toggleOpen = (openValue: boolean) => {
  open.value = openValue;
};

const template = `<neon-dialog
  :open="open"
  cancel-label="Reject"
  confirm-label="Accept"
  color="success"
  title="Incoming requests"
  question="Are you sure you want to accept incoming requests?"
  @cancel="toggleOpen(false)"
  @confirm="toggleOpen(false)">
</neon-dialog>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonDialog')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          A dialog component for confirming simple actions. This will be rendered above the content of the main window
          and present just two options to the user, one to proceed with the action and the other to cancel it.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Dialog example</h2>
        <neon-stack :gap="NeonLayoutSize.Medium">
          <neon-button :color="NeonButtonColor.LowContrast" label="Open dialog" @click="toggleOpen(true)"></neon-button>
          <neon-dialog
            :color="NeonButtonColor.Success"
            :open="open"
            cancel-label="Reject"
            confirm-label="Accept"
            question="Are you sure you want to accept incoming requests?"
            title="Incoming requests"
            @cancel="toggleOpen(false)"
            @confirm="toggleOpen(false)"
          >
          </neon-dialog>
          <editor :model-value="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
