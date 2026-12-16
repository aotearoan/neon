import { defineComponent, onMounted, ref } from 'vue';
import {
  NeonButton,
  NeonCard,
  NeonCardBody,
  NeonForm,
  NeonInput,
  NeonStack,
  NeonInline,
  NeonFormButtonPositionType,
} from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

export default defineComponent({
  name: 'AppForm',
  components: {
    NeonButton,
    NeonCard,
    NeonCardBody,
    NeonForm,
    NeonInput,
    NeonStack,
    NeonInline,
    ComponentDocumentation,
    Editor,
  },
  setup() {
    const menuModel = ref<MenuModel | null>(null);
    const headline = ref('Build forms with content and action slots that can switch to sticky actions');

    const template = `<neon-form gap="m" button-position-type="${NeonFormButtonPositionType.Auto}">
  <template #content>
    <neon-stack gap="m">
      <p>Use the content slot for fields and supporting copy.</p>
      <neon-input placeholder="First name" />
      <neon-input placeholder="Last name" />
      <neon-input placeholder="Email" />
      <neon-input placeholder="Company" />
      <neon-input placeholder="Job title" />
    </neon-stack>
  </template>
  <template #actions>
    <neon-inline gap="m">
      <neon-button color="low-contrast" label="Cancel" />
      <neon-button label="Save" />
    </neon-inline>
  </template>
</neon-form>`;

    const templateFixedHeight = `<neon-form gap="l" button-position-type="${NeonFormButtonPositionType.Auto}" style="height: 200rem">
  <template #content>
    <neon-stack gap="m">
      <p>Use the content slot for fields and supporting copy.</p>
      <neon-input placeholder="First name" />
      <neon-input placeholder="Last name" />
      <neon-input placeholder="Email" />
      <neon-input placeholder="Company" />
      <neon-input placeholder="Job title" />
    </neon-stack>
  </template>
  <template #actions>
    <neon-inline gap="l">
      <neon-button color="low-contrast" label="Cancel" />
      <neon-button label="Save" />
    </neon-inline>
  </template>
</neon-form>`;

    onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonForm')));

    return {
      headline,
      menuModel,
      template,
      templateFixedHeight,
    };
  },
});
