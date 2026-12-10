import { computed, defineComponent, nextTick, type PropType, ref, useAttrs } from 'vue';
import { NeonSize } from '@/model/common/size/NeonSize';
import { NeonFunctionalColor } from '@/model/common/color/NeonFunctionalColor';
import { NeonState } from '@/model/common/state/NeonState';
import type { NeonChipInputItem } from '@/model/user-input/chip-input/NeonChipInputItem';
import type { NeonChipInputMessages } from '@/model/user-input/chip-input/NeonChipInputMessages';
import { NeonDefaultChipInputMessages } from '@/model/user-input/chip-input/NeonDefaultChipInputMessages';
import NeonInput from '@/components/user-input/input/NeonInput.vue';
import NeonChip from '@/components/user-input/chip/NeonChip.vue';
import { NeonInputMode } from '@/model/user-input/input/NeonInputMode';

/**
 * <p>
 *   The <strong>NeonChipInput</strong> component is a multi-value input field where entered values are displayed as
 *   chips inside the input. Values are separated by a delimiter (comma by default) and can optionally support Enter key for adding chips.
 * </p>
 * <p><strong>NeonChipInput</strong> supports validation of each value before it's added as a chip and displays error messages when validation fails.</p>
 */
export default defineComponent({
  name: 'NeonChipInput',
  components: {
    NeonChip,
    NeonInput,
  },
  props: {
    /**
     * The selected model value(s). An array of NeonChipInputItem objects or an empty array if nothing is selected.
     */
    modelValue: { type: Array as PropType<NeonChipInputItem[]>, default: () => [] },
    /**
     * Placeholder to display in input when there is no text entered.
     */
    placeholder: { type: String, required: true },
    /**
     * Allow delimiter separation for adding chips.
     */
    delimiterSeparated: { type: Boolean, default: true },
    /**
     * Allow Enter key for adding chips.
     */
    enterSeparated: { type: Boolean, default: false },
    /**
     * Custom delimiter character(s) for separation. Default is comma.
     */
    delimiter: { type: String, default: ',' },
    /**
     * Disable the input
     */
    disabled: { type: Boolean, default: false },
    /**
     * The size of the input - Small, Medium or Large.
     */
    size: { type: String as PropType<NeonSize>, default: NeonSize.Medium },
    /**
     * The color of the input.
     */
    color: { type: String as PropType<NeonFunctionalColor>, default: NeonFunctionalColor.Primary },
    /**
     * The state of the input
     */
    state: { type: String as PropType<NeonState>, default: NeonState.Ready },
    /**
     * When the state is success or error, display the field with the state color indicator, e.g. border or background
     * color.
     */
    stateHighlight: { type: Boolean, default: true },
    /**
     * When the state is success or error, display the state icon.
     */
    stateIcon: { type: Boolean, default: true },
    /**
     * The HTML autocomplete mode as specified <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete#values">here</a>.
     * NOTE: No enum is provided in Neon as some values can be used in combination, please refer to the full list of values in the preceding link.
     */
    autocomplete: { type: String, default: 'on' },
    /**
     * The HTML input mode as specified <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inputmode">here</a>.
     */
    inputmode: { type: String as PropType<NeonInputMode>, default: NeonInputMode.Text },
    /**
     * Validation function to validate each value before adding as chip. Should return true if valid, string error message if invalid.
     */
    validateItem: { type: Function as PropType<(value: string) => boolean | string>, default: null },
    /**
     * Message to display below the input field when validation fails.
     */
    errorMessage: { type: String, default: '' },
    /**
     * The i18n messages for the component. The default messages are defined in
     * <em>NeonDefaultChipInputMessages</em>. They can be overridden by passing a subset of the messages
     * defined in <em>NeonChipInputMessages</em>.
     */
    messages: { type: Object as PropType<NeonChipInputMessages>, default: () => NeonDefaultChipInputMessages() },
  },
  emits: [
    /**
     * emitted when the user changes the chip selection.
     * @type {NeonChipInputItem[]} array of the selected chip items.
     */
    'update:modelValue',
    /**
     * emitted when the input gains focus.
     * @type {void}
     */
    'focus',
    /**
     * emitted when the input loses focus.
     * @type {void}
     */
    'blur',
    /**
     * emitted when validation fails for an input value.
     * @type {string} the validation error message.
     */
    'validation-error',
  ],
  setup(props, { emit }) {
    const attrs = useAttrs();
    const chipInput = ref<InstanceType<typeof NeonInput> | null>(null);
    const currentInputValue = ref<string>('');
    const focused = ref(false);
    const validationError = ref<string>('');

    const defaultMessages = NeonDefaultChipInputMessages();
    const computedMessages = computed(() => ({ ...defaultMessages, ...props.messages }));

    // Maintain a Set of lowercase labels for O(1) duplicate checking
    const existingLabelsSet = computed(() => {
      return new Set(props.modelValue.map((item: NeonChipInputItem) => item.label.toLowerCase()));
    });

    const computedState = computed(() => {
      return validationError.value ? NeonState.Error : props.state;
    });

    const computedErrorMessage = computed(() => {
      return validationError.value || props.errorMessage;
    });

    const sanitizedAttributes = computed(() => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { onValidationError, ...sanitized } = attrs;
      return sanitized;
    });

    const emitModelValue = (value: NeonChipInputItem[]) => {
      emit('update:modelValue', value);
    };

    const generateChipKey = (label: string): string => {
      return `${label}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    };

    const validateAndAddChips = (values: string[]) => {
      const validChips: NeonChipInputItem[] = [];
      validationError.value = '';

      for (const value of values) {
        const trimmedValue = value.trim();

        if (!trimmedValue) {
          continue;
        }

        if (props.validateItem) {
          const validation = props.validateItem(trimmedValue);
          if (validation !== true) {
            const errorMessage =
              typeof validation === 'string' ? validation : computedMessages.value.invalidValueMessage!;
            validationError.value = errorMessage;
            emit('validation-error', errorMessage);
            return;
          }
        }

        const isDuplicateInExisting = existingLabelsSet.value.has(trimmedValue.toLowerCase());
        if (isDuplicateInExisting) {
          validationError.value = computedMessages.value.duplicateValueMessage!;
          emit('validation-error', validationError.value);
          return;
        }

        const isDuplicateInBatch = validChips.some((chip) => chip.label.toLowerCase() === trimmedValue.toLowerCase());
        if (isDuplicateInBatch) {
          validationError.value = computedMessages.value.duplicateValueMessage!;
          emit('validation-error', validationError.value);
          return;
        }

        const newChipItem: NeonChipInputItem = {
          key: generateChipKey(trimmedValue),
          label: trimmedValue,
        };

        validChips.push(newChipItem);
      }

      if (validChips.length > 0) {
        const newValue = [...props.modelValue, ...validChips];
        emitModelValue(newValue);
      }
    };

    const handleInputChange = (value: string) => {
      // Clears validation error when user types
      if (validationError.value) {
        validationError.value = '';
      }

      if (props.delimiterSeparated && value.includes(props.delimiter)) {
        const parts = value.split(props.delimiter);
        const valuesToAdd = parts.slice(0, -1); // All parts except the last
        const remainingValue = parts[parts.length - 1]; // Last part after delimiter

        validateAndAddChips(valuesToAdd);

        currentInputValue.value = remainingValue;

        nextTick(() => {
          if (chipInput.value && chipInput.value.neonInput) {
            (chipInput.value.neonInput as HTMLInputElement).value = remainingValue;
          }
        });
      } else {
        currentInputValue.value = value;
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (props.enterSeparated && event.key === 'Enter') {
        event.preventDefault();
        const valueToAdd = currentInputValue.value.trim();
        if (valueToAdd) {
          validateAndAddChips([valueToAdd]);

          if (!validationError.value) {
            currentInputValue.value = '';
            nextTick(() => {
              if (chipInput.value && chipInput.value.neonInput) {
                (chipInput.value.neonInput as HTMLInputElement).value = '';
              }
            });
          }
        }
      }
    };

    const removeChip = (chipToRemove: NeonChipInputItem) => {
      const newValue = props.modelValue.filter((item: NeonChipInputItem) => item.key !== chipToRemove.key);
      emitModelValue(newValue);
      // Clears validation error when manually removing chips
      validationError.value = '';
    };

    const onFocus = () => {
      focused.value = true;
      emit('focus');
    };

    const onBlur = () => {
      focused.value = false;
      emit('blur');

      if (currentInputValue.value.trim()) {
        validateAndAddChips([currentInputValue.value]);

        if (!validationError.value) {
          currentInputValue.value = '';
          nextTick(() => {
            if (chipInput.value && chipInput.value.neonInput) {
              (chipInput.value.neonInput as HTMLInputElement).value = '';
            }
          });
        }
      }
    };

    const focus = () => {
      if (chipInput.value && typeof chipInput.value.focus === 'function') {
        chipInput.value.focus();
      }
    };

    return {
      chipInput,
      currentInputValue,
      focused,
      computedState,
      computedErrorMessage,
      sanitizedAttributes,
      handleInputChange,
      handleKeyDown,
      removeChip,
      onFocus,
      onBlur,
      focus,
    };
  },
});
