import { defineComponent, onMounted, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonCardHeader, NeonFocusLayout, NeonInline, NeonPage } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';

export default defineComponent({
  name: 'FocusLayout',
  components: {
    NeonCard,
    NeonCardBody,
    NeonCardHeader,
    NeonInline,
    NeonPage,
    NeonFocusLayout,
    ComponentDocumentation,
    Editor,
  },
  setup() {
    const menuModel = ref<MenuModel | null>(null);
    const headline = ref('Focus the user on a single task');

    const templateBasic = `<neon-page>
  <template #content>
    <neon-focus-layout>
      <p>Page contents goes here</p>
    </neon-focus-layout>
  </template>
</neon-page>`;

    onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonFocusLayout')));

    return {
      menuModel,
      headline,
      templateBasic,
    };
  },
});
