import { defineComponent } from 'vue';
import NeonIcon from '@/components/presentation/icon/NeonIcon.vue';
import type { NeonToastModel } from '@/model/feedback/toast/NeonToastModel';
import type { NeonVerticalPosition } from '@/model/common/position/NeonVerticalPosition';

/**
 * This is an internal component for rendering alerts.
 */
export default defineComponent({
  name: 'NeonToastContainer',
  components: {
    NeonIcon,
  },
  props: {
    modelValue: { type: Object as () => NeonToastModel[], required: true },
    placement: { type: String as () => NeonVerticalPosition, required: true },
  },
  emits: [
    /**
     * Emitted when the user closes a toast.
     * @type {NeonToastModel} the model of the toast message being closed.
     */
    'update:modelValue',
  ],
  setup(props, { emit }) {
    const closeMessage = (id: number) => {
      emit(
        'update:modelValue',
        props.modelValue.filter((msg) => msg.id !== id),
      );
    };

    return {
      closeMessage,
    };
  },
});
