import { defineComponent, onMounted, ref } from 'vue';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import { NeonCard, NeonCardBody, NeonNote, NeonStack } from '@/neon';
import Editor from '@/app/components/editor/Editor.vue';

export default defineComponent({
  name: 'Note',
  components: {
    NeonNote,
    NeonCard,
    NeonCardBody,
    NeonStack,
    ComponentDocumentation,
    Editor,
  },
  setup() {
    const menuModel = ref<MenuModel | null>(null);
    const headline = ref('Display on page notifications to users');

    const noteOpen = ref(true);
    const closeNote = () => (noteOpen.value = false);

    const blockQuoteTemplate = `<blockquote>
  <p><strong>Note:</strong> Shoreditch swag neutral, sriracha vinyl af tacos viral photo booth pinterest blue
    bottle activated charcoal bicycle rights adaptogen.</p>
</blockquote>`;

    const defaultNoteTemplate = `<neon-note title="Note title">
  <p><strong>Note:</strong> Shoreditch swag neutral, sriracha vinyl af tacos viral photo booth pinterest blue
    bottle activated charcoal bicycle rights adaptogen.</p>
</neon-note>`;

    const withCloseTemplate = `<neon-note v-if="noteOpen" :closable="true" @close-note="closeNote()">
  <p><strong>Note:</strong> Shoreditch swag neutral, sriracha vinyl af tacos viral photo booth pinterest blue
    bottle activated charcoal bicycle rights adaptogen.</p>
</neon-note>`;

    const coloredTemplate = `<neon-note color="info" title="Note title">
  <p>Shoreditch swag neutral, sriracha vinyl af tacos viral photo booth pinterest blue
    bottle activated charcoal bicycle rights adaptogen.</p>
</neon-note>
<neon-note color="success" title="Note title">
  <p>Shoreditch swag neutral, sriracha vinyl af tacos viral photo booth pinterest blue
    bottle activated charcoal bicycle rights adaptogen.</p>
</neon-note>
<neon-note color="brand" title="Note title only"></neon-note>`;

    onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonNote')));

    return {
      menuModel,
      headline,
      noteOpen,
      blockQuoteTemplate,
      defaultNoteTemplate,
      withCloseTemplate,
      coloredTemplate,
      closeNote,
    };
  },
});
