import { computed, defineComponent, ref } from 'vue';
import {
  NeonCard,
  NeonCardBody,
  NeonCardHeader,
  NeonIcon,
  NeonIconColor,
  NeonIconRegistry,
  NeonInline,
  NeonInput,
  NeonSelect,
  type NeonSelectOption,
  NeonStack,
  NeonSwitch,
} from '@/neon';

export default defineComponent({
  name: 'Icons',
  components: {
    NeonCard,
    NeonCardHeader,
    NeonCardBody,
    NeonIcon,
    NeonInline,
    NeonInput,
    NeonSelect,
    NeonStack,
    NeonSwitch,
  },
  setup() {
    const icons = NeonIconRegistry.list();

    const filter = ref<string>('');

    const selectedPalette = ref<NeonIconColor | string>('high-contrast');
    const paletteOptions: NeonSelectOption[] = Object.entries(NeonIconColor).map(([label, key]) => ({
      key,
      label: label === 'LowContrast' ? 'Low contrast' : label === 'HighContrast' ? 'High contrast' : label,
    }));
    paletteOptions.unshift({ key: 'text', label: 'Text color (default)' });

    const disabled = ref<boolean>(false);
    const filteredIcons = computed(() =>
      icons.filter((icon) => icon.toLowerCase().includes(filter.value.toLowerCase())).sort(),
    );

    return {
      filteredIcons,
      filter,
      selectedPalette,
      paletteOptions,
      NeonIconColor,
      disabled,
    };
  },
});
