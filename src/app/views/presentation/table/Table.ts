import { defineComponent, ref } from 'vue';
import { NeonCard, NeonCardBody, NeonCardHeader, NeonNote, NeonStack } from '@/neon';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';
import type { MenuModel } from '@/app/Menu';

export default defineComponent({
  name: 'AppTable',
  components: {
    NeonCard,
    NeonCardBody,
    NeonCardHeader,
    NeonNote,
    NeonStack,
    ComponentDocumentation,
    Editor,
  },
  setup() {
    const menuModel = ref<MenuModel | null>(null);
    const headline = ref('CSS HTML table styling');

    const template = `<table>
  <thead>
    <tr>
      <th>header 1</th>
      <th>header 2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Value 1</td>
      <td>Value 2</td>
    </tr>
    <tr>
      <td>Value 3</td>
      <td>Value 4</td>
    </tr>
  </tbody>
</table>`;

    return {
      menuModel,
      headline,
      template,
    };
  },
});
