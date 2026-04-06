import { defineComponent } from 'vue';
import { NeonAlertLevel } from '@/model/feedback/alert/NeonAlertLevel';
import type { NeonAlertPlacement } from '@/model/feedback/alert/NeonAlertPlacement';
import NeonIcon from '@/components/presentation/icon/NeonIcon.vue';
import NeonLink from '@/components/navigation/link/NeonLink.vue';
import type { NeonAlertModel } from '@/model/feedback/alert/NeonAlertModel';

/**
 * This is an internal component for rendering alerts.
 */
export default defineComponent({
  name: 'NeonAlertContainer',
  components: {
    NeonIcon,
    NeonLink,
  },
  props: {
    modelValue: { type: Array as () => NeonAlertModel[], required: true },
    placement: { type: String as () => NeonAlertPlacement, required: true },
  },
  emits: [
    /**
     * Emitted when the user closes an alert.
     * @type {NeonAlertModel} the model of the alert message being closed.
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

    const icon = (level: NeonAlertLevel) => {
      switch (level) {
        case NeonAlertLevel.Info:
          return 'info-circle';
        case NeonAlertLevel.Success:
          return 'check-circle';
        case NeonAlertLevel.Warn:
          return 'exclamation-circle';
        case NeonAlertLevel.Error:
          return 'times-circle';
      }
    };

    return {
      closeMessage,
      icon,
    };
  },
});
