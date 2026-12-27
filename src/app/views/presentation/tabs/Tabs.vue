<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonLayoutSize, NeonMenuColor, NeonStack, NeonTab, NeonTabs } from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Present content in tabbed panes');

const tabContent = `Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta
brisket, kielbasa ham hock sirloin ground round strip steak jowl jerky short ribs pork loin frankfurter. Flank turkey
cupim chuck pastrami picanha short loin shankle. Tongue pork loin turducken, tenderloin pork belly ham boudin spare
ribs sirloin pancetta jerky picanha corned beef ribeye alcatra. Kielbasa salami flank cow, beef sausage biltong jerky
prosciutto strip steak. Meatball prosciutto ham hock salami, jowl tongue kevin fatback ground round beef ribs bacon pork
loin meatloaf turducken strip steak.`;

const tabs = [
  {
    key: 'tab1',
    icon: 'heart',
    label: 'Tab one',
  },
  {
    key: 'tab2',
    label: 'Tab two',
  },
  {
    key: 'tab3',
    label: 'Tab three',
  },
];

const selected = ref('tab1');

const template = `<neon-tabs v-model="selected" :tabs="tabs" color="brand">
  <neon-tab v-for="(tab, index) in tabs" :key="tab.key" :selected="selected === tab.key" :tab="tab">
    <h6>Tab {{ index + 1 }}</h6>
    <p>{{ tabContent }}</p>
  </neon-tab>
</neon-tabs>`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonTabs')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <neon-stack :gap="NeonLayoutSize.Large">
          <p>
            <strong>NeonTabs</strong> can be used to present tabbed content inside or outside cards. Each tab is defined
            as a <strong>NeonTab</strong> component and can be included in the <strong>NeonTabs</strong> default slot
            (It is also possible to include them elsewhere on the page). <strong>NeonTabs</strong> renders the buttons
            for switching tabs and communicates that back to the parent component to control which tab is visible.
          </p>
          <p>
            Once the screen width is reduced to the <em>mobile-large</em> breakpoint the tabs are exploded and displayed
            in a single full-width column, with the tab buttons hidden.
          </p>
        </neon-stack>
      </neon-card-body>
      <neon-card-body class="tabs-example">
        <h2 class="neon-h3">Tabbed content</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-tabs v-model="selected" :color="NeonMenuColor.Brand" :tabs="tabs">
            <neon-tab v-for="(tab, index) in tabs" :key="tab.key" :selected="selected === tab.key" :tab="tab">
              <h6>Tab {{ index + 1 }}</h6>
              <p>{{ tabContent }}</p>
            </neon-tab>
          </neon-tabs>
          <editor :model-value="template" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.neon-card .tabs-example.neon-card-body {
  padding-left: var(--neon-gutter-mobile);
  padding-right: var(--neon-gutter-mobile);
}
</style>
