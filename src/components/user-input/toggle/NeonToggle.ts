import { computed, defineComponent, useAttrs } from 'vue';
import type { NeonToggleModel } from '@/model/user-input/toggle/NeonToggleModel';
import { NeonSize } from '@/model/common/size/NeonSize';
import { NeonInputColor } from '@/model/user-input/input/NeonInputColor';
import { NeonToggleStyle } from '@/model/user-input/toggle/NeonToggleStyle';
import { NeonOrientation } from '@/model/common/layout/NeonOrientation';
import NeonIcon from '@/components/presentation/icon/NeonIcon.vue';

/**
 * <p>A toggle component for selecting one value from a range of options. This is equivalent to a radio button group. It can be styled as a <em>Toggle</em> or as <em>Radio buttons</em>.
 */
export default defineComponent({
  name: 'NeonToggle',
  components: {
    NeonIcon,
  },
  props: {
    /**
     * The name of the radio button group.
     */
    name: { type: String, required: true },
    /**
     * The key of the selected option.
     */
    modelValue: { type: String, required: true },
    /**
     * The list of options to present to the user.
     */
    model: { type: Array as () => NeonToggleModel[], required: true },
    /**
     * The style of toggle to display to the user.
     */
    toggleStyle: { type: String as () => NeonToggleStyle, default: () => NeonToggleStyle.Toggle },
    /**
     * The size of the toggle.
     */
    size: { type: String as () => NeonSize, default: () => NeonSize.Medium },
    /**
     * The orientation of the toggle if the style is a radio button group.
     */
    orientation: { type: String as () => NeonOrientation, default: () => NeonOrientation.Vertical },
    /**
     * The color of the toggle.
     */
    color: { type: String as () => NeonInputColor, default: () => NeonInputColor.Primary },
    /**
     * Whether the toggle is disabled.
     */
    disabled: { type: Boolean, default: false },
  },
  emits: [
    /**
     * Emitted when the selected value changes.
     * @type {string} The key of the selected model item.
     */
    'update:modelValue',
  ],
  setup(props, { emit, slots }) {
    const attrs = useAttrs();
    const emitInput = (key: string) => {
      emit('update:modelValue', key);
    };

    const onInput = (option: NeonToggleModel) => {
      if (!props.disabled && !option.disabled && props.modelValue !== option.key) {
        emitInput(option.key);
      }
    };

    const sanitizedAttributes = computed(() => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { onClick, class: _unused, ...sanitized } = attrs;
      return sanitized;
    });

    const selectOption = (option: NeonToggleModel) => {
      if (!props.disabled && !option.disabled) {
        emitInput(option.key);
      }
    };

    return {
      selectOption,
      onInput,
      sanitizedAttributes,
      slots,
      NeonToggleStyle,
      NeonInputColor,
    };
  },
});
