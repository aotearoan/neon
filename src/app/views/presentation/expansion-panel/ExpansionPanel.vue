<script lang="ts" setup>
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import {
  NeonCard,
  NeonCardBody,
  NeonExpansionPanel,
  NeonHorizontalPosition,
  NeonLayoutSize,
  NeonSize,
  NeonStack,
  NeonVerticalPosition,
} from '@/neon';
import { onMounted, ref } from 'vue';

const menuModel = ref<MenuModel | null>(null);
const headline = ref('Expandable/collapsible container for content');

const expanded1 = ref(false);
const expanded2 = ref(false);
const expanded3 = ref(false);
const expanded4 = ref(false);
const expanded6 = ref(false);
const expanded7 = ref(false);
const expanded8 = ref(false);
const expanded9 = ref(false);
const expanded10 = ref(false);

const content = `Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta
brisket, kielbasa ham hock sirloin ground round strip steak jowl jerky short ribs pork loin frankfurter.`;

const sizesTemplate = `<neon-expansion-panel v-model="expanded1"
                      label="Small"
                      size="s"
>
  <p>{{ content }}</p>
</neon-expansion-panel>
<neon-expansion-panel v-model="expanded2"
                      label="Medium"
                      size="m"
>
  <p>{{ content }}</p>
</neon-expansion-panel>
<neon-expansion-panel v-model="expanded3"
                      label="Large"
                      size="l"
>
  <p>{{ content }}</p>
</neon-expansion-panel>`;

const moreTemplate = `<neon-expansion-panel v-model="expanded4"
                      icon="contrast"
                      label="With icon"
>
  <p>{{ content }}</p>
</neon-expansion-panel>
<neon-expansion-panel v-model="expanded6"
                      :full-width="true"
                      label="Full width"
>
  <p>{{ content }}</p>
</neon-expansion-panel>
<neon-expansion-panel v-model="expanded7"
                      :disabled="true"
                      label="Disabled"
>
  <p>{{ content }}</p>
</neon-expansion-panel>
<neon-expansion-panel v-model="expanded8"
                      label="From bottom"
                      position="bottom"
>
  <p>{{ content }}</p>
</neon-expansion-panel>
<neon-expansion-panel v-model="expanded9"
                      label="Indicator Left"
                      indicator-position="left"
>
  <p>{{ content }}</p>
</neon-expansion-panel>

<neon-expansion-panel v-model="expanded10" full-width>
  <template #header="{ expanded }">
    <p>{{ expanded ? 'I am expanded' : 'I am not expanded' }}</p>
  </template>
  <p>{{ content }}</p>
</neon-expansion-panel>
`;

onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonExpansionPanel')));
</script>

<template>
  <component-documentation v-if="menuModel" :headline="headline" :model="menuModel">
    <neon-card>
      <neon-card-body>
        <p>
          The <strong>NeonExpansionPanel</strong> is used to show and hide content that may be less important or too
          large to display on screen all the time. It can also be used to expand lists of items, e.g.
          <em>Show more</em>. <strong>NeonExpansionPanel</strong> consists of a button which, when clicked, toggles the
          open/closed state of the expansion panel and a slot for the content to display on expansion.
        </p>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">Expansion panel sizes</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Large" class="example-expansion-panel">
            <neon-expansion-panel v-model="expanded1" :size="NeonSize.Small" label="Small">
              <p>{{ content }}</p>
            </neon-expansion-panel>
            <neon-expansion-panel v-model="expanded2" :size="NeonSize.Medium" label="Medium">
              <p>{{ content }}</p>
            </neon-expansion-panel>
            <neon-expansion-panel v-model="expanded3" :size="NeonSize.Large" label="Large">
              <p>{{ content }}</p>
            </neon-expansion-panel>
          </neon-stack>
          <editor :model-value="sizesTemplate" />
        </neon-stack>
      </neon-card-body>
      <neon-card-body>
        <h2 class="neon-h3">More styles</h2>
        <neon-stack :gap="NeonLayoutSize.Large">
          <neon-stack :gap="NeonLayoutSize.Large" class="example-expansion-panel">
            <neon-expansion-panel v-model="expanded4" icon="contrast" label="With icon">
              <p>{{ content }}</p>
            </neon-expansion-panel>
            <neon-expansion-panel v-model="expanded6" :full-width="true" label="Full width">
              <p>{{ content }}</p>
            </neon-expansion-panel>
            <neon-expansion-panel v-model="expanded7" :disabled="true" label="Disabled">
              <p>{{ content }}</p>
            </neon-expansion-panel>
            <neon-expansion-panel v-model="expanded8" :position="NeonVerticalPosition.Bottom" label="From bottom">
              <p>{{ content }}</p>
            </neon-expansion-panel>
            <neon-expansion-panel
              v-model="expanded9"
              :indicator-position="NeonHorizontalPosition.Left"
              label="Indicator Left"
            >
              <p>{{ content }}</p>
            </neon-expansion-panel>
            <neon-expansion-panel v-model="expanded10" full-width>
              <template #header="{ expanded }">
                <p>{{ expanded ? 'I am expanded' : 'I am not expanded' }}</p>
              </template>
              <p>{{ content }}</p>
            </neon-expansion-panel>
          </neon-stack>
          <editor :model-value="moreTemplate" />
        </neon-stack>
      </neon-card-body>
    </neon-card>
  </component-documentation>
</template>

<style lang="scss">
.example-expansion-panel {
  width: 100%;
  max-width: 300rem;
}
</style>
