import { defineComponent, onMounted, ref } from 'vue';
import type { NeonChipInputItem } from '@/neon';
import { NeonCard, NeonCardBody, NeonChipInput, NeonStack } from '@/neon';
import type { MenuModel } from '@/app/Menu';
import { Menu } from '@/app/Menu';
import ComponentDocumentation from '@/app/components/component-documentation/ComponentDocumentation.vue';
import Editor from '@/app/components/editor/Editor.vue';

export default defineComponent({
  name: 'ChipInput',
  components: {
    NeonCard,
    NeonCardBody,
    NeonChipInput,
    NeonStack,
    ComponentDocumentation,
    Editor,
  },
  setup() {
    const menuModel = ref<MenuModel | null>(null);
    const headline = ref('A multi-value input field with chips');

    const basicExample = ref<NeonChipInputItem[]>([]);
    const emailExample = ref<NeonChipInputItem[]>([]);
    const validationExample = ref<NeonChipInputItem[]>([]);

    const validateEmail = (value: string): boolean | string => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return 'Please enter a valid email address';
      }
      return true;
    };

    const basicTemplate = `<neon-chip-input
  v-model="basicExample"
  placeholder="Enter values separated by comma"
/>`;

    const emailTemplate = `<neon-chip-input
  v-model="emailExample"
  placeholder="Enter email addresses"
  :validate-item="validateEmail"
/>`;

    const validationTemplate = `<neon-chip-input
  v-model="validationExample"
  placeholder="Enter values (validation example)"
  :validate-item="validateEmail"
  :enter-separated="true"
/>`;

    onMounted(() => (menuModel.value = Menu.getComponentConfig('NeonChipInput')));

    return {
      menuModel,
      headline,
      basicExample,
      emailExample,
      validationExample,
      validateEmail,
      basicTemplate,
      emailTemplate,
      validationTemplate,
    };
  },
});
