<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import {
  NeonButton,
  NeonButtonColor,
  NeonButtonType,
  NeonCard,
  NeonCardBody,
  NeonDrawer,
  NeonForm,
  NeonFormButtonPositionType,
  NeonInline,
  NeonInput,
  NeonLayoutSize,
  NeonPosition,
  NeonStack,
} from '@/neon';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Slide-out panel for content');

const openLeft = ref(false);
const onOpenLeft = (newOpenLeft: boolean) => {
  openLeft.value = newOpenLeft;
};
const openRight = ref(false);
const onOpenRight = (newOpenRight: boolean) => {
  openRight.value = newOpenRight;
};
const openTop = ref(false);
const onOpenTop = (newOpenTop: boolean) => {
  openTop.value = newOpenTop;
};
const openBottom = ref(false);
const onOpenBottom = (newOpenBottom: boolean) => {
  openBottom.value = newOpenBottom;
};
const openFormDrawer = ref(false);
const onOpenFormDrawer = (newOpenFormDrawer: boolean) => {
  openFormDrawer.value = newOpenFormDrawer;
};

const contents = `<h6>Drawer content goes here</h6>
<p>
  Bacon ipsum dolor amet venison pig ball tip salami pork chop, drumstick tenderloin sirloin pork loin.
  Shoulder ham venison pork leberkas. Shankle pork loin pork belly turducken rump landjaeger pastrami
  tongue leberkas picanha t-bone alcatra fatback meatball. T-bone tenderloin landjaeger beef pork chop.
  Picanha ham hock t-bone, tenderloin flank frankfurter pig filet mignon bacon chuck.
</p>
<p>
  Ribeye chicken t-bone burgdoggen kevin shank shankle. Turkey venison pastrami short loin shankle sausage
  prosciutto. Hamburger pancetta ribeye, ham ground round capicola shank beef. Flank shoulder strip steak
  rump venison short loin corned beef. Ground round turkey bresaola meatball pork loin, buffalo chuck pork
  ribeye kielbasa.
</p>`;

const template = `<!-- Left (CloseIcon - true) -->
<neon-button label="Open left" @click="onOpenLeft(true)"></neon-button>
<neon-drawer :open="openLeft" close-icon position="left" @close="onOpenLeft(false)">
  <div v-html="contents"></div>
</neon-drawer>

<!-- Right -->
<neon-button label="Open right" @click="onOpenRight(true)"></neon-button>
<neon-drawer :open="openRight" position="right" @close="onOpenRight(false)">
  <div v-html="contents"></div>
</neon-drawer>

<!-- Top (overlay = false) -->
<neon-button label="Open top" @click="onOpenTop(true)"></neon-button>
<neon-drawer :open="openTop" position="top" @close="onOpenTop(false)" :overlay="false">
  <div v-html="contents"></div>
</neon-drawer>

<!-- Bottom -->
<neon-button label="Open bottom" @click="onOpenBottom(true)"></neon-button>
<neon-drawer :dismissible="false" :open="openBottom" position="bottom">
  <div v-html="contents"></div>
  <br />
  <neon-button style="align-self: flex-end" label="Close" @click="onOpenBottom(false)" />
</neon-drawer>

<!-- Drawer with form - If you want to force the form to have the button on the bottom use "full-height" -->
<neon-button color="low-contrast" label="Open drawer with form" @click="onOpenFormDrawer(true)"></neon-button>
<neon-drawer :open="openFormDrawer" close-icon position="right" @close="onOpenFormDrawer(false)">
  <neon-form gap="m" button-position-type="sticky" full-height @submitted="onOpenFormDrawer(false)">
    <template #content>
      <neon-stack gap="m">
        <h6>Registration</h6>
        <neon-input placeholder="First name" />
        <neon-input placeholder="Last name" />
        <neon-input placeholder="Email" />
      </neon-stack>
    </template>
    <template #actions>
      <neon-inline gap="m">
        <neon-button color="low-contrast" label="Cancel" @click="onOpenFormDrawer(false)" />
        <neon-button button-type="submit" label="Save" />
      </neon-inline>
    </template>
  </neon-form>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonDrawer')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          A drawer is a slide out panel for representing data which may be secondary or not fit on the main screen.
          Examples are a responsive navigation menu, more details of a selected item on the page. Drawers can be opened
          from top, bottom, left or right and an overlay covers the screen to focus more attention on the drawer
          contents.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Drawer examples</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-inline :gap="NeonLayoutSize.Medium">
            <!-- Left (CloseIcon - true) -->
            <neon-button :color="NeonButtonColor.LowContrast" label="Open left" @click="onOpenLeft(true)"></neon-button>
            <neon-drawer :open="openLeft" :position="NeonPosition.Left" close-icon @close="onOpenLeft(false)">
              <div v-html="contents"></div>
            </neon-drawer>
            <!-- Right -->
            <neon-button
              :color="NeonButtonColor.LowContrast"
              label="Open right"
              @click="onOpenRight(true)"
            ></neon-button>
            <neon-drawer :open="openRight" :position="NeonPosition.Right" @close="onOpenRight(false)">
              <div v-html="contents"></div>
            </neon-drawer>
            <!-- Top (overlay = false) -->
            <neon-button :color="NeonButtonColor.LowContrast" label="Open top" @click="onOpenTop(true)"></neon-button>
            <neon-drawer :open="openTop" :overlay="false" :position="NeonPosition.Top" @close="onOpenTop(false)">
              <div v-html="contents"></div>
            </neon-drawer>
            <!-- Bottom -->
            <neon-button
              :color="NeonButtonColor.LowContrast"
              label="Open bottom"
              @click="onOpenBottom(true)"
            ></neon-button>
            <neon-drawer :dismissible="false" :open="openBottom" :position="NeonPosition.Bottom">
              <div v-html="contents"></div>
              <br />
              <neon-button
                :color="NeonButtonColor.LowContrast"
                label="Close"
                style="align-self: flex-end"
                @click="onOpenBottom(false)"
              />
            </neon-drawer>
            <!-- Drawer with form - If you want to force the form to have the button on the bottom use "full-height" -->
            <neon-button
              :color="NeonButtonColor.LowContrast"
              label="Open drawer with form"
              @click="onOpenFormDrawer(true)"
            ></neon-button>
            <neon-drawer
              :open="openFormDrawer"
              :position="NeonPosition.Right"
              close-icon
              @close="onOpenFormDrawer(false)"
            >
              <neon-form
                :button-position-type="NeonFormButtonPositionType.Sticky"
                :gap="NeonLayoutSize.Medium"
                full-height
                @submitted="onOpenFormDrawer(false)"
              >
                <template #content>
                  <neon-stack :gap="NeonLayoutSize.Medium">
                    <h6>Registration</h6>
                    <neon-input placeholder="First name" />
                    <neon-input placeholder="Last name" />
                    <neon-input placeholder="Email" />
                  </neon-stack>
                </template>
                <template #actions>
                  <neon-inline :gap="NeonLayoutSize.Medium">
                    <neon-button :color="NeonButtonColor.LowContrast" label="Cancel" @click="onOpenFormDrawer(false)" />
                    <neon-button :button-type="NeonButtonType.Submit" label="Save" />
                  </neon-inline>
                </template>
              </neon-form>
            </neon-drawer>
          </neon-inline>
          <editor :model-value="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>
