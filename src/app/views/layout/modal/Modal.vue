<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import {
  NeonButton,
  NeonButtonColor,
  NeonButtonStyle,
  NeonCard,
  NeonCardBody,
  NeonCardFooter,
  NeonCardHeader,
  NeonInline,
  NeonLayoutSize,
  NeonModal,
  NeonSize,
  NeonStack,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Display modal content over the page');

const open = ref(false);
const toggleOpen = (newOpen: boolean) => {
  open.value = newOpen;
};

const template = `<neon-button label="Open modal" @click="toggleOpen(true)"></neon-button>
  <neon-modal :open="open" @close="toggleOpen(false)">
    <neon-card size="m">
      <neon-card-header>
        <h3>Modal title</h3>
      </neon-card-header>
      <neon-card-body>
        <h6>Modal content goes here</h6>
        <p>
          Bacon ipsum dolor amet venison pig ball tip salami pork chop, drumstick tenderloin sirloin pork loin.
          Shoulder ham venison pork leberkas. Shankle pork loin pork belly turducken rump landjaeger pastrami
          tongue leberkas picanha t-bone alcatra fatback meatball. T-bone tenderloin landjaeger beef pork chop.
          Picanha ham hock t-bone, tenderloin flank frankfurter pig filet mignon bacon chuck.
        </p>
      </neon-card-body>
      <neon-card-footer>
        <neon-button label="Cancel" button-style="text" @click="toggleOpen(false)" />
        <neon-button label="Accept" color="primary" @click="toggleOpen(false)" />
      </neon-card-footer>
    </neon-card>
  </neon-modal>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonModal')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          A modal dialog component. This will be rendered above the content of the main window and can either be
          dismissed by the user or configured to require user interaction before dismissal.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Modal example</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Large">
            <neon-button
              :color="NeonButtonColor.LowContrast"
              label="Open modal"
              @click="toggleOpen(true)"
            ></neon-button>
            <neon-modal :open="open" @close="toggleOpen(false)">
              <neon-card :size="NeonSize.Medium">
                <neon-card-header>
                  <h3>Modal title</h3>
                </neon-card-header>
                <neon-card-body>
                  <h6>Modal content goes here</h6>
                  <p>
                    Bacon ipsum dolor amet venison pig ball tip salami pork chop, drumstick tenderloin sirloin pork
                    loin. Shoulder ham venison pork leberkas. Shankle pork loin pork belly turducken rump landjaeger
                    pastrami tongue leberkas picanha t-bone alcatra fatback meatball. T-bone tenderloin landjaeger beef
                    pork chop. Picanha ham hock t-bone, tenderloin flank frankfurter pig filet mignon bacon chuck.
                  </p>
                </neon-card-body>
                <neon-card-footer>
                  <neon-button
                    :button-style="NeonButtonStyle.Text"
                    :color="NeonButtonColor.LowContrast"
                    label="Cancel"
                    @click="toggleOpen(false)"
                  />
                  <neon-button :color="NeonButtonColor.Primary" label="Accept" @click="toggleOpen(false)" />
                </neon-card-footer>
              </neon-card>
            </neon-modal>
          </neon-inline>
          <editor :model-value="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
